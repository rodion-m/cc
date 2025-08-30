function A(B) {
  return H9Q(async function Q(Z, G, Y) {
    let {
      data: I,
      lookup: W,
      family: J
    } = B;
    let {
      responseType: X,
      responseEncoding: F
    } = B;
    let V = B.method.toUpperCase();
    let K;
    let H = false;
    let z;
    if (W) {
      let I1 = nx0(W, P1 => P0.isArray(P1) ? P1 : [P1]);
      W = (P1, n1, Y0) => {
        I1(P1, n1, (R0, q0, H1) => {
          if (R0) {
            return Y0(R0);
          }
          let m1 = P0.isArray(q0) ? q0.map(k1 => Av0(k1)) : [Av0(q0, H1)];
          if (n1.all) {
            Y0(R0, m1);
          } else {
            Y0(R0, m1[0].address, m1[0].family);
          }
        });
      };
    }
    let D = new I9Q();
    let C = () => {
      if (B.cancelToken) {
        B.cancelToken.unsubscribe(w);
      }
      if (B.signal) {
        B.signal.removeEventListener("abort", w);
      }
      D.removeAllListeners();
    };
    Y((I1, P1) => {
      K = true;
      if (P1) {
        H = true;
        C();
      }
    });
    function w(I1) {
      D.emit("abort", !I1 || I1.type ? new oH(null, B, z) : I1);
    }
    D.once("abort", G);
    if (B.cancelToken || B.signal) {
      if (B.cancelToken) {
        B.cancelToken.subscribe(w);
      }
      if (B.signal) {
        if (B.signal.aborted) {
          w();
        } else {
          B.signal.addEventListener("abort", w);
        }
      }
    }
    let L = Af(B.baseURL, B.url, B.allowAbsoluteUrls);
    let N = new URL(L, i5.hasBrowserEnv ? i5.origin : undefined);
    let T = N.protocol || tx0[0];
    if (T === "data:") {
      let I1;
      if (V !== "GET") {
        return fq(Z, G, {
          status: 405,
          statusText: "method not allowed",
          headers: {},
          config: B
        });
      }
      try {
        I1 = pm1(B.url, X === "blob", {
          Blob: B.env && B.env.Blob
        });
      } catch (P1) {
        throw c2.from(P1, c2.ERR_BAD_REQUEST, B);
      }
      if (X === "text") {
        I1 = I1.toString(F);
        if (!F || F === "utf8") {
          I1 = P0.stripBOM(I1);
        }
      } else if (X === "stream") {
        I1 = Jl.Readable.from(I1);
      }
      return fq(Z, G, {
        data: I1,
        status: 200,
        statusText: "OK",
        headers: new hZ(),
        config: B
      });
    }
    if (tx0.indexOf(T) === -1) {
      return G(new c2("Unsupported protocol " + T, c2.ERR_BAD_REQUEST, B));
    }
    let M = hZ.from(B.headers).normalize();
    M.set("User-Agent", "axios/" + Yf, false);
    let {
      onUploadProgress: P,
      onDownloadProgress: _
    } = B;
    let b = B.maxRate;
    let j = undefined;
    let l = undefined;
    if (P0.isSpecCompliantForm(I)) {
      let I1 = M.getContentType(/boundary=([-_\w\d]{10,70})/i);
      I = lx0(I, P1 => {
        M.set(P1);
      }, {
        tag: `axios-${Yf}-boundary`,
        boundary: I1 && I1[1] || undefined
      });
    } else if (P0.isFormData(I) && P0.isFunction(I.getHeaders)) {
      M.set(I.getHeaders());
      if (!M.hasContentLength()) {
        try {
          let I1 = await Y9Q.promisify(I.getLength).call(I);
          if (Number.isFinite(I1) && I1 >= 0) {
            M.setContentLength(I1);
          }
        } catch (I1) {}
      }
    } else if (P0.isBlob(I) || P0.isFile(I)) {
      if (I.size) {
        M.setContentType(I.type || "application/octet-stream");
      }
      M.setContentLength(I.size || 0);
      I = Jl.Readable.from(TX1(I));
    } else if (I && !P0.isStream(I)) {
      if (Buffer.isBuffer(I)) ;else if (P0.isArrayBuffer(I)) {
        I = Buffer.from(new Uint8Array(I));
      } else if (P0.isString(I)) {
        I = Buffer.from(I, "utf-8");
      } else {
        return G(new c2("Data after transformation must be a string, an ArrayBuffer, a Buffer, or a Stream", c2.ERR_BAD_REQUEST, B));
      }
      M.setContentLength(I.length, false);
      if (B.maxBodyLength > -1 && I.length > B.maxBodyLength) {
        return G(new c2("Request body larger than maxBodyLength limit", c2.ERR_BAD_REQUEST, B));
      }
    }
    let u = P0.toFiniteNumber(M.getContentLength());
    if (P0.isArray(b)) {
      j = b[0];
      l = b[1];
    } else {
      j = l = b;
    }
    if (I && (P || j)) {
      if (!P0.isStream(I)) {
        I = Jl.Readable.from(I, {
          objectMode: false
        });
      }
      I = Jl.pipeline([I, new nm1({
        maxRate: P0.toFiniteNumber(j)
      })], P0.noop);
      if (P) {
        I.on("progress", ex0(I, Il(u, AR(Wl(P), false, 3))));
      }
    }
    let o = undefined;
    if (B.auth) {
      let I1 = B.auth.username || "";
      let P1 = B.auth.password || "";
      o = I1 + ":" + P1;
    }
    if (!o && N.username) {
      let {
        username: I1,
        password: P1
      } = N;
      o = I1 + ":" + P1;
    }
    if (o) {
      M.delete("authorization");
    }
    let m;
    try {
      m = eb(N.pathname + N.search, B.params, B.paramsSerializer).replace(/^\?/, "");
    } catch (I1) {
      let P1 = new Error(I1.message);
      P1.config = B;
      P1.url = B.url;
      P1.exists = true;
      return G(P1);
    }
    M.set("Accept-Encoding", "gzip, compress, deflate" + (ox0 ? ", br" : ""), false);
    let S = {
      path: m,
      method: V,
      headers: M.toJSON(),
      agents: {
        http: B.httpAgent,
        https: B.httpsAgent
      },
      auth: o,
      protocol: T,
      family: J,
      beforeRedirect: V9Q,
      beforeRedirects: {}
    };
    if (!P0.isUndefined(W)) {
      S.lookup = W;
    }
    if (B.socketPath) {
      S.socketPath = B.socketPath;
    } else {
      S.hostname = N.hostname.startsWith("[") ? N.hostname.slice(1, -1) : N.hostname;
      S.port = N.port;
      Zv0(S, B.proxy, T + "//" + N.hostname + (N.port ? ":" + N.port : "") + S.path);
    }
    let a;
    let W1 = F9Q.test(S.protocol);
    S.agent = W1 ? B.httpsAgent : B.httpAgent;
    if (B.transport) {
      a = B.transport;
    } else if (B.maxRedirects === 0) {
      a = W1 ? G9Q : Z9Q;
    } else {
      if (B.maxRedirects) {
        S.maxRedirects = B.maxRedirects;
      }
      if (B.beforeRedirect) {
        S.beforeRedirects.config = B.beforeRedirect;
      }
      a = W1 ? X9Q : J9Q;
    }
    if (B.maxBodyLength > -1) {
      S.maxBodyLength = B.maxBodyLength;
    } else {
      S.maxBodyLength = Infinity;
    }
    if (B.insecureHTTPParser) {
      S.insecureHTTPParser = B.insecureHTTPParser;
    }
    z = a.request(S, function I1(P1) {
      if (z.destroyed) {
        return;
      }
      let n1 = [P1];
      let Y0 = +P1.headers["content-length"];
      if (_ || l) {
        let k1 = new nm1({
          maxRate: P0.toFiniteNumber(l)
        });
        if (_) {
          k1.on("progress", ex0(k1, Il(Y0, AR(Wl(_), true, 3))));
        }
        n1.push(k1);
      }
      let R0 = P1;
      let q0 = P1.req || z;
      if (B.decompress !== false && P1.headers["content-encoding"]) {
        if (V === "HEAD" || P1.statusCode === 204) {
          delete P1.headers["content-encoding"];
        }
        switch ((P1.headers["content-encoding"] || "").toLowerCase()) {
          case "gzip":
          case "x-gzip":
          case "compress":
          case "x-compress":
            n1.push(kj.createUnzip(rx0));
            delete P1.headers["content-encoding"];
            break;
          case "deflate":
            n1.push(new ix0());
            n1.push(kj.createUnzip(rx0));
            delete P1.headers["content-encoding"];
            break;
          case "br":
            if (ox0) {
              n1.push(kj.createBrotliDecompress(W9Q));
              delete P1.headers["content-encoding"];
            }
        }
      }
      R0 = n1.length > 1 ? Jl.pipeline(n1, P0.noop) : n1[0];
      let H1 = Jl.finished(R0, () => {
        H1();
        C();
      });
      let m1 = {
        status: P1.statusCode,
        statusText: P1.statusMessage,
        headers: new hZ(P1.headers),
        config: B,
        request: q0
      };
      if (X === "stream") {
        m1.data = R0;
        fq(Z, G, m1);
      } else {
        let k1 = [];
        let I0 = 0;
        R0.on("data", function F0(H0) {
          k1.push(H0);
          I0 += H0.length;
          if (B.maxContentLength > -1 && I0 > B.maxContentLength) {
            H = true;
            R0.destroy();
            G(new c2("maxContentLength size of " + B.maxContentLength + " exceeded", c2.ERR_BAD_RESPONSE, B, q0));
          }
        });
        R0.on("aborted", function F0() {
          if (H) {
            return;
          }
          let H0 = new c2("stream has been aborted", c2.ERR_BAD_RESPONSE, B, q0);
          R0.destroy(H0);
          G(H0);
        });
        R0.on("error", function F0(H0) {
          if (z.destroyed) {
            return;
          }
          G(c2.from(H0, null, B, q0));
        });
        R0.on("end", function F0() {
          try {
            let H0 = k1.length === 1 ? k1[0] : Buffer.concat(k1);
            if (X !== "arraybuffer") {
              H0 = H0.toString(F);
              if (!F || F === "utf8") {
                H0 = P0.stripBOM(H0);
              }
            }
            m1.data = H0;
          } catch (H0) {
            return G(c2.from(H0, null, B, m1.request, m1));
          }
          fq(Z, G, m1);
        });
      }
      D.once("abort", k1 => {
        if (!R0.destroyed) {
          R0.emit("error", k1);
          R0.destroy();
        }
      });
    });
    D.once("abort", I1 => {
      G(I1);
      z.destroy(I1);
    });
    z.on("error", function I1(P1) {
      G(c2.from(P1, null, B, z));
    });
    z.on("socket", function I1(P1) {
      P1.setKeepAlive(true, 60000);
    });
    if (B.timeout) {
      let I1 = parseInt(B.timeout, 10);
      if (Number.isNaN(I1)) {
        G(new c2("error trying to parse `config.timeout` to int", c2.ERR_BAD_OPTION_VALUE, B, z));
        return;
      }
      z.setTimeout(I1, function P1() {
        if (K) {
          return;
        }
        let n1 = B.timeout ? "timeout of " + B.timeout + "ms exceeded" : "timeout exceeded";
        let Y0 = B.transitional || Al;
        if (B.timeoutErrorMessage) {
          n1 = B.timeoutErrorMessage;
        }
        G(new c2(n1, Y0.clarifyTimeoutError ? c2.ETIMEDOUT : c2.ECONNABORTED, B, z));
        w();
      });
    }
    if (P0.isStream(I)) {
      let I1 = false;
      let P1 = false;
      I.on("end", () => {
        I1 = true;
      });
      I.once("error", n1 => {
        P1 = true;
        z.destroy(n1);
      });
      I.on("close", () => {
        if (!I1 && !P1) {
          w(new oH("Request stream has been aborted", B, z));
        }
      });
      I.pipe(z);
    } else {
      z.end(I);
    }
  });
}