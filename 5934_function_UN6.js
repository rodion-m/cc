async function UN6() {
  let A = CN6();
  let B = await hr2(A);
  return {
    binShell: A,
    snapshotFilePath: B
  };
}