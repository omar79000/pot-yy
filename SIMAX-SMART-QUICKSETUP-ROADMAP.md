# SIMAX Smart Quick Setup — development status

## Selected scope
All four setup families (AP, 802.11s Mesh, WDS, PPPoE), with automatic local capability discovery and conservative behavior.

## Initial implementation (0.1.0)
- Independent LuCI package scaffold.
- Local board/radio discovery.
- AP interface creation without deleting unrelated wireless sections.
- Guarded 802.11s mesh mode.
- Guarded WDS AP/station configuration.
- Explicit PPPoE mode only.
- UCI backup, 120-second rollback watchdog, confirm/manual rollback, and boot-time recovery.
- Firewall and DHCP services are not disabled.
- VLAN is blocked intentionally pending safe DSA/swconfig support.

## Validation still required
- Build on OpenWrt 25.12.5 ramips/mt7621 SDK.
- Shell, JavaScript, and JSON static checks.
- Install/uninstall test in a disposable image.
- AP, Mesh, WDS and PPPoE tests for each driver family.
- Verify rollback after management-link loss and power interruption.
- Add VLAN only after DSA/swconfig topology detection.
- Expand target matrix after SDK availability is verified.

A successful package build does not establish radio interoperability or field safety. No live router has been changed by this repository work.
