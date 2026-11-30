# Tecsmart Quick Setup — original extraction

The original Tecsmart Quick Setup source snapshot is being staged here after extraction from the SIMAX1800T firmware.

Source firmware SHA-256: `4c2bd38cb8bf1449a1e8c65989a7346e439dea01688179c4bdb16386b80978ce`
Extraction workflow: https://github.com/omar79000/omar-open-wrt/actions/runs/46495442626

The extracted files include the LuCI view, active shell backend, saved backend copy, LuCI menu, rpcd ACL, and package file list. The active backend passes `sh -n`; the saved `.save` copy fails syntax validation and is preserved unchanged.

This is an original source snapshot, not yet a portable/installable OpenWrt package. AP mode disables/stops firewall, dnsmasq, and odhcpd and schedules reboot. Review dependencies, ACL privileges, target release, radio/driver capabilities, and network topology before deployment.
