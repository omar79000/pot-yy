include $(TOPDIR)/rules.mk

PKG_NAME:=luci-app-tecsmart-quicksetup
PKG_VERSION:=1.0.0
PKG_RELEASE:=1
PKGARCH:=all

include $(INCLUDE_DIR)/package.mk

define Package/luci-app-tecsmart-quicksetup
  SECTION:=luci
  CATEGORY:=LuCI
  SUBMENU:=3. Applications
  TITLE:=Tecsmart Quick Setup
  DEPENDS:=+luci-base +rpcd +rpcd-mod-file
  PKGARCH:=all
endef

define Package/luci-app-tecsmart-quicksetup/description
 Original Tecsmart Quick Setup LuCI application extracted from SIMAX1800T
 firmware. The runtime payload is preserved without functional rewrites.
endef

define Build/Prepare
	mkdir -p $(PKG_BUILD_DIR)
	$(TAR) -xzf $(TOPDIR)/package/luci-app-tecsmart-quicksetup/payload.tar.gz -C $(PKG_BUILD_DIR)
endef

define Build/Compile
endef

define Package/luci-app-tecsmart-quicksetup/install
	$(INSTALL_DIR) $(1)/usr/sbin
	$(INSTALL_BIN) $(PKG_BUILD_DIR)/usr/sbin/tecsmart-quicksetup-apply $(1)/usr/sbin/

	$(INSTALL_DIR) $(1)/usr/share/luci/menu.d
	$(INSTALL_DATA) $(PKG_BUILD_DIR)/usr/share/luci/menu.d/luci-app-tecsmart-quicksetup.json $(1)/usr/share/luci/menu.d/

	$(INSTALL_DIR) $(1)/usr/share/rpcd/acl.d
	$(INSTALL_DATA) $(PKG_BUILD_DIR)/usr/share/rpcd/acl.d/luci-app-tecsmart-quicksetup.json $(1)/usr/share/rpcd/acl.d/

	$(INSTALL_DIR) $(1)/www/luci-static/resources/view/tecsmart-quicksetup
	$(INSTALL_DATA) $(PKG_BUILD_DIR)/www/luci-static/resources/view/tecsmart-quicksetup/main.js $(1)/www/luci-static/resources/view/tecsmart-quicksetup/
endef

$(eval $(call BuildPackage,luci-app-tecsmart-quicksetup))
