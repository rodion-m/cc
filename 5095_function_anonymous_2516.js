async () => {
  let A = rM1();
  if (!A) {
    return null;
  }
  await A.initialized;
  return A.client;
}