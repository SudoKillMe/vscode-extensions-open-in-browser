import { open, defaultBrowser, standardizedBrowserName, browserItems } from './util';
import * as vscode from 'vscode';

function selectedFilePath(resource?: vscode.Uri): string | undefined {
  const uri = resource || vscode.window.activeTextEditor?.document.uri;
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
export const openDefault = (resource?: vscode.Uri): void => {
  const filePath = selectedFilePath(resource);
  if (!filePath) {
    return;
  }
  const browser = standardizedBrowserName(defaultBrowser());
  open(filePath, browser);
};

/** 
 * open specify browser
 */
export const openBySpecify = (resource?: vscode.Uri): void => {
  const filePath = selectedFilePath(resource);
  if (!filePath) {
    return;
  }
  vscode.window.showQuickPick(
    browserItems()
  ).then(item => {
    if (!item) {
      return;
    }
    open(filePath, item.standardName);
  });
};
