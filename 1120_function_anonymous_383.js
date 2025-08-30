u1A => {
  Object.defineProperty(u1A, "__esModule", {
    value: true
  });
  u1A.isArrayLike = undefined;
  u1A.isArrayLike = function (A) {
    return A && typeof A.length === "number" && typeof A !== "function";
  };
}