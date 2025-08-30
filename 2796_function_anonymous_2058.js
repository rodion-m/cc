ERB => {
  Object.defineProperty(ERB, "__esModule", {
    value: true
  });
  ERB.PrometheusExporter = undefined;
  var MY1 = F9();
  var GJ5 = g7();
  var $N0 = nx();
  var YJ5 = X1("http");
  var IJ5 = EN0();
  var WJ5 = X1("url");
  class Hv extends $N0.MetricReader {
    static DEFAULT_OPTIONS = {
      host: undefined,
      port: 9464,
      endpoint: "/metrics",
      prefix: "",
      appendTimestamp: false,
      withResourceConstantLabels: undefined
    };
    _host;
    _port;
    _baseUrl;
    _endpoint;
    _server;
    _prefix;
    _appendTimestamp;
    _serializer;
    _startServerPromise;
    constructor(A = {}, B = () => {}) {
      super({
        aggregationSelector: Z => {
          return {
            type: $N0.AggregationType.DEFAULT
          };
        },
        aggregationTemporalitySelector: Z => $N0.AggregationTemporality.CUMULATIVE,
        metricProducers: A.metricProducers
      });
      this._host = A.host || process.env.OTEL_EXPORTER_PROMETHEUS_HOST || Hv.DEFAULT_OPTIONS.host;
      this._port = A.port || Number(process.env.OTEL_EXPORTER_PROMETHEUS_PORT) || Hv.DEFAULT_OPTIONS.port;
      this._prefix = A.prefix || Hv.DEFAULT_OPTIONS.prefix;
      this._appendTimestamp = typeof A.appendTimestamp === "boolean" ? A.appendTimestamp : Hv.DEFAULT_OPTIONS.appendTimestamp;
      let Q = A.withResourceConstantLabels || Hv.DEFAULT_OPTIONS.withResourceConstantLabels;
      this._server = YJ5.createServer(this._requestHandler).unref();
      this._serializer = new IJ5.PrometheusSerializer(this._prefix, this._appendTimestamp, Q);
      this._baseUrl = `http://${this._host}:${this._port}/`;
      this._endpoint = (A.endpoint || Hv.DEFAULT_OPTIONS.endpoint).replace(/^([^/])/, "/$1");
      if (A.preventServerStart !== true) {
        this.startServer().then(B, Z => {
          MY1.diag.error(Z);
          B(Z);
        });
      } else if (B) {
        queueMicrotask(B);
      }
    }
    async onForceFlush() {}
    onShutdown() {
      return this.stopServer();
    }
    stopServer() {
      if (!this._server) {
        MY1.diag.debug("Prometheus stopServer() was called but server was never started.");
        return Promise.resolve();
      } else {
        return new Promise(A => {
          this._server.close(B => {
            if (!B) {
              MY1.diag.debug("Prometheus exporter was stopped");
            } else if (B.code !== "ERR_SERVER_NOT_RUNNING") {
              GJ5.globalErrorHandler(B);
            }
            A();
          });
        });
      }
    }
    startServer() {
      this._startServerPromise ??= new Promise((A, B) => {
        this._server.once("error", B);
        this._server.listen({
          port: this._port,
          host: this._host
        }, () => {
          MY1.diag.debug(`Prometheus exporter server started: ${this._host}:${this._port}/${this._endpoint}`);
          A();
        });
      });
      return this._startServerPromise;
    }
    getMetricsRequestHandler(A, B) {
      this._exportMetrics(B);
    }
    _requestHandler = (A, B) => {
      if (A.url != null && new WJ5.URL(A.url, this._baseUrl).pathname === this._endpoint) {
        this._exportMetrics(B);
      } else {
        this._notFound(B);
      }
    };
    _exportMetrics = A => {
      A.statusCode = 200;
      A.setHeader("content-type", "text/plain");
      this.collect().then(B => {
        let {
          resourceMetrics: Q,
          errors: Z
        } = B;
        if (Z.length) {
          MY1.diag.error("PrometheusExporter: metrics collection errors", ...Z);
        }
        A.end(this._serializer.serialize(Q));
      }, B => {
        A.end(`# failed to export metrics: ${B}`);
      });
    };
    _notFound = A => {
      A.statusCode = 404;
      A.end();
    };
  }
  ERB.PrometheusExporter = Hv;
}