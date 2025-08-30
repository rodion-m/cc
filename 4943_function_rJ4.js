async function rJ4() {
  let A;
  try {
    A = await VA2();
  } catch (W) {
    w1(W);
    return Dq1("bedrock");
  }
  if (!A?.length) {
    return Dq1("bedrock");
  }
  let B = Ug(A, "claude-3-5-haiku-20241022");
  let Q = Ug(A, "claude-3-5-sonnet-20241022");
  let Z = Ug(A, "claude-3-7-sonnet-20250219");
  let G = Ug(A, "claude-sonnet-4-20250514");
  let Y = Ug(A, "claude-opus-4-20250514");
  let I = Ug(A, "claude-opus-4-1-20250805");
  return {
    haiku35: B || K91.bedrock,
    sonnet35: Q || qh.bedrock,
    sonnet37: Z || wh.bedrock,
    sonnet40: G || y$.bedrock,
    opus40: Y || Nh.bedrock,
    opus41: I || Lh.bedrock
  };
}