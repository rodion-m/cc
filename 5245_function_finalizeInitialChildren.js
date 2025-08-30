finalizeInitialChildren(A, B, Q, Z) {
    if (A.internal_static) {
      Z.isStaticDirty = true;
      Z.staticNode = A;
    }
    return false;
  }