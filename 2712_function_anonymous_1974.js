XwB => {
  Object.defineProperty(XwB, "__esModule", {
    value: true
  });
  XwB.Client = undefined;
  var kM = n$B();
  var C55 = Xw0();
  var U55 = ZE();
  var Qv = d6();
  var V11 = CF();
  var sx1 = Iw0();
  var uw = Symbol();
  var K11 = Symbol();
  var H11 = Symbol();
  var nP = Symbol();
  function Ww0(A) {
    return typeof A === "function";
  }
  function z11(A) {
    var B;
    return ((B = A.stack) === null || B === undefined ? undefined : B.split(`
`).slice(1).join(`
`)) || "no stack trace available";
  }
  class JwB {
    constructor(A, B, Q = {}) {
      Q = Object.assign({}, Q);
      this[K11] = Q.interceptors ?? [];
      delete Q.interceptors;
      this[H11] = Q.interceptor_providers ?? [];
      delete Q.interceptor_providers;
      if (this[K11].length > 0 && this[H11].length > 0) {
        throw new Error("Both interceptors and interceptor_providers were passed as options to the client constructor. Only one of these is allowed.");
      }
      this[nP] = Q.callInvocationTransformer;
      delete Q.callInvocationTransformer;
      if (Q.channelOverride) {
        this[uw] = Q.channelOverride;
      } else if (Q.channelFactoryOverride) {
        let Y = Q.channelFactoryOverride;
        delete Q.channelFactoryOverride;
        this[uw] = Y(A, B, Q);
      } else {
        this[uw] = new C55.ChannelImplementation(A, B, Q);
      }
    }
    close() {
      this[uw].close();
    }
    getChannel() {
      return this[uw];
    }
    waitForReady(A, B) {
      let Q = Z => {
        if (Z) {
          B(new Error("Failed to connect before the deadline"));
          return;
        }
        let G;
        try {
          G = this[uw].getConnectivityState(true);
        } catch (Y) {
          B(new Error("The channel has been closed"));
          return;
        }
        if (G === U55.ConnectivityState.READY) {
          B();
        } else {
          try {
            this[uw].watchConnectivityState(G, A, Q);
          } catch (Y) {
            B(new Error("The channel has been closed"));
          }
        }
      };
      setImmediate(Q);
    }
    checkOptionalUnaryResponseArguments(A, B, Q) {
      if (Ww0(A)) {
        return {
          metadata: new V11.Metadata(),
          options: {},
          callback: A
        };
      } else if (Ww0(B)) {
        if (A instanceof V11.Metadata) {
          return {
            metadata: A,
            options: {},
            callback: B
          };
        } else {
          return {
            metadata: new V11.Metadata(),
            options: A,
            callback: B
          };
        }
      } else {
        if (!(A instanceof V11.Metadata) || !(B instanceof Object) || !Ww0(Q)) {
          throw new Error("Incorrect arguments passed");
        }
        return {
          metadata: A,
          options: B,
          callback: Q
        };
      }
    }
    makeUnaryRequest(A, B, Q, Z, G, Y, I) {
      let X = this.checkOptionalUnaryResponseArguments(G, Y, I);
      let F = {
        path: A,
        requestStream: false,
        responseStream: false,
        requestSerialize: B,
        responseDeserialize: Q
      };
      let V = {
        argument: Z,
        metadata: X.metadata,
        call: new kM.ClientUnaryCallImpl(),
        channel: this[uw],
        methodDefinition: F,
        callOptions: X.options,
        callback: X.callback
      };
      if (this[nP]) {
        V = this[nP](V);
      }
      let K = V.call;
      let H = {
        clientInterceptors: this[K11],
        clientInterceptorProviders: this[H11],
        callInterceptors: V.callOptions.interceptors ?? [],
        callInterceptorProviders: V.callOptions.interceptor_providers ?? []
      };
      let z = sx1.getInterceptingCall(H, V.methodDefinition, V.callOptions, V.channel);
      K.call = z;
      let D = null;
      let C = false;
      let w = new Error();
      z.start(V.metadata, {
        onReceiveMetadata: L => {
          K.emit("metadata", L);
        },
        onReceiveMessage(L) {
          if (D !== null) {
            z.cancelWithStatus(Qv.Status.UNIMPLEMENTED, "Too many responses received");
          }
          D = L;
        },
        onReceiveStatus(L) {
          if (C) {
            return;
          }
          C = true;
          if (L.code === Qv.Status.OK) {
            if (D === null) {
              let N = z11(w);
              V.callback(kM.callErrorFromStatus({
                code: Qv.Status.UNIMPLEMENTED,
                details: "No message received",
                metadata: L.metadata
              }, N));
            } else {
              V.callback(null, D);
            }
          } else {
            let N = z11(w);
            V.callback(kM.callErrorFromStatus(L, N));
          }
          w = null;
          K.emit("status", L);
        }
      });
      z.sendMessage(Z);
      z.halfClose();
      return K;
    }
    makeClientStreamRequest(A, B, Q, Z, G, Y) {
      let J = this.checkOptionalUnaryResponseArguments(Z, G, Y);
      let X = {
        path: A,
        requestStream: true,
        responseStream: false,
        requestSerialize: B,
        responseDeserialize: Q
      };
      let F = {
        metadata: J.metadata,
        call: new kM.ClientWritableStreamImpl(B),
        channel: this[uw],
        methodDefinition: X,
        callOptions: J.options,
        callback: J.callback
      };
      if (this[nP]) {
        F = this[nP](F);
      }
      let V = F.call;
      let K = {
        clientInterceptors: this[K11],
        clientInterceptorProviders: this[H11],
        callInterceptors: F.callOptions.interceptors ?? [],
        callInterceptorProviders: F.callOptions.interceptor_providers ?? []
      };
      let H = sx1.getInterceptingCall(K, F.methodDefinition, F.callOptions, F.channel);
      V.call = H;
      let z = null;
      let D = false;
      let C = new Error();
      H.start(F.metadata, {
        onReceiveMetadata: w => {
          V.emit("metadata", w);
        },
        onReceiveMessage(w) {
          if (z !== null) {
            H.cancelWithStatus(Qv.Status.UNIMPLEMENTED, "Too many responses received");
          }
          z = w;
          H.startRead();
        },
        onReceiveStatus(w) {
          if (D) {
            return;
          }
          D = true;
          if (w.code === Qv.Status.OK) {
            if (z === null) {
              let L = z11(C);
              F.callback(kM.callErrorFromStatus({
                code: Qv.Status.UNIMPLEMENTED,
                details: "No message received",
                metadata: w.metadata
              }, L));
            } else {
              F.callback(null, z);
            }
          } else {
            let L = z11(C);
            F.callback(kM.callErrorFromStatus(w, L));
          }
          C = null;
          V.emit("status", w);
        }
      });
      return V;
    }
    checkMetadataAndOptions(A, B) {
      let Q;
      let Z;
      if (A instanceof V11.Metadata) {
        Q = A;
        if (B) {
          Z = B;
        } else {
          Z = {};
        }
      } else {
        if (A) {
          Z = A;
        } else {
          Z = {};
        }
        Q = new V11.Metadata();
      }
      return {
        metadata: Q,
        options: Z
      };
    }
    makeServerStreamRequest(A, B, Q, Z, G, Y) {
      let J = this.checkMetadataAndOptions(G, Y);
      let X = {
        path: A,
        requestStream: false,
        responseStream: true,
        requestSerialize: B,
        responseDeserialize: Q
      };
      let F = {
        argument: Z,
        metadata: J.metadata,
        call: new kM.ClientReadableStreamImpl(Q),
        channel: this[uw],
        methodDefinition: X,
        callOptions: J.options
      };
      if (this[nP]) {
        F = this[nP](F);
      }
      let V = F.call;
      let K = {
        clientInterceptors: this[K11],
        clientInterceptorProviders: this[H11],
        callInterceptors: F.callOptions.interceptors ?? [],
        callInterceptorProviders: F.callOptions.interceptor_providers ?? []
      };
      let H = sx1.getInterceptingCall(K, F.methodDefinition, F.callOptions, F.channel);
      V.call = H;
      let z = false;
      let D = new Error();
      H.start(F.metadata, {
        onReceiveMetadata(C) {
          V.emit("metadata", C);
        },
        onReceiveMessage(C) {
          V.push(C);
        },
        onReceiveStatus(C) {
          if (z) {
            return;
          }
          z = true;
          V.push(null);
          if (C.code !== Qv.Status.OK) {
            let w = z11(D);
            V.emit("error", kM.callErrorFromStatus(C, w));
          }
          D = null;
          V.emit("status", C);
        }
      });
      H.sendMessage(Z);
      H.halfClose();
      return V;
    }
    makeBidiStreamRequest(A, B, Q, Z, G) {
      let W = this.checkMetadataAndOptions(Z, G);
      let J = {
        path: A,
        requestStream: true,
        responseStream: true,
        requestSerialize: B,
        responseDeserialize: Q
      };
      let X = {
        metadata: W.metadata,
        call: new kM.ClientDuplexStreamImpl(B, Q),
        channel: this[uw],
        methodDefinition: J,
        callOptions: W.options
      };
      if (this[nP]) {
        X = this[nP](X);
      }
      let F = X.call;
      let V = {
        clientInterceptors: this[K11],
        clientInterceptorProviders: this[H11],
        callInterceptors: X.callOptions.interceptors ?? [],
        callInterceptorProviders: X.callOptions.interceptor_providers ?? []
      };
      let K = sx1.getInterceptingCall(V, X.methodDefinition, X.callOptions, X.channel);
      F.call = K;
      let H = false;
      let z = new Error();
      K.start(X.metadata, {
        onReceiveMetadata(D) {
          F.emit("metadata", D);
        },
        onReceiveMessage(D) {
          F.push(D);
        },
        onReceiveStatus(D) {
          if (H) {
            return;
          }
          H = true;
          F.push(null);
          if (D.code !== Qv.Status.OK) {
            let C = z11(z);
            F.emit("error", kM.callErrorFromStatus(D, C));
          }
          z = null;
          F.emit("status", D);
        }
      });
      return F;
    }
  }
  XwB.Client = JwB;
}