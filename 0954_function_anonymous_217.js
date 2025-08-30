Jc0 => {
  Object.defineProperty(Jc0, "__esModule", {
    value: true
  });
  var UUQ = EA();
  var Yc0 = JR();
  var Gc0 = Zc0();
  var Ic0 = "ModuleMetadata";
  var EUQ = () => {
    return {
      name: Ic0,
      setupOnce() {},
      setup(A) {
        if (typeof A.on !== "function") {
          return;
        }
        A.on("beforeEnvelope", B => {
          UUQ.forEachEnvelopeItem(B, (Q, Z) => {
            if (Z === "event") {
              let G = Array.isArray(Q) ? Q[1] : undefined;
              if (G) {
                Gc0.stripMetadataFromStackFrames(G);
                Q[1] = G;
              }
            }
          });
        });
      },
      processEvent(A, B, Q) {
        let Z = Q.getOptions().stackParser;
        Gc0.addMetadataToStackFrames(Z, A);
        return A;
      }
    };
  };
  var Wc0 = Yc0.defineIntegration(EUQ);
  var $UQ = Yc0.convertIntegrationFnToClass(Ic0, Wc0);
  Jc0.ModuleMetadata = $UQ;
  Jc0.moduleMetadataIntegration = Wc0;
}