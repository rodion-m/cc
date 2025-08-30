async () => {
  let A = await ln4();
  let B = await pn4();
  if (A || B) {
    await KN2();
  }
  return B;
}