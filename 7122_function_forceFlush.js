async forceFlush() {
    await Promise.all(this.pendingExports);
    x1("BigQuery metrics exporter flush complete");
  }