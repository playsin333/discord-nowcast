import {test} from "node:test";
import assert from "node:assert/strict";
import worker from "./worker.mjs";

test("personal uploads require the owner's key and produce readable expiring image links", async () => {
  const values = new Map();
  const env = {UPLOAD_TOKEN:"test-key", IMAGES:{
    async put(key, bytes, options) { values.set(key, {bytes, ttl:options.expirationTtl}); },
    async get(key) { return values.get(key)?.bytes; }
  }};
  const bytes = Uint8Array.from([137,80,78,71,13,10,26,10]);
  const upload = (key,query="") => worker.fetch(new Request("https://images.example/upload"+query, {
    method:"POST", body:bytes, headers:{Authorization:"Bearer "+key,"Content-Length":String(bytes.length)}
  }),env);
  assert.equal((await upload("invalid")).status,401);
  for (const [query,ttl] of [["",3600],["?kind=own",21600]]) {
    const url = await (await upload("test-key",query)).text();
    assert.match(url,/^https:\/\/images\.example\/[a-f0-9]{40}\.png$/);
    assert.equal(values.get(new URL(url).pathname.slice(1)).ttl,ttl);
    const response = await worker.fetch(new Request(url),env);
    assert.equal(response.headers.get("Content-Type"),"image/png");
    assert.deepEqual(new Uint8Array(await response.arrayBuffer()),bytes);
  }
  assert.equal(values.size,2);
});
