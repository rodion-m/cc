Dl0 => {
  var {
    _optionalChain: zl0
  } = EA();
  Object.defineProperty(Dl0, "__esModule", {
    value: true
  });
  function GqQ(A) {
    let B = zl0([A, "call", Z => Z(), "access", Z => Z.getClient, "call", Z => Z(), "optionalAccess", Z => Z.getOptions, "call", Z => Z()]);
    return (zl0([B, "optionalAccess", Z => Z.instrumenter]) || "sentry") !== "sentry";
  }
  Dl0.shouldDisableAutoInstrumentation = GqQ;
}