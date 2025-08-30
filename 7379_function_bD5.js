async function bD5(A, B) {
  let Q = B?.ide;
  if (!Q || Q.type !== "sse-ide" && Q.type !== "ws-ide") {
    return null;
  }
  for (let Z of A) {
    if (Z.url === Q.url) {
      return Z;
    }
  }
  return null;
}