static makeMessage(A, B, Q) {
    let Z = B?.message ? typeof B.message === "string" ? B.message : JSON.stringify(B.message) : B ? JSON.stringify(B) : Q;
    if (A && Z) {
      return `${A} ${Z}`;
    }
    if (A) {
      return `${A} status code (no body)`;
    }
    if (Z) {
      return Z;
    }
    return "(no status code or body)";
  }