# Tecsmart Quick Setup — Phase 2 porting audit

Date: 2026-11-30

## Source identity and exact firmware environment

The extraction workflow completed successfully on run [46496491204](https://github.com/omar79000/omar-open-wrt/actions/runs/46496491204), producing artifact `TECSMART-QUICKSETUP-ORIGINAL-SOURCES` (artifact ID `15413304218`).

Extracted firmware metadata identifies the actual source system as:

- OpenWrt `25.12.4` (not 25.12.5)
- Target `ramips/mt7621`
- Architecture `mipsel_24kc`
- Kernel `6.12.87`
- Revision `r32933-4ccb782af7`

Source firmware SHA-256:
`4c2bd38cb8bf1449a1e8c65989a7346e439dea01688179c4bdb16386b80978ce`

The original extracted files under `original/` remain preserved. The active backend is `usr/sbin/tecsmart-quicksetup-apply`; the separate `.save` copy fails shell syntax validation and is not installed by the new package recipe.

## Verified original package metadata

The firmware's own APK installed database contains this exact package stanza:

- Package: `luci-app-tecsmart-quicksetup`
- Version: `1.0.0-r1`
- Architecture: `noarch`
- Declared dependencies: `libc luci-base rpcd rpcd-mod-file`
- Description: `Tecsmart Quick Setup`

The portable recipe declares `+luci-base +rpcd +rpcd-mod-file`; `libc` is an implicit base-system dependency. This is now evidence-based rather than inferred from the file list.

## Static checks completed

- Active backend: `sh -n` passes.
- LuCI JavaScript: `node --check` passes.
- UI-to-backend argument mapping: both UI return arrays contain 16 positional arguments, matching the backend's 16 positional parameters.
- UI and backend default country: `PA`.
- UI modes: AP, Mesh, WDS, PPPoE.
- VLAN is optional and exposed in AP-family UI; Mesh and WDS interfaces are explicitly assigned to `lan` by the backend.
- Saved `.save` backend copy fails `sh -n` at line 32 and remains preserved only in the original source archive.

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

## Porting risks retained from the original

1. **Broad wireless rewrite:** AP preparation changes every existing `wifi-iface` except the two Tecsmart-created sections. This can overwrite pre-existing station, guest, backhaul, or custom wireless roles.
2. **No rollback/backup:** configuration changes are committed before reboot; there is no automatic backup or rollback path.
3. **Weak input validation:** IPv4 validation checks textual shape but does not bound each octet to 0–255. The backend also trusts country/channel/SSID values beyond the UI's HTML choices. Backend-side validation should be strengthened before broad distribution.
4. **Service behavior is conditional:** AP mode disables/stops firewall, dnsmasq, and odhcpd only if the corresponding init script reports enabled.
5. **Network-schema compatibility:** VLAN device syntax, bridge membership, static LAN address syntax, and wireless network references still require target runtime testing.
6. **Radio assumptions:** Mesh/WDS select one 5 GHz radio by the `band` UCI option and otherwise fall back to the first radio. No capability check confirms mesh, SAE, or WDS support.
7. **Privileged RPC surface:** the ACL grants write access to network, wireless, DHCP, firewall and system UCI namespaces and permits execution of the backend. This is part of the original behavior and needs security review.
8. **No device validation:** no live router was modified or tested during this audit.

## Portable package work created

A separate package draft now exists at `package/luci-app-tecsmart-quicksetup/`:

- `Makefile`: version 1.0.0, architecture-independent, dependencies derived from APK metadata.
- `payload.tar.gz`: byte-for-byte active backend, LuCI view, menu JSON and rpcd ACL.
- `README.md`: provenance, build instructions, and risk notes.

The invalid `.save` backend is deliberately excluded from the installable payload but remains in the original archive. No functional changes have been made to the four runtime files.

A GitHub Actions workflow was added at `.github/workflows/build-tecsmart-package.yml`. It downloads the official OpenWrt 25.12.4 ramips/mt7621 SDK, verifies its published SHA-256, prepares the LuCI feed, builds the package and uploads the resulting IPK if successful.

## Validation status

- Original extraction: complete.
- Firmware package metadata: extracted and parsed.
- Original source syntax and UI/backend argument mapping: passed.
- Portable package recipe and payload: committed.
- SDK package build: workflow launched; final result pending.
- Installation/device behavior: not tested.
- Compatibility beyond the original OpenWrt 25.12.4 ramips/mt7621 environment: not established.
