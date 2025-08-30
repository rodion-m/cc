function $j6(A) {
  if (typeof Symbol !== "undefined" && A[Symbol.iterator] != null || A["@@iterator"] != null) {
    return Array.from(A);
  }
}