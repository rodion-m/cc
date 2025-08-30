ITB => {
  Object.defineProperty(ITB, "__esModule", {
    value: true
  });
  ITB.InMemoryLogRecordExporter = undefined;
  var GTB = g7();
  class YTB {
    _finishedLogRecords = [];
    _stopped = false;
    export(A, B) {
      if (this._stopped) {
        return B({
          code: GTB.ExportResultCode.FAILED,
          error: new Error("Exporter has been stopped")
        });
      }
      this._finishedLogRecords.push(...A);
      B({
        code: GTB.ExportResultCode.SUCCESS
      });
    }
    shutdown() {
      this._stopped = true;
      this.reset();
      return Promise.resolve();
    }
    getFinishedLogRecords() {
      return this._finishedLogRecords;
    }
    reset() {
      this._finishedLogRecords = [];
    }
  }
  ITB.InMemoryLogRecordExporter = YTB;
}