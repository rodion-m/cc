function zX5() {
  let A = (process.env.OTEL_METRICS_EXPORTER || "").trim().split(",").filter(Boolean);
  let B = parseInt(process.env.OTEL_METRIC_EXPORT_INTERVAL || VX5.toString());
  let Q = [];
  for (let Z of A) {
    if (Z === "console") {
      let G = new Yb1.ConsoleMetricExporter();
      let Y = G.export.bind(G);
      G.export = (I, W) => {
        if (I.resource && I.resource.attributes) {
          console.log(`
=== Resource Attributes ===`);
          console.log(I.resource.attributes);
          console.log(`===========================
`);
        }
        return Y(I, W);
      };
      Q.push(G);
    } else if (Z === "otlp") {
      let G = process.env.OTEL_EXPORTER_OTLP_METRICS_PROTOCOL?.trim() || process.env.OTEL_EXPORTER_OTLP_PROTOCOL?.trim();
      switch (G) {
        case "grpc":
          Q.push(new oTB.OTLPMetricExporter());
          break;
        case "http/json":
          Q.push(new tTB.OTLPMetricExporter());
          break;
        case "http/protobuf":
          Q.push(new rTB.OTLPMetricExporter());
          break;
        default:
          throw new Error(`Unknown protocol set in OTEL_EXPORTER_OTLP_METRICS_PROTOCOL or OTEL_EXPORTER_OTLP_PROTOCOL env var: ${G}`);
      }
    } else if (Z === "prometheus") {
      Q.push(new eTB.PrometheusExporter());
    } else {
      throw new Error(`Unknown exporter type set in OTEL_EXPORTER_OTLP_METRICS_PROTOCOL or OTEL_EXPORTER_OTLP_PROTOCOL env var: ${Z}`);
    }
  }
  return Q.map(Z => {
    if ("export" in Z) {
      return new vN0.PeriodicExportingMetricReader({
        exporter: Z,
        exportIntervalMillis: B
      });
    }
    return Z;
  });
}