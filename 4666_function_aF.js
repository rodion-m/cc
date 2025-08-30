function aF(A, B, Q, Z) {
  if (A.pattern || A.allOf?.some(G => G.pattern)) {
    if (!A.allOf) {
      A.allOf = [];
    }
    if (A.pattern) {
      A.allOf.push({
        pattern: A.pattern,
        ...(A.errorMessage && Z.errorMessages && {
          errorMessage: {
            pattern: A.errorMessage.pattern
          }
        })
      });
      delete A.pattern;
      if (A.errorMessage) {
        delete A.errorMessage.pattern;
        if (Object.keys(A.errorMessage).length === 0) {
          delete A.errorMessage;
        }
      }
    }
    A.allOf.push({
      pattern: JFA(B, Z),
      ...(Q && Z.errorMessages && {
        errorMessage: {
          pattern: Q
        }
      })
    });
  } else {
    o6(A, "pattern", JFA(B, Z), Q, Z);
  }
}