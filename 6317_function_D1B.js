function D1B(A) {
  if (A.unregisterCleanup) {
    A.unregisterCleanup();
    A.unregisterCleanup = undefined;
  }
  if (A.cleanupTimeoutId) {
    clearTimeout(A.cleanupTimeoutId);
    A.cleanupTimeoutId = undefined;
  }
  A.shellCommand = null;
}