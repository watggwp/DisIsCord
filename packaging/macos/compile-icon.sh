#!/bin/sh
set -eu
resources="$1"
mkdir -p "$resources"
cp packaging/macos/DisIsCord.icns "$resources/DisIsCord.icns"
