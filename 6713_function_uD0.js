function uD0(A) {
  let B = A?.config;
  if (B?.type === "sse-ide" || B?.type === "ws-ide") {
    return B.ideName;
  } else if (sI()) {
    return wM(dA.terminal);
  } else {
    return null;
  }
}