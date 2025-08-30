function rq6() {
  let A = es1();
  let B = l31.default.quote([A.rgPath]);
  let Q = A.rgArgs.map(Z => l31.default.quote([Z]));
  if (A.rgArgs.length > 0) {
    return `${B} ${Q.join(" ")}`;
  } else {
    return B;
  }
}