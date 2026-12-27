#!/usr/bin/env bash
set -euo pipefail

arch=$(dpkg --print-architecture)
test "$arch" = "$EXPECTED_ARCH"
case "$arch" in
  amd64) host=x86_64-unknown-linux-gnu ;;
  arm64) host=aarch64-unknown-linux-gnu ;;
  i386)
    host=i686-unknown-linux-gnu
    # Match Rust's i686 baseline for the native BoringSSL build.
    export CFLAGS="${CFLAGS:+$CFLAGS }-msse2"
    export CXXFLAGS="${CXXFLAGS:+$CXXFLAGS }-msse2"
    ;;
  armhf)
    host=armv7-unknown-linux-gnueabihf
    # The 32-bit compiler ran out of address space compiling the UI in one unit.
    export CARGO_BUILD_JOBS=2
    export CARGO_PROFILE_RELEASE_CODEGEN_UNITS=16
    export CARGO_PROFILE_RELEASE_DEBUG=0
    # Keep the ARMv7 hard-float baseline on devices that lack NEON.
    export CMAKE_TOOLCHAIN_FILE_armv7_unknown_linux_gnueabihf="$PWD/packaging/linux/armhf-opus.cmake"
    ;;
  *) exit 2 ;;
esac
bash packaging/linux/install-build-deps.sh
curl --proto '=https' --tlsv1.2 -fsSL https://sh.rustup.rs | sh -s -- -y --profile minimal --default-host "$host" --default-toolchain none
export PATH="$HOME/.cargo/bin:$PATH"
export CARGO_PROFILE_RELEASE_LTO=false
cargo build --locked --release --target "$host" -p serein --bin serein
exe="target/$host/release/serein"
root=$(mktemp -d)
install -Dm755 "$exe" "$root/usr/bin/disiscord"
install -Dm644 assets/brand/disiscord-window.png "$root/usr/share/pixmaps/disiscord.png"
install -d "$root/usr/share/applications" "$root/DEBIAN" "$root/usr/share/doc/disiscord" "$root/debian"
desktop_entry="$root/usr/share/applications/local.karamail.karachat.desktop"
cat > "$desktop_entry" <<'DESKTOP'
[Desktop Entry]
Type=Application
Name=DisIsCord
Exec=disiscord
Icon=disiscord
StartupWMClass=local.karamail.karachat
Terminal=false
Categories=Network;InstantMessaging;
DESKTOP
desktop-file-validate "$desktop_entry"
cp LICENSE-* THIRD_PARTY_NOTICES.md assets/fonts/NotoSansThai-OFL.txt "$root/usr/share/doc/disiscord/"
touch "$root/debian/control"
deps=$(cd "$root" && dpkg-shlibdeps -O usr/bin/disiscord)
rm "$root/debian/control"
rmdir "$root/debian"
cat > "$root/DEBIAN/control" <<CONTROL
Package: disiscord
Version: $DISISCORD_VERSION
Architecture: $arch
Maintainer: DisIsCord contributors
Depends: ${deps#shlibs:Depends=}, libwebkitgtk-6.0-4
Description: DisIsCord desktop client for Discord
CONTROL
out="DisIsCord-$DISISCORD_VERSION-$arch.deb"
dpkg-deb --root-owner-group --build "$root" "$out"
dpkg -i "$out"
ldd /usr/bin/disiscord > /tmp/disiscord-libraries
if grep -q 'not found' /tmp/disiscord-libraries; then exit 1; fi
