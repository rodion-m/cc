Fb0 => {
  Object.defineProperty(Fb0, "__esModule", {
    value: true
  });
  Fb0.StableID = undefined;
  var b4Q = L21();
  var f4Q = vX();
  var Jb0 = BR();
  var h4Q = rX1();
  var oX1 = {};
  Fb0.StableID = {
    get: A => {
      if (oX1[A] == null) {
        let B = g4Q(A);
        if (B == null) {
          B = h4Q.getUUID();
          Wb0(B, A);
        }
        oX1[A] = B;
      }
      return oX1[A];
    },
    setOverride: (A, B) => {
      oX1[B] = A;
      Wb0(A, B);
    }
  };
  function Xb0(A) {
    return `statsig.stable_id.${b4Q._getStorageKey(A)}`;
  }
  function Wb0(A, B) {
    let Q = Xb0(B);
    try {
      Jb0._setObjectInStorage(Q, A);
    } catch (Z) {
      f4Q.Log.warn("Failed to save StableID");
    }
  }
  function g4Q(A) {
    let B = Xb0(A);
    return Jb0._getObjectFromStorage(B);
  }
}