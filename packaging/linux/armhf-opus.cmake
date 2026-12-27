# The bundled Opus CMake build compiles NEON intrinsics under Rust's baseline
# VFP flags. Disable those optimizations for Opus only on Debian armhf.
if(EXISTS "${CMAKE_SOURCE_DIR}/celt/arm/celt_neon_intr.c")
  set(OPUS_DISABLE_INTRINSICS ON CACHE BOOL "Keep the Debian armhf baseline")
endif()
