(e$8, C12) => {
  var {
    kState: Fs,
    kError: R40,
    kResult: F12,
    kAborted: y61,
    kLastProgressEventFired: T40
  } = O40();
  var {
    ProgressEvent: BI4
  } = W12();
  var {
    getEncoding: V12
  } = X12();
  var {
    serializeAMimeType: QI4,
    parseMIMEType: K12
  } = gK();
  var {
    types: ZI4
  } = X1("node:util");
  var {
    StringDecoder: H12
  } = X1("string_decoder");
  var {
    btoa: z12
  } = X1("node:buffer");
  var GI4 = {
    enumerable: true,
    writable: false,
    configurable: false
  };
  function YI4(A, B, Q, Z) {
    if (A[Fs] === "loading") {
      throw new DOMException("Invalid state", "InvalidStateError");
    }
    A[Fs] = "loading";
    A[F12] = null;
    A[R40] = null;
    let Y = B.stream().getReader();
    let I = [];
    let W = Y.read();
    let J = true;
    (async () => {
      while (!A[y61]) {
        try {
          let {
            done: X,
            value: F
          } = await W;
          if (J && !A[y61]) {
            queueMicrotask(() => {
              kk("loadstart", A);
            });
          }
          J = false;
          if (!X && ZI4.isUint8Array(F)) {
            I.push(F);
            if ((A[T40] === undefined || Date.now() - A[T40] >= 50) && !A[y61]) {
              A[T40] = Date.now();
              queueMicrotask(() => {
                kk("progress", A);
              });
            }
            W = Y.read();
          } else if (X) {
            queueMicrotask(() => {
              A[Fs] = "done";
              try {
                let V = II4(I, Q, B.type, Z);
                if (A[y61]) {
                  return;
                }
                A[F12] = V;
                kk("load", A);
              } catch (V) {
                A[R40] = V;
                kk("error", A);
              }
              if (A[Fs] !== "loading") {
                kk("loadend", A);
              }
            });
            break;
          }
        } catch (X) {
          if (A[y61]) {
            return;
          }
          queueMicrotask(() => {
            A[Fs] = "done";
            A[R40] = X;
            kk("error", A);
            if (A[Fs] !== "loading") {
              kk("loadend", A);
            }
          });
          break;
        }
      }
    })();
  }
  function kk(A, B) {
    let Q = new BI4(A, {
      bubbles: false,
      cancelable: false
    });
    B.dispatchEvent(Q);
  }
  function II4(A, B, Q, Z) {
    switch (B) {
      case "DataURL":
        {
          let G = "data:";
          let Y = K12(Q || "application/octet-stream");
          if (Y !== "failure") {
            G += QI4(Y);
          }
          G += ";base64,";
          let I = new H12("latin1");
          for (let W of A) {
            G += z12(I.write(W));
          }
          G += z12(I.end());
          return G;
        }
      case "Text":
        {
          let G = "failure";
          if (Z) {
            G = V12(Z);
          }
          if (G === "failure" && Q) {
            let Y = K12(Q);
            if (Y !== "failure") {
              G = V12(Y.parameters.get("charset"));
            }
          }
          if (G === "failure") {
            G = "UTF-8";
          }
          return WI4(A, G);
        }
      case "ArrayBuffer":
        return D12(A).buffer;
      case "BinaryString":
        {
          let G = "";
          let Y = new H12("latin1");
          for (let I of A) {
            G += Y.write(I);
          }
          G += Y.end();
          return G;
        }
    }
  }
  function WI4(A, B) {
    let Q = D12(A);
    let Z = JI4(Q);
    let G = 0;
    if (Z !== null) {
      B = Z;
      G = Z === "UTF-8" ? 3 : 2;
    }
    let Y = Q.slice(G);
    return new TextDecoder(B).decode(Y);
  }
  function JI4(A) {
    let [B, Q, Z] = A;
    if (B === 239 && Q === 187 && Z === 191) {
      return "UTF-8";
    } else if (B === 254 && Q === 255) {
      return "UTF-16BE";
    } else if (B === 255 && Q === 254) {
      return "UTF-16LE";
    }
    return null;
  }
  function D12(A) {
    let B = A.reduce((Z, G) => {
      return Z + G.byteLength;
    }, 0);
    let Q = 0;
    return A.reduce((Z, G) => {
      Z.set(G, Q);
      Q += G.byteLength;
      return Z;
    }, new Uint8Array(B));
  }
  C12.exports = {
    staticPropertyDescriptors: GI4,
    readOperation: YI4,
    fireAProgressEvent: kk
  };
}