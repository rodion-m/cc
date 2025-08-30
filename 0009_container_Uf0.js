class Uf0 {
    constructor(A, B, Q, Z) {
      this.loadingStatus = "Uninitialized";
      this._initializePromise = null;
      this._listeners = {};
      let Y = this.$emt.bind(this);
      if (Z?.logLevel != null) {
        _d1.Log.level = Z.logLevel;
      }
      if (Z?.disableStorage) {
        YF1.Storage._setDisabled(true);
      }
      if (Z?.initialSessionID) {
        s6Q.StatsigSession.overrideInitialSessionID(Z.initialSessionID, A);
      }
      if (Z?.storageProvider) {
        YF1.Storage._setProvider(Z.storageProvider);
      }
      this._sdkKey = A;
      this._options = Z ?? {};
      this._memoCache = {};
      this.overrideAdapter = Z?.overrideAdapter ?? null;
      this._logger = new i6Q.EventLogger(A, Y, Q, Z);
      this._errorBoundary = new p6Q.ErrorBoundary(A, Z, Y);
      this._errorBoundary.wrap(this);
      this._errorBoundary.wrap(B);
      this._errorBoundary.wrap(this._logger);
      Q.setErrorBoundary(this._errorBoundary);
      this.dataAdapter = B;
      this.dataAdapter.attach(A, Z);
      this.storageProvider = YF1.Storage;
      this._primeReadyRipcord();
      o6Q(A, this);
    }
    updateRuntimeOptions(A) {
      if (A.disableLogging != null) {
        this._options.disableLogging = A.disableLogging;
        this._logger.setLoggingDisabled(A.disableLogging);
      }
      if (A.disableStorage != null) {
        this._options.disableStorage = A.disableStorage;
        YF1.Storage._setDisabled(A.disableStorage);
      }
    }
    flush() {
      return this._logger.flush();
    }
    shutdown() {
      return c6Q(this, undefined, undefined, function* () {
        this.$emt({
          name: "pre_shutdown"
        });
        this._setStatus("Uninitialized", null);
        this._initializePromise = null;
        yield this._logger.stop();
      });
    }
    on(A, B) {
      if (!this._listeners[A]) {
        this._listeners[A] = [];
      }
      this._listeners[A].push(B);
    }
    off(A, B) {
      if (this._listeners[A]) {
        let Q = this._listeners[A].indexOf(B);
        if (Q !== -1) {
          this._listeners[A].splice(Q, 1);
        }
      }
    }
    $on(A, B) {
      B.__isInternal = true;
      this.on(A, B);
    }
    $emt(A) {
      var B;
      let Q = Z => {
        try {
          Z(A);
        } catch (G) {
          if (Z.__isInternal === true) {
            this._errorBoundary.logError(`__emit:${A.name}`, G);
            return;
          }
          _d1.Log.error("An error occurred in a StatsigClientEvent listener. This is not an issue with Statsig.", A);
        }
      };
      if (this._listeners[A.name]) {
        this._listeners[A.name].forEach(Z => Q(Z));
      }
      if ((B = this._listeners["*"]) !== null && B !== undefined) {
        B.forEach(Q);
      }
    }
    _setStatus(A, B) {
      this.loadingStatus = A;
      this._memoCache = {};
      this.$emt({
        name: "values_updated",
        status: A,
        values: B
      });
    }
    _enqueueExposure(A, B, Q) {
      if (Q?.disableExposureLog === true) {
        this._logger.incrementNonExposureCount(A);
        return;
      }
      this._logger.enqueue(B);
    }
    _memoize(A, B) {
      return (Q, Z) => {
        if (this._options.disableEvaluationMemoization) {
          return B(Q, Z);
        }
        let G = n6Q.createMemoKey(A, Q, Z);
        if (!G) {
          return B(Q, Z);
        }
        if (!(G in this._memoCache)) {
          if (Object.keys(this._memoCache).length >= r6Q) {
            this._memoCache = {};
          }
          this._memoCache[G] = B(Q, Z);
        }
        return this._memoCache[G];
      };
    }
  }