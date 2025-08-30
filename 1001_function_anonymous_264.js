$i0 => {
  Object.defineProperty($i0, "__esModule", {
    value: true
  });
  var bOQ = X1("os");
  var fOQ = X1("util");
  var Ui0 = j9();
  class Ei0 extends Ui0.ServerRuntimeClient {
    constructor(A) {
      Ui0.applySdkMetadata(A, "node");
      A.transportOptions = {
        textEncoder: new fOQ.TextEncoder(),
        ...A.transportOptions
      };
      let B = {
        ...A,
        platform: "node",
        runtime: {
          name: "node",
          version: global.process.version
        },
        serverName: A.serverName || global.process.env.SENTRY_NAME || bOQ.hostname()
      };
      super(B);
    }
  }
  $i0.NodeClient = Ei0;
}