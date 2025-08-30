Ez => {
  var hiA = Ez && Ez.__createBinding || (Object.create ? function (A, B, Q, Z = Q) {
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
  var zQ4 = Ez && Ez.__setModuleDefault || (Object.create ? function (A, B) {
    Object.defineProperty(A, "default", {
      enumerable: true,
      value: B
    });
  } : function (A, B) {
    A.default = B;
  });
  var giA = Ez && Ez.__importStar || function (A) {
    if (A && A.__esModule) {
      return A;
    }
    var B = {};
    if (A != null) {
      for (var Q in A) {
        if (Q !== "default" && Object.prototype.hasOwnProperty.call(A, Q)) {
          hiA(B, A, Q);
        }
      }
    }
    zQ4(B, A);
    return B;
  };
  var DQ4 = Ez && Ez.__exportStar || function (A, B) {
    for (var Q in A) {
      if (Q !== "default" && !Object.prototype.hasOwnProperty.call(B, Q)) {
        hiA(B, A, Q);
      }
    }
  };
  Object.defineProperty(Ez, "__esModule", {
    value: true
  });
  Ez.Agent = undefined;
  var CQ4 = giA(X1("net"));
  var fiA = giA(X1("http"));
  var UQ4 = X1("https");
  DQ4(biA(), Ez);
  var sN = Symbol("AgentBaseInternalState");
  class uiA extends fiA.Agent {
    constructor(A) {
      super(A);
      this[sN] = {};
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
    incrementSockets(A) {
      if (this.maxSockets === Infinity && this.maxTotalSockets === Infinity) {
        return null;
      }
      if (!this.sockets[A]) {
        this.sockets[A] = [];
      }
      let B = new CQ4.Socket({
        writable: false
      });
      this.sockets[A].push(B);
      this.totalSocketCount++;
      return B;
    }
    decrementSockets(A, B) {
      if (!this.sockets[A] || B === null) {
        return;
      }
      let Q = this.sockets[A];
      let Z = Q.indexOf(B);
      if (Z !== -1) {
        Q.splice(Z, 1);
        this.totalSocketCount--;
        if (Q.length === 0) {
          delete this.sockets[A];
        }
      }
    }
    getName(A) {
      if (typeof A.secureEndpoint === "boolean" ? A.secureEndpoint : this.isSecureEndpoint(A)) {
        return UQ4.Agent.prototype.getName.call(this, A);
      }
      return super.getName(A);
    }
    createSocket(A, B, Q) {
      let Z = {
        ...B,
        secureEndpoint: this.isSecureEndpoint(B)
      };
      let G = this.getName(Z);
      let Y = this.incrementSockets(G);
      Promise.resolve().then(() => this.connect(A, Z)).then(I => {
        this.decrementSockets(G, Y);
        if (I instanceof fiA.Agent) {
          try {
            return I.addRequest(A, Z);
          } catch (W) {
            return Q(W);
          }
        }
        this[sN].currentSocket = I;
        super.createSocket(A, B, Q);
      }, I => {
        this.decrementSockets(G, Y);
        Q(I);
      });
    }
    createConnection() {
      let A = this[sN].currentSocket;
      this[sN].currentSocket = undefined;
      if (!A) {
        throw new Error("No socket was returned in the `connect()` function");
      }
      return A;
    }
    get defaultPort() {
      return this[sN].defaultPort ?? (this.protocol === "https:" ? 443 : 80);
    }
    set defaultPort(A) {
      if (this[sN]) {
        this[sN].defaultPort = A;
      }
    }
    get protocol() {
      return this[sN].protocol ?? (this.isSecureEndpoint() ? "https:" : "http:");
    }
    set protocol(A) {
      if (this[sN]) {
        this[sN].protocol = A;
      }
    }
  }
  Ez.Agent = uiA;
}