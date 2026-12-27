#define AppVersion GetEnv("DISISCORD_VERSION")
#define Arch GetEnv("DISISCORD_ARCH")
[Setup]
AppId=DisIsCord
AppName=DisIsCord
AppVersion={#AppVersion}
DefaultDirName={localappdata}\Programs\DisIsCord
PrivilegesRequired=lowest
#if Arch == "ARM64"
ArchitecturesAllowed=arm64
ArchitecturesInstallIn64BitMode=arm64
#elif Arch == "X64"
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
#endif
DisableProgramGroupPage=yes
UninstallDisplayIcon={app}\DisIsCord.exe
SetupIconFile=DisIsCord.ico
OutputDir=..\..\dist-installer
OutputBaseFilename=DisIsCord-Setup-{#GetEnv("SETUP_SUFFIX")}
Compression=lzma2
SolidCompression=yes
WizardStyle=modern

[Languages]
Name: "english"; MessagesFile: "compiler:Default.isl"


[Files]
Source: "..\..\portable\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs; Excludes: "SHA256SUMS.txt"

[Tasks]
Name: "desktopicon"; Description: "{cm:CreateDesktopIcon}"

[Icons]
Name: "{userdesktop}\DisIsCord"; Filename: "{app}\DisIsCord.exe"; Tasks: desktopicon
Name: "{userprograms}\DisIsCord"; Filename: "{app}\DisIsCord.exe"

[Run]
Filename: "{app}\DisIsCord.exe"; Description: "{cm:LaunchProgram,DisIsCord}"; Flags: nowait postinstall skipifsilent