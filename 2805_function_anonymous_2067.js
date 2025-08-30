oRB => {
  Object.defineProperty(oRB, "__esModule", {
    value: true
  });
  oRB.ConsoleLogRecordExporter = undefined;
  var MJ5 = g7();
  var OJ5 = g7();
  class rRB {
    export(A, B) {
      this._sendLogRecords(A, B);
    }
    shutdown() {
      return Promise.resolve();
    }
    _exportInfo(A) {
      return {
        resource: {
          attributes: A.resource.attributes
        },
        instrumentationScope: A.instrumentationScope,
        timestamp: MJ5.hrTimeToMicroseconds(A.hrTime),
        traceId: A.spanContext?.traceId,
        spanId: A.spanContext?.spanId,
        traceFlags: A.spanContext?.traceFlags,
        severityText: A.severityText,
        severityNumber: A.severityNumber,
        body: A.body,
        attributes: A.attributes
      };
    }
    _sendLogRecords(A, B) {
      for (let Q of A) {
        console.dir(this._exportInfo(Q), {
          depth: 3
        });
      }
      B?.({
        code: OJ5.ExportResultCode.SUCCESS
      });
    }
  }
  oRB.ConsoleLogRecordExporter = rRB;
}