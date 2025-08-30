async doExport(A, B) {
    try {
      if (!(await _W("tengu_metrics_exporter_enabled"))) {
        B({
          code: Bd.ExportResultCode.SUCCESS
        });
        return;
      }
      if (!(await aTB()).enabled) {
        x1("Metrics export disabled by organization setting");
        B({
          code: Bd.ExportResultCode.SUCCESS
        });
        return;
      }
      let G = this.transformMetricsForInternal(A);
      let Y = AV(GC());
      if (Y.error) {
        x1(`Metrics export failed: ${Y.error}`);
        B({
          code: Bd.ExportResultCode.FAILED,
          error: new Error(Y.error)
        });
        return;
      }
      let I = {
        "Content-Type": "application/json",
        "User-Agent": lC(),
        ...Y.headers
      };
      let W = await GB.post(this.endpoint, G, {
        timeout: this.timeout,
        headers: I
      });
      x1("BigQuery metrics exported successfully");
      x1(`API Response: ${JSON.stringify(W.data, null, 2)}`);
      B({
        code: Bd.ExportResultCode.SUCCESS
      });
    } catch (Q) {
      x1(`BigQuery metrics export failed: ${Q instanceof Error ? Q.message : String(Q)}`);
      w1(Q);
      B({
        code: Bd.ExportResultCode.FAILED,
        error: Q instanceof Error ? Q : new Error("Unknown export error")
      });
    }
  }