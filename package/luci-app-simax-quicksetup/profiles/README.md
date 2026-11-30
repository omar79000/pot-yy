# Device capability profiles

The package must fail closed when generic Linux capability reporting is insufficient.

## WDS
There is no reliable, portable generic test that proves interoperable WDS four-address operation across both ends of a wireless link. The helper therefore refuses WDS unless a board/driver profile has been validated and the administrator creates:

    /etc/simax-quicksetup/capabilities/wds

A future profile should record board name, OpenWrt release, driver/mac80211 version, radio/PHY, peer chipset, supported WDS roles, encryption, and test evidence. Do not create the marker merely because the radio advertises AP mode.

## Mesh
Mesh is enabled only when iw advertises 802.11s mesh point support and a mesh-capable wpad package is installed. This is a prerequisite check, not proof of multi-vendor peer interoperability.

## AP
AP mode requires configured radios. Per-radio channel and regulatory constraints must be tested before enabling fixed channel values on multi-radio boards.
