function ZO() {
  let [{
    mainLoopModel: A,
    maxRateLimitFallbackActive: B
  }] = k9();
  return jxB.useMemo(() => {
    return VL(A ?? d40(B));
  }, [A, B]);
}