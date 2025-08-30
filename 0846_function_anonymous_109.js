S21 => {
  var cf0 = S21 && S21.__awaiter || function (A, B, Q, Z) {
    function G(Y) {
      if (Y instanceof Q) {
        return Y;
      } else {
        return new Q(function (I) {
          I(Y);
        });
      }
    }
    return new (Q ||= Promise)(function (Y, I) {
      function W(F) {
        try {
          X(Z.next(F));
        } catch (V) {
          I(V);
        }
      }
      function J(F) {
        try {
          X(Z.throw(F));
        } catch (V) {
          I(V);
        }
      }
      function X(F) {
        if (F.done) {
          Y(F.value);
        } else {
          G(F.value).then(W, J);
        }
      }
      X((Z = Z.apply(A, B || [])).next());
    });
  };
  Object.defineProperty(S21, "__esModule", {
    value: true
  });
  var WF1 = bj();
  var N5Q = df0();
  class lf0 extends WF1.NetworkCore {
    constructor(A, B) {
      super(A, B);
      let Q = A?.networkConfig;
      this._initializeUrlConfig = new WF1.UrlConfiguration(WF1.Endpoint._initialize, Q?.initializeUrl, Q?.api, Q?.initializeFallbackUrls);
    }
    fetchEvaluations(A, B, Q, Z, G) {
      return cf0(this, undefined, undefined, function* () {
        let Y = B ? WF1._typedJsonParse(B, "has_updates", "InitializeResponse") : null;
        let I = {
          user: Z,
          hash: "djb2",
          deltasResponseRequested: false,
          full_checksum: null
        };
        if (Y?.has_updates) {
          I = Object.assign(Object.assign({}, I), {
            sinceTime: G ? Y.time : 0,
            previousDerivedFields: "derived_fields" in Y && G ? Y.derived_fields : {},
            deltasResponseRequested: true,
            full_checksum: Y.full_checksum
          });
        }
        return this._fetchEvaluations(A, Y, I, Q);
      });
    }
    _fetchEvaluations(A, B, Q, Z) {
      var Y;
      return cf0(this, undefined, undefined, function* () {
        let I = yield this.post({
          sdkKey: A,
          urlConfig: this._initializeUrlConfig,
          data: Q,
          retries: 2,
          isStatsigEncodable: true,
          priority: Z
        });
        if (I?.code === 204) {
          return "{\"has_updates\": false}";
        }
        if (I?.code !== 200) {
          return I?.body ?? null;
        }
        if (B?.has_updates !== true || ((Y = I.body) === null || Y === undefined ? undefined : Y.includes("\"is_delta\":true")) !== true || Q.deltasResponseRequested !== true) {
          return I.body;
        }
        let W = N5Q._resolveDeltasResponse(B, I.body);
        if (typeof W === "string") {
          return W;
        }
        return this._fetchEvaluations(A, B, Object.assign(Object.assign(Object.assign({}, Q), W), {
          deltasResponseRequested: false
        }), Z);
      });
    }
  }
  S21.default = lf0;
}