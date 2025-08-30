async call(A, B) {
    return dR0.createElement(FgB, {
      onExit: A,
      getToolPermissionContext: B.getToolPermissionContext,
      setToolPermissionContext: B.setToolPermissionContext
    });
  }