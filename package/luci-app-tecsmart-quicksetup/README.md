# Tecsmart Quick Setup — portable package draft

This directory contains a separate OpenWrt package recipe. The original extraction archive under `original/` remains unchanged.

## Evidence used

The package metadata was read from the extracted firmware's APK database:

- Firmware release: OpenWrt 25.12.4
- Target: ramips/mt7621
- Architecture: mipsel_24kc
- Original package: `luci-app-tecsmart-quicksetup` version `1.0.0-r1`
- Original APK dependencies: `libc luci-base rpcd rpcd-mod-file`
- Package recipe declares the three non-base dependencies; libc is supplied by the target firmware.

## Package contents

`payload.tar.gz` contains byte-for-byte copies of the active backend, LuCI view, menu entry, and rpcd ACL from the original firmware.

The broken `tecsmart-quicksetup-apply.save` file is deliberately not installed. It remains preserved in the original extraction archive.

## Build

Copy this directory into the root of a matching OpenWrt 25.12.4 SDK source tree for `ramips/mt7621`, then run:

```sh
make package/luci-app-tecsmart-quicksetup/clean
make package/luci-app-tecsmart-quicksetup/compile V=s
```

The GitHub Actions workflow builds this file-only package directly with the matching SDK. It does not rebuild LuCI, Lua, or other firmware dependencies: those are declared as runtime package dependencies and are supplied by the target firmware/package feed. The workflow validates that an IPK is produced and uploads it as an artifact. Do not install it on a production router as a first test.

## Important behavior and safety

This package preserves the original behavior; it does not make the original configuration actions safer. AP/Mesh/WDS modes may disable firewall, dnsmasq and odhcpd, delete WAN configuration, rewrite existing wireless interfaces, and reboot the router. PPPoE mode overwrites WAN credentials and reboots. The rpcd ACL grants write access to network, wireless, DHCP, firewall and system UCI namespaces and permits execution of the privileged backend.

Use only on a recoverable test router after backing up configuration and ensuring out-of-band recovery. Compatibility of the wireless Mesh/WDS modes depends on the target radio, driver and hostapd/wpad build.

## Validation status

- Original active shell backend: syntax check passed.
- Original LuCI JavaScript: Node syntax check passed.
- UI/backend positional argument count: 16 matched.
- Original dependency declarations: verified from APK database.
- SDK package build: not yet run.
- Installation/device behavior: not tested.
- Compatibility beyond the original OpenWrt 25.12.4 ramips/mt7621 firmware: not established.
