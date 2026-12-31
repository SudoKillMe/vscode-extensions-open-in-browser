const assert = require('assert');
const { load } = require('./helpers');

module.exports = async () => {
  const messages = [];
  const window = {
    showErrorMessage: message => messages.push(message),
    showQuickPick: () => assert.fail('Unexpected browser picker')
  };
  const index = load('index', {
    vscode: { window },
    './util': {
      browserItems: () => [],
      defaultBrowser: () => '',
      standardizedBrowserName: name => name,
      open: () => assert.fail('Unexpected browser launch')
    }
  });
  for (const command of [index.openDefault, index.openBySpecify]) {
    window.activeTextEditor = undefined;
    command();
    window.activeTextEditor = { document: { isUntitled: true, uri: { scheme: 'untitled', fsPath: 'Untitled-1' } } };
    command();
    window.activeTextEditor = { document: { uri: { scheme: 'file', fsPath: '/tmp/active.html' } } };
    command({ scheme: 'git', fsPath: '/tmp/virtual.html' });
    assert.deepStrictEqual(messages.splice(0), Array(3).fill('Open in Browser: Select a saved file on disk.'));
  }
};
