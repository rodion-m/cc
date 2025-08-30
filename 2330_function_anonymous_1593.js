$a2 => {
  Object.defineProperty($a2, "__esModule", {
    value: true
  });
  $a2.JWTAccess = undefined;
  var q$6 = uV0();
  var N$6 = Kx();
  var Ea2 = {
    alg: "RS256",
    typ: "JWT"
  };
  class lV0 {
    constructor(A, B, Q, Z) {
      this.cache = new N$6.LRUCache({
        capacity: 500,
        maxAge: 3600000
      });
      this.email = A;
      this.key = B;
      this.keyId = Q;
      this.eagerRefreshThresholdMillis = Z ?? 300000;
    }
    getCachedKey(A, B) {
      let Q = A;
      if (B && Array.isArray(B) && B.length) {
        Q = A ? `${A}_${B.join("_")}` : `${B.join("_")}`;
      } else if (typeof B === "string") {
        Q = A ? `${A}_${B}` : B;
      }
      if (!Q) {
        throw Error("Scopes or url must be provided");
      }
      return Q;
    }
    getRequestHeaders(A, B, Q) {
      let Z = this.getCachedKey(A, Q);
      let G = this.cache.get(Z);
      let Y = Date.now();
      if (G && G.expiration - Y > this.eagerRefreshThresholdMillis) {
        return G.headers;
      }
      let I = Math.floor(Date.now() / 1000);
      let W = lV0.getExpirationTime(I);
      let J;
      if (Array.isArray(Q)) {
        Q = Q.join(" ");
      }
      if (Q) {
        J = {
          iss: this.email,
          sub: this.email,
          scope: Q,
          exp: W,
          iat: I
        };
      } else {
        J = {
          iss: this.email,
          sub: this.email,
          aud: A,
          exp: W,
          iat: I
        };
      }
      if (B) {
        for (let H in J) {
          if (B[H]) {
            throw new Error(`The '${H}' property is not allowed when passing additionalClaims. This claim is included in the JWT by default.`);
          }
        }
      }
      let X = this.keyId ? {
        ...Ea2,
        kid: this.keyId
      } : Ea2;
      let F = Object.assign(J, B);
      let K = {
        Authorization: `Bearer ${q$6.sign({
          header: X,
          payload: F,
          secret: this.key
        })}`
      };
      this.cache.set(Z, {
        expiration: W * 1000,
        headers: K
      });
      return K;
    }
    static getExpirationTime(A) {
      return A + 3600;
    }
    fromJSON(A) {
      if (!A) {
        throw new Error("Must pass in a JSON object containing the service account auth settings.");
      }
      if (!A.client_email) {
        throw new Error("The incoming JSON object does not contain a client_email field");
      }
      if (!A.private_key) {
        throw new Error("The incoming JSON object does not contain a private_key field");
      }
      this.email = A.client_email;
      this.key = A.private_key;
      this.keyId = A.private_key_id;
      this.projectId = A.project_id;
    }
    fromStream(A, B) {
      if (B) {
        this.fromStreamAsync(A).then(() => B(), B);
      } else {
        return this.fromStreamAsync(A);
      }
    }
    fromStreamAsync(A) {
      return new Promise((B, Q) => {
        if (!A) {
          Q(new Error("Must pass in a stream containing the service account auth settings."));
        }
        let Z = "";
        A.setEncoding("utf8").on("data", G => Z += G).on("error", Q).on("end", () => {
          try {
            let G = JSON.parse(Z);
            this.fromJSON(G);
            B();
          } catch (G) {
            Q(G);
          }
        });
      });
    }
  }
  $a2.JWTAccess = lV0;
}