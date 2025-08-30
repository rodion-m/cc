class sf0 extends Kf.DataAdapterCore {
    constructor() {
      super("EvaluationsDataAdapter", "evaluations");
      this._network = null;
      this._options = null;
    }
    attach(A, B) {
      super.attach(A, B);
      this._network = new j5Q.default(B ?? {});
    }
    getDataAsync(A, B, Q) {
      return this._getDataAsyncImpl(A, Kf._normalizeUser(B, this._options), Q);
    }
    prefetchData(A, B) {
      return this._prefetchDataImpl(A, B);
    }
    setData(A) {
      let B = Kf._typedJsonParse(A, "has_updates", "data");
      if (B && "user" in B) {
        super.setData(A, B.user);
      } else {
        Kf.Log.error("StatsigUser not found. You may be using an older server SDK version. Please upgrade your SDK or use setDataLegacy.");
      }
    }
    setDataLegacy(A, B) {
      super.setData(A, B);
    }
    _fetchFromNetwork(A, B, Q, Z) {
      var G;
      return S5Q(this, undefined, undefined, function* () {
        let Y = yield (G = this._network) === null || G === undefined ? undefined : G.fetchEvaluations(this._getSdkKey(), A, Q?.priority, B, Z);
        return Y ?? null;
      });
    }
    _getCacheKey(A) {
      let Q = Kf._getStorageKey(this._getSdkKey(), A, this._options?.customUserCacheKeyFunc);
      return `${Kf.DataAdapterCachePrefix}.${this._cacheSuffix}.${Q}`;
    }
    _isCachedResultValidFor204(A, B) {
      return A.fullUserHash != null && A.fullUserHash === Kf._getFullUserHash(B);
    }
  }