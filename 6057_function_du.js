function du(A) {
  return {
    row: t1.getValue(A, "i32") >>> 0,
    column: t1.getValue(A + ZQ, "i32") >>> 0
  };
}