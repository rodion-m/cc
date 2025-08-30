KwB => {
  Object.defineProperty(KwB, "__esModule", {
    value: true
  });
  KwB.makeClientConstructor = VwB;
  KwB.loadPackageDefinition = q55;
  var sG1 = Jw0();
  var E55 = {
    unary: sG1.Client.prototype.makeUnaryRequest,
    server_stream: sG1.Client.prototype.makeServerStreamRequest,
    client_stream: sG1.Client.prototype.makeClientStreamRequest,
    bidi: sG1.Client.prototype.makeBidiStreamRequest
  };
  function Fw0(A) {
    return ["__proto__", "prototype", "constructor"].includes(A);
  }
  function VwB(A, B, Q) {
    if (!Q) {
      Q = {};
    }
    class Z extends sG1.Client {}
    Object.keys(A).forEach(G => {
      if (Fw0(G)) {
        return;
      }
      let Y = A[G];
      let I;
      if (typeof G === "string" && G.charAt(0) === "$") {
        throw new Error("Method names cannot start with $");
      }
      if (Y.requestStream) {
        if (Y.responseStream) {
          I = "bidi";
        } else {
          I = "client_stream";
        }
      } else if (Y.responseStream) {
        I = "server_stream";
      } else {
        I = "unary";
      }
      let {
        requestSerialize: W,
        responseDeserialize: J
      } = Y;
      let X = $55(E55[I], Y.path, W, J);
      Z.prototype[G] = X;
      Object.assign(Z.prototype[G], Y);
      if (Y.originalName && !Fw0(Y.originalName)) {
        Z.prototype[Y.originalName] = Z.prototype[G];
      }
    });
    Z.service = A;
    Z.serviceName = B;
    return Z;
  }
  function $55(A, B, Q, Z) {
    return function (...G) {
      return A.call(this, B, Q, Z, ...G);
    };
  }
  function w55(A) {
    return "format" in A;
  }
  function q55(A) {
    let B = {};
    for (let Q in A) {
      if (Object.prototype.hasOwnProperty.call(A, Q)) {
        let Z = A[Q];
        let G = Q.split(".");
        if (G.some(W => Fw0(W))) {
          continue;
        }
        let Y = G[G.length - 1];
        let I = B;
        for (let W of G.slice(0, -1)) {
          if (!I[W]) {
            I[W] = {};
          }
          I = I[W];
        }
        if (w55(Z)) {
          I[Y] = Z;
        } else {
          I[Y] = VwB(Z, Y, {});
        }
      }
    }
    return B;
  }
}