function eN5(A, B, Q, Z, G, Y) {
  Z(true);
  J1("tengu_input_prompt", {});
  if (typeof A === "string") {
    _w("user_prompt", {
      prompt_length: String(A.length),
      prompt: DC0(A)
    });
  }
  if (B.length > 0) {
    return {
      messages: [sA({
        content: [...B, ...(typeof A === "string" ? [{
          type: "text",
          text: A
        }] : A)],
        autocheckpoint: G,
        uuid: Y
      }), ...Q],
      shouldQuery: true
    };
  }
  return {
    messages: [sA({
      content: A,
      autocheckpoint: G,
      uuid: Y
    }), ...Q],
    shouldQuery: true
  };
}