j21 => {
  var hd1 = j21 && j21.__awaiter || function (A, B, Q, Z) {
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
  Object.defineProperty(j21, "__esModule", {
    value: true
  });
  var i4 = bj();
  var y5Q = hf0();
  var k5Q = bd1();
  var of0 = af0();
  var _5Q = rf0();
  class FF1 extends i4.StatsigClientBase {
    static instance(A) {
      let B = i4._getStatsigGlobal().instance(A);
      if (B instanceof FF1) {
        return B;
      }
      i4.Log.warn(i4._isServerEnv() ? "StatsigClient.instance is not supported in server environments" : "Unable to find StatsigClient instance");
      return new FF1(A ?? "", {});
    }
    constructor(A, B, Q = null) {
      i4.SDKType._setClientType(A, "javascript-client");
      let Y = new k5Q.default(Q, W => {
        this.$emt(W);
      });
      super(A, Q?.dataAdapter ?? new _5Q.StatsigEvaluationsDataAdapter(), Y, Q);
      this.getFeatureGate = this._memoize(i4.MemoPrefix._gate, this._getFeatureGateImpl.bind(this));
      this.getDynamicConfig = this._memoize(i4.MemoPrefix._dynamicConfig, this._getDynamicConfigImpl.bind(this));
      this.getExperiment = this._memoize(i4.MemoPrefix._experiment, this._getExperimentImpl.bind(this));
      this.getLayer = this._memoize(i4.MemoPrefix._layer, this._getLayerImpl.bind(this));
      this.getParameterStore = this._memoize(i4.MemoPrefix._paramStore, this._getParameterStoreImpl.bind(this));
      this._store = new y5Q.default(A);
      this._network = Y;
      this._user = this._configureUser(B, Q);
      let I = Q?.plugins ?? [];
      for (let W of I) {
        W.bind(this);
      }
    }
    initializeSync(A) {
      if (this.loadingStatus !== "Uninitialized") {
        return i4.createUpdateDetails(true, this._store.getSource(), -1, null, null, ["MultipleInitializations", ...(this._store.getWarnings() ?? [])]);
      }
      this._logger.start();
      return this.updateUserSync(this._user, A);
    }
    initializeAsync(A) {
      return hd1(this, undefined, undefined, function* () {
        if (this._initializePromise) {
          return this._initializePromise;
        }
        this._initializePromise = this._initializeAsyncImpl(A);
        return this._initializePromise;
      });
    }
    updateUserSync(A, B) {
      let Z = performance.now();
      let G = [...(this._store.getWarnings() ?? [])];
      this._resetForUser(A);
      let Y = this.dataAdapter.getDataSync(this._user);
      if (Y == null) {
        G.push("NoCachedValues");
      }
      this._store.setValues(Y, this._user);
      this._finalizeUpdate(Y);
      let I = B?.disableBackgroundCacheRefresh;
      if (I === true || I == null && Y?.source === "Bootstrap") {
        return i4.createUpdateDetails(true, this._store.getSource(), performance.now() - Z, this._errorBoundary.getLastSeenErrorAndReset(), this._network.getLastUsedInitUrlAndReset(), G);
      }
      this._runPostUpdate(Y ?? null, this._user);
      return i4.createUpdateDetails(true, this._store.getSource(), performance.now() - Z, this._errorBoundary.getLastSeenErrorAndReset(), this._network.getLastUsedInitUrlAndReset(), G);
    }
    updateUserAsync(A, B) {
      return hd1(this, undefined, undefined, function* () {
        this._resetForUser(A);
        let Q = this._user;
        i4.Diagnostics._markInitOverallStart(this._sdkKey);
        let Z = this.dataAdapter.getDataSync(Q);
        this._store.setValues(Z, this._user);
        this._setStatus("Loading", Z);
        Z = yield this.dataAdapter.getDataAsync(Z, Q, B);
        if (Q !== this._user) {
          return i4.createUpdateDetails(false, this._store.getSource(), -1, new Error("User changed during update"), this._network.getLastUsedInitUrlAndReset());
        }
        let G = false;
        if (Z != null) {
          i4.Diagnostics._markInitProcessStart(this._sdkKey);
          G = this._store.setValues(Z, this._user);
          i4.Diagnostics._markInitProcessEnd(this._sdkKey, {
            success: G
          });
        }
        this._finalizeUpdate(Z);
        if (!G) {
          this._errorBoundary.attachErrorIfNoneExists(i4.UPDATE_DETAIL_ERROR_MESSAGES.NO_NETWORK_DATA);
          this.$emt({
            name: "initialization_failure"
          });
        }
        i4.Diagnostics._markInitOverallEnd(this._sdkKey, G, this._store.getCurrentSourceDetails());
        let Y = i4.Diagnostics._enqueueDiagnosticsEvent(this._user, this._logger, this._sdkKey, this._options);
        return i4.createUpdateDetails(G, this._store.getSource(), Y, this._errorBoundary.getLastSeenErrorAndReset(), this._network.getLastUsedInitUrlAndReset(), this._store.getWarnings());
      });
    }
    getContext() {
      return {
        sdkKey: this._sdkKey,
        options: this._options,
        values: this._store.getValues(),
        user: JSON.parse(JSON.stringify(this._user)),
        errorBoundary: this._errorBoundary,
        session: i4.StatsigSession.get(this._sdkKey),
        stableID: i4.StableID.get(this._sdkKey)
      };
    }
    checkGate(A, B) {
      return this.getFeatureGate(A, B).value;
    }
    logEvent(A, B, Q) {
      let Z = typeof A === "string" ? {
        eventName: A,
        value: B,
        metadata: Q
      } : A;
      this._logger.enqueue(Object.assign(Object.assign({}, Z), {
        user: this._user,
        time: Date.now()
      }));
    }
    _primeReadyRipcord() {
      this.$on("error", () => {
        if (this.loadingStatus === "Loading") {
          this._finalizeUpdate(null);
        }
      });
    }
    _initializeAsyncImpl(A) {
      return hd1(this, undefined, undefined, function* () {
        if (!i4.Storage.isReady()) {
          yield i4.Storage.isReadyResolver();
        }
        this._logger.start();
        return this.updateUserAsync(this._user, A);
      });
    }
    _finalizeUpdate(A) {
      this._store.finalize();
      this._setStatus("Ready", A);
    }
    _runPostUpdate(A, B) {
      this.dataAdapter.getDataAsync(A, B, {
        priority: "low"
      }).catch(Q => {
        i4.Log.error("An error occurred after update.", Q);
      });
    }
    _resetForUser(A) {
      this._logger.reset();
      this._store.reset();
      this._user = this._configureUser(A, this._options);
    }
    _configureUser(A, B) {
      let Z = i4._normalizeUser(A, B);
      let G = Z.customIDs?.stableID;
      if (G) {
        i4.StableID.setOverride(G, this._sdkKey);
      }
      return Z;
    }
    _getFeatureGateImpl(A, B) {
      var Q;
      var Z;
      let {
        result: G,
        details: Y
      } = this._store.getGate(A);
      let I = i4._makeFeatureGate(A, Y, G);
      let W = (Z = (Q = this.overrideAdapter) === null || Q === undefined ? undefined : Q.getGateOverride) === null || Z === undefined ? undefined : Z.call(Q, I, this._user, B);
      let J = W ?? I;
      this._enqueueExposure(A, i4._createGateExposure(this._user, J, this._store.getExposureMapping()), B);
      this.$emt({
        name: "gate_evaluation",
        gate: J
      });
      return J;
    }
    _getDynamicConfigImpl(A, B) {
      var Q;
      var Z;
      let {
        result: G,
        details: Y
      } = this._store.getConfig(A);
      let I = i4._makeDynamicConfig(A, Y, G);
      let W = (Z = (Q = this.overrideAdapter) === null || Q === undefined ? undefined : Q.getDynamicConfigOverride) === null || Z === undefined ? undefined : Z.call(Q, I, this._user, B);
      let J = W ?? I;
      this._enqueueExposure(A, i4._createConfigExposure(this._user, J, this._store.getExposureMapping()), B);
      this.$emt({
        name: "dynamic_config_evaluation",
        dynamicConfig: J
      });
      return J;
    }
    _getExperimentImpl(A, B) {
      var G;
      var Y;
      let {
        result: I,
        details: W
      } = this._store.getConfig(A);
      let J = i4._makeExperiment(A, W, I);
      if (J.__evaluation != null) {
        J.__evaluation.secondary_exposures = i4._mapExposures(J.__evaluation?.secondary_exposures ?? [], this._store.getExposureMapping());
      }
      let X = (Y = (G = this.overrideAdapter) === null || G === undefined ? undefined : G.getExperimentOverride) === null || Y === undefined ? undefined : Y.call(G, J, this._user, B);
      let F = X ?? J;
      this._enqueueExposure(A, i4._createConfigExposure(this._user, F, this._store.getExposureMapping()), B);
      this.$emt({
        name: "experiment_evaluation",
        experiment: F
      });
      return F;
    }
    _getLayerImpl(A, B) {
      var Q;
      var Z;
      let {
        result: Y,
        details: I
      } = this._store.getLayer(A);
      let W = i4._makeLayer(A, I, Y);
      let J = (Z = (Q = this.overrideAdapter) === null || Q === undefined ? undefined : Q.getLayerOverride) === null || Z === undefined ? undefined : Z.call(Q, W, this._user, B);
      if (B?.disableExposureLog) {
        this._logger.incrementNonExposureCount(A);
      }
      let X = i4._mergeOverride(W, J, J?.__value ?? W.__value, F => {
        if (B?.disableExposureLog) {
          return;
        }
        this._enqueueExposure(A, i4._createLayerParameterExposure(this._user, X, F, this._store.getExposureMapping()), B);
      });
      this.$emt({
        name: "layer_evaluation",
        layer: X
      });
      return X;
    }
    _getParameterStoreImpl(A, B) {
      var Q;
      var Z;
      let {
        result: G,
        details: Y
      } = this._store.getParamStore(A);
      this._logger.incrementNonExposureCount(A);
      let I = {
        name: A,
        details: Y,
        __configuration: G,
        get: of0._makeParamStoreGetter(this, G, B)
      };
      let W = (Z = (Q = this.overrideAdapter) === null || Q === undefined ? undefined : Q.getParamStoreOverride) === null || Z === undefined ? undefined : Z.call(Q, I, B);
      if (W != null) {
        I.__configuration = W.config;
        I.details = W.details;
        I.get = of0._makeParamStoreGetter(this, W.config, B);
      }
      return I;
    }
  }
  j21.default = FF1;
}