async function _w(A, B = {}) {
  let Q = Ct0();
  if (!Q) {
    return;
  }
  let Z = {
    ...Y_1(),
    "event.name": A,
    "event.timestamp": new Date().toISOString()
  };
  for (let [G, Y] of Object.entries(B)) {
    if (Y !== undefined) {
      Z[G] = Y;
    }
  }
  Q.emit({
    body: `claude_code.${A}`,
    attributes: Z
  });
}