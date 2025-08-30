resetAfterCommit(A) {
    if (typeof A.onComputeLayout === "function") {
      A.onComputeLayout();
    }
    if (A.isStaticDirty) {
      A.isStaticDirty = false;
      if (typeof A.onImmediateRender === "function") {
        A.onImmediateRender();
      }
      return;
    }
    if (typeof A.onRender === "function") {
      A.onRender();
    }
  }