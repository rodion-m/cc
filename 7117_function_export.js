async export(A, B) {
    if (this.isShutdown) {
      B({
        code: Bd.ExportResultCode.FAILED,
        error: new Error("Exporter has been shutdown")
      });
      return;
    }
    let Q = this.doExport(A, B);
    this.pendingExports.push(Q);
    Q.finally(() => {
      let Z = this.pendingExports.indexOf(Q);
      if (Z > -1) {
        this.pendingExports.splice(Z, 1);
      }
    });
  }