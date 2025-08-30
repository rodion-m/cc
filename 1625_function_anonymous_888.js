$LA => {
  Object.defineProperty($LA, "__esModule", {
    value: true
  });
  $LA.default = undefined;
  var BO9 = QO9(h91());
  function QO9(A) {
    if (A && A.__esModule) {
      return A;
    } else {
      return {
        default: A
      };
    }
  }
  function ZO9(A) {
    if (!BO9.default(A)) {
      throw TypeError("Invalid UUID");
    }
    return parseInt(A.slice(14, 15), 16);
  }
  var GO9 = ZO9;
  $LA.default = GO9;
}