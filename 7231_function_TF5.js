async function TF5(A, B) {
  if (B === "session_memory") {
    return false;
  }
  if (!Id()) {
    return false;
  }
  let Q = IX(A);
  let {
    isAboveAutoCompactThreshold: Z
  } = WS(Q);
  return Z;
}