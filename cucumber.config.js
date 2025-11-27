
module.exports = {
  default: {
    requireModule: [
      'ts-node/register'
    ],
    require: [
      'src/step-definitions/hooks.ts',
      'src/step-definitions/login.steps.ts'
    ],
    format: [
      'progress-bar',
      'json:reports/cucumber_report.json',
      'html:reports/cucumber_report.html'
    ],
    formatOptions: {
      snippetInterface: 'async-await'
    },
    publishQuiet: true
  }
};

