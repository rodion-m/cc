function W29(A) {
  if (A === 0) {
    return false;
  }
  return {
    level: A,
    hasBasic: true,
    has256: A >= 2,
    has16m: A >= 3
  };
}