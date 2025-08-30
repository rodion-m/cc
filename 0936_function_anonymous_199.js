Yd0 => {
  Object.defineProperty(Yd0, "__esModule", {
    value: true
  });
  var IV1 = EA();
  var Ul1 = pY();
  var tzQ = l21();
  var ezQ = eD();
  var ADQ = lq();
  var El1 = [];
  function BDQ(A) {
    let B = {};
    A.forEach(Q => {
      let {
        name: Z
      } = Q;
      let G = B[Z];
      if (G && !G.isDefaultInstance && Q.isDefaultInstance) {
        return;
      }
      B[Z] = Q;
    });
    return Object.keys(B).map(Q => B[Q]);
  }
  function QDQ(A) {
    let B = A.defaultIntegrations || [];
    let Q = A.integrations;
    B.forEach(I => {
      I.isDefaultInstance = true;
    });
    let Z;
    if (Array.isArray(Q)) {
      Z = [...B, ...Q];
    } else if (typeof Q === "function") {
      Z = IV1.arrayify(Q(B));
    } else {
      Z = B;
    }
    let G = BDQ(Z);
    let Y = IDQ(G, I => I.name === "Debug");
    if (Y !== -1) {
      let [I] = G.splice(Y, 1);
      G.push(I);
    }
    return G;
  }
  function ZDQ(A, B) {
    let Q = {};
    B.forEach(Z => {
      if (Z) {
        Gd0(A, Z, Q);
      }
    });
    return Q;
  }
  function GDQ(A, B) {
    for (let Q of B) {
      if (Q && Q.afterAllSetup) {
        Q.afterAllSetup(A);
      }
    }
  }
  function Gd0(A, B, Q) {
    if (Q[B.name]) {
      if (Ul1.DEBUG_BUILD) {
        IV1.logger.log(`Integration skipped because it was already installed: ${B.name}`);
      }
      return;
    }
    Q[B.name] = B;
    if (El1.indexOf(B.name) === -1) {
      B.setupOnce(tzQ.addGlobalEventProcessor, ADQ.getCurrentHub);
      El1.push(B.name);
    }
    if (B.setup && typeof B.setup === "function") {
      B.setup(A);
    }
    if (A.on && typeof B.preprocessEvent === "function") {
      let Z = B.preprocessEvent.bind(B);
      A.on("preprocessEvent", (G, Y) => Z(G, Y, A));
    }
    if (A.addEventProcessor && typeof B.processEvent === "function") {
      let Z = B.processEvent.bind(B);
      let G = Object.assign((Y, I) => Z(Y, I, A), {
        id: B.name
      });
      A.addEventProcessor(G);
    }
    if (Ul1.DEBUG_BUILD) {
      IV1.logger.log(`Integration installed: ${B.name}`);
    }
  }
  function YDQ(A) {
    let B = ezQ.getClient();
    if (!B || !B.addIntegration) {
      if (Ul1.DEBUG_BUILD) {
        IV1.logger.warn(`Cannot add integration "${A.name}" because no SDK Client is available.`);
      }
      return;
    }
    B.addIntegration(A);
  }
  function IDQ(A, B) {
    for (let Q = 0; Q < A.length; Q++) {
      if (B(A[Q]) === true) {
        return Q;
      }
    }
    return -1;
  }
  function WDQ(A, B) {
    return Object.assign(function Q(...Z) {
      return B(...Z);
    }, {
      id: A
    });
  }
  function JDQ(A) {
    return A;
  }
  Yd0.addIntegration = YDQ;
  Yd0.afterSetupIntegrations = GDQ;
  Yd0.convertIntegrationFnToClass = WDQ;
  Yd0.defineIntegration = JDQ;
  Yd0.getIntegrationsToSetup = QDQ;
  Yd0.installedIntegrations = El1;
  Yd0.setupIntegration = Gd0;
  Yd0.setupIntegrations = ZDQ;
}