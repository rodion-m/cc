Dg0 => {
  Object.defineProperty(Dg0, "__esModule", {
    value: true
  });
  var dZQ = wc1();
  var zg0 = bX();
  function cZQ() {
    return typeof window !== "undefined" && (!dZQ.isNodeEnv() || lZQ());
  }
  function lZQ() {
    return zg0.GLOBAL_OBJ.process !== undefined && zg0.GLOBAL_OBJ.process.type === "renderer";
  }
  Dg0.isBrowser = cZQ;
}