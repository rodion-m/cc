(A, B) => {
  let Q = ovQ(A, B);
  if (Q === undefined) {
    return {};
  }
  let {
    name: Z,
    description: G,
    supported: Y,
    action: I,
    forced: W,
    standard: J
  } = Q;
  return {
    [A]: {
      name: Z,
      number: A,
      description: G,
      supported: Y,
      action: I,
      forced: W,
      standard: J
    }
  };
}