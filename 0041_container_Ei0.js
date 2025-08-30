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