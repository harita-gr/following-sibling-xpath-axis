export const config = {
  runner: "local",
  specs: ["./test/specs/**/*.js"],
  exclude: [],
  maxInstances: 10,
  user: process.env.LT_USERNAME,
  key: process.env.LT_ACCESS_KEY,
  logFile: "./logDir/api.log",
  product: "appAutomation",
  services: [
    [
      "lambdatest",
      {
        tunnel: true,
      },
    ],
  ],

  capabilities: [
    {
      browserName: "Chrome",
      browserVersion: "dev",
      "LT:Options": {
        username: process.env.LT_USERNAME,
        accessKey: process.env.LT_ACCESS_KEY,
        platformName: "Windows 10",
        project: "Following Sibling XPath Axis Demo",
        build: "Build 1",
        name: "Pagniation Test",
        w3c: true,
        plugin: "node_js-webdriverio",
      },
    },
  ],

  logLevel: "info",

  bail: 0,

  waitforTimeout: 10000,

  connectionRetryTimeout: 120000,

  connectionRetryCount: 3,

  framework: "mocha",

  reporters: ["spec"],

  mochaOpts: {
    ui: "bdd",
    timeout: 60000,
  },
};
