function HX5() {
  if (g2()?.otelHeadersHelper) {
    process.env.OTEL_EXPORTER_OTLP_HEADERS = Object.entries(qN2()).map(([B, Q]) => `${B}=${Q}`).join(",");
  }
  if (!process.env.OTEL_EXPORTER_OTLP_METRICS_TEMPORALITY_PREFERENCE) {
    process.env.OTEL_EXPORTER_OTLP_METRICS_TEMPORALITY_PREFERENCE = "delta";
  }
}