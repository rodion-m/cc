function (A) {
  return new Promise(function B(Q, Z) {
    let G = PX1(A);
    let Y = G.data;
    let I = hZ.from(G.headers).normalize();
    let {
      responseType: W,
      onUploadProgress: J,
      onDownloadProgress: X
    } = G;
    let F;
    let V;
    let K;
    let H;
    let z;
    function D() {
      if (H) {
        H();
      }
      if (z) {
        z();
      }
      if (G.cancelToken) {
        G.cancelToken.unsubscribe(F);
      }
      if (G.signal) {
        G.signal.removeEventListener("abort", F);
      }
    }
    let C = new XMLHttpRequest();
    C.open(G.method.toUpperCase(), G.url, true);
    C.timeout = G.timeout;
    function w() {
      if (!C) {
        return;
      }
      let N = hZ.from("getAllResponseHeaders" in C && C.getAllResponseHeaders());
      let M = {
        data: !W || W === "text" || W === "json" ? C.responseText : C.response,
        status: C.status,
        statusText: C.statusText,
        headers: N,
        config: A,
        request: C
      };
      fq(function P(_) {
        Q(_);
        D();
      }, function P(_) {
        Z(_);
        D();
      }, M);
      C = null;
    }
    if ("onloadend" in C) {
      C.onloadend = w;
    } else {
      C.onreadystatechange = function N() {
        if (!C || C.readyState !== 4) {
          return;
        }
        if (C.status === 0 && (!C.responseURL || C.responseURL.indexOf("file:") !== 0)) {
          return;
        }
        setTimeout(w);
      };
    }
    C.onabort = function N() {
      if (!C) {
        return;
      }
      Z(new c2("Request aborted", c2.ECONNABORTED, A, C));
      C = null;
    };
    C.onerror = function N() {
      Z(new c2("Network Error", c2.ERR_NETWORK, A, C));
      C = null;
    };
    C.ontimeout = function N() {
      let T = G.timeout ? "timeout of " + G.timeout + "ms exceeded" : "timeout exceeded";
      let M = G.transitional || Al;
      if (G.timeoutErrorMessage) {
        T = G.timeoutErrorMessage;
      }
      Z(new c2(T, M.clarifyTimeoutError ? c2.ETIMEDOUT : c2.ECONNABORTED, A, C));
      C = null;
    };
    if (Y === undefined) {
      I.setContentType(null);
    }
    if ("setRequestHeader" in C) {
      P0.forEach(I.toJSON(), function N(T, M) {
        C.setRequestHeader(M, T);
      });
    }
    if (!P0.isUndefined(G.withCredentials)) {
      C.withCredentials = !!G.withCredentials;
    }
    if (W && W !== "json") {
      C.responseType = G.responseType;
    }
    if (X) {
      [K, z] = AR(X, true);
      C.addEventListener("progress", K);
    }
    if (J && C.upload) {
      [V, H] = AR(J);
      C.upload.addEventListener("progress", V);
      C.upload.addEventListener("loadend", H);
    }
    if (G.cancelToken || G.signal) {
      F = N => {
        if (!C) {
          return;
        }
        Z(!N || N.type ? new oH(null, A, C) : N);
        C.abort();
        C = null;
      };
      if (G.cancelToken) {
        G.cancelToken.subscribe(F);
      }
      if (G.signal) {
        if (G.signal.aborted) {
          F();
        } else {
          G.signal.addEventListener("abort", F);
        }
      }
    }
    let L = U21(G.url);
    if (L && i5.protocols.indexOf(L) === -1) {
      Z(new c2("Unsupported protocol " + L + ":", c2.ERR_BAD_REQUEST, A));
      return;
    }
    C.send(Y || null);
  });
}