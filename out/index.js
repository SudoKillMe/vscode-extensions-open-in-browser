"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.openBySpecify = exports.openDefault = void 0;
const util_1 = require("./util");
const vscode = require("vscode");
function selectedFilePath(resource) {
    var _a;
    const uri = resource || ((_a = vscode.window.activeTextEditor) === null || _a === void 0 ? void 0 : _a.document.uri);
    if (!uri || uri.scheme !== 'file' || !uri.fsPath) {
        vscode.window.showErrorMessage('Open in Browser: Select a saved file on disk.');
        return;
    }
    return uri.fsPath;
}
/**
 * open default browser
 * if you have specified browser in configuration file,
 * the browser you specified will work.
 * else the system default browser will work.
 */
const openDefault = (resource) => {
    const filePath = selectedFilePath(resource);
    if (!filePath) {
        return;
    }
    const browser = (0, util_1.standardizedBrowserName)((0, util_1.defaultBrowser)());
    (0, util_1.open)(filePath, browser);
};
exports.openDefault = openDefault;
/**
 * open specify browser
 */
const openBySpecify = (resource) => {
    const filePath = selectedFilePath(resource);
    if (!filePath) {
        return;
    }
    vscode.window.showQuickPick((0, util_1.browserItems)()).then(item => {
        if (!item) {
            return;
        }
        (0, util_1.open)(filePath, item.standardName);
    });
};
exports.openBySpecify = openBySpecify;
//# sourceMappingURL=index.js.map