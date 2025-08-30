function xt0(A) {
  if (C2.inMemoryErrorLog.length >= 100) {
    C2.inMemoryErrorLog.shift();
  }
  C2.inMemoryErrorLog.push(A);
}