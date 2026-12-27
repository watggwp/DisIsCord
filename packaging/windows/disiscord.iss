#define AppVersion GetEnv("DISISCORD_VERSION")
[Setup]
AppId=DisIsCord
AppName=DisIsCord
AppVersion={#AppVersion}
DefaultDirName={localappdata}\Programs\DisIsCord
PrivilegesRequired=lowest
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
DisableProgramGroupPage=yes
UninstallDisplayIcon={app}\DisIsCord.exe
SetupIconFile=KaraChat.ico
OutputDir=..\..\dist-installer
OutputBaseFilename=DisIsCord-Setup-x64
Compression=lzma2
SolidCompression=yes
WizardStyle=modern

[Languages]
Name: "english"; MessagesFile: "compiler:Default.isl"


[Files]
Source: "..\..\portable\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs; Excludes: "SHA256SUMS.txt"

[Icons]
Name: "{userprograms}\DisIsCord"; Filename: "{app}\DisIsCord.exe"

[Run]
Filename: "{app}\DisIsCord.exe"; Description: "{cm:LaunchProgram,DisIsCord}"; Flags: nowait postinstall skipifsilent