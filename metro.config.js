const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Disable bridgeless mode
config.resolver.unstable_enablePackageExports = false;

module.exports = config;