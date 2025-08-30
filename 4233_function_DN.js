A => {
  switch (typeof A) {
    case "undefined":
      return U2.undefined;
    case "string":
      return U2.string;
    case "number":
      if (Number.isNaN(A)) {
        return U2.nan;
      } else {
        return U2.number;
      }
    case "boolean":
      return U2.boolean;
    case "function":
      return U2.function;
    case "bigint":
      return U2.bigint;
    case "symbol":
      return U2.symbol;
    case "object":
      if (Array.isArray(A)) {
        return U2.array;
      }
      if (A === null) {
        return U2.null;
      }
      if (A.then && typeof A.then === "function" && A.catch && typeof A.catch === "function") {
        return U2.promise;
      }
      if (typeof Map !== "undefined" && A instanceof Map) {
        return U2.map;
      }
      if (typeof Set !== "undefined" && A instanceof Set) {
        return U2.set;
      }
      if (typeof Date !== "undefined" && A instanceof Date) {
        return U2.date;
      }
      return U2.object;
    default:
      return U2.unknown;
  }
}