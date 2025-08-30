yUB => {
  Object.defineProperty(yUB, "__esModule", {
    value: true
  });
  yUB.createHttpAgent = yUB.compressAndSend = yUB.sendWithHttp = undefined;
  var PUB = X1("http");
  var SUB = X1("https");
  var zQ5 = X1("zlib");
  var DQ5 = X1("stream");
  var TUB = RUB();
  var CQ5 = Ex1();
  function UQ5(A, B, Q, Z, G) {
    let Y = new URL(A.url);
    let I = Number(process.versions.node.split(".")[0]);
    let W = {
      hostname: Y.hostname,
      port: Y.port,
      path: Y.pathname,
      method: "POST",
      headers: {
        ...A.headers()
      },
      agent: B
    };
    let X = (Y.protocol === "http:" ? PUB.request : SUB.request)(W, V => {
      let K = [];
      V.on("data", H => K.push(H));
      V.on("end", () => {
        if (V.statusCode && V.statusCode < 299) {
          Z({
            status: "success",
            data: Buffer.concat(K)
          });
        } else if (V.statusCode && TUB.isExportRetryable(V.statusCode)) {
          Z({
            status: "retryable",
            retryInMillis: TUB.parseRetryAfterToMills(V.headers["retry-after"])
          });
        } else {
          let H = new CQ5.OTLPExporterError(V.statusMessage, V.statusCode, Buffer.concat(K).toString());
          Z({
            status: "failure",
            error: H
          });
        }
      });
    });
    X.setTimeout(G, () => {
      X.destroy();
      Z({
        status: "failure",
        error: new Error("Request Timeout")
      });
    });
    X.on("error", V => {
      Z({
        status: "failure",
        error: V
      });
    });
    let F = I >= 14 ? "close" : "abort";
    X.on(F, () => {
      Z({
        status: "failure",
        error: new Error("Request timed out")
      });
    });
    jUB(X, A.compression, Q, V => {
      Z({
        status: "failure",
        error: V
      });
    });
  }
  yUB.sendWithHttp = UQ5;
  function jUB(A, B, Q, Z) {
    let G = EQ5(Q);
    if (B === "gzip") {
      A.setHeader("Content-Encoding", "gzip");
      G = G.on("error", Z).pipe(zQ5.createGzip()).on("error", Z);
    }
    G.pipe(A).on("error", Z);
  }
  yUB.compressAndSend = jUB;
  function EQ5(A) {
    let B = new DQ5.Readable();
    B.push(A);
    B.push(null);
    return B;
  }
  function $Q5(A, B) {
    return new (new URL(A).protocol === "http:" ? PUB.Agent : SUB.Agent)(B);
  }
  yUB.createHttpAgent = $Q5;
}