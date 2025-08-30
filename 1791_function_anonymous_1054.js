(W$8, PsA) => {
  var e41 = s4();
  var {
    ReadableStreamFrom: B54,
    isBlobLike: qsA,
    isReadableStreamLike: Q54,
    readableStreamClose: Z54,
    createDeferredPromise: G54,
    fullyReadBody: Y54,
    extractMimeType: I54,
    utf8DecodeBytes: MsA
  } = $z();
  var {
    FormData: NsA
  } = t41();
  var {
    kState: ca
  } = wk();
  var {
    webidl: W54
  } = gJ();
  var {
    Blob: J54
  } = X1("node:buffer");
  var oQ0 = X1("node:assert");
  var {
    isErrored: OsA,
    isDisturbed: X54
  } = X1("node:stream");
  var {
    isArrayBuffer: F54
  } = X1("node:util/types");
  var {
    serializeAMimeType: V54
  } = gK();
  var {
    multipartFormDataParser: K54
  } = wsA();
  var tQ0;
  try {
    let A = X1("node:crypto");
    tQ0 = B => A.randomInt(0, B);
  } catch {
    tQ0 = A => Math.floor(Math.random(A));
  }
  var t$1 = new TextEncoder();
  function H54() {}
  var eQ0 = globalThis.FinalizationRegistry && process.version.indexOf("v18") !== 0;
  var A90;
  if (eQ0) {
    A90 = new FinalizationRegistry(A => {
      let B = A.deref();
      if (B && !B.locked && !X54(B) && !OsA(B)) {
        B.cancel("Response object has been garbage collected").catch(H54);
      }
    });
  }
  function RsA(A, B = false) {
    let Q = null;
    if (A instanceof ReadableStream) {
      Q = A;
    } else if (qsA(A)) {
      Q = A.stream();
    } else {
      Q = new ReadableStream({
        async pull(J) {
          let X = typeof G === "string" ? t$1.encode(G) : G;
          if (X.byteLength) {
            J.enqueue(X);
          }
          queueMicrotask(() => Z54(J));
        },
        start() {},
        type: "bytes"
      });
    }
    oQ0(Q54(Q));
    let Z = null;
    let G = null;
    let Y = null;
    let I = null;
    if (typeof A === "string") {
      G = A;
      I = "text/plain;charset=UTF-8";
    } else if (A instanceof URLSearchParams) {
      G = A.toString();
      I = "application/x-www-form-urlencoded;charset=UTF-8";
    } else if (F54(A)) {
      G = new Uint8Array(A.slice());
    } else if (ArrayBuffer.isView(A)) {
      G = new Uint8Array(A.buffer.slice(A.byteOffset, A.byteOffset + A.byteLength));
    } else if (e41.isFormDataLike(A)) {
      let J = `----formdata-undici-0${`${tQ0(100000000000)}`.padStart(11, "0")}`;
      let X = `--${J}\r
Content-Disposition: form-data`;
      /*! formdata-polyfill. MIT License. Jimmy Wärting <https://jimmy.warting.se/opensource> */
      let F = C => C.replace(/\n/g, "%0A").replace(/\r/g, "%0D").replace(/"/g, "%22");
      let V = C => C.replace(/\r?\n|\r/g, `\r
`);
      let K = [];
      let H = new Uint8Array([13, 10]);
      Y = 0;
      let z = false;
      for (let [C, w] of A) {
        if (typeof w === "string") {
          let L = t$1.encode(`${X}; name="${F(V(C))}"\r
\r
${V(w)}\r
`);
          K.push(L);
          Y += L.byteLength;
        } else {
          let L = t$1.encode(`${X}; name="${F(V(C))}"${w.name ? `; filename="${F(w.name)}"` : ""}\r
Content-Type: ${w.type || "application/octet-stream"}\r
\r
`);
          K.push(L, w, H);
          if (typeof w.size === "number") {
            Y += L.byteLength + w.size + H.byteLength;
          } else {
            z = true;
          }
        }
      }
      let D = t$1.encode(`--${J}--`);
      K.push(D);
      Y += D.byteLength;
      if (z) {
        Y = null;
      }
      G = A;
      Z = async function* () {
        for (let C of K) {
          if (C.stream) {
            yield* C.stream();
          } else {
            yield C;
          }
        }
      };
      I = `multipart/form-data; boundary=${J}`;
    } else if (qsA(A)) {
      G = A;
      Y = A.size;
      if (A.type) {
        I = A.type;
      }
    } else if (typeof A[Symbol.asyncIterator] === "function") {
      if (B) {
        throw new TypeError("keepalive");
      }
      if (e41.isDisturbed(A) || A.locked) {
        throw new TypeError("Response body object should not be disturbed or locked");
      }
      Q = A instanceof ReadableStream ? A : B54(A);
    }
    if (typeof G === "string" || e41.isBuffer(G)) {
      Y = Buffer.byteLength(G);
    }
    if (Z != null) {
      let J;
      Q = new ReadableStream({
        async start() {
          J = Z(A)[Symbol.asyncIterator]();
        },
        async pull(X) {
          let {
            value: F,
            done: V
          } = await J.next();
          if (V) {
            queueMicrotask(() => {
              X.close();
              X.byobRequest?.respond(0);
            });
          } else if (!OsA(Q)) {
            let K = new Uint8Array(F);
            if (K.byteLength) {
              X.enqueue(K);
            }
          }
          return X.desiredSize > 0;
        },
        async cancel(X) {
          await J.return();
        },
        type: "bytes"
      });
    }
    return [{
      stream: Q,
      source: G,
      length: Y
    }, I];
  }
  function z54(A, B = false) {
    if (A instanceof ReadableStream) {
      oQ0(!e41.isDisturbed(A), "The body has already been consumed.");
      oQ0(!A.locked, "The stream is locked.");
    }
    return RsA(A, B);
  }
  function D54(A, B) {
    let [Q, Z] = B.stream.tee();
    if (eQ0) {
      A90.register(A, new WeakRef(Q));
    }
    B.stream = Q;
    return {
      stream: Z,
      length: B.length,
      source: B.source
    };
  }
  function C54(A) {
    if (A.aborted) {
      throw new DOMException("The operation was aborted.", "AbortError");
    }
  }
  function U54(A) {
    return {
      blob() {
        return da(this, Q => {
          let Z = LsA(this);
          if (Z === null) {
            Z = "";
          } else if (Z) {
            Z = V54(Z);
          }
          return new J54([Q], {
            type: Z
          });
        }, A);
      },
      arrayBuffer() {
        return da(this, Q => {
          return new Uint8Array(Q).buffer;
        }, A);
      },
      text() {
        return da(this, MsA, A);
      },
      json() {
        return da(this, $54, A);
      },
      formData() {
        return da(this, Q => {
          let Z = LsA(this);
          if (Z !== null) {
            switch (Z.essence) {
              case "multipart/form-data":
                {
                  let G = K54(Q, Z);
                  if (G === "failure") {
                    throw new TypeError("Failed to parse body as FormData.");
                  }
                  let Y = new NsA();
                  Y[ca] = G;
                  return Y;
                }
              case "application/x-www-form-urlencoded":
                {
                  let G = new URLSearchParams(Q.toString());
                  let Y = new NsA();
                  for (let [I, W] of G) {
                    Y.append(I, W);
                  }
                  return Y;
                }
            }
          }
          throw new TypeError("Content-Type was not one of \"multipart/form-data\" or \"application/x-www-form-urlencoded\".");
        }, A);
      },
      bytes() {
        return da(this, Q => {
          return new Uint8Array(Q);
        }, A);
      }
    };
  }
  function E54(A) {
    Object.assign(A.prototype, U54(A));
  }
  async function da(A, B, Q) {
    W54.brandCheck(A, Q);
    if (TsA(A)) {
      throw new TypeError("Body is unusable: Body has already been read");
    }
    C54(A[ca]);
    let Z = G54();
    let G = I => Z.reject(I);
    let Y = I => {
      try {
        Z.resolve(B(I));
      } catch (W) {
        G(W);
      }
    };
    if (A[ca].body == null) {
      Y(Buffer.allocUnsafe(0));
      return Z.promise;
    }
    await Y54(A[ca].body, Y, G);
    return Z.promise;
  }
  function TsA(A) {
    let B = A[ca].body;
    return B != null && (B.stream.locked || e41.isDisturbed(B.stream));
  }
  function $54(A) {
    return JSON.parse(MsA(A));
  }
  function LsA(A) {
    let B = A[ca].headersList;
    let Q = I54(B);
    if (Q === "failure") {
      return null;
    }
    return Q;
  }
  PsA.exports = {
    extractBody: RsA,
    safelyExtractBody: z54,
    cloneBody: D54,
    mixinBody: E54,
    streamRegistry: A90,
    hasFinalizationRegistry: eQ0,
    bodyUnusable: TsA
  };
}