A => {
    ["text", "arrayBuffer", "blob", "formData", "stream"].forEach(B => {
      if (!SX1[B]) {
        SX1[B] = P0.isFunction(A[B]) ? Q => Q[B]() : (Q, Z) => {
          throw new c2(`Response type '${B}' is not supported`, c2.ERR_NOT_SUPPORT, Z);
        };
      }
    });
  }