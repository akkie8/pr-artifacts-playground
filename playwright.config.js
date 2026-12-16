export default {
  testDir: 'tests',
  use: { viewport: { width: 1440, height: 900 }, screenshot: 'only-on-failure' },
  reporter: [['list'], ['json', { outputFile: 'e2e.json' }]],
};
