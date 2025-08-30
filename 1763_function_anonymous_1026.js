hK => {
  var JQ4 = hK && hK.__createBinding || (Object.create ? function (A, B, Q, Z = Q) {
    var G = Object.getOwnPropertyDescriptor(B, Q);
    if (!G || ("get" in G ? !B.__esModule : G.writable || G.configurable)) {
      G = {
        enumerable: true,
        get: function () {
          return B[Q];
        }
      };
    }
    Object.defineProperty(A, Z, G);
  } : function (A, B, Q, Z = Q) {
    A[Z] = B[Q];
  });
  var XQ4 = hK && hK.__setModuleDefault || (Object.create ? function (A, B) {
    Object.defineProperty(A, "default", {
      enumerable: true,
      value: B
    });
  } : function (A, B) {
    A.default = B;
  });
  var xiA = hK && hK.__importStar || function (A) {
    if (A && A.__esModule) {
      return A;
    }
    var B = {};
    if (A != null) {
      for (var Q in A) {
        if (Q !== "default" && Object.prototype.hasOwnProperty.call(A, Q)) {
          JQ4(B, A, Q);
        }
      }
    }
    XQ4(B, A);
    return B;
  };
  Object.defineProperty(hK, "__esModule", {
    value: true
  });
  hK.req = hK.json = hK.toBuffer = undefined;
  var FQ4 = xiA(X1("http"));
  var VQ4 = xiA(X1("https"));
  async function viA(A) {
    let B = 0;
    let Q = [];
    for await (let Z of A) {
      B += Z.length;
      Q.push(Z);
    }
    return Buffer.concat(Q, B);
  }
  hK.toBuffer = viA;
  async function KQ4(A) {
    let Q = (await viA(A)).toString("utf8");
    try {
      return JSON.parse(Q);
    } catch (Z) {
      let G = Z;
      G.message += ` (input: ${Q})`;
      throw G;
    }
  }
  hK.json = KQ4;
  function HQ4(A, B = {}) {
    let Z = ((typeof A === "string" ? A : A.href).startsWith("https:") ? VQ4 : FQ4).request(A, B);
    let G = new Promise((Y, I) => {
      Z.once("response", Y).once("error", I).end();
    });
    Z.then = G.then.bind(G);
    return Z;
  }
  hK.req = HQ4;
}