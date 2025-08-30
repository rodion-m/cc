parseDiagnosticResult(A) {
    if (Array.isArray(A)) {
      let B = A.find(Q => Q.type === "text");
      if (B && "text" in B) {
        return JSON.parse(B.text);
      }
    }
    return [];
  }