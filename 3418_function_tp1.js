function tp1(A) {
  return UK1(A) && A.writable !== false && typeof A._write === "function" && typeof A._writableState === "object";
}