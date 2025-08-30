function DX5() {
  let A = (process.env.OTEL_LOGS_EXPORTER || "").trim().split(",").filter(Boolean);
  let B = [];
  for (let Q of A) {
    if (Q === "console") {
      B.push(new g11.ConsoleLogRecordExporter());
    } else if (Q === "otlp") {
      let Z = process.env.OTEL_EXPORTER_OTLP_LOGS_PROTOCOL?.trim() || process.env.OTEL_EXPORTER_OTLP_PROTOCOL?.trim();
      switch (Z) {
        case "grpc":
          B.push(new BPB.OTLPLogExporter());
          break;
        case "http/json":
          B.push(new QPB.OTLPLogExporter());
          break;
        case "http/protobuf":
          B.push(new APB.OTLPLogExporter());
          break;
        default:
          throw new Error(`Unknown protocol set in OTEL_EXPORTER_OTLP_LOGS_PROTOCOL or OTEL_EXPORTER_OTLP_PROTOCOL env var: ${Z}`);
      }
    } else {
      throw new Error(`Unknown exporter type set in OTEL_LOGS_EXPORTER env var: ${Q}`);
    }
  }
  return B;
}