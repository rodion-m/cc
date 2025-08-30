async function VF5() {
  let A = await yw.getNewDiagnostics();
  if (A.length === 0) {
    return [];
  }
  return [{
    type: "diagnostics",
    files: A,
    isNew: true
  }];
}