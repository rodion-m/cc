async checkPermissions(A, B) {
    if ("sandbox" in A ? !!A.sandbox : false) {
      return {
        behavior: "allow",
        updatedInput: A
      };
    }
    return Vz0(A, B);
  }