// semantic-release's own default plugins, with one change: it no longer
// publishes bunto to npm. It decides the version, tags it and writes the
// GitHub release; .github/workflows/semantic-release.yml publishes what the
// rustify pipeline built and install-tested for that version (the platform
// builds, then bunto). Branches are semantic-release's default; the workflow
// releases from main only.
/**
 * @type {import('semantic-release').GlobalConfig}
 */
module.exports = {
  plugins: [
    "@semantic-release/commit-analyzer",
    "@semantic-release/release-notes-generator",
    [
      "@semantic-release/npm",
      {
        npmPublish: false,
      },
    ],
    "@semantic-release/github",
  ],
};
