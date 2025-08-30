function T$(A, B, Q, Z) {
  if (A.format || A.anyOf?.some(G => G.format)) {
    if (!A.anyOf) {
      A.anyOf = [];
    }
    if (A.format) {
      A.anyOf.push({
        format: A.format,
        ...(A.errorMessage && Z.errorMessages && {
          errorMessage: {
            format: A.errorMessage.format
          }
        })
      });
      delete A.format;
      if (A.errorMessage) {
        delete A.errorMessage.format;
        if (Object.keys(A.errorMessage).length === 0) {
          delete A.errorMessage;
        }
      }
    }
    A.anyOf.push({
      format: B,
      ...(Q && Z.errorMessages && {
        errorMessage: {
          format: Q
        }
      })
    });
  } else {
    o6(A, "format", B, Q, Z);
  }
}