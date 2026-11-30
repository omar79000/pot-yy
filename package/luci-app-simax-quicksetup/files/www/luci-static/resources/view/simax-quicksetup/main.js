'use strict';
'require view';
'require ui';
'require fs';

return view.extend({
	load: function() {
		return fs.exec('/usr/sbin/simax-quicksetup', [ 'detect' ]);
	},

	render: function(result) {
		var info = {};
		try { info = JSON.parse(result.stdout || '{}'); } catch (e) {}
		var token = null;

		function field(label, id, type, value) {
			return E('div', { 'class': 'cbi-value', 'data-field': id }, [
				E('label', { 'class': 'cbi-value-title', 'for': id }, label),
				E('div', { 'class': 'cbi-value-field' },
					E('input', { 'id': id, 'type': type || 'text', 'class': 'form-control', 'value': value || '' }))
			]);
		}

		var mode = E('select', { 'id': 'sq-mode', 'class': 'form-control' }, [
			E('option', { 'value': 'ap' }, _('Access Point')),
			E('option', { 'value': 'mesh' }, _('Mesh (802.11s)')),
			E('option', { 'value': 'wds' }, _('WDS')),
			E('option', { 'value': 'pppoe' }, _('PPPoE WAN'))
		]);
		var role = E('select', { 'id': 'sq-role', 'class': 'form-control' }, [
			E('option', { 'value': 'ap' }, _('WDS Access Point')),
			E('option', { 'value': 'sta' }, _('WDS Station'))
		]);
		var roleWrap = E('div', { 'class': 'cbi-value', 'id': 'sq-role-wrap' }, [
			E('label', { 'class': 'cbi-value-title', 'for': 'sq-role' }, _('WDS role')),
			E('div', { 'class': 'cbi-value-field' }, role)
		]);
		var form = E('div', { 'class': 'cbi-section' }, [
			E('div', { 'class': 'alert-message warning' },
				_('A 120-second rollback is created before applying. Keep a wired recovery path. DHCP on the LAN is disabled only for AP/Mesh/WDS; the firewall is not stopped.')),
			E('div', { 'class': 'cbi-value' }, [
				E('label', { 'class': 'cbi-value-title', 'for': 'sq-mode' }, _('Setup mode')),
				E('div', { 'class': 'cbi-value-field' }, mode)
			]),
			roleWrap,
			field(_('LAN IPv4 address'), 'sq-ip', 'text', '192.168.1.2'),
			field(_('Wi-Fi SSID / Mesh ID'), 'sq-ssid', 'text', ''),
			field(_('Wi-Fi password (8+ characters)'), 'sq-key', 'password', ''),
			field(_('Regulatory country (2-letter code)'), 'sq-country', 'text', ''),
			field(_('Channel (auto recommended)'), 'sq-channel', 'text', 'auto'),
			field(_('VLAN ID (not yet enabled)'), 'sq-vlan', 'text', ''),
			field(_('PPPoE username'), 'sq-user', 'text', ''),
			field(_('PPPoE password'), 'sq-pass', 'password', '')
		]);

		function setVisible(id, visible) {
			var el = document.querySelector('[data-field="' + id + '"]');
			if (el) el.style.display = visible ? '' : 'none';
		}
		function updateVisibility() {
			var ppp = mode.value === 'pppoe';
			var wds = mode.value === 'wds';
			['sq-ip','sq-ssid','sq-key','sq-country','sq-channel','sq-vlan'].forEach(function(id) { setVisible(id, !ppp); });
			['sq-user','sq-pass'].forEach(function(id) { setVisible(id, ppp); });
			roleWrap.style.display = wds ? '' : 'none';
		}
		mode.addEventListener('change', updateVisibility);
		updateVisibility();

		var applyButton = E('button', { 'class': 'btn cbi-button cbi-button-action' }, _('Apply configuration'));
		applyButton.addEventListener('click', function() {
			var selected = mode.value;
			if (!confirm(_('Apply this configuration? A backup and timed rollback will be created.'))) return;
			var args = [ 'apply', selected,
				document.getElementById('sq-ip').value,
				document.getElementById('sq-ssid').value,
				document.getElementById('sq-key').value,
				document.getElementById('sq-country').value.toUpperCase(),
				document.getElementById('sq-channel').value || 'auto',
				role.value,
				document.getElementById('sq-user').value,
				document.getElementById('sq-pass').value,
				document.getElementById('sq-vlan').value
			];
			ui.showModal(_('Applying configuration'), [
				E('p', {}, _('Creating a backup and applying the selected mode…')),
				E('p', { 'class': 'spinning' }, _('Please wait'))
			]);
			fs.exec('/usr/sbin/simax-quicksetup', args).then(function(res) {
				var out = (res.stdout || '') + (res.stderr || '');
				var match = out.match(/PENDING_TOKEN=([a-f0-9]+)/);
				if (match) token = match[1];
				if (!token) {
					ui.showModal(_('Configuration not applied'), [
						E('pre', {}, out || _('No confirmation token returned.')),
						E('button', { 'class': 'btn', 'click': ui.hideModal }, _('Close'))
					]);
					return;
				}
				ui.showModal(_('Configuration submitted'), [
					E('p', {}, out),
					E('p', {}, _('Reconnect if the LAN address changed. Confirm within 120 seconds or the previous configuration will be restored.')),
					E('div', { 'class': 'right' }, [
						E('button', { 'class': 'btn cbi-button-positive', 'click': function() {
							fs.exec('/usr/sbin/simax-quicksetup', [ 'confirm', token ]).then(function(r) {
								ui.hideModal();
								ui.addNotification(null, E('p', r.stdout || r.stderr || _('Confirmation requested')), 'info');
							});
						} }, _('Confirm configuration')),
						E('button', { 'class': 'btn cbi-button-negative', 'click': function() {
							fs.exec('/usr/sbin/simax-quicksetup', [ 'rollback' ]).then(function(r) {
								ui.hideModal();
								ui.addNotification(null, E('p', r.stdout || r.stderr || _('Rollback requested')), 'warning');
							});
						} }, _('Rollback now'))
					])
				]);
			}).catch(function(err) {
				ui.showModal(_('Configuration failed'), [
					E('p', {}, err.message || String(err)),
					E('button', { 'class': 'btn', 'click': ui.hideModal }, _('Close'))
				]);
			});
		});

		var radios = (info.radios || []).join(', ') || _('No configured radios detected');
		return E('div', { 'class': 'cbi-map' }, [
			E('h2', {}, _('SIMAX Smart Quick Setup')),
			E('p', {}, _('Device-aware setup assistant. Unsupported features must be refused instead of guessed.')),
			E('div', { 'class': 'alert-message info' }, [
				_('Board: ' + (info.board || 'unknown') + ' | Radios: ' + (info.radio_count || 0) + ' (' + radios + ') | Mesh: ' + (info.mesh_capable ? _('detected') : _('not detected')) + ' | WDS: ' + _('requires a validated driver profile'))
			]),
			form,
			E('div', { 'class': 'right' }, applyButton)
		]);
	},

	handleSaveApply: null,
	handleSave: null,
	handleReset: null
});
