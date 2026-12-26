/** What only the iPhone app needs. In app.json it would also change the runtime
 * version of the Android app, and phones that have it would get no more live
 * updates. Move it there with the next Android release. */
const forIPhone = (config) => ({
  ...config,
  ios: {
    ...config.ios,
    supportsTablet: false,
    buildNumber: "2",
    infoPlist: {
      ...config.ios.infoPlist,
      // Apple wants it because expo-file-system could read photos.
      NSPhotoLibraryUsageDescription:
        "OpenPanda does not open your photos. The part that saves your progress to a file could.",
    },
    config: { usesNonExemptEncryption: false },
  },
  // With `false` expo-audio removes the text that speech recognition needs.
  plugins: config.plugins.map((plugin) =>
    plugin[0] === "expo-audio"
      ? [
          plugin[0],
          { ...plugin[1], microphonePermission: config.ios.infoPlist.NSMicrophoneUsageDescription },
        ]
      : plugin,
  ),
});

module.exports = ({ config }) => (process.env.IPHONE ? forIPhone(config) : config);
