Kv => {
  var XY5 = Kv && Kv.__runInitializers || function (A, B, Q) {
    var Z = arguments.length > 2;
    for (var G = 0; G < B.length; G++) {
      Q = Z ? B[G].call(A, Q) : B[G].call(A);
    }
    if (Z) {
      return Q;
    } else {
      return undefined;
    }
  };
  var FY5 = Kv && Kv.__esDecorate || function (A, B, Q, Z, G, Y) {
    function I(w) {
      if (w !== undefined && typeof w !== "function") {
        throw new TypeError("Function expected");
      }
      return w;
    }
    var W = Z.kind;
    var J = W === "getter" ? "get" : W === "setter" ? "set" : "value";
    var X = !B && A ? Z.static ? A : A.prototype : null;
    var F = B || (X ? Object.getOwnPropertyDescriptor(X, Z.name) : {});
    var V;
    var K = false;
    for (var H = Q.length - 1; H >= 0; H--) {
      var z = {};
      for (var D in Z) {
        z[D] = D === "access" ? {} : Z[D];
      }
      for (var D in Z.access) {
        z.access[D] = Z.access[D];
      }
      z.addInitializer = function (w) {
        if (K) {
          throw new TypeError("Cannot add initializers after decoration has completed");
        }
        Y.push(I(w || null));
      };
      var C = Q[H](W === "accessor" ? {
        get: F.get,
        set: F.set
      } : F[J], z);
      if (W === "accessor") {
        if (C === undefined) {
          continue;
        }
        if (C === null || typeof C !== "object") {
          throw new TypeError("Object expected");
        }
        if (V = I(C.get)) {
          F.get = V;
        }
        if (V = I(C.set)) {
          F.set = V;
        }
        if (V = I(C.init)) {
          G.unshift(V);
        }
      } else if (V = I(C)) {
        if (W === "field") {
          G.unshift(V);
        } else {
          F[J] = V;
        }
      }
    }
    if (X) {
      Object.defineProperty(X, Z.name, F);
    }
    K = true;
  };
  Object.defineProperty(Kv, "__esModule", {
    value: true
  });
  Kv.Server = undefined;
  var DH = X1("http2");
  var VY5 = X1("util");
  var UY = d6();
  var _11 = VMB();
  var mq0 = gv1();
  var PMB = yM();
  var k11 = I3();
  var Vv = GE();
  var lw = KH();
  var oI = am();
  var SMB = uq0();
  var y11 = 2147483647;
  var dq0 = 2147483647;
  var KY5 = 20000;
  var jMB = 2147483647;
  var {
    HTTP2_HEADER_PATH: yMB
  } = DH.constants;
  var HY5 = "server";
  var kMB = Buffer.from("max_age");
  function _MB(A) {
    k11.trace(UY.LogVerbosity.DEBUG, "server_call", A);
  }
  function zY5() {}
  function DY5(A) {
    return function (B, Q) {
      return VY5.deprecate(B, A);
    };
  }
  function cq0(A) {
    return {
      code: UY.Status.UNIMPLEMENTED,
      details: `The server does not implement the method ${A}`
    };
  }
  function CY5(A, B) {
    let Q = cq0(B);
    switch (A) {
      case "unary":
        return (Z, G) => {
          G(Q, null);
        };
      case "clientStream":
        return (Z, G) => {
          G(Q, null);
        };
      case "serverStream":
        return Z => {
          Z.emit("error", Q);
        };
      case "bidi":
        return Z => {
          Z.emit("error", Q);
        };
      default:
        throw new Error(`Invalid handlerType ${A}`);
    }
  }
  var UY5 = (() => {
    var A;
    let B = [];
    let Q;
    A = class Z {
      constructor(G) {
        this.boundPorts = (XY5(this, B), new Map());
        this.http2Servers = new Map();
        this.sessionIdleTimeouts = new Map();
        this.handlers = new Map();
        this.sessions = new Map();
        this.started = false;
        this.shutdown = false;
        this.serverAddressString = "null";
        this.channelzEnabled = true;
        this.options = G ?? {};
        if (this.options["grpc.enable_channelz"] === 0) {
          this.channelzEnabled = false;
          this.channelzTrace = new oI.ChannelzTraceStub();
          this.callTracker = new oI.ChannelzCallTrackerStub();
          this.listenerChildrenTracker = new oI.ChannelzChildrenTrackerStub();
          this.sessionChildrenTracker = new oI.ChannelzChildrenTrackerStub();
        } else {
          this.channelzTrace = new oI.ChannelzTrace();
          this.callTracker = new oI.ChannelzCallTracker();
          this.listenerChildrenTracker = new oI.ChannelzChildrenTracker();
          this.sessionChildrenTracker = new oI.ChannelzChildrenTracker();
        }
        this.channelzRef = oI.registerChannelzServer("server", () => this.getChannelzInfo(), this.channelzEnabled);
        this.channelzTrace.addTrace("CT_INFO", "Server created");
        this.maxConnectionAgeMs = this.options["grpc.max_connection_age_ms"] ?? y11;
        this.maxConnectionAgeGraceMs = this.options["grpc.max_connection_age_grace_ms"] ?? y11;
        this.keepaliveTimeMs = this.options["grpc.keepalive_time_ms"] ?? dq0;
        this.keepaliveTimeoutMs = this.options["grpc.keepalive_timeout_ms"] ?? KY5;
        this.sessionIdleTimeout = this.options["grpc.max_connection_idle_ms"] ?? jMB;
        this.commonServerOptions = {
          maxSendHeaderBlockLength: Number.MAX_SAFE_INTEGER
        };
        if ("grpc-node.max_session_memory" in this.options) {
          this.commonServerOptions.maxSessionMemory = this.options["grpc-node.max_session_memory"];
        } else {
          this.commonServerOptions.maxSessionMemory = Number.MAX_SAFE_INTEGER;
        }
        if ("grpc.max_concurrent_streams" in this.options) {
          this.commonServerOptions.settings = {
            maxConcurrentStreams: this.options["grpc.max_concurrent_streams"]
          };
        }
        this.interceptors = this.options.interceptors ?? [];
        this.trace("Server constructed");
      }
      getChannelzInfo() {
        return {
          trace: this.channelzTrace,
          callTracker: this.callTracker,
          listenerChildren: this.listenerChildrenTracker.getChildLists(),
          sessionChildren: this.sessionChildrenTracker.getChildLists()
        };
      }
      getChannelzSessionInfo(G) {
        let J = this.sessions.get(G);
        let X = G.socket;
        let F = X.remoteAddress ? Vv.stringToSubchannelAddress(X.remoteAddress, X.remotePort) : null;
        let V = X.localAddress ? Vv.stringToSubchannelAddress(X.localAddress, X.localPort) : null;
        let K;
        if (G.encrypted) {
          let z = X;
          let D = z.getCipher();
          let C = z.getCertificate();
          let w = z.getPeerCertificate();
          K = {
            cipherSuiteStandardName: D.standardName ?? null,
            cipherSuiteOtherName: D.standardName ? null : D.name,
            localCertificate: C && "raw" in C ? C.raw : null,
            remoteCertificate: w && "raw" in w ? w.raw : null
          };
        } else {
          K = null;
        }
        return {
          remoteAddress: F,
          localAddress: V,
          security: K,
          remoteName: null,
          streamsStarted: J.streamTracker.callsStarted,
          streamsSucceeded: J.streamTracker.callsSucceeded,
          streamsFailed: J.streamTracker.callsFailed,
          messagesSent: J.messagesSent,
          messagesReceived: J.messagesReceived,
          keepAlivesSent: J.keepAlivesSent,
          lastLocalStreamCreatedTimestamp: null,
          lastRemoteStreamCreatedTimestamp: J.streamTracker.lastCallStartedTimestamp,
          lastMessageSentTimestamp: J.lastMessageSentTimestamp,
          lastMessageReceivedTimestamp: J.lastMessageReceivedTimestamp,
          localFlowControlWindow: G.state.localWindowSize ?? null,
          remoteFlowControlWindow: G.state.remoteWindowSize ?? null
        };
      }
      trace(G) {
        k11.trace(UY.LogVerbosity.DEBUG, HY5, "(" + this.channelzRef.id + ") " + G);
      }
      keepaliveTrace(G) {
        k11.trace(UY.LogVerbosity.DEBUG, "keepalive", "(" + this.channelzRef.id + ") " + G);
      }
      addProtoService() {
        throw new Error("Not implemented. Use addService() instead");
      }
      addService(G, Y) {
        if (G === null || typeof G !== "object" || Y === null || typeof Y !== "object") {
          throw new Error("addService() requires two objects as arguments");
        }
        let I = Object.keys(G);
        if (I.length === 0) {
          throw new Error("Cannot add an empty service to a server");
        }
        I.forEach(W => {
          let J = G[W];
          let X;
          if (J.requestStream) {
            if (J.responseStream) {
              X = "bidi";
            } else {
              X = "clientStream";
            }
          } else if (J.responseStream) {
            X = "serverStream";
          } else {
            X = "unary";
          }
          let F = Y[W];
          let V;
          if (F === undefined && typeof J.originalName === "string") {
            F = Y[J.originalName];
          }
          if (F !== undefined) {
            V = F.bind(Y);
          } else {
            V = CY5(X, W);
          }
          if (this.register(J.path, V, J.responseSerialize, J.requestDeserialize, X) === false) {
            throw new Error(`Method handler for ${J.path} already provided.`);
          }
        });
      }
      removeService(G) {
        if (G === null || typeof G !== "object") {
          throw new Error("removeService() requires object as argument");
        }
        Object.keys(G).forEach(I => {
          let W = G[I];
          this.unregister(W.path);
        });
      }
      bind(G, Y) {
        throw new Error("Not implemented. Use bindAsync() instead");
      }
      experimentalRegisterListenerToChannelz(G) {
        return oI.registerChannelzSocket(Vv.subchannelAddressToString(G), () => {
          return {
            localAddress: G,
            remoteAddress: null,
            security: null,
            remoteName: null,
            streamsStarted: 0,
            streamsSucceeded: 0,
            streamsFailed: 0,
            messagesSent: 0,
            messagesReceived: 0,
            keepAlivesSent: 0,
            lastLocalStreamCreatedTimestamp: null,
            lastRemoteStreamCreatedTimestamp: null,
            lastMessageSentTimestamp: null,
            lastMessageReceivedTimestamp: null,
            localFlowControlWindow: null,
            remoteFlowControlWindow: null
          };
        }, this.channelzEnabled);
      }
      experimentalUnregisterListenerFromChannelz(G) {
        oI.unregisterChannelzRef(G);
      }
      createHttp2Server(G) {
        let Y;
        if (G._isSecure()) {
          let I = G._getConstructorOptions();
          let W = G._getSecureContextOptions();
          let J = Object.assign(Object.assign(Object.assign(Object.assign({}, this.commonServerOptions), I), W), {
            enableTrace: this.options["grpc-node.tls_enable_trace"] === 1
          });
          let X = W !== null;
          this.trace("Initial credentials valid: " + X);
          Y = DH.createSecureServer(J);
          Y.prependListener("connection", V => {
            if (!X) {
              this.trace("Dropped connection from " + JSON.stringify(V.address()) + " due to unloaded credentials");
              V.destroy();
            }
          });
          Y.on("secureConnection", V => {
            V.on("error", K => {
              this.trace("An incoming TLS connection closed with error: " + K.message);
            });
          });
          let F = V => {
            if (V) {
              let K = Y;
              try {
                K.setSecureContext(V);
              } catch (H) {
                k11.log(UY.LogVerbosity.ERROR, "Failed to set secure context with error " + H.message);
                V = null;
              }
            }
            X = V !== null;
            this.trace("Post-update credentials valid: " + X);
          };
          G._addWatcher(F);
          Y.on("close", () => {
            G._removeWatcher(F);
          });
        } else {
          Y = DH.createServer(this.commonServerOptions);
        }
        Y.setTimeout(0, zY5);
        this._setupHandlers(Y, G._getInterceptors());
        return Y;
      }
      bindOneAddress(G, Y) {
        this.trace("Attempting to bind " + Vv.subchannelAddressToString(G));
        let I = this.createHttp2Server(Y.credentials);
        return new Promise((W, J) => {
          let X = F => {
            this.trace("Failed to bind " + Vv.subchannelAddressToString(G) + " with error " + F.message);
            W({
              port: "port" in G ? G.port : 1,
              error: F.message
            });
          };
          I.once("error", X);
          I.listen(G, () => {
            let F = I.address();
            let V;
            if (typeof F === "string") {
              V = {
                path: F
              };
            } else {
              V = {
                host: F.address,
                port: F.port
              };
            }
            let K = this.experimentalRegisterListenerToChannelz(V);
            this.listenerChildrenTracker.refChild(K);
            this.http2Servers.set(I, {
              channelzRef: K,
              sessions: new Set(),
              ownsChannelzRef: true
            });
            Y.listeningServers.add(I);
            this.trace("Successfully bound " + Vv.subchannelAddressToString(V));
            W({
              port: "port" in V ? V.port : 1
            });
            I.removeListener("error", X);
          });
        });
      }
      async bindManyPorts(G, Y) {
        if (G.length === 0) {
          return {
            count: 0,
            port: 0,
            errors: []
          };
        }
        if (Vv.isTcpSubchannelAddress(G[0]) && G[0].port === 0) {
          let I = await this.bindOneAddress(G[0], Y);
          if (I.error) {
            let W = await this.bindManyPorts(G.slice(1), Y);
            return Object.assign(Object.assign({}, W), {
              errors: [I.error, ...W.errors]
            });
          } else {
            let W = G.slice(1).map(F => Vv.isTcpSubchannelAddress(F) ? {
              host: F.host,
              port: I.port
            } : F);
            let J = await Promise.all(W.map(F => this.bindOneAddress(F, Y)));
            let X = [I, ...J];
            return {
              count: X.filter(F => F.error === undefined).length,
              port: I.port,
              errors: X.filter(F => F.error).map(F => F.error)
            };
          }
        } else {
          let I = await Promise.all(G.map(W => this.bindOneAddress(W, Y)));
          return {
            count: I.filter(W => W.error === undefined).length,
            port: I[0].port,
            errors: I.filter(W => W.error).map(W => W.error)
          };
        }
      }
      async bindAddressList(G, Y) {
        let I = await this.bindManyPorts(G, Y);
        if (I.count > 0) {
          if (I.count < G.length) {
            k11.log(UY.LogVerbosity.INFO, `WARNING Only ${I.count} addresses added out of total ${G.length} resolved`);
          }
          return I.port;
        } else {
          let W = `No address added out of total ${G.length} resolved`;
          k11.log(UY.LogVerbosity.ERROR, W);
          throw new Error(`${W} errors: [${I.errors.join(",")}]`);
        }
      }
      resolvePort(G) {
        return new Promise((Y, I) => {
          let W = {
            onSuccessfulResolution: (X, F, V) => {
              W.onSuccessfulResolution = () => {};
              let K = [].concat(...X.map(H => H.addresses));
              if (K.length === 0) {
                I(new Error(`No addresses resolved for port ${G}`));
                return;
              }
              Y(K);
            },
            onError: X => {
              I(new Error(X.details));
            }
          };
          PMB.createResolver(G, W, this.options).updateResolution();
        });
      }
      async bindPort(G, Y) {
        let I = await this.resolvePort(G);
        if (Y.cancelled) {
          this.completeUnbind(Y);
          throw new Error("bindAsync operation cancelled by unbind call");
        }
        let W = await this.bindAddressList(I, Y);
        if (Y.cancelled) {
          this.completeUnbind(Y);
          throw new Error("bindAsync operation cancelled by unbind call");
        }
        return W;
      }
      normalizePort(G) {
        let Y = lw.parseUri(G);
        if (Y === null) {
          throw new Error(`Could not parse port "${G}"`);
        }
        let I = PMB.mapUriDefaultScheme(Y);
        if (I === null) {
          throw new Error(`Could not get a default scheme for port "${G}"`);
        }
        return I;
      }
      bindAsync(G, Y, I) {
        if (this.shutdown) {
          throw new Error("bindAsync called after shutdown");
        }
        if (typeof G !== "string") {
          throw new TypeError("port must be a string");
        }
        if (Y === null || !(Y instanceof mq0.ServerCredentials)) {
          throw new TypeError("creds must be a ServerCredentials object");
        }
        if (typeof I !== "function") {
          throw new TypeError("callback must be a function");
        }
        this.trace("bindAsync port=" + G);
        let W = this.normalizePort(G);
        let J = (K, H) => {
          process.nextTick(() => I(K, H));
        };
        let X = this.boundPorts.get(lw.uriToString(W));
        if (X) {
          if (!Y._equals(X.credentials)) {
            J(new Error(`${G} already bound with incompatible credentials`), 0);
            return;
          }
          X.cancelled = false;
          if (X.completionPromise) {
            X.completionPromise.then(K => I(null, K), K => I(K, 0));
          } else {
            J(null, X.portNumber);
          }
          return;
        }
        X = {
          mapKey: lw.uriToString(W),
          originalUri: W,
          completionPromise: null,
          cancelled: false,
          portNumber: 0,
          credentials: Y,
          listeningServers: new Set()
        };
        let F = lw.splitHostPort(W.path);
        let V = this.bindPort(W, X);
        X.completionPromise = V;
        if (F?.port === 0) {
          V.then(K => {
            let H = {
              scheme: W.scheme,
              authority: W.authority,
              path: lw.combineHostPort({
                host: F.host,
                port: K
              })
            };
            X.mapKey = lw.uriToString(H);
            X.completionPromise = null;
            X.portNumber = K;
            this.boundPorts.set(X.mapKey, X);
            I(null, K);
          }, K => {
            I(K, 0);
          });
        } else {
          this.boundPorts.set(X.mapKey, X);
          V.then(K => {
            X.completionPromise = null;
            X.portNumber = K;
            I(null, K);
          }, K => {
            I(K, 0);
          });
        }
      }
      registerInjectorToChannelz() {
        return oI.registerChannelzSocket("injector", () => {
          return {
            localAddress: null,
            remoteAddress: null,
            security: null,
            remoteName: null,
            streamsStarted: 0,
            streamsSucceeded: 0,
            streamsFailed: 0,
            messagesSent: 0,
            messagesReceived: 0,
            keepAlivesSent: 0,
            lastLocalStreamCreatedTimestamp: null,
            lastRemoteStreamCreatedTimestamp: null,
            lastMessageSentTimestamp: null,
            lastMessageReceivedTimestamp: null,
            localFlowControlWindow: null,
            remoteFlowControlWindow: null
          };
        }, this.channelzEnabled);
      }
      experimentalCreateConnectionInjectorWithChannelzRef(G, Y, I = false) {
        if (G === null || !(G instanceof mq0.ServerCredentials)) {
          throw new TypeError("creds must be a ServerCredentials object");
        }
        if (this.channelzEnabled) {
          this.listenerChildrenTracker.refChild(Y);
        }
        let W = this.createHttp2Server(G);
        let J = new Set();
        this.http2Servers.set(W, {
          channelzRef: Y,
          sessions: J,
          ownsChannelzRef: I
        });
        return {
          injectConnection: X => {
            W.emit("connection", X);
          },
          drain: X => {
            var F;
            var V;
            for (let K of J) {
              this.closeSession(K);
            }
            if ((V = (F = setTimeout(() => {
              for (let K of J) {
                K.destroy(DH.constants.NGHTTP2_CANCEL);
              }
            }, X)).unref) !== null && V !== undefined) {
              V.call(F);
            }
          },
          destroy: () => {
            this.closeServer(W);
            for (let X of J) {
              this.closeSession(X);
            }
          }
        };
      }
      createConnectionInjector(G) {
        if (G === null || !(G instanceof mq0.ServerCredentials)) {
          throw new TypeError("creds must be a ServerCredentials object");
        }
        let Y = this.registerInjectorToChannelz();
        return this.experimentalCreateConnectionInjectorWithChannelzRef(G, Y, true);
      }
      closeServer(G, Y) {
        this.trace("Closing server with address " + JSON.stringify(G.address()));
        let I = this.http2Servers.get(G);
        G.close(() => {
          if (I && I.ownsChannelzRef) {
            this.listenerChildrenTracker.unrefChild(I.channelzRef);
            oI.unregisterChannelzRef(I.channelzRef);
          }
          this.http2Servers.delete(G);
          if (Y !== null && Y !== undefined) {
            Y();
          }
        });
      }
      closeSession(G, Y) {
        this.trace("Closing session initiated by " + G.socket?.remoteAddress);
        let W = this.sessions.get(G);
        let J = () => {
          if (W) {
            this.sessionChildrenTracker.unrefChild(W.ref);
            oI.unregisterChannelzRef(W.ref);
          }
          if (Y !== null && Y !== undefined) {
            Y();
          }
        };
        if (G.closed) {
          queueMicrotask(J);
        } else {
          G.close(J);
        }
      }
      completeUnbind(G) {
        for (let Y of G.listeningServers) {
          let I = this.http2Servers.get(Y);
          this.closeServer(Y, () => {
            G.listeningServers.delete(Y);
          });
          if (I) {
            for (let W of I.sessions) {
              this.closeSession(W);
            }
          }
        }
        this.boundPorts.delete(G.mapKey);
      }
      unbind(G) {
        this.trace("unbind port=" + G);
        let Y = this.normalizePort(G);
        let I = lw.splitHostPort(Y.path);
        if (I?.port === 0) {
          throw new Error("Cannot unbind port 0");
        }
        let W = this.boundPorts.get(lw.uriToString(Y));
        if (W) {
          this.trace("unbinding " + W.mapKey + " originally bound as " + lw.uriToString(W.originalUri));
          if (W.completionPromise) {
            W.cancelled = true;
          } else {
            this.completeUnbind(W);
          }
        }
      }
      drain(G, Y) {
        var I;
        var W;
        this.trace("drain port=" + G + " graceTimeMs=" + Y);
        let J = this.normalizePort(G);
        let X = lw.splitHostPort(J.path);
        if (X?.port === 0) {
          throw new Error("Cannot drain port 0");
        }
        let F = this.boundPorts.get(lw.uriToString(J));
        if (!F) {
          return;
        }
        let V = new Set();
        for (let K of F.listeningServers) {
          let H = this.http2Servers.get(K);
          if (H) {
            for (let z of H.sessions) {
              V.add(z);
              this.closeSession(z, () => {
                V.delete(z);
              });
            }
          }
        }
        if ((W = (I = setTimeout(() => {
          for (let K of V) {
            K.destroy(DH.constants.NGHTTP2_CANCEL);
          }
        }, Y)).unref) !== null && W !== undefined) {
          W.call(I);
        }
      }
      forceShutdown() {
        for (let G of this.boundPorts.values()) {
          G.cancelled = true;
        }
        this.boundPorts.clear();
        for (let G of this.http2Servers.keys()) {
          this.closeServer(G);
        }
        this.sessions.forEach((G, Y) => {
          this.closeSession(Y);
          Y.destroy(DH.constants.NGHTTP2_CANCEL);
        });
        this.sessions.clear();
        oI.unregisterChannelzRef(this.channelzRef);
        this.shutdown = true;
      }
      register(G, Y, I, W, J) {
        if (this.handlers.has(G)) {
          return false;
        }
        this.handlers.set(G, {
          func: Y,
          serialize: I,
          deserialize: W,
          type: J,
          path: G
        });
        return true;
      }
      unregister(G) {
        return this.handlers.delete(G);
      }
      start() {
        if (this.http2Servers.size === 0 || [...this.http2Servers.keys()].every(G => !G.listening)) {
          throw new Error("server must be bound in order to start");
        }
        if (this.started === true) {
          throw new Error("server is already started");
        }
        this.started = true;
      }
      tryShutdown(G) {
        let I = X => {
          oI.unregisterChannelzRef(this.channelzRef);
          G(X);
        };
        let W = 0;
        function J() {
          W--;
          if (W === 0) {
            I();
          }
        }
        this.shutdown = true;
        for (let [X, F] of this.http2Servers.entries()) {
          W++;
          let V = F.channelzRef.name;
          this.trace("Waiting for server " + V + " to close");
          this.closeServer(X, () => {
            this.trace("Server " + V + " finished closing");
            J();
          });
          for (let K of F.sessions.keys()) {
            W++;
            let H = K.socket?.remoteAddress;
            this.trace("Waiting for session " + H + " to close");
            this.closeSession(K, () => {
              this.trace("Session " + H + " finished closing");
              J();
            });
          }
        }
        if (W === 0) {
          I();
        }
      }
      addHttp2Port() {
        throw new Error("Not yet implemented");
      }
      getChannelzRef() {
        return this.channelzRef;
      }
      _verifyContentType(G, Y) {
        let I = Y[DH.constants.HTTP2_HEADER_CONTENT_TYPE];
        if (typeof I !== "string" || !I.startsWith("application/grpc")) {
          G.respond({
            [DH.constants.HTTP2_HEADER_STATUS]: DH.constants.HTTP_STATUS_UNSUPPORTED_MEDIA_TYPE
          }, {
            endStream: true
          });
          return false;
        }
        return true;
      }
      _retrieveHandler(G) {
        _MB("Received call to method " + G + " at address " + this.serverAddressString);
        let Y = this.handlers.get(G);
        if (Y === undefined) {
          _MB("No handler registered for method " + G + ". Sending UNIMPLEMENTED status.");
          return null;
        }
        return Y;
      }
      _respondWithError(G, Y, I = null) {
        var J;
        let X = Object.assign({
          "grpc-status": G.code ?? UY.Status.INTERNAL,
          "grpc-message": G.details,
          [DH.constants.HTTP2_HEADER_STATUS]: DH.constants.HTTP_STATUS_OK,
          [DH.constants.HTTP2_HEADER_CONTENT_TYPE]: "application/grpc+proto"
        }, (J = G.metadata) === null || J === undefined ? undefined : J.toHttp2Headers());
        Y.respond(X, {
          endStream: true
        });
        this.callTracker.addCallFailed();
        if (I !== null && I !== undefined) {
          I.streamTracker.addCallFailed();
        }
      }
      _channelzHandler(G, Y, I) {
        this.onStreamOpened(Y);
        let W = this.sessions.get(Y.session);
        this.callTracker.addCallStarted();
        if (W !== null && W !== undefined) {
          W.streamTracker.addCallStarted();
        }
        if (!this._verifyContentType(Y, I)) {
          this.callTracker.addCallFailed();
          if (W !== null && W !== undefined) {
            W.streamTracker.addCallFailed();
          }
          return;
        }
        let J = I[yMB];
        let X = this._retrieveHandler(J);
        if (!X) {
          this._respondWithError(cq0(J), Y, W);
          return;
        }
        let F = {
          addMessageSent: () => {
            if (W) {
              W.messagesSent += 1;
              W.lastMessageSentTimestamp = new Date();
            }
          },
          addMessageReceived: () => {
            if (W) {
              W.messagesReceived += 1;
              W.lastMessageReceivedTimestamp = new Date();
            }
          },
          onCallEnd: K => {
            if (K.code === UY.Status.OK) {
              this.callTracker.addCallSucceeded();
            } else {
              this.callTracker.addCallFailed();
            }
          },
          onStreamEnd: K => {
            if (W) {
              if (K) {
                W.streamTracker.addCallSucceeded();
              } else {
                W.streamTracker.addCallFailed();
              }
            }
          }
        };
        let V = SMB.getServerInterceptingCall([...G, ...this.interceptors], Y, I, F, X, this.options);
        if (!this._runHandlerForCall(V, X)) {
          this.callTracker.addCallFailed();
          if (W !== null && W !== undefined) {
            W.streamTracker.addCallFailed();
          }
          V.sendStatus({
            code: UY.Status.INTERNAL,
            details: `Unknown handler type: ${X.type}`
          });
        }
      }
      _streamHandler(G, Y, I) {
        this.onStreamOpened(Y);
        if (this._verifyContentType(Y, I) !== true) {
          return;
        }
        let W = I[yMB];
        let J = this._retrieveHandler(W);
        if (!J) {
          this._respondWithError(cq0(W), Y, null);
          return;
        }
        let X = SMB.getServerInterceptingCall([...G, ...this.interceptors], Y, I, null, J, this.options);
        if (!this._runHandlerForCall(X, J)) {
          X.sendStatus({
            code: UY.Status.INTERNAL,
            details: `Unknown handler type: ${J.type}`
          });
        }
      }
      _runHandlerForCall(G, Y) {
        let {
          type: I
        } = Y;
        if (I === "unary") {
          EY5(G, Y);
        } else if (I === "clientStream") {
          $Y5(G, Y);
        } else if (I === "serverStream") {
          wY5(G, Y);
        } else if (I === "bidi") {
          qY5(G, Y);
        } else {
          return false;
        }
        return true;
      }
      _setupHandlers(G, Y) {
        if (G === null) {
          return;
        }
        let I = G.address();
        let W = "null";
        if (I) {
          if (typeof I === "string") {
            W = I;
          } else {
            W = I.address + ":" + I.port;
          }
        }
        this.serverAddressString = W;
        let J = this.channelzEnabled ? this._channelzHandler : this._streamHandler;
        let X = this.channelzEnabled ? this._channelzSessionHandler(G) : this._sessionHandler(G);
        G.on("stream", J.bind(this, Y));
        G.on("session", X);
      }
      _sessionHandler(G) {
        return Y => {
          var I;
          var W;
          if ((I = this.http2Servers.get(G)) !== null && I !== undefined) {
            I.sessions.add(Y);
          }
          let J = null;
          let X = null;
          let F = null;
          let V = false;
          let K = this.enableIdleTimeout(Y);
          if (this.maxConnectionAgeMs !== y11) {
            let w = this.maxConnectionAgeMs / 10;
            let L = Math.random() * w * 2 - w;
            J = setTimeout(() => {
              var T;
              V = true;
              this.trace("Connection dropped by max connection age: " + Y.socket?.remoteAddress);
              try {
                Y.goaway(DH.constants.NGHTTP2_NO_ERROR, 2147483647, kMB);
              } catch (M) {
                Y.destroy();
                return;
              }
              Y.close();
              if (this.maxConnectionAgeGraceMs !== y11) {
                X = setTimeout(() => {
                  Y.destroy();
                }, this.maxConnectionAgeGraceMs);
                if ((T = X.unref) !== null && T !== undefined) {
                  T.call(X);
                }
              }
            }, this.maxConnectionAgeMs + L);
            if ((W = J.unref) !== null && W !== undefined) {
              W.call(J);
            }
          }
          let H = () => {
            if (F) {
              clearTimeout(F);
              F = null;
            }
          };
          let z = () => {
            return !Y.destroyed && this.keepaliveTimeMs < dq0 && this.keepaliveTimeMs > 0;
          };
          let D;
          let C = () => {
            var w;
            if (!z()) {
              return;
            }
            this.keepaliveTrace("Starting keepalive timer for " + this.keepaliveTimeMs + "ms");
            F = setTimeout(() => {
              H();
              D();
            }, this.keepaliveTimeMs);
            if ((w = F.unref) !== null && w !== undefined) {
              w.call(F);
            }
          };
          D = () => {
            var w;
            if (!z()) {
              return;
            }
            this.keepaliveTrace("Sending ping with timeout " + this.keepaliveTimeoutMs + "ms");
            let L = "";
            try {
              if (!Y.ping((T, M, P) => {
                H();
                if (T) {
                  this.keepaliveTrace("Ping failed with error: " + T.message);
                  V = true;
                  Y.close();
                } else {
                  this.keepaliveTrace("Received ping response");
                  C();
                }
              })) {
                L = "Ping returned false";
              }
            } catch (N) {
              L = (N instanceof Error ? N.message : "") || "Unknown error";
            }
            if (L) {
              this.keepaliveTrace("Ping send failed: " + L);
              this.trace("Connection dropped due to ping send error: " + L);
              V = true;
              Y.close();
              return;
            }
            F = setTimeout(() => {
              H();
              this.keepaliveTrace("Ping timeout passed without response");
              this.trace("Connection dropped by keepalive timeout");
              V = true;
              Y.close();
            }, this.keepaliveTimeoutMs);
            if ((w = F.unref) !== null && w !== undefined) {
              w.call(F);
            }
          };
          C();
          Y.on("close", () => {
            var L;
            if (!V) {
              this.trace(`Connection dropped by client ${Y.socket?.remoteAddress}`);
            }
            if (J) {
              clearTimeout(J);
            }
            if (X) {
              clearTimeout(X);
            }
            H();
            if (K !== null) {
              clearTimeout(K.timeout);
              this.sessionIdleTimeouts.delete(Y);
            }
            if ((L = this.http2Servers.get(G)) !== null && L !== undefined) {
              L.sessions.delete(Y);
            }
          });
        };
      }
      _channelzSessionHandler(G) {
        return Y => {
          var J;
          var X;
          let F = oI.registerChannelzSocket(Y.socket?.remoteAddress ?? "unknown", this.getChannelzSessionInfo.bind(this, Y), this.channelzEnabled);
          let V = {
            ref: F,
            streamTracker: new oI.ChannelzCallTracker(),
            messagesSent: 0,
            messagesReceived: 0,
            keepAlivesSent: 0,
            lastMessageSentTimestamp: null,
            lastMessageReceivedTimestamp: null
          };
          if ((J = this.http2Servers.get(G)) !== null && J !== undefined) {
            J.sessions.add(Y);
          }
          this.sessions.set(Y, V);
          let K = `${Y.socket.remoteAddress}:${Y.socket.remotePort}`;
          this.channelzTrace.addTrace("CT_INFO", "Connection established by client " + K);
          this.trace("Connection established by client " + K);
          this.sessionChildrenTracker.refChild(F);
          let H = null;
          let z = null;
          let D = null;
          let C = false;
          let w = this.enableIdleTimeout(Y);
          if (this.maxConnectionAgeMs !== y11) {
            let P = this.maxConnectionAgeMs / 10;
            let _ = Math.random() * P * 2 - P;
            H = setTimeout(() => {
              var b;
              C = true;
              this.channelzTrace.addTrace("CT_INFO", "Connection dropped by max connection age from " + K);
              try {
                Y.goaway(DH.constants.NGHTTP2_NO_ERROR, 2147483647, kMB);
              } catch (j) {
                Y.destroy();
                return;
              }
              Y.close();
              if (this.maxConnectionAgeGraceMs !== y11) {
                z = setTimeout(() => {
                  Y.destroy();
                }, this.maxConnectionAgeGraceMs);
                if ((b = z.unref) !== null && b !== undefined) {
                  b.call(z);
                }
              }
            }, this.maxConnectionAgeMs + _);
            if ((X = H.unref) !== null && X !== undefined) {
              X.call(H);
            }
          }
          let L = () => {
            if (D) {
              clearTimeout(D);
              D = null;
            }
          };
          let N = () => {
            return !Y.destroyed && this.keepaliveTimeMs < dq0 && this.keepaliveTimeMs > 0;
          };
          let T;
          let M = () => {
            var P;
            if (!N()) {
              return;
            }
            this.keepaliveTrace("Starting keepalive timer for " + this.keepaliveTimeMs + "ms");
            D = setTimeout(() => {
              L();
              T();
            }, this.keepaliveTimeMs);
            if ((P = D.unref) !== null && P !== undefined) {
              P.call(D);
            }
          };
          T = () => {
            var P;
            if (!N()) {
              return;
            }
            this.keepaliveTrace("Sending ping with timeout " + this.keepaliveTimeoutMs + "ms");
            let _ = "";
            try {
              if (!Y.ping((j, l, u) => {
                L();
                if (j) {
                  this.keepaliveTrace("Ping failed with error: " + j.message);
                  this.channelzTrace.addTrace("CT_INFO", "Connection dropped due to error of a ping frame " + j.message + " return in " + l);
                  C = true;
                  Y.close();
                } else {
                  this.keepaliveTrace("Received ping response");
                  M();
                }
              })) {
                _ = "Ping returned false";
              }
            } catch (b) {
              _ = (b instanceof Error ? b.message : "") || "Unknown error";
            }
            if (_) {
              this.keepaliveTrace("Ping send failed: " + _);
              this.channelzTrace.addTrace("CT_INFO", "Connection dropped due to ping send error: " + _);
              C = true;
              Y.close();
              return;
            }
            V.keepAlivesSent += 1;
            D = setTimeout(() => {
              L();
              this.keepaliveTrace("Ping timeout passed without response");
              this.channelzTrace.addTrace("CT_INFO", "Connection dropped by keepalive timeout from " + K);
              C = true;
              Y.close();
            }, this.keepaliveTimeoutMs);
            if ((P = D.unref) !== null && P !== undefined) {
              P.call(D);
            }
          };
          M();
          Y.on("close", () => {
            var P;
            if (!C) {
              this.channelzTrace.addTrace("CT_INFO", "Connection dropped by client " + K);
            }
            this.sessionChildrenTracker.unrefChild(F);
            oI.unregisterChannelzRef(F);
            if (H) {
              clearTimeout(H);
            }
            if (z) {
              clearTimeout(z);
            }
            L();
            if (w !== null) {
              clearTimeout(w.timeout);
              this.sessionIdleTimeouts.delete(Y);
            }
            if ((P = this.http2Servers.get(G)) !== null && P !== undefined) {
              P.sessions.delete(Y);
            }
            this.sessions.delete(Y);
          });
        };
      }
      enableIdleTimeout(G) {
        var Y;
        var I;
        if (this.sessionIdleTimeout >= jMB) {
          return null;
        }
        let W = {
          activeStreams: 0,
          lastIdle: Date.now(),
          onClose: this.onStreamClose.bind(this, G),
          timeout: setTimeout(this.onIdleTimeout, this.sessionIdleTimeout, this, G)
        };
        if ((I = (Y = W.timeout).unref) !== null && I !== undefined) {
          I.call(Y);
        }
        this.sessionIdleTimeouts.set(G, W);
        let {
          socket: J
        } = G;
        this.trace("Enable idle timeout for " + J.remoteAddress + ":" + J.remotePort);
        return W;
      }
      onIdleTimeout(G, Y) {
        let {
          socket: I
        } = Y;
        let W = G.sessionIdleTimeouts.get(Y);
        if (W !== undefined && W.activeStreams === 0) {
          if (Date.now() - W.lastIdle >= G.sessionIdleTimeout) {
            G.trace("Session idle timeout triggered for " + I?.remoteAddress + ":" + I?.remotePort + " last idle at " + W.lastIdle);
            G.closeSession(Y);
          } else {
            W.timeout.refresh();
          }
        }
      }
      onStreamOpened(G) {
        let Y = G.session;
        let I = this.sessionIdleTimeouts.get(Y);
        if (I) {
          I.activeStreams += 1;
          G.once("close", I.onClose);
        }
      }
      onStreamClose(G) {
        let W = this.sessionIdleTimeouts.get(G);
        if (W) {
          W.activeStreams -= 1;
          if (W.activeStreams === 0) {
            W.lastIdle = Date.now();
            W.timeout.refresh();
            this.trace("Session onStreamClose" + G.socket?.remoteAddress + ":" + G.socket?.remotePort + " at " + W.lastIdle);
          }
        }
      }
    };
    (() => {
      let Z = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : undefined;
      Q = [DY5("Calling start() is no longer necessary. It can be safely omitted.")];
      FY5(A, null, Q, {
        kind: "method",
        name: "start",
        static: false,
        private: false,
        access: {
          has: G => "start" in G,
          get: G => G.start
        },
        metadata: Z
      }, null, B);
      if (Z) {
        Object.defineProperty(A, Symbol.metadata, {
          enumerable: true,
          configurable: true,
          writable: true,
          value: Z
        });
      }
    })();
    return A;
  })();
  Kv.Server = UY5;
  async function EY5(A, B) {
    let Q;
    function Z(I, W, J, X) {
      if (I) {
        A.sendStatus(_11.serverErrorToStatus(I, J));
        return;
      }
      A.sendMessage(W, () => {
        A.sendStatus({
          code: UY.Status.OK,
          details: "OK",
          metadata: J ?? null
        });
      });
    }
    let G;
    let Y = null;
    A.start({
      onReceiveMetadata(I) {
        G = I;
        A.startRead();
      },
      onReceiveMessage(I) {
        if (Y) {
          A.sendStatus({
            code: UY.Status.UNIMPLEMENTED,
            details: `Received a second request message for server streaming method ${B.path}`,
            metadata: null
          });
          return;
        }
        Y = I;
        A.startRead();
      },
      onReceiveHalfClose() {
        if (!Y) {
          A.sendStatus({
            code: UY.Status.UNIMPLEMENTED,
            details: `Received no request message for server streaming method ${B.path}`,
            metadata: null
          });
          return;
        }
        Q = new _11.ServerWritableStreamImpl(B.path, A, G, Y);
        try {
          B.func(Q, Z);
        } catch (I) {
          A.sendStatus({
            code: UY.Status.UNKNOWN,
            details: `Server method handler threw error ${I.message}`,
            metadata: null
          });
        }
      },
      onCancel() {
        if (Q) {
          Q.cancelled = true;
          Q.emit("cancelled", "cancelled");
        }
      }
    });
  }
  function $Y5(A, B) {
    let Q;
    function Z(G, Y, I, W) {
      if (G) {
        A.sendStatus(_11.serverErrorToStatus(G, I));
        return;
      }
      A.sendMessage(Y, () => {
        A.sendStatus({
          code: UY.Status.OK,
          details: "OK",
          metadata: I ?? null
        });
      });
    }
    A.start({
      onReceiveMetadata(G) {
        Q = new _11.ServerDuplexStreamImpl(B.path, A, G);
        try {
          B.func(Q, Z);
        } catch (Y) {
          A.sendStatus({
            code: UY.Status.UNKNOWN,
            details: `Server method handler threw error ${Y.message}`,
            metadata: null
          });
        }
      },
      onReceiveMessage(G) {
        Q.push(G);
      },
      onReceiveHalfClose() {
        Q.push(null);
      },
      onCancel() {
        if (Q) {
          Q.cancelled = true;
          Q.emit("cancelled", "cancelled");
          Q.destroy();
        }
      }
    });
  }
  function wY5(A, B) {
    let Q;
    let Z;
    let G = null;
    A.start({
      onReceiveMetadata(Y) {
        Z = Y;
        A.startRead();
      },
      onReceiveMessage(Y) {
        if (G) {
          A.sendStatus({
            code: UY.Status.UNIMPLEMENTED,
            details: `Received a second request message for server streaming method ${B.path}`,
            metadata: null
          });
          return;
        }
        G = Y;
        A.startRead();
      },
      onReceiveHalfClose() {
        if (!G) {
          A.sendStatus({
            code: UY.Status.UNIMPLEMENTED,
            details: `Received no request message for server streaming method ${B.path}`,
            metadata: null
          });
          return;
        }
        Q = new _11.ServerWritableStreamImpl(B.path, A, Z, G);
        try {
          B.func(Q);
        } catch (Y) {
          A.sendStatus({
            code: UY.Status.UNKNOWN,
            details: `Server method handler threw error ${Y.message}`,
            metadata: null
          });
        }
      },
      onCancel() {
        if (Q) {
          Q.cancelled = true;
          Q.emit("cancelled", "cancelled");
          Q.destroy();
        }
      }
    });
  }
  function qY5(A, B) {
    let Q;
    A.start({
      onReceiveMetadata(Z) {
        Q = new _11.ServerDuplexStreamImpl(B.path, A, Z);
        try {
          B.func(Q);
        } catch (G) {
          A.sendStatus({
            code: UY.Status.UNKNOWN,
            details: `Server method handler threw error ${G.message}`,
            metadata: null
          });
        }
      },
      onReceiveMessage(Z) {
        Q.push(Z);
      },
      onReceiveHalfClose() {
        Q.push(null);
      },
      onCancel() {
        if (Q) {
          Q.cancelled = true;
          Q.emit("cancelled", "cancelled");
          Q.destroy();
        }
      }
    });
  }
}