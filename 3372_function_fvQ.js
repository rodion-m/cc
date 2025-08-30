function fvQ(A, B) {
  return A === undefined || A.configurable || A.writable === B.writable && A.enumerable === B.enumerable && A.configurable === B.configurable && (A.writable || A.value === B.value);
}