class Ca2 {
    get accessToken() {
      if (this.rawToken) {
        return this.rawToken.access_token;
      } else {
        return undefined;
      }
    }
    get idToken() {
      if (this.rawToken) {
        return this.rawToken.id_token;
      } else {
        return undefined;
      }
    }
    get tokenType() {
      if (this.rawToken) {
        return this.rawToken.token_type;
      } else {
        return undefined;
      }
    }
    get refreshToken() {
      if (this.rawToken) {
        return this.rawToken.refresh_token;
      } else {
        return undefined;
      }
    }
    constructor(A) {
      $w.add(this);
      this.transporter = {
        request: B => C$6.request(B)
      };
      dt.set(this, undefined);
      Ew(this, $w, "m", cV0).call(this, A);
    }
    hasExpired() {
      let A = new Date().getTime();
      if (this.rawToken && this.expiresAt) {
        return A >= this.expiresAt;
      } else {
        return true;
      }
    }
    isTokenExpiring() {
      let B = new Date().getTime();
      let Q = this.eagerRefreshThresholdMillis ?? 0;
      if (this.rawToken && this.expiresAt) {
        return this.expiresAt <= B + Q;
      } else {
        return true;
      }
    }
    getToken(A, B = {}) {
      if (typeof A === "object") {
        B = A;
        A = undefined;
      }
      B = Object.assign({
        forceRefresh: false
      }, B);
      if (A) {
        let Q = A;
        Ew(this, $w, "m", mV0).call(this, B).then(Z => Q(null, Z), A);
        return;
      }
      return Ew(this, $w, "m", mV0).call(this, B);
    }
    async getCredentials(A) {
      switch (E$6.extname(A)) {
        case ".json":
          {
            let Q = await za2(A, "utf8");
            let Z = JSON.parse(Q);
            let G = Z.private_key;
            let Y = Z.client_email;
            if (!G || !Y) {
              throw new ct("private_key and client_email are required.", "MISSING_CREDENTIALS");
            }
            return {
              privateKey: G,
              clientEmail: Y
            };
          }
        case ".der":
        case ".crt":
        case ".pem":
          return {
            privateKey: await za2(A, "utf8")
          };
        case ".p12":
        case ".pfx":
          throw new ct("*.p12 certificates are not supported after v6.1.2. Consider utilizing *.json format or converting *.p12 to *.pem using the OpenSSL CLI.", "UNKNOWN_CERTIFICATE_TYPE");
        default:
          throw new ct("Unknown certificate type. Type is determined based on file extension. Current supported extensions are *.json, and *.pem.", "UNKNOWN_CERTIFICATE_TYPE");
      }
    }
    revokeToken(A) {
      if (A) {
        Ew(this, $w, "m", dV0).call(this).then(() => A(), A);
        return;
      }
      return Ew(this, $w, "m", dV0).call(this);
    }
  }