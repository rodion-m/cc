function AI9(A) {
  if (typeof A === "function") {
    return A;
  }
  if (typeof A === "string") {
    return B => A === B;
  }
  if (A instanceof RegExp) {
    return B => A.test(B);
  }
  if (typeof A === "object" && A !== null) {
    return B => {
      if (A.path === B) {
        return true;
      }
      if (A.recursive) {
        let Q = X6.relative(A.path, B);
        if (!Q) {
          return false;
        }
        return !Q.startsWith("..") && !X6.isAbsolute(Q);
      }
      return false;
    };
  }
  return () => false;
}