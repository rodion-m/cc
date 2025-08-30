function Cb6(A, B) {
  let Q = o$(A);
  let Z = vQB[Q];
  if (Z === G_1 && Db6(B) > 200000) {
    return {
      inputTokens: 6,
      outputTokens: 22.5,
      promptCacheWriteTokens: 7.5,
      promptCacheReadTokens: 0.6,
      webSearchRequests: 0.01
    };
  }
  if (!Z) {
    J1("tengu_unknown_model_cost", {
      model: A,
      shortName: Q
    });
    Ei1();
    return vQB[o$(zA2)];
  }
  return Z;
}