nEB => {
  Object.defineProperty(nEB, "__esModule", {
    value: true
  });
  nEB.registerResolver = U45;
  nEB.registerDefaultScheme = E45;
  nEB.createResolver = $45;
  nEB.getDefaultAuthority = w45;
  nEB.mapUriDefaultScheme = q45;
  var r$0 = KH();
  var X11 = {};
  var s$0 = null;
  function U45(A, B) {
    X11[A] = B;
  }
  function E45(A) {
    s$0 = A;
  }
  function $45(A, B, Q) {
    if (A.scheme !== undefined && A.scheme in X11) {
      return new X11[A.scheme](A, B, Q);
    } else {
      throw new Error(`No resolver could be created for target ${r$0.uriToString(A)}`);
    }
  }
  function w45(A) {
    if (A.scheme !== undefined && A.scheme in X11) {
      return X11[A.scheme].getDefaultAuthority(A);
    } else {
      throw new Error(`Invalid target ${r$0.uriToString(A)}`);
    }
  }
  function q45(A) {
    if (A.scheme === undefined || !(A.scheme in X11)) {
      if (s$0 !== null) {
        return {
          scheme: s$0,
          authority: undefined,
          path: r$0.uriToString(A)
        };
      } else {
        return null;
      }
    }
    return A;
  }
}