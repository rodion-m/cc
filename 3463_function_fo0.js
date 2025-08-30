async ({
  stdout: A,
  stderr: B,
  all: Q
}, {
  encoding: Z,
  buffer: G,
  maxBuffer: Y
}, I) => {
  let W = Wi1(A, {
    encoding: Z,
    buffer: G,
    maxBuffer: Y
  });
  let J = Wi1(B, {
    encoding: Z,
    buffer: G,
    maxBuffer: Y
  });
  let X = Wi1(Q, {
    encoding: Z,
    buffer: G,
    maxBuffer: Y * 2
  });
  try {
    return await Promise.all([I, W, J, X]);
  } catch (F) {
    return Promise.all([{
      error: F,
      signal: F.signal,
      timedOut: F.timedOut
    }, Ii1(A, W), Ii1(B, J), Ii1(Q, X)]);
  }
}