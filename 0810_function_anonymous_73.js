lv0 => {
  Object.defineProperty(lv0, "__esModule", {
    value: true
  });
  lv0._setObjectInStorage = lv0._getObjectFromStorage = lv0.Storage = undefined;
  var K4Q = vX();
  var H4Q = Jf();
  var O21 = {};
  var zd1 = {
    isReady: () => true,
    isReadyResolver: () => null,
    getProviderName: () => "InMemory",
    getItem: A => O21[A] ? O21[A] : null,
    setItem: (A, B) => {
      O21[A] = B;
    },
    removeItem: A => {
      delete O21[A];
    },
    getAllKeys: () => Object.keys(O21)
  };
  var cX1 = null;
  try {
    let A = H4Q._getWindowSafe();
    if (A && A.localStorage && typeof A.localStorage.getItem === "function") {
      cX1 = {
        isReady: () => true,
        isReadyResolver: () => null,
        getProviderName: () => "LocalStorage",
        getItem: B => A.localStorage.getItem(B),
        setItem: (B, Q) => A.localStorage.setItem(B, Q),
        removeItem: B => A.localStorage.removeItem(B),
        getAllKeys: () => Object.keys(A.localStorage)
      };
    }
  } catch (A) {
    K4Q.Log.warn("Failed to setup localStorageProvider.");
  }
  var Hd1 = cX1 ?? zd1;
  var gq = Hd1;
  function z4Q(A) {
    try {
      return A();
    } catch (B) {
      if (B instanceof Error && B.name === "SecurityError") {
        lv0.Storage._setProvider(zd1);
        return null;
      }
      throw B;
    }
  }
  lv0.Storage = {
    isReady: () => gq.isReady(),
    isReadyResolver: () => gq.isReadyResolver(),
    getProviderName: () => gq.getProviderName(),
    getItem: A => z4Q(() => gq.getItem(A)),
    setItem: (A, B) => gq.setItem(A, B),
    removeItem: A => gq.removeItem(A),
    getAllKeys: () => gq.getAllKeys(),
    _setProvider: A => {
      Hd1 = A;
      gq = A;
    },
    _setDisabled: A => {
      if (A) {
        gq = zd1;
      } else {
        gq = Hd1;
      }
    }
  };
  function D4Q(A) {
    let B = lv0.Storage.getItem(A);
    return JSON.parse(B ?? "null");
  }
  lv0._getObjectFromStorage = D4Q;
  function C4Q(A, B) {
    lv0.Storage.setItem(A, JSON.stringify(B));
  }
  lv0._setObjectInStorage = C4Q;
}