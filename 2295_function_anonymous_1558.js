HV => {
  var pC6 = HV && HV.__createBinding || (Object.create ? function (A, B, Q, Z = Q) {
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
  var iC6 = HV && HV.__exportStar || function (A, B) {
    for (var Q in A) {
      if (Q !== "default" && !Object.prototype.hasOwnProperty.call(B, Q)) {
        pC6(B, A, Q);
      }
    }
  };
  Object.defineProperty(HV, "__esModule", {
    value: true
  });
  HV.instance = HV.Gaxios = HV.GaxiosError = undefined;
  HV.request = aC6;
  var Wi2 = Ii2();
  Object.defineProperty(HV, "Gaxios", {
    enumerable: true,
    get: function () {
      return Wi2.Gaxios;
    }
  });
  var nC6 = IV0();
  Object.defineProperty(HV, "GaxiosError", {
    enumerable: true,
    get: function () {
      return nC6.GaxiosError;
    }
  });
  iC6(WV0(), HV);
  HV.instance = new Wi2.Gaxios();
  async function aC6(A) {
    return HV.instance.request(A);
  }
}