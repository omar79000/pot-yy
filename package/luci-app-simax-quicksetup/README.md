# SIMAX Smart Quick Setup

Independent LuCI application for OpenWrt. It is not a rename or direct copy of the Tecsmart runtime.

## Modes in the initial implementation
- Access Point (AP)
- 802.11s Mesh
- WDS (AP or station role)
- PPPoE WAN

## Safety model
- Does not stop or disable firewall, dnsmasq, or odhcpd.
- Does not change WAN unless PPPoE is explicitly selected.
- Keeps unrelated Wi-Fi interfaces and UCI sections.
- Backs up network, wireless, DHCP, firewall, and system configuration.
- Starts a 120-second rollback watchdog before reloading network services.
- Offers explicit confirmation and manual rollback.
- Restores an unconfirmed backup early on the next boot.
- Does not reboot the router.
- VLAN is rejected intentionally until safe DSA/swconfig detection and implementation exists.

## Compatibility
The helper reads the local board name and configured radios. Mesh is refused unless the local wireless capabilities advertise mesh point support. AP and WDS still require driver/hostapd validation; AP support alone does not prove interoperable four-address WDS support. Package architecture is independent, but runtime dependencies and radio features are not universal.

## Important limitations of 0.1.0
- AP creates separate simax_ap interfaces and changes LAN IPv4 address.
- Mesh uses the last configured radio and WPA3-SAE; band, channel plan, and peer topology need per-device validation.
- WDS creates an interface on the last configured radio; peer interoperability is not proven.
- PPPoE changes the existing network.wan protocol and credentials only when explicitly selected.
- VLAN is not active yet.
- A rollback timer is a recovery aid, not a substitute for a wired recovery path.

Do not deploy to production before testing the exact board, radio driver, OpenWrt release, and topology.
