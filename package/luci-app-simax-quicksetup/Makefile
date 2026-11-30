include $(TOPDIR)/rules.mk
PKG_NAME:=luci-app-simax-quicksetup
PKG_VERSION:=0.1.0
PKG_RELEASE:=1
PKGARCH:=all
include $(INCLUDE_DIR)/package.mk
define Package/luci-app-simax-quicksetup
  SECTION:=luci
  CATEGORY:=LuCI
  SUBMENU:=3. Applications
  TITLE:=SIMAX Smart Quick Setup
  DEPENDS:=+luci-base +rpcd +rpcd-mod-file +iw +iwinfo +ppp +ppp-mod-pppoe +luci-proto-ppp
  PKGARCH:=all
endef
define Package/luci-app-simax-quicksetup/description
 Device-aware OpenWrt setup assistant with timed rollback for AP, Mesh, WDS and PPPoE.
endef
define Build/Compile
endef
define Package/luci-app-simax-quicksetup/install
	$(INSTALL_DIR) $(1)/usr/sbin
	$(INSTALL_BIN) ./files/usr/sbin/simax-quicksetup $(1)/usr/sbin/simax-quicksetup
	$(INSTALL_DIR) $(1)/etc/init.d
	$(INSTALL_BIN) ./files/etc/init.d/simax-quicksetup-rollback $(1)/etc/init.d/simax-quicksetup-rollback
	$(INSTALL_DIR) $(1)/etc/rc.d
	$(LN) ../init.d/simax-quicksetup-rollback $(1)/etc/rc.d/S01simax-quicksetup-rollback
	$(INSTALL_DIR) $(1)/usr/share/luci/menu.d
	$(INSTALL_DATA) ./files/usr/share/luci/menu.d/luci-app-simax-quicksetup.json $(1)/usr/share/luci/menu.d/
	$(INSTALL_DIR) $(1)/usr/share/rpcd/acl.d
	$(INSTALL_DATA) ./files/usr/share/rpcd/acl.d/luci-app-simax-quicksetup.json $(1)/usr/share/rpcd/acl.d/
	$(INSTALL_DIR) $(1)/www/luci-static/resources/view/simax-quicksetup
	$(INSTALL_DATA) ./files/www/luci-static/resources/view/simax-quicksetup/main.js $(1)/www/luci-static/resources/view/simax-quicksetup/
endef
$(eval $(call BuildPackage,luci-app-simax-quicksetup))
