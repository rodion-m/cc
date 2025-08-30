function G0B(A, B, Q, Z, G) {
  to0(A, B, Q, Z, G);
  Ht0()?.add(A, {
    model: G
  });
  xB1()?.add(Z.input_tokens, {
    type: "input",
    model: G
  });
  xB1()?.add(Z.output_tokens, {
    type: "output",
    model: G
  });
  xB1()?.add(Z.cache_read_input_tokens ?? 0, {
    type: "cacheRead",
    model: G
  });
  xB1()?.add(Z.cache_creation_input_tokens ?? 0, {
    type: "cacheCreation",
    model: G
  });
}