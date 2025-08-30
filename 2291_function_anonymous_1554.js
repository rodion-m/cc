yU => {
  var LC6 = yU && yU.__importDefault || function (A) {
    if (A && A.__esModule) {
      return A;
    } else {
      return {
        default: A
      };
    }
  };
  var mp2;
  Object.defineProperty(yU, "__esModule", {
    value: true
  });
  yU.GaxiosError = yU.GAXIOS_ERROR_SYMBOL = undefined;
  yU.defaultErrorRedactor = cp2;
  var MC6 = X1("url");
  var GV0 = up2();
  var dp2 = LC6(PF0());
  yU.GAXIOS_ERROR_SYMBOL = Symbol.for(`${GV0.pkg.name}-gaxios-error`);
  class YV0 extends Error {
    static [(mp2 = yU.GAXIOS_ERROR_SYMBOL, Symbol.hasInstance)](A) {
      if (A && typeof A === "object" && yU.GAXIOS_ERROR_SYMBOL in A && A[yU.GAXIOS_ERROR_SYMBOL] === GV0.pkg.version) {
        return true;
      }
      return Function.prototype[Symbol.hasInstance].call(YV0, A);
    }
    constructor(A, B, Q, Z) {
      super(A);
      this.config = B;
      this.response = Q;
      this.error = Z;
      this[mp2] = GV0.pkg.version;
      this.config = dp2.default(true, {}, B);
      if (this.response) {
        this.response.config = dp2.default(true, {}, this.response.config);
      }
      if (this.response) {
        try {
          this.response.data = OC6(this.config.responseType, this.response?.data);
        } catch (Y) {}
        this.status = this.response.status;
      }
      if (Z && "code" in Z && Z.code) {
        this.code = Z.code;
      }
      if (B.errorRedactor) {
        B.errorRedactor({
          config: this.config,
          response: this.response
        });
      }
    }
  }
  yU.GaxiosError = YV0;
  function OC6(A, B) {
    switch (A) {
      case "stream":
        return B;
      case "json":
        return JSON.parse(JSON.stringify(B));
      case "arraybuffer":
        return JSON.parse(Buffer.from(B).toString("utf8"));
      case "blob":
        return JSON.parse(B.text());
      default:
        return B;
    }
  }
  function cp2(A) {
    function Q(Y) {
      if (!Y) {
        return;
      }
      for (let I of Object.keys(Y)) {
        if (/^authentication$/i.test(I)) {
          Y[I] = "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.";
        }
        if (/^authorization$/i.test(I)) {
          Y[I] = "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.";
        }
        if (/secret/i.test(I)) {
          Y[I] = "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.";
        }
      }
    }
    function Z(Y, I) {
      if (typeof Y === "object" && Y !== null && typeof Y[I] === "string") {
        let W = Y[I];
        if (/grant_type=/i.test(W) || /assertion=/i.test(W) || /secret/i.test(W)) {
          Y[I] = "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.";
        }
      }
    }
    function G(Y) {
      if (typeof Y === "object" && Y !== null) {
        if ("grant_type" in Y) {
          Y.grant_type = "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.";
        }
        if ("assertion" in Y) {
          Y.assertion = "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.";
        }
        if ("client_secret" in Y) {
          Y.client_secret = "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.";
        }
      }
    }
    if (A.config) {
      Q(A.config.headers);
      Z(A.config, "data");
      G(A.config.data);
      Z(A.config, "body");
      G(A.config.body);
      try {
        let Y = new MC6.URL("", A.config.url);
        if (Y.searchParams.has("token")) {
          Y.searchParams.set("token", "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.");
        }
        if (Y.searchParams.has("client_secret")) {
          Y.searchParams.set("client_secret", "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.");
        }
        A.config.url = Y.toString();
      } catch (Y) {}
    }
    if (A.response) {
      cp2({
        config: A.response.config
      });
      Q(A.response.headers);
      Z(A.response, "data");
      G(A.response.data);
    }
    return A;
  }
}