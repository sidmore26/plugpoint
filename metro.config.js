const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Disable bridgeless mode
config.resolver.unstable_enablePackageExports = false;
config.server = {
  ...config.server,
  experimentalImportBundleSupport: false,
};

module.exports = config;