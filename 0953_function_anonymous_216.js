Qc0 => {
  Object.defineProperty(Qc0, "__esModule", {
    value: true
  });
  var kl1 = EA();
  var Ac0 = new Map();
  var ed0 = new Set();
  function VUQ(A) {
    if (!kl1.GLOBAL_OBJ._sentryModuleMetadata) {
      return;
    }
    for (let B of Object.keys(kl1.GLOBAL_OBJ._sentryModuleMetadata)) {
      let Q = kl1.GLOBAL_OBJ._sentryModuleMetadata[B];
      if (ed0.has(B)) {
        continue;
      }
      ed0.add(B);
      let Z = A(B);
      for (let G of Z.reverse()) {
        if (G.filename) {
          Ac0.set(G.filename, Q);
          break;
        }
      }
    }
  }
  function Bc0(A, B) {
    VUQ(A);
    return Ac0.get(B);
  }
  function KUQ(A, B) {
    try {
      B.exception.values.forEach(Q => {
        if (!Q.stacktrace) {
          return;
        }
        for (let Z of Q.stacktrace.frames || []) {
          if (!Z.filename) {
            continue;
          }
          let G = Bc0(A, Z.filename);
          if (G) {
            Z.module_metadata = G;
          }
        }
      });
    } catch (Q) {}
  }
  function HUQ(A) {
    try {
      A.exception.values.forEach(B => {
        if (!B.stacktrace) {
          return;
        }
        for (let Q of B.stacktrace.frames || []) {
          delete Q.module_metadata;
        }
      });
    } catch (B) {}
  }
  Qc0.addMetadataToStackFrames = KUQ;
  Qc0.getMetadataForUrl = Bc0;
  Qc0.stripMetadataFromStackFrames = HUQ;
}