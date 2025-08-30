function oN5(A, B, Q, Z, G) {
  J1("tengu_input_memory", {});
  let Y = sA({
    content: NM({
      inputString: `<user-memory-input>${A}</user-memory-input>`,
      precedingInputBlocks: B
    })
  });
  FuB(A, Z, G);
  return {
    messages: [SS(), Y, ...Q, sA({
      content: XH
    })],
    shouldQuery: false
  };
}