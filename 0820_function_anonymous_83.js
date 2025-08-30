xj => {
  var Md1 = xj && xj.__awaiter || function (A, B, Q, Z) {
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
  Object.defineProperty(xj, "__esModule", {
    value: true
  });
  xj._makeDataAdapterResult = xj.DataAdapterCore = undefined;
  var eX1 = vX();
  var n4Q = tX1();
  var AF1 = Nd1();
  var _j = BR();
  var Cb0 = Ld1();
  var Ub0 = 10;
  class Eb0 {
    constructor(A, B) {
      this._adapterName = A;
      this._cacheSuffix = B;
      this._options = null;
      this._sdkKey = null;
      this._lastModifiedStoreKey = `statsig.last_modified_time.${B}`;
      this._inMemoryCache = new $b0();
    }
    attach(A, B) {
      this._sdkKey = A;
      this._options = B;
    }
    getDataSync(A) {
      let B = A && AF1._normalizeUser(A, this._options);
      let Q = this._getCacheKey(B);
      let Z = this._inMemoryCache.get(Q, B);
      if (Z) {
        return Z;
      }
      let G = this._loadFromCache(Q);
      if (G) {
        this._inMemoryCache.add(Q, G);
        return this._inMemoryCache.get(Q, B);
      }
      return null;
    }
    setData(A, B) {
      let Q = B && AF1._normalizeUser(B, this._options);
      let Z = this._getCacheKey(Q);
      this._inMemoryCache.add(Z, BF1("Bootstrap", A, null, Q));
    }
    _getDataAsyncImpl(A, B, Q) {
      return Md1(this, undefined, undefined, function* () {
        if (!_j.Storage.isReady()) {
          yield _j.Storage.isReadyResolver();
        }
        let Z = A ?? this.getDataSync(B);
        let G = [this._fetchAndPrepFromNetwork(Z, B, Q)];
        if (Q?.timeoutMs) {
          G.push(new Promise(Y => setTimeout(Y, Q.timeoutMs)).then(() => {
            eX1.Log.debug("Fetching latest value timed out");
            return null;
          }));
        }
        return yield Promise.race(G);
      });
    }
    _prefetchDataImpl(A, B) {
      return Md1(this, undefined, undefined, function* () {
        let Q = A && AF1._normalizeUser(A, this._options);
        let Z = this._getCacheKey(Q);
        let G = yield this._getDataAsyncImpl(null, Q, B);
        if (G) {
          this._inMemoryCache.add(Z, Object.assign(Object.assign({}, G), {
            source: "Prefetch"
          }));
        }
      });
    }
    _fetchAndPrepFromNetwork(A, B, Q) {
      return Md1(this, undefined, undefined, function* () {
        let G = A?.data ?? null;
        let Y = A != null && this._isCachedResultValidFor204(A, B);
        let I = yield this._fetchFromNetwork(G, B, Q, Y);
        if (!I) {
          eX1.Log.debug("No response returned for latest value");
          return null;
        }
        let W = Cb0._typedJsonParse(I, "has_updates", "Response");
        let J = this._getSdkKey();
        let X = n4Q.StableID.get(J);
        let F = null;
        if (W?.has_updates === true) {
          F = BF1("Network", I, X, B);
        } else if (G && W?.has_updates === false) {
          F = BF1("NetworkNotModified", G, X, B);
        } else {
          return null;
        }
        let V = this._getCacheKey(B);
        this._inMemoryCache.add(V, F);
        this._writeToCache(V, F);
        return F;
      });
    }
    _getSdkKey() {
      if (this._sdkKey != null) {
        return this._sdkKey;
      }
      eX1.Log.error(`${this._adapterName} is not attached to a Client`);
      return "";
    }
    _loadFromCache(A) {
      var B;
      let Q = (B = _j.Storage.getItem) === null || B === undefined ? undefined : B.call(_j.Storage, A);
      if (Q == null) {
        return null;
      }
      let Z = Cb0._typedJsonParse(Q, "source", "Cached Result");
      if (Z) {
        return Object.assign(Object.assign({}, Z), {
          source: "Cache"
        });
      } else {
        return null;
      }
    }
    _writeToCache(A, B) {
      _j.Storage.setItem(A, JSON.stringify(B));
      this._runLocalStorageCacheEviction(A);
    }
    _runLocalStorageCacheEviction(A) {
      let Q = _j._getObjectFromStorage(this._lastModifiedStoreKey) ?? {};
      Q[A] = Date.now();
      let Z = wb0(Q, Ub0);
      if (Z) {
        delete Q[Z];
        _j.Storage.removeItem(Z);
      }
      _j._setObjectInStorage(this._lastModifiedStoreKey, Q);
    }
  }
  xj.DataAdapterCore = Eb0;
  function BF1(A, B, Q, Z) {
    return {
      source: A,
      data: B,
      receivedAt: Date.now(),
      stableID: Q,
      fullUserHash: AF1._getFullUserHash(Z)
    };
  }
  xj._makeDataAdapterResult = BF1;
  class $b0 {
    constructor() {
      this._data = {};
    }
    get(A, B) {
      let Z = this._data[A];
      let G = Z?.stableID;
      let Y = B?.customIDs?.stableID;
      if (Y && G && Y !== G) {
        eX1.Log.warn("'StatsigUser.customIDs.stableID' mismatch");
        return null;
      }
      return Z;
    }
    add(A, B) {
      let Q = wb0(this._data, Ub0 - 1);
      if (Q) {
        delete this._data[Q];
      }
      this._data[A] = B;
    }
    merge(A) {
      this._data = Object.assign(Object.assign({}, this._data), A);
    }
  }
  function wb0(A, B) {
    let Q = Object.keys(A);
    if (Q.length <= B) {
      return null;
    }
    return Q.reduce((Z, G) => {
      let Y = A[Z];
      let I = A[G];
      if (typeof Y === "object" && typeof I === "object") {
        if (I.receivedAt < Y.receivedAt) {
          return G;
        } else {
          return Z;
        }
      }
      if (I < Y) {
        return G;
      } else {
        return Z;
      }
    });
  }
}