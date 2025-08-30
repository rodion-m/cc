async shutdown() {
    this.isShutdown = true;
    await this.forceFlush();
    x1("BigQuery metrics exporter shutdown complete");
  }