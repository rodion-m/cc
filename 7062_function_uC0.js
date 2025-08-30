function uC0(A, B) {
  let Q = E4();
  let Z = () => {
    Q.abort();
  };
  A.addEventListener("abort", Z);
  B.addEventListener("abort", Z);
  let G = () => {
    A.removeEventListener("abort", Z);
    B.removeEventListener("abort", Z);
  };
  return {
    signal: Q.signal,
    cleanup: G
  };
}