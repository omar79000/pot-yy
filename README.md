# Tecsmart Quick Setup — original extraction

The original Tecsmart Quick Setup source snapshot has been extracted from the SIMAX1800T firmware and is stored in [`original/TECSMART-QUICKSETUP-ORIGINAL-SOURCE-BUNDLE.tar.gz`](original/TECSMART-QUICKSETUP-ORIGINAL-SOURCE-BUNDLE.tar.gz).\n\nBundle SHA-256: `e38beffa64beb7d2e38bd914b8a20572548c38a2edf4f8c9b5cd85ac8fc93442`

Source firmware SHA-256: `4c2bd38cb8bf1449a1e8c65989a7346e439dea01688179c4bdb16386b80978ce`
Extraction workflow: https://github.com/omar79000/omar-open-wrt/actions/runs/46495442626

The extracted files include the LuCI view, active shell backend, saved backend copy, LuCI menu, rpcd ACL, and package file list. The active backend passes `sh -n`; the saved `.save` copy fails syntax validation and is preserved unchanged.

Phase 2 static audit: [`PORTING-AUDIT-PHASE2.md`](PORTING-AUDIT-PHASE2.md). The audit confirms the UI/backend 16-argument mapping and records behavioral details, risks, and outstanding compatibility evidence.\n\nThis is an original source snapshot, not yet a portable/installable OpenWrt package. AP mode disables/stops firewall, dnsmasq, and odhcpd and schedules reboot. Review dependencies, ACL privileges, target release, radio/driver capabilities, and network topology before deployment.

## Portable package draft

A separate package recipe is available in [`package/luci-app-tecsmart-quicksetup/`](package/luci-app-tecsmart-quicksetup/). See the [phase 2 porting audit](PORTING-AUDIT-PHASE2.md) for verified firmware metadata, dependencies, static checks, and remaining risks. The matching OpenWrt 25.12.4 ramips/mt7621 SDK build is being checked by [GitHub Actions](https://github.com/omar79000/pot-yy/actions/workflows/build-tecsmart-package.yml). The package is not considered ready until that build succeeds and a recoverable-device test is completed.

## New independent project: SIMAX Smart Quick Setup

Development branch: [feature/simax-smart-quicksetup](https://github.com/omar79000/pot-yy/tree/feature/simax-smart-quicksetup)

This is a new device-aware LuCI application, separate from the preserved Tecsmart extraction. It introduces guarded AP, Mesh, WDS and PPPoE paths with configuration backup and timed rollback. The firewall remains enabled and WAN is modified only when PPPoE is explicitly selected.

Current development package: [luci-app-simax-quicksetup](package/luci-app-simax-quicksetup/)

Status: early development / draft PR. VLAN is intentionally blocked pending validated DSA/swconfig profiles. WDS is fail-closed unless a validated board/driver profile is installed. No live-router tests or verified build artifact are available yet.

Draft pull request: https://github.com/omar79000/pot-yy/pull/1
