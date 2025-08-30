async function NVA(A, B) {
  await LN().appendEntry({
    type: "summary",
    summary: B,
    leafUuid: A
  });
}