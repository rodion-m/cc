ff0 => {
  Object.defineProperty(ff0, "__esModule", {
    value: true
  });
  var Vf = bj();
  class bf0 {
    constructor(A) {
      this._sdkKey = A;
      this._rawValues = null;
      this._values = null;
      this._source = "Uninitialized";
      this._lcut = 0;
      this._receivedAt = 0;
      this._bootstrapMetadata = null;
      this._warnings = new Set();
    }
    reset() {
      this._values = null;
      this._rawValues = null;
      this._source = "Loading";
      this._lcut = 0;
      this._receivedAt = 0;
      this._bootstrapMetadata = null;
    }
    finalize() {
      if (this._values) {
        return;
      }
      this._source = "NoValues";
    }
    getValues() {
      if (this._rawValues) {
        return Vf._typedJsonParse(this._rawValues, "has_updates", "EvaluationStoreValues");
      } else {
        return null;
      }
    }
    setValues(A, B) {
      if (!A) {
        return false;
      }
      let Z = Vf._typedJsonParse(A.data, "has_updates", "EvaluationResponse");
      if (Z == null) {
        return false;
      }
      this._source = A.source;
      if (Z?.has_updates !== true) {
        return true;
      }
      this._rawValues = A.data;
      this._lcut = Z.time;
      this._receivedAt = A.receivedAt;
      this._values = Z;
      this._bootstrapMetadata = this._extractBootstrapMetadata(A.source, Z);
      if (A.source && Z.user) {
        this._setWarningState(B, Z);
      }
      Vf.SDKFlags.setFlags(this._sdkKey, Z.sdk_flags ?? {});
      return true;
    }
    getWarnings() {
      if (this._warnings.size === 0) {
        return;
      }
      return Array.from(this._warnings);
    }
    getGate(A) {
      return this._getDetailedStoreResult(this._values?.feature_gates, A);
    }
    getConfig(A) {
      return this._getDetailedStoreResult(this._values?.dynamic_configs, A);
    }
    getLayer(A) {
      return this._getDetailedStoreResult(this._values?.layer_configs, A);
    }
    getParamStore(A) {
      return this._getDetailedStoreResult(this._values?.param_stores, A);
    }
    getSource() {
      return this._source;
    }
    getExposureMapping() {
      return this._values?.exposures;
    }
    _extractBootstrapMetadata(A, B) {
      if (A !== "Bootstrap") {
        return null;
      }
      let Q = {};
      if (B.user) {
        Q.user = B.user;
      }
      if (B.sdkInfo) {
        Q.generatorSDKInfo = B.sdkInfo;
      }
      Q.lcut = B.time;
      return Q;
    }
    _getDetailedStoreResult(A, B) {
      let Q = null;
      if (A) {
        Q = A[B] ? A[B] : A[Vf._DJB2(B)];
      }
      return {
        result: Q,
        details: this._getDetails(Q == null)
      };
    }
    _setWarningState(A, B) {
      let Z = Vf.StableID.get(this._sdkKey);
      if (A.customIDs?.stableID !== Z) {
        this._warnings.add("StableIDMismatch");
        return;
      }
      if ("user" in B) {
        let G = B.user;
        if (Vf._getFullUserHash(A) !== Vf._getFullUserHash(G)) {
          this._warnings.add("PartialUserMatch");
        }
      }
    }
    getCurrentSourceDetails() {
      if (this._source === "Uninitialized" || this._source === "NoValues") {
        return {
          reason: this._source
        };
      }
      let A = {
        reason: this._source,
        lcut: this._lcut,
        receivedAt: this._receivedAt
      };
      if (this._warnings.size > 0) {
        A.warnings = Array.from(this._warnings);
      }
      return A;
    }
    _getDetails(A) {
      let Z = this.getCurrentSourceDetails();
      let G = Z.reason;
      let Y = Z.warnings ?? [];
      if (this._source === "Bootstrap" && Y.length > 0) {
        G = G + Y[0];
      }
      if (G !== "Uninitialized" && G !== "NoValues") {
        G = `${G}:${A ? "Unrecognized" : "Recognized"}`;
      }
      let I = this._source === "Bootstrap" ? this._bootstrapMetadata ?? undefined : undefined;
      if (I) {
        Z.bootstrapMetadata = I;
      }
      return Object.assign(Object.assign({}, Z), {
        reason: G
      });
    }
  }
  ff0.default = bf0;
}