xEB => {
  Object.defineProperty(xEB, "__esModule", {
    value: true
  });
  xEB.log = xEB.setLoggerVerbosity = xEB.setLogger = xEB.getLogger = undefined;
  xEB.trace = g95;
  xEB.isTracerEnabled = _EB;
  var ex = d6();
  var S95 = X1("process");
  var j95 = f$0().version;
  var y95 = {
    error: (A, ...B) => {
      console.error("E " + A, ...B);
    },
    info: (A, ...B) => {
      console.error("I " + A, ...B);
    },
    debug: (A, ...B) => {
      console.error("D " + A, ...B);
    }
  };
  var mm = y95;
  var W11 = ex.LogVerbosity.ERROR;
  var k95 = process.env.GRPC_NODE_VERBOSITY ?? process.env.GRPC_VERBOSITY ?? "";
  switch (k95.toUpperCase()) {
    case "DEBUG":
      W11 = ex.LogVerbosity.DEBUG;
      break;
    case "INFO":
      W11 = ex.LogVerbosity.INFO;
      break;
    case "ERROR":
      W11 = ex.LogVerbosity.ERROR;
      break;
    case "NONE":
      W11 = ex.LogVerbosity.NONE;
      break;
    default:
  }
  var _95 = () => {
    return mm;
  };
  xEB.getLogger = _95;
  var x95 = A => {
    mm = A;
  };
  xEB.setLogger = x95;
  var v95 = A => {
    W11 = A;
  };
  xEB.setLoggerVerbosity = v95;
  var b95 = (A, ...B) => {
    let Q;
    if (A >= W11) {
      switch (A) {
        case ex.LogVerbosity.DEBUG:
          Q = mm.debug;
          break;
        case ex.LogVerbosity.INFO:
          Q = mm.info;
          break;
        case ex.LogVerbosity.ERROR:
          Q = mm.error;
          break;
      }
      if (!Q) {
        Q = mm.error;
      }
      if (Q) {
        Q.bind(mm)(...B);
      }
    }
  };
  xEB.log = b95;
  var f95 = process.env.GRPC_NODE_TRACE ?? process.env.GRPC_TRACE ?? "";
  var d$0 = new Set();
  var kEB = new Set();
  for (let A of f95.split(",")) {
    if (A.startsWith("-")) {
      kEB.add(A.substring(1));
    } else {
      d$0.add(A);
    }
  }
  var h95 = d$0.has("all");
  function g95(A, B, Q) {
    if (_EB(B)) {
      xEB.log(A, new Date().toISOString() + " | v" + j95 + " " + S95.pid + " | " + B + " | " + Q);
    }
  }
  function _EB(A) {
    return !kEB.has(A) && (h95 || d$0.has(A));
  }
}