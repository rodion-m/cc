function pd({
  newState: A,
  oldState: B
}) {
  if (B !== null && A.mainLoopModel !== B.mainLoopModel && A.mainLoopModel === null) {
    y4("userSettings", {
      model: undefined
    });
    _B1(null);
  }
  if (B !== null && A.mainLoopModel !== B.mainLoopModel && A.mainLoopModel !== null) {
    y4("userSettings", {
      model: A.mainLoopModel
    });
    _B1(A.mainLoopModel);
  }
  if (A.maxRateLimitFallbackActive !== Ip()) {
    Wt0(A.maxRateLimitFallbackActive);
  }
  if (B !== null && A.todoFeatureEnabled !== B.todoFeatureEnabled && V0().todoFeatureEnabled !== A.todoFeatureEnabled) {
    PA({
      ...V0(),
      todoFeatureEnabled: A.todoFeatureEnabled
    });
  }
  if (B !== null && A.todos !== B.todos) {
    for (let Q in A.todos) {
      Jb1(A.todos[Q], Q);
    }
  }
  if (B !== null && A.verbose !== B.verbose && V0().verbose !== A.verbose) {
    PA({
      ...V0(),
      verbose: A.verbose
    });
  }
  if (A.toolPermissionContext !== B?.toolPermissionContext) {
    Ob1(A.toolPermissionContext);
  }
}