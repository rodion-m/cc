({
  name: A,
  number: B,
  description: Q,
  action: Z,
  forced: G = false,
  standard: Y
}) => {
  let {
    signals: {
      [A]: I
    }
  } = lvQ;
  let W = I !== undefined;
  return {
    name: A,
    number: W ? I : B,
    description: Q,
    supported: W,
    action: Z,
    forced: G,
    standard: Y
  };
}