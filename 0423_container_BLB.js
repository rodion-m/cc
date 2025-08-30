class BLB {
    constructor(A) {
      this.channelTarget = A;
      this.session = null;
      this.isShutdown = false;
    }
    trace(A) {
      R11.trace(VY1.LogVerbosity.DEBUG, Dq0, zq0.uriToString(this.channelTarget) + " " + A);
    }
    createSession(A, B, Q) {
      if (this.isShutdown) {
        return Promise.reject();
      }
      if (A.socket.closed) {
        return Promise.reject("Connection closed before starting HTTP/2 handshake");
      }
      return new Promise((Z, G) => {
        let I = null;
        let W = this.channelTarget;
        if ("grpc.http_connect_target" in Q) {
          let D = zq0.parseUri(Q["grpc.http_connect_target"]);
          if (D) {
            W = D;
            I = zq0.uriToString(D);
          }
        }
        let J = A.secure ? "https" : "http";
        let X = $Z5.getDefaultAuthority(W);
        let F = () => {
          var D;
          if ((D = this.session) !== null && D !== undefined) {
            D.destroy();
          }
          this.session = null;
          setImmediate(() => {
            if (!z) {
              z = true;
              G(`${H.trim()} (${new Date().toISOString()})`);
            }
          });
        };
        let V = D => {
          var C;
          if ((C = this.session) !== null && C !== undefined) {
            C.destroy();
          }
          H = D.message;
          this.trace("connection failed with error " + H);
          if (!z) {
            z = true;
            G(`${H} (${new Date().toISOString()})`);
          }
        };
        let K = Pv1.connect(`${J}://${X}`, {
          createConnection: (D, C) => {
            return A.socket;
          },
          settings: {
            initialWindowSize: Q["grpc-node.flow_control_window"] ?? Pv1.getDefaultSettings().initialWindowSize
          }
        });
        this.session = K;
        let H = "Failed to connect";
        let z = false;
        K.unref();
        K.once("remoteSettings", () => {
          K.removeAllListeners();
          A.socket.removeListener("close", F);
          A.socket.removeListener("error", V);
          Z(new ALB(K, B, Q, I));
          this.session = null;
        });
        K.once("close", F);
        K.once("error", V);
        A.socket.once("close", F);
        A.socket.once("error", V);
      });
    }
    tcpConnect(A, B) {
      return EZ5.getProxiedConnection(A, B).then(Q => {
        if (Q) {
          return Q;
        } else {
          return new Promise((Z, G) => {
            let Y = () => {
              G(new Error("Socket closed"));
            };
            let I = J => {
              G(J);
            };
            let W = wZ5.connect(A, () => {
              W.removeListener("close", Y);
              W.removeListener("error", I);
              Z(W);
            });
            W.once("close", Y);
            W.once("error", I);
          });
        }
      });
    }
    async connect(A, B, Q) {
      if (this.isShutdown) {
        return Promise.reject();
      }
      let Z = null;
      let G = null;
      let Y = Tv1.subchannelAddressToString(A);
      try {
        this.trace(Y + " Waiting for secureConnector to be ready");
        await B.waitForReady();
        this.trace(Y + " secureConnector is ready");
        Z = await this.tcpConnect(A, Q);
        this.trace(Y + " Established TCP connection");
        G = await B.connect(Z);
        this.trace(Y + " Established secure connection");
        return this.createSession(G, A, Q);
      } catch (I) {
        if (Z !== null && Z !== undefined) {
          Z.destroy();
        }
        if (G !== null && G !== undefined) {
          G.socket.destroy();
        }
        throw I;
      }
    }
    shutdown() {
      var A;
      this.isShutdown = true;
      if ((A = this.session) !== null && A !== undefined) {
        A.close();
      }
      this.session = null;
    }
  }