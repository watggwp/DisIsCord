@echo off
setlocal EnableExtensions DisableDelayedExpansion
cd /d "%~dp0.." || goto fail
set "PATH=%USERPROFILE%\.cargo\bin;%ProgramFiles%\LLVM\bin;%ProgramFiles%\CMake\bin;%ProgramFiles%\NASM;%LOCALAPPDATA%\bin\NASM;%PATH%"
set "VSWHERE=%ProgramFiles(x86)%\Microsoft Visual Studio\Installer\vswhere.exe"
set "VSROOT="
call :detect
if "%missing%"=="0" goto build
if /i "%~1"=="check" exit /b 2
echo.
echo Missing Windows build tools are listed above. Installation uses winget.
echo Visual Studio Build Tools with C++ and the Windows SDK can require several GB.
echo Review any installer or license prompts. Close here to cancel.
choice /C YN /N /M "Install missing prerequisites now? [Y/N] "
if errorlevel 2 exit /b 2
if not defined VSROOT (
 winget install --id Microsoft.VisualStudio.2022.BuildTools --exact --source winget --override "--passive --wait --norestart --add Microsoft.VisualStudio.Workload.VCTools --includeRecommended"
)
if not defined LIBCLANG_PATH winget install --id LLVM.LLVM --exact --source winget
where cmake.exe >nul 2>&1 || winget install --id Kitware.CMake --exact --source winget
where nasm.exe >nul 2>&1 || winget install --id NASM.NASM --exact --source winget
where rustup.exe >nul 2>&1 || winget install --id Rustlang.Rustup --exact --source winget
call :detect
if not "%missing%"=="0" (
 echo Reopen this file after installing the listed components.
 goto fail
)
:build
if /i "%~1"=="tools" exit /b 0
if /i "%~1"=="check" exit /b 0
call "%VSROOT%\Common7\Tools\VsDevCmd.bat" -arch=x64 -host_arch=x64 || goto fail
where rc.exe >nul 2>&1 || (echo Windows SDK not detected. & goto fail)
set "CARGO_TARGET_DIR=%~dp0..\..\target"
set "CARGO_PROFILE_RELEASE_LTO=false"
set "CARGO_PROFILE_RELEASE_CODEGEN_UNITS=16"
set "CARGO_BUILD_JOBS=4"
set "CARGO_INCREMENTAL=0"
set "RUSTUP_TOOLCHAIN=1.100.1-x86_64-pc-windows-msvc"
rustup toolchain install %RUSTUP_TOOLCHAIN% --profile minimal --component rustfmt,clippy || goto fail
cargo build --locked --release -p serein --bin serein || goto fail
if not exist "%~dp0..\..\app" mkdir "%~dp0..\..\app"
copy /Y "%CARGO_TARGET_DIR%\release\serein.exe" "%~dp0..\..\app\DisIsCord.exe" || goto fail
for %%F in (LICENSE-APACHE LICENSE-MIT THIRD_PARTY_NOTICES.md packaging\windows\install-notifications.ps1) do copy /Y "%%F" "%~dp0..\..\app\" >nul
echo Built %~dp0..\..\app\DisIsCord.exe
echo Sign in separately in DisIsCord. Your original app stays installed.
pause
exit /b 0
:detect
set "missing=0"
if exist "%VSWHERE%" call :detectvs
if not defined VSROOT (echo Missing Visual Studio C++ build tools. & set "missing=1")
if not exist "%LIBCLANG_PATH%\libclang.dll" set "LIBCLANG_PATH="
if exist "%ProgramFiles%\LLVM\bin\libclang.dll" set "LIBCLANG_PATH=%ProgramFiles%\LLVM\bin"
if not defined LIBCLANG_PATH for %%F in (libclang.dll) do if not "%%~$PATH:F"=="" for %%G in ("%%~$PATH:F") do set "LIBCLANG_PATH=%%~dpG"
if not defined LIBCLANG_PATH (echo Missing LLVM libclang. & set "missing=1")
for %%T in (cmake.exe nasm.exe rustup.exe) do (
 where %%T >nul 2>&1 || (echo Missing %%T & set "missing=1")
)
exit /b 0
:fail
echo Build could not finish. Check the first error above.
pause
exit /b 1
:detectvs
for %%F in ("%VSWHERE%") do pushd "%%~dpF"
for /f "tokens=*" %%i in ('vswhere.exe -latest -products * -requires Microsoft.VisualStudio.Component.VC.Tools.x86.x64 -property installationPath') do set "VSROOT=%%i"
popd
exit /b 0