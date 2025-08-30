uQ => {
  var K5Q = uQ && uQ.__createBinding || (Object.create ? function (A, B, Q, Z = Q) {
    var G = Object.getOwnPropertyDescriptor(B, Q);
    if (!G || ("get" in G ? !B.__esModule : G.writable || G.configurable)) {
      G = {
        enumerable: true,
        get: function () {
          return B[Q];
        }
      };
    }
    Object.defineProperty(A, Z, G);
  } : function (A, B, Q, Z = Q) {
    A[Z] = B[Q];
  });
  var f4 = uQ && uQ.__exportStar || function (A, B) {
    for (var Q in A) {
      if (Q !== "default" && !Object.prototype.hasOwnProperty.call(B, Q)) {
        K5Q(B, A, Q);
      }
    }
  };
  Object.defineProperty(uQ, "__esModule", {
    value: true
  });
  uQ.Storage = uQ.Log = uQ.EventLogger = uQ.Diagnostics = undefined;
  Wf();
  var H5Q = fX1();
  Object.defineProperty(uQ, "Diagnostics", {
    enumerable: true,
    get: function () {
      return H5Q.Diagnostics;
    }
  });
  var z5Q = wd1();
  Object.defineProperty(uQ, "EventLogger", {
    enumerable: true,
    get: function () {
      return z5Q.EventLogger;
    }
  });
  var vf0 = vX();
  Object.defineProperty(uQ, "Log", {
    enumerable: true,
    get: function () {
      return vf0.Log;
    }
  });
  var D5Q = P21();
  var C5Q = BR();
  Object.defineProperty(uQ, "Storage", {
    enumerable: true,
    get: function () {
      return C5Q.Storage;
    }
  });
  f4(Wf(), uQ);
  f4(L21(), uQ);
  f4(Gb0(), uQ);
  f4(qb0(), uQ);
  f4(fX1(), uQ);
  f4(Lb0(), uQ);
  f4(Od1(), uQ);
  f4(yb0(), uQ);
  f4(_b0(), uQ);
  f4(Hl(), uQ);
  f4(vb0(), uQ);
  f4(vX(), uQ);
  f4(Rd1(), uQ);
  f4(M21(), uQ);
  f4(Kf0(), uQ);
  f4(zf0(), uQ);
  f4(Cf0(), uQ);
  f4(Jf(), uQ);
  f4(QF1(), uQ);
  f4(GF1(), uQ);
  f4(tX1(), uQ);
  f4(Ef0(), uQ);
  f4(yd1(), uQ);
  f4(qf0(), uQ);
  f4(Kd1(), uQ);
  f4(P21(), uQ);
  f4(Lf0(), uQ);
  f4(Of0(), uQ);
  f4(Sf0(), uQ);
  f4(yf0(), uQ);
  f4(Nd1(), uQ);
  f4(BR(), uQ);
  f4(Ld1(), uQ);
  f4(hX1(), uQ);
  f4(Dd1(), uQ);
  f4(rX1(), uQ);
  f4(aX1(), uQ);
  f4(xf0(), uQ);
  f4(Sd1(), uQ);
  __STATSIG__ = Object.assign(Object.assign({}, __STATSIG__ ?? {}), {
    Log: vf0.Log,
    SDK_VERSION: D5Q.SDK_VERSION
  });
}