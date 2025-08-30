class QeA {
    #A = 0;
    #B = 0;
    #Q = new Map();
    dualStack = true;
    affinity = null;
    lookup = null;
    pick = null;
    constructor(A) {
      this.#A = A.maxTTL;
      this.#B = A.maxItems;
      this.dualStack = A.dualStack;
      this.affinity = A.affinity;
      this.lookup = A.lookup ?? this.#Z;
      this.pick = A.pick ?? this.#G;
    }
    get full() {
      return this.#Q.size === this.#B;
    }
    runLookup(A, B, Q) {
      let Z = this.#Q.get(A.hostname);
      if (Z == null && this.full) {
        Q(null, A.origin);
        return;
      }
      let G = {
        affinity: this.affinity,
        dualStack: this.dualStack,
        lookup: this.lookup,
        pick: this.pick,
        ...B.dns,
        maxTTL: this.#A,
        maxItems: this.#B
      };
      if (Z == null) {
        this.lookup(A, G, (Y, I) => {
          if (Y || I == null || I.length === 0) {
            Q(Y ?? new XG4("No DNS entries found"));
            return;
          }
          this.setRecords(A, I);
          let W = this.#Q.get(A.hostname);
          let J = this.pick(A, W, G.affinity);
          let X;
          if (typeof J.port === "number") {
            X = `:${J.port}`;
          } else if (A.port !== "") {
            X = `:${A.port}`;
          } else {
            X = "";
          }
          Q(null, `${A.protocol}//${J.family === 6 ? `[${J.address}]` : J.address}${X}`);
        });
      } else {
        let Y = this.pick(A, Z, G.affinity);
        if (Y == null) {
          this.#Q.delete(A.hostname);
          this.runLookup(A, B, Q);
          return;
        }
        let I;
        if (typeof Y.port === "number") {
          I = `:${Y.port}`;
        } else if (A.port !== "") {
          I = `:${A.port}`;
        } else {
          I = "";
        }
        Q(null, `${A.protocol}//${Y.family === 6 ? `[${Y.address}]` : Y.address}${I}`);
      }
    }
    #Z(A, B, Q) {
      WG4(A.hostname, {
        all: true,
        family: this.dualStack === false ? this.affinity : 0,
        order: "ipv4first"
      }, (Z, G) => {
        if (Z) {
          return Q(Z);
        }
        let Y = new Map();
        for (let I of G) {
          Y.set(`${I.address}:${I.family}`, I);
        }
        Q(null, Y.values());
      });
    }
    #G(A, B, Q) {
      let Z = null;
      let {
        records: G,
        offset: Y
      } = B;
      let I;
      if (this.dualStack) {
        if (Q == null) {
          if (Y == null || Y === BeA) {
            B.offset = 0;
            Q = 4;
          } else {
            B.offset++;
            Q = (B.offset & 1) === 1 ? 6 : 4;
          }
        }
        if (G[Q] != null && G[Q].ips.length > 0) {
          I = G[Q];
        } else {
          I = G[Q === 4 ? 6 : 4];
        }
      } else {
        I = G[Q];
      }
      if (I == null || I.ips.length === 0) {
        return Z;
      }
      if (I.offset == null || I.offset === BeA) {
        I.offset = 0;
      } else {
        I.offset++;
      }
      let W = I.offset % I.ips.length;
      Z = I.ips[W] ?? null;
      if (Z == null) {
        return Z;
      }
      if (Date.now() - Z.timestamp > Z.ttl) {
        I.ips.splice(W, 1);
        return this.pick(A, B, Q);
      }
      return Z;
    }
    setRecords(A, B) {
      let Q = Date.now();
      let Z = {
        records: {
          4: null,
          6: null
        }
      };
      for (let G of B) {
        G.timestamp = Q;
        if (typeof G.ttl === "number") {
          G.ttl = Math.min(G.ttl, this.#A);
        } else {
          G.ttl = this.#A;
        }
        let Y = Z.records[G.family] ?? {
          ips: []
        };
        Y.ips.push(G);
        Z.records[G.family] = Y;
      }
      this.#Q.set(A.hostname, Z);
    }
    getHandler(A, B) {
      return new ZeA(this, A, B);
    }
  }