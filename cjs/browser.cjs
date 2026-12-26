var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  createShadowStorage: () => import_shadow2.createShadowStorage,
  default: () => stdin_default,
  disposeShadowStorage: () => import_shadow2.disposeShadowStorage,
  getBrowserStorage: () => import_shadow2.getBrowserStorage
});
module.exports = __toCommonJS(stdin_exports);
var import_shadow = require("./shadow.cjs");
var import_shadow2 = require("./shadow.cjs");
function BrowserStorage(kind = "localStorage") {
  return kind === null ? (0, import_shadow.createShadowStorage)() : (0, import_shadow.getBrowserStorage)(kind);
}
BrowserStorage.create = BrowserStorage;
var stdin_default = BrowserStorage;
