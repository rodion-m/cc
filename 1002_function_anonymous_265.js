Li0 => {
  var {
    _nullishCoalesce: wi0
  } = EA();
  Object.defineProperty(Li0, "__esModule", {
    value: true
  });
  var qi0 = X1("http");
  X1("https");
  var oq = Symbol("AgentBaseInternalState");
  class Ni0 extends qi0.Agent {
    constructor(A) {
      super(A);
      this[oq] = {};
    }
    isSecureEndpoint(A) {
      if (A) {
        if (typeof A.secureEndpoint === "boolean") {
          return A.secureEndpoint;
        }
        if (typeof A.protocol === "string") {
          return A.protocol === "https:";
        }
      }
      let {
        stack: B
      } = new Error();
      if (typeof B !== "string") {
        return false;
      }
      return B.split(`
`).some(Q => Q.indexOf("(https.js:") !== -1 || Q.indexOf("node:https:") !== -1);
    }
    createSocket(A, B, Q) {
      let Z = {
        ...B,
        secureEndpoint: this.isSecureEndpoint(B)
      };
      Promise.resolve().then(() => this.connect(A, Z)).then(G => {
        if (G instanceof qi0.Agent) {
          return G.addRequest(A, Z);
        }
        this[oq].currentSocket = G;
        super.createSocket(A, B, Q);
      }, Q);
    }
    createConnection() {
      let A = this[oq].currentSocket;
      this[oq].currentSocket = undefined;
      if (!A) {
        throw new Error("No socket was returned in the `connect()` function");
      }
      return A;
    }
    get defaultPort() {
      return wi0(this[oq].defaultPort, () => this.protocol === "https:" ? 443 : 80);
    }
    set defaultPort(A) {
      if (this[oq]) {
        this[oq].defaultPort = A;
      }
    }
    get protocol() {
      return wi0(this[oq].protocol, () => this.isSecureEndpoint() ? "https:" : "http:");
    }
    set protocol(A) {
      if (this[oq]) {
        this[oq].protocol = A;
      }
    }
  }
  Li0.Agent = Ni0;
}