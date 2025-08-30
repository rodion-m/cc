rh0 => {
  Object.defineProperty(rh0, "__esModule", {
    value: true
  });
  var n3Q = oD();
  var a3Q = Ic1();
  var nh0 = bX();
  var x21 = ZR();
  function s3Q(A) {
    x21.addHandler("fetch", A);
    x21.maybeInstrument("fetch", r3Q);
  }
  function r3Q() {
    if (!a3Q.supportsNativeFetch()) {
      return;
    }
    n3Q.fill(nh0.GLOBAL_OBJ, "fetch", function (A) {
      return function (...B) {
        let {
          method: Q,
          url: Z
        } = sh0(B);
        let G = {
          args: B,
          fetchData: {
            method: Q,
            url: Z
          },
          startTimestamp: Date.now()
        };
        x21.triggerHandlers("fetch", {
          ...G
        });
        return A.apply(nh0.GLOBAL_OBJ, B).then(Y => {
          let I = {
            ...G,
            endTimestamp: Date.now(),
            response: Y
          };
          x21.triggerHandlers("fetch", I);
          return Y;
        }, Y => {
          let I = {
            ...G,
            endTimestamp: Date.now(),
            error: Y
          };
          x21.triggerHandlers("fetch", I);
          throw Y;
        });
      };
    });
  }
  function Wc1(A, B) {
    return !!A && typeof A === "object" && !!A[B];
  }
  function ah0(A) {
    if (typeof A === "string") {
      return A;
    }
    if (!A) {
      return "";
    }
    if (Wc1(A, "url")) {
      return A.url;
    }
    if (A.toString) {
      return A.toString();
    }
    return "";
  }
  function sh0(A) {
    if (A.length === 0) {
      return {
        method: "GET",
        url: ""
      };
    }
    if (A.length === 2) {
      let [Q, Z] = A;
      return {
        url: ah0(Q),
        method: Wc1(Z, "method") ? String(Z.method).toUpperCase() : "GET"
      };
    }
    let B = A[0];
    return {
      url: ah0(B),
      method: Wc1(B, "method") ? String(B.method).toUpperCase() : "GET"
    };
  }
  rh0.addFetchInstrumentationHandler = s3Q;
  rh0.parseFetchArgs = sh0;
}