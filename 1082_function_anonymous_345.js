ze0 => {
  Object.defineProperty(ze0, "__esModule", {
    value: true
  });
  ze0.observable = undefined;
  ze0.observable = function () {
    return typeof Symbol === "function" && Symbol.observable || "@@observable";
  }();
}