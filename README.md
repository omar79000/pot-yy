# Tecsmart Quick Setup — original extraction

The original Tecsmart Quick Setup source snapshot has been extracted from the SIMAX1800T firmware and is stored in [`original/TECSMART-QUICKSETUP-ORIGINAL-SOURCE-BUNDLE.tar.gz`](original/TECSMART-QUICKSETUP-ORIGINAL-SOURCE-BUNDLE.tar.gz).\n\nBundle SHA-256: `e38beffa64beb7d2e38bd914b8a20572548c38a2edf4f8c9b5cd85ac8fc93442`

Source firmware SHA-256: `4c2bd38cb8bf1449a1e8c65989a7346e439dea01688179c4bdb16386b80978ce`
Extraction workflow: https://github.com/omar79000/omar-open-wrt/actions/runs/46495442626

The extracted files include the LuCI view, active shell backend, saved backend copy, LuCI menu, rpcd ACL, and package file list. The active backend passes `sh -n`; the saved `.save` copy fails syntax validation and is preserved unchanged.

Phase 2 static audit: [`PORTING-AUDIT-PHASE2.md`](PORTING-AUDIT-PHASE2.md). The audit confirms the UI/backend 16-argument mapping and records behavioral details, risks, and outstanding compatibility evidence.\n\nThis is an original source snapshot, not yet a portable/installable OpenWrt package. AP mode disables/stops firewall, dnsmasq, and odhcpd and schedules reboot. Review dependencies, ACL privileges, target release, radio/driver capabilities, and network topology before deployment.
