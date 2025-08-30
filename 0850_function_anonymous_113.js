uq => {
  var x5Q = uq && uq.__createBinding || (Object.create ? function (A, B, Q, Z = Q) {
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
  var v5Q = uq && uq.__exportStar || function (A, B) {
    for (var Q in A) {
      if (Q !== "default" && !Object.prototype.hasOwnProperty.call(B, Q)) {
        x5Q(B, A, Q);
      }
    }
  };
  Object.defineProperty(uq, "__esModule", {
    value: true
  });
  uq.StatsigClient = undefined;
  var ef0 = tf0();
  uq.StatsigClient = ef0.default;
  v5Q(bj(), uq);
  __STATSIG__ = Object.assign(Object.assign({}, __STATSIG__ ?? {}), {
    StatsigClient: ef0.default
  });
  uq.default = __STATSIG__;
}