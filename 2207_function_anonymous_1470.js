Nv2 => {
  Object.defineProperty(Nv2, "__esModule", {
    value: true
  });
  Nv2.isEmptyData = undefined;
  function a56(A) {
    if (typeof A === "string") {
      return A.length === 0;
    }
    return A.byteLength === 0;
  }
  Nv2.isEmptyData = a56;
}