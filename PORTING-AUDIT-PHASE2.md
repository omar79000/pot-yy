# Tecsmart Quick Setup — Phase 2 porting audit

Date: 2026-11-30

## Scope and source integrity

This audit reviews the extracted original files under `original/`. The extracted firmware files are preserved unchanged. The active backend is `usr/sbin/tecsmart-quicksetup-apply`; the separate `.save` copy is not treated as executable source because its shell syntax check fails.

Source firmware SHA-256:
`4c2bd38cb8bf1449a1e8c65989a7346e439dea01688179c4bdb16386b80978ce`

## Static checks completed

- Active backend: `sh -n` passes.
- LuCI JavaScript: `node --check` passes.
- UI-to-backend argument mapping: both UI return arrays contain 16 positional arguments, matching the backend's 16 positional parameters.
- The UI and backend both use `PA` as the default country.
- The UI exposes AP, Mesh, WDS, and PPPoE modes; VLAN is an optional AP-side setting, while Mesh/WDS interfaces are deliberately attached to `lan` by the backend.
- The saved `.save` backend copy fails `sh -n` at line 32 and is preserved unchanged.

These are static checks only. No router execution or firmware build has been performed.

## Behavioral map

### AP / Mesh / WDS shared preparation

The backend:
1. Disables and stops `firewall`, `dnsmasq`, and `odhcpd` only when each service is reported enabled.
2. Deletes `network.wan` and `network.wan6`, removes selected IPv6/DHCP settings, and configures a static LAN address.
3. Sets the system hostname from the SSID after sanitizing it.
4. Optionally changes the root password.
5. Removes prior Tecsmart VLAN sections, then optionally creates an 802.1Q device and bridge.
6. Enables all detected radios, applies the selected country, and sets channels when not `auto`.
7. Converts every existing wireless `wifi-iface` except `qs_mesh` and `qs_wds` into an AP interface, assigns the selected LAN/VLAN network, changes its SSID by radio band, and enables client isolation.
8. Commits UCI, reloads services/Wi-Fi, and schedules a reboot after five seconds.

### Mesh

Creates `wireless.qs_mesh` on the first radio detected as 5 GHz (falling back to the first radio if no 5 GHz band is identified). It uses SAE when a key is supplied and open mesh otherwise. Driver and radio support are not verified.

### WDS

Creates `wireless.qs_wds` on the same radio-selection logic, with AP or STA mode, `wds=1`, and WPA2-PSK when a key is supplied. Compatibility depends on the radio, driver, hostapd/wpad build, and peer configuration.

### PPPoE

Writes `network.wan.proto=pppoe` and the supplied username/password, optionally changes the root password, commits, reloads network, and schedules reboot. It assumes a suitable existing WAN device/topology; the script does not discover or configure the WAN physical device.

## Porting blockers and risks

1. **Package dependency metadata is not yet verified.** The extracted `*.list` file is only a file list; it is not an APK control record and does not prove dependencies or package versions.
2. **The firmware package database and release metadata are being collected separately.** The original curated artifact did not include the complete installed-package database, so a reliable dependency manifest cannot yet be derived from it.
3. **Broad wireless rewrite:** AP preparation changes every existing `wifi-iface` except the two Tecsmart-created sections. This can overwrite pre-existing station, guest, backhaul, or custom wireless roles.
4. **No rollback/backup:** configuration changes are committed before reboot; there is no automatic backup or rollback path.
5. **Weak input validation:** IPv4 validation checks the textual shape but does not bound each octet to 0–255. The backend also trusts country/channel/SSID values beyond the UI's HTML choices. Backend-side validation should be strengthened before distributing a package.
6. **Service behavior is conditional:** AP mode disables/stops firewall, dnsmasq, and odhcpd only if `/etc/init.d/<service> enabled` succeeds. Existing runtime states and target init-script behavior need testing.
7. **Network-schema compatibility is unproven:** VLAN device syntax, bridge membership, static LAN address syntax, and wireless network references must be checked against the exact target OpenWrt release and netifd version.
8. **Radio assumptions:** Mesh/WDS select one 5 GHz radio by the `band` UCI option and otherwise fall back to the first radio. No capability check confirms mesh, SAE, or WDS support.
9. **Privileged RPC surface:** the ACL grants write access to multiple UCI namespaces and execution of the backend. It must remain narrowly scoped and be reviewed against the target rpcd ACL semantics.
10. **No device validation:** no live router was modified or tested during this audit.

## Next evidence required

The source extraction workflow has been extended to collect, when present:
- APK installed database(s)
- opkg status database
- APK world file
- OpenWrt release metadata
- APK package manifests

After that workflow completes, use the actual installed-package records to derive dependencies and versions. Then create a separate port under `package/` without changing `original/`, build it against the matching OpenWrt SDK/ImageBuilder environment, and test on a recoverable test device before claiming readiness.

## Current status

**Original extraction: complete. Static source audit: in progress. Portable package: not yet created. Build: not run. Device test: not run.**
