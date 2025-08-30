async function* SY1(A, B, Q, Z, G) {
  let Y = await sX5(A, B, Q, Z, G);
  if (Y.length === 0) {
    return;
  }
  J1("tengu_attachments", {
    attachment_types: Y.map(I => I.type)
  });
  for (let I of Y) {
    yield l11(I);
  }
}