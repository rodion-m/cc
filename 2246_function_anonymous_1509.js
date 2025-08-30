Bu2 => {
  Object.defineProperty(Bu2, "__esModule", {
    value: true
  });
  Bu2.isEmptyData = undefined;
  function hY6(A) {
    if (typeof A === "string") {
      return A.length === 0;
    }
    return A.byteLength === 0;
  }
  Bu2.isEmptyData = hY6;
}