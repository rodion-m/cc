k4B => {
  Object.defineProperty(k4B, "__esModule", {
    value: true
  });
  k4B.defaultTextMapSetter = k4B.defaultTextMapGetter = undefined;
  k4B.defaultTextMapGetter = {
    get(A, B) {
      if (A == null) {
        return;
      }
      return A[B];
    },
    keys(A) {
      if (A == null) {
        return [];
      }
      return Object.keys(A);
    }
  };
  k4B.defaultTextMapSetter = {
    set(A, B, Q) {
      if (A == null) {
        return;
      }
      A[B] = Q;
    }
  };
}