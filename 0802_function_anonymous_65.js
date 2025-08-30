Ov0 => {
  Object.defineProperty(Ov0, "__esModule", {
    value: true
  });
  Ov0._getInstance = Ov0._getStatsigGlobalFlag = Ov0._getStatsigGlobal = undefined;
  var j9Q = vX();
  var y9Q = () => {
    if (__STATSIG__) {
      return __STATSIG__;
    } else {
      return vX1;
    }
  };
  Ov0._getStatsigGlobal = y9Q;
  var k9Q = A => {
    return Ov0._getStatsigGlobal()[A];
  };
  Ov0._getStatsigGlobalFlag = k9Q;
  var _9Q = A => {
    let B = Ov0._getStatsigGlobal();
    if (!A) {
      if (B.instances && Object.keys(B.instances).length > 1) {
        j9Q.Log.warn("Call made to Statsig global instance without an SDK key but there is more than one client instance. If you are using mulitple clients, please specify the SDK key.");
      }
      return B.firstInstance;
    }
    return B.instances && B.instances[A];
  };
  Ov0._getInstance = _9Q;
  var Fl = "__STATSIG__";
  var Nv0 = typeof window !== "undefined" ? window : {};
  var Lv0 = typeof global !== "undefined" ? global : {};
  var Mv0 = typeof globalThis !== "undefined" ? globalThis : {};
  var vX1 = Nv0[Fl] ?? Lv0[Fl] ?? Mv0[Fl] ?? {
    instance: Ov0._getInstance
  };
  Nv0[Fl] = vX1;
  Lv0[Fl] = vX1;
  Mv0[Fl] = vX1;
}