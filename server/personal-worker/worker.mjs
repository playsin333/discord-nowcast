const MAX_BYTES = 2 * 1024 * 1024;
const types = {gif: "image/gif", png: "image/png", jpg: "image/jpeg"};

function extension(bytes) {
  const starts = (...prefix) => prefix.every((b, i) => bytes[i] === b);
  if (starts(137,80,78,71,13,10,26,10)) return "png";
  if (starts(255,216,255)) return "jpg";
  const gif = String.fromCharCode(...bytes.slice(0,6));
  if (gif === "GIF89a" || gif === "GIF87a") return "gif";
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "POST" && url.pathname === "/upload") {
      if (!env.UPLOAD_TOKEN || request.headers.get("Authorization") !== "Bearer " + env.UPLOAD_TOKEN)
        return new Response("Unauthorized", {status: 401});
      const length = Number(request.headers.get("Content-Length"));
      if (!Number.isInteger(length) || length < 1 || length > MAX_BYTES)
        return new Response("Invalid picture size", {status: 413});
      // Fetch supplies Content-Length for the fixed-size desktop upload.
      const bytes = new Uint8Array(await request.arrayBuffer());
      const ext = extension(bytes);
      if (bytes.length !== length || (!ext || (ext !== "gif" && length > 256 * 1024)))
        return new Response("Unsupported picture", {status: 415});
      const own = url.searchParams.get("kind") === "own";
      const input = new Uint8Array(length + 1);
      input[0] = Number(own);
      input.set(bytes, 1);
      const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", input));
      const key = Array.from(digest.slice(0,20), b => b.toString(16).padStart(2,"0")).join("") + "." + ext;
      await env.IMAGES.put(key, bytes, {expirationTtl: own ? 21600 : 3600});
      return new Response(url.origin + "/" + key);
    }
    const match = /^\/([a-f0-9]{40}\.(jpg|png|gif))$/.exec(url.pathname);
    if (match && (request.method === "GET" || request.method === "HEAD")) {
      const body = await env.IMAGES.get(match[1], "arrayBuffer");
      if (body) return new Response(request.method === "HEAD" ? null : body, {headers: {
        "Content-Type": types[match[2]], "X-Content-Type-Options": "nosniff",
        "Content-Security-Policy": "default-src 'none'", "Cache-Control": "no-store"
      }});
    }
    return new Response("Not found", {status: 404});
  }
};
