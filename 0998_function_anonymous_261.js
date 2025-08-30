(Ji0, UB1) => {
  Object.defineProperty(Ji0, "__esModule", {
    value: true
  });
  var Wi0 = j9();
  var rl = EA();
  function mMQ() {
    let A = Wi0.getMainCarrier();
    if (!A.__SENTRY__) {
      return;
    }
    let B = {
      mongodb() {
        return new (rl.dynamicRequire(UB1, "./node/integrations/mongo").Mongo)();
      },
      mongoose() {
        return new (rl.dynamicRequire(UB1, "./node/integrations/mongo").Mongo)();
      },
      mysql() {
        return new (rl.dynamicRequire(UB1, "./node/integrations/mysql").Mysql)();
      },
      pg() {
        return new (rl.dynamicRequire(UB1, "./node/integrations/postgres").Postgres)();
      }
    };
    let Q = Object.keys(B).filter(Z => !!rl.loadModule(Z)).map(Z => {
      try {
        return B[Z]();
      } catch (G) {
        return;
      }
    }).filter(Z => Z);
    if (Q.length > 0) {
      A.__SENTRY__.integrations = [...(A.__SENTRY__.integrations || []), ...Q];
    }
  }
  function dMQ() {
    Wi0.addTracingExtensions();
    if (rl.isNodeEnv()) {
      mMQ();
    }
  }
  Ji0.addExtensionMethods = dMQ;
}