Unicode true
RequestExecutionLevel user
Name "Nowcast Community"
OutFile "..\Nowcast-Setup.exe"
InstallDir "$LOCALAPPDATA\Programs\Nowcast Community"
Icon "..\assets\icon.ico"
!include MUI2.nsh
!include LogicLib.nsh
!define KEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\NowcastCommunity"
!define RUN "Software\Microsoft\Windows\CurrentVersion\Run"
VIProductVersion "2.0.1.0"
VIAddVersionKey "ProductName" "Nowcast Community"
VIAddVersionKey "FileDescription" "Nowcast Community Installer"
VIAddVersionKey "FileVersion" "2.0.1"
VIAddVersionKey "LegalCopyright" "Nowcast contributors"
!define MUI_FINISHPAGE_RUN "$INSTDIR\discord-nowcast.exe"
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"
!insertmacro MUI_LANGUAGE "Russian"
Section
  SetShellVarContext current
  SetOutPath "$INSTDIR"
  File "..\discord-nowcast.exe"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  CreateShortcut "$SMPROGRAMS\Nowcast Community.lnk" "$INSTDIR\discord-nowcast.exe"
  ReadRegStr $0 HKCU "${RUN}" "discord-nowcast"
  ${If} $0 != ""
    WriteRegStr HKCU "${RUN}" "discord-nowcast" '"$INSTDIR\discord-nowcast.exe"'
  ${EndIf}
  WriteRegStr HKCU "${KEY}" "DisplayName" "Nowcast Community"
  WriteRegStr HKCU "${KEY}" "DisplayVersion" "2.0.1"
  WriteRegStr HKCU "${KEY}" "UninstallString" '"$INSTDIR\Uninstall.exe"'
SectionEnd
Section "Uninstall"
  SetShellVarContext current
  ReadRegStr $0 HKCU "${RUN}" "discord-nowcast"
  ${If} $0 == '"$INSTDIR\discord-nowcast.exe"'
    DeleteRegValue HKCU "${RUN}" "discord-nowcast"
  ${EndIf}
  Delete "$SMPROGRAMS\Nowcast Community.lnk"
  Delete "$INSTDIR\discord-nowcast.exe"
  Delete "$INSTDIR\Uninstall.exe"
  RMDir "$INSTDIR"
  DeleteRegKey HKCU "${KEY}"
SectionEnd
