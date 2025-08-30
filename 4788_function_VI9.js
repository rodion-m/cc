function VI9() {
  if (ZVA || YVA) {
    return;
  }
  ZVA = true;
  let A = DI9();
  if (A.length === 0) {
    return;
  }
  x1(`Watching for changes in setting files ${A.join(", ")}...`);
  ci = QVA.watch(A, {
    persistent: true,
    ignoreInitial: true,
    awaitWriteFinish: {
      stabilityThreshold: JI9,
      pollInterval: XI9
    },
    ignored: B => B.split(GVA.sep).some(Q => Q === ".git"),
    ignorePermissionErrors: true,
    usePolling: false,
    atomic: true
  });
  ci.on("change", CI9);
  ci.on("unlink", UI9);
}