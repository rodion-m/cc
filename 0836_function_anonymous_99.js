Nl => {
  var c6Q = Nl && Nl.__awaiter || function (A, B, Q, Z) {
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
  Object.defineProperty(Nl, "__esModule", {
    value: true
  });
  Nl.StatsigClientBase = undefined;
  Wf();
  var l6Q = Wf();
  var p6Q = Od1();
  var i6Q = wd1();
  var _d1 = vX();
  var n6Q = Rd1();
  var a6Q = Jf();
  var s6Q = GF1();
  var YF1 = BR();
  var r6Q = 3000;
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
  Nl.StatsigClientBase = Uf0;
  function o6Q(A, B) {
    if (a6Q._isServerEnv()) {
      return;
    }
    let Z = l6Q._getStatsigGlobal();
    let G = Z.instances ?? {};
    let Y = B;
    if (G[A] != null) {
      _d1.Log.warn("Creating multiple Statsig clients with the same SDK key can lead to unexpected behavior. Multi-instance support requires different SDK keys.");
    }
    G[A] = Y;
    if (!Z.firstInstance) {
      Z.firstInstance = Y;
    }
    Z.instances = G;
    __STATSIG__ = Z;
  }
}