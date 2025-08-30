async (A, B) => {
  if (!A || B === undefined) {
    return;
  }
  await _bQ(0);
  A.destroy();
  try {
    return await B;
  } catch (Q) {
    return Q.bufferedData;
  }
}