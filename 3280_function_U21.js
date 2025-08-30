function U21(A) {
  let B = /^([-+\w]{1,25})(:?\/\/|:)/.exec(A);
  return B && B[1] || "";
}