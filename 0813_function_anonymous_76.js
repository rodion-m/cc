Ul => {
  var Dl = Ul && Ul.__awaiter || function (A, B, Q, Z) {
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
  Object.defineProperty(Ul, "__esModule", {
    value: true
  });
  Ul.EventLogger = undefined;
  var R4Q = L21();
  var T4Q = Hl();
  var R21 = vX();
  var ov0 = M21();
  var $d1 = Jf();
  var P4Q = Kd1();
  var Cl = BR();
  var S4Q = Dd1();
  var tv0 = aX1();
  var j4Q = 100;
  var y4Q = 10000;
  var k4Q = 1000;
  var _4Q = 600000;
  var x4Q = 500;
  var ev0 = 200;
  var T21 = {};
  var sX1 = {
    Startup: "startup",
    GainedFocus: "gained_focus"
  };
  class Xf {
    static _safeFlushAndForget(A) {
      var B;
      if ((B = T21[A]) !== null && B !== undefined) {
        B.flush().catch(() => {});
      }
    }
    static _safeRetryFailedLogs(A) {
      var B;
      if ((B = T21[A]) !== null && B !== undefined) {
        B._retryFailedLogs(sX1.GainedFocus);
      }
    }
    constructor(A, B, Q, Z) {
      this._sdkKey = A;
      this._emitter = B;
      this._network = Q;
      this._options = Z;
      this._queue = [];
      this._lastExposureTimeMap = {};
      this._nonExposedChecks = {};
      this._hasRunQuickFlush = false;
      this._creationTime = Date.now();
      this._isLoggingDisabled = Z?.disableLogging === true;
      this._maxQueueSize = Z?.loggingBufferMaxSize ?? j4Q;
      let Y = Z?.networkConfig;
      this._logEventUrlConfig = new S4Q.UrlConfiguration(ov0.Endpoint._rgstr, Y?.logEventUrl, Y?.api, Y?.logEventFallbackUrls);
    }
    setLoggingDisabled(A) {
      this._isLoggingDisabled = A;
    }
    enqueue(A) {
      if (!this._shouldLogEvent(A)) {
        return;
      }
      this._normalizeAndAppendEvent(A);
      this._quickFlushIfNeeded();
      if (this._queue.length > this._maxQueueSize) {
        Xf._safeFlushAndForget(this._sdkKey);
      }
    }
    incrementNonExposureCount(A) {
      let Q = this._nonExposedChecks[A] ?? 0;
      this._nonExposedChecks[A] = Q + 1;
    }
    reset() {
      this._lastExposureTimeMap = {};
    }
    start() {
      if ($d1._isServerEnv()) {
        return;
      }
      T21[this._sdkKey] = this;
      tv0._subscribeToVisiblityChanged(A => {
        if (A === "background") {
          Xf._safeFlushAndForget(this._sdkKey);
        } else if (A === "foreground") {
          Xf._safeRetryFailedLogs(this._sdkKey);
        }
      });
      this._retryFailedLogs(sX1.Startup);
      this._startBackgroundFlushInterval();
    }
    stop() {
      return Dl(this, undefined, undefined, function* () {
        if (this._flushIntervalId) {
          clearInterval(this._flushIntervalId);
          this._flushIntervalId = null;
        }
        delete T21[this._sdkKey];
        yield this.flush();
      });
    }
    flush() {
      return Dl(this, undefined, undefined, function* () {
        this._appendAndResetNonExposedChecks();
        if (this._queue.length === 0) {
          return;
        }
        let A = this._queue;
        this._queue = [];
        yield this._sendEvents(A);
      });
    }
    _quickFlushIfNeeded() {
      if (this._hasRunQuickFlush) {
        return;
      }
      this._hasRunQuickFlush = true;
      if (Date.now() - this._creationTime > ev0) {
        return;
      }
      setTimeout(() => Xf._safeFlushAndForget(this._sdkKey), ev0);
    }
    _shouldLogEvent(A) {
      if ($d1._isServerEnv()) {
        return false;
      }
      if (!P4Q._isExposureEvent(A)) {
        return true;
      }
      let B = A.user ? A.user : {
        statsigEnvironment: undefined
      };
      let Q = R4Q._getUserStorageKey(this._sdkKey, B);
      let Z = A.metadata ? A.metadata : {};
      let G = [A.eventName, Q, Z.gate, Z.config, Z.ruleID, Z.allocatedExperiment, Z.parameterName, String(Z.isExplicitParameter), Z.reason].join("|");
      let Y = this._lastExposureTimeMap[G];
      let I = Date.now();
      if (Y && I - Y < _4Q) {
        return false;
      }
      if (Object.keys(this._lastExposureTimeMap).length > k4Q) {
        this._lastExposureTimeMap = {};
      }
      this._lastExposureTimeMap[G] = I;
      return true;
    }
    _sendEvents(A) {
      return Dl(this, undefined, undefined, function* () {
        if (this._isLoggingDisabled) {
          this._saveFailedLogsToStorage(A);
          return false;
        }
        try {
          let G = tv0._isUnloading() && this._network.isBeaconSupported() && this._options?.networkConfig?.networkOverrideFunc == null;
          this._emitter({
            name: "pre_logs_flushed",
            events: A
          });
          if ((G ? yield this._sendEventsViaBeacon(A) : yield this._sendEventsViaPost(A)).success) {
            this._emitter({
              name: "logs_flushed",
              events: A
            });
            return true;
          } else {
            R21.Log.warn("Failed to flush events.");
            this._saveFailedLogsToStorage(A);
            return false;
          }
        } catch (Z) {
          R21.Log.warn("Failed to flush events.");
          return false;
        }
      });
    }
    _sendEventsViaPost(A) {
      return Dl(this, undefined, undefined, function* () {
        let Q = yield this._network.post(this._getRequestData(A));
        let Z = Q?.code ?? -1;
        return {
          success: Z >= 200 && Z < 300
        };
      });
    }
    _sendEventsViaBeacon(A) {
      return Dl(this, undefined, undefined, function* () {
        return {
          success: yield this._network.beacon(this._getRequestData(A))
        };
      });
    }
    _getRequestData(A) {
      return {
        sdkKey: this._sdkKey,
        data: {
          events: A
        },
        urlConfig: this._logEventUrlConfig,
        retries: 3,
        isCompressable: true,
        params: {
          [ov0.NetworkParam.EventCount]: String(A.length)
        }
      };
    }
    _saveFailedLogsToStorage(A) {
      while (A.length > x4Q) {
        A.shift();
      }
      let B = this._getStorageKey();
      try {
        Cl._setObjectInStorage(B, A);
      } catch (Q) {
        R21.Log.warn("Unable to save failed logs to storage");
      }
    }
    _retryFailedLogs(A) {
      let B = this._getStorageKey();
      (() => Dl(this, undefined, undefined, function* () {
        if (!Cl.Storage.isReady()) {
          yield Cl.Storage.isReadyResolver();
        }
        let Q = Cl._getObjectFromStorage(B);
        if (!Q) {
          return;
        }
        if (A === sX1.Startup) {
          Cl.Storage.removeItem(B);
        }
        if ((yield this._sendEvents(Q)) && A === sX1.GainedFocus) {
          Cl.Storage.removeItem(B);
        }
      }))().catch(() => {
        R21.Log.warn("Failed to flush stored logs");
      });
    }
    _getStorageKey() {
      return `statsig.failed_logs.${T4Q._DJB2(this._sdkKey)}`;
    }
    _normalizeAndAppendEvent(A) {
      if (A.user) {
        A.user = Object.assign({}, A.user);
        delete A.user.privateAttributes;
      }
      let B = {};
      let Q = this._getCurrentPageUrl();
      if (Q) {
        B.statsigMetadata = {
          currentPage: Q
        };
      }
      let Z = Object.assign(Object.assign({}, A), B);
      R21.Log.debug("Enqueued Event:", Z);
      this._queue.push(Z);
    }
    _appendAndResetNonExposedChecks() {
      if (Object.keys(this._nonExposedChecks).length === 0) {
        return;
      }
      this._normalizeAndAppendEvent({
        eventName: "statsig::non_exposed_checks",
        user: null,
        time: Date.now(),
        metadata: {
          checks: Object.assign({}, this._nonExposedChecks)
        }
      });
      this._nonExposedChecks = {};
    }
    _getCurrentPageUrl() {
      if (this._options?.includeCurrentPageUrlWithEvents === false) {
        return;
      }
      return $d1._getCurrentPageUrlSafe();
    }
    _startBackgroundFlushInterval() {
      let Q = this._options?.loggingIntervalMs ?? y4Q;
      let Z = setInterval(() => {
        let G = T21[this._sdkKey];
        if (!G || G._flushIntervalId !== Z) {
          clearInterval(Z);
        } else {
          Xf._safeFlushAndForget(this._sdkKey);
        }
      }, Q);
      this._flushIntervalId = Z;
    }
  }
  Ul.EventLogger = Xf;
}