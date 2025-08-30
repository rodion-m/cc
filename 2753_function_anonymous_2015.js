pNB => {
  Object.defineProperty(pNB, "__esModule", {
    value: true
  });
  pNB.parseCIDR = cNB;
  pNB.mapProxyName = GZ5;
  pNB.getProxiedConnection = YZ5;
  var XY1 = I3();
  var M11 = d6();
  var dNB = X1("net");
  var s35 = X1("http");
  var r35 = I3();
  var mNB = GE();
  var FY1 = KH();
  var o35 = X1("url");
  var t35 = Xq0();
  var e35 = "proxy";
  function O11(A) {
    r35.trace(M11.LogVerbosity.DEBUG, e35, A);
  }
  function AZ5() {
    let A = "";
    let B = "";
    if (process.env.grpc_proxy) {
      B = "grpc_proxy";
      A = process.env.grpc_proxy;
    } else if (process.env.https_proxy) {
      B = "https_proxy";
      A = process.env.https_proxy;
    } else if (process.env.http_proxy) {
      B = "http_proxy";
      A = process.env.http_proxy;
    } else {
      return {};
    }
    let Q;
    try {
      Q = new o35.URL(A);
    } catch (W) {
      XY1.log(M11.LogVerbosity.ERROR, `cannot parse value of "${B}" env var`);
      return {};
    }
    if (Q.protocol !== "http:") {
      XY1.log(M11.LogVerbosity.ERROR, `"${Q.protocol}" scheme not supported in proxy URI`);
      return {};
    }
    let Z = null;
    if (Q.username) {
      if (Q.password) {
        XY1.log(M11.LogVerbosity.INFO, "userinfo found in proxy URI");
        Z = decodeURIComponent(`${Q.username}:${Q.password}`);
      } else {
        Z = Q.username;
      }
    }
    let {
      hostname: G,
      port: Y
    } = Q;
    if (Y === "") {
      Y = "80";
    }
    let I = {
      address: `${G}:${Y}`
    };
    if (Z) {
      I.creds = Z;
    }
    O11("Proxy server " + I.address + " set by environment variable " + B);
    return I;
  }
  function BZ5() {
    let A = process.env.no_grpc_proxy;
    let B = "no_grpc_proxy";
    if (!A) {
      A = process.env.no_proxy;
      B = "no_proxy";
    }
    if (A) {
      O11("No proxy server list set by environment variable " + B);
      return A.split(",");
    } else {
      return [];
    }
  }
  function cNB(A) {
    let B = A.split("/");
    if (B.length !== 2) {
      return null;
    }
    let Q = parseInt(B[1], 10);
    if (!dNB.isIPv4(B[0]) || Number.isNaN(Q) || Q < 0 || Q > 32) {
      return null;
    }
    return {
      ip: lNB(B[0]),
      prefixLength: Q
    };
  }
  function lNB(A) {
    return A.split(".").reduce((B, Q) => (B << 8) + parseInt(Q, 10), 0);
  }
  function QZ5(A, B) {
    let Q = A.ip;
    let Z = -1 << 32 - A.prefixLength;
    return (lNB(B) & Z) === (Q & Z);
  }
  function ZZ5(A) {
    for (let B of BZ5()) {
      let Q = cNB(B);
      if (dNB.isIPv4(A) && Q && QZ5(Q, A)) {
        return true;
      } else if (A.endsWith(B)) {
        return true;
      }
    }
    return false;
  }
  function GZ5(A, B) {
    let Z = {
      target: A,
      extraOptions: {}
    };
    if ((B["grpc.enable_http_proxy"] ?? 1) === 0) {
      return Z;
    }
    if (A.scheme === "unix") {
      return Z;
    }
    let G = AZ5();
    if (!G.address) {
      return Z;
    }
    let Y = FY1.splitHostPort(A.path);
    if (!Y) {
      return Z;
    }
    let I = Y.host;
    if (ZZ5(I)) {
      O11("Not using proxy for target in no_proxy list: " + FY1.uriToString(A));
      return Z;
    }
    let W = {
      "grpc.http_connect_target": FY1.uriToString(A)
    };
    if (G.creds) {
      W["grpc.http_connect_creds"] = G.creds;
    }
    return {
      target: {
        scheme: "dns",
        path: G.address
      },
      extraOptions: W
    };
  }
  function YZ5(A, B) {
    if (!("grpc.http_connect_target" in B)) {
      return Promise.resolve(null);
    }
    let Z = B["grpc.http_connect_target"];
    let G = FY1.parseUri(Z);
    if (G === null) {
      return Promise.resolve(null);
    }
    let Y = FY1.splitHostPort(G.path);
    if (Y === null) {
      return Promise.resolve(null);
    }
    let I = `${Y.host}:${Y.port ?? t35.DEFAULT_PORT}`;
    let W = {
      method: "CONNECT",
      path: I
    };
    let J = {
      Host: I
    };
    if (mNB.isTcpSubchannelAddress(A)) {
      W.host = A.host;
      W.port = A.port;
    } else {
      W.socketPath = A.path;
    }
    if ("grpc.http_connect_creds" in B) {
      J["Proxy-Authorization"] = "Basic " + Buffer.from(B["grpc.http_connect_creds"]).toString("base64");
    }
    W.headers = J;
    let X = mNB.subchannelAddressToString(A);
    O11("Using proxy " + X + " to connect to " + W.path);
    return new Promise((F, V) => {
      let K = s35.request(W);
      K.once("connect", (H, z, D) => {
        K.removeAllListeners();
        z.removeAllListeners();
        if (H.statusCode === 200) {
          O11("Successfully connected to " + W.path + " through proxy " + X);
          if (D.length > 0) {
            z.unshift(D);
          }
          O11("Successfully established a plaintext connection to " + W.path + " through proxy " + X);
          F(z);
        } else {
          XY1.log(M11.LogVerbosity.ERROR, "Failed to connect to " + W.path + " through proxy " + X + " with status " + H.statusCode);
          V();
        }
      });
      K.once("error", H => {
        K.removeAllListeners();
        XY1.log(M11.LogVerbosity.ERROR, "Failed to connect to proxy " + X + " with error " + H.message);
        V();
      });
      K.end();
    });
  }
}