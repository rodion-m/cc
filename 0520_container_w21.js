class w21 {
  constructor(A) {
    this.defaults = A;
    this.interceptors = {
      request: new wm1(),
      response: new wm1()
    };
  }
  async request(A, B) {
    try {
      return await this._request(A, B);
    } catch (Q) {
      if (Q instanceof Error) {
        let Z = {};
        if (Error.captureStackTrace) {
          Error.captureStackTrace(Z);
        } else {
          Z = new Error();
        }
        let G = Z.stack ? Z.stack.replace(/^.+\n/, "") : "";
        try {
          if (!Q.stack) {
            Q.stack = G;
          } else if (G && !String(Q.stack).endsWith(G.replace(/^.+\n.+\n/, ""))) {
            Q.stack += `
${G}`;
          }
        } catch (Y) {}
      }
      throw Q;
    }
  }
  _request(A, B) {
    if (typeof A === "string") {
      B = B || {};
      B.url = A;
    } else {
      B = A || {};
    }
    B = Z$(this.defaults, B);
    let {
      transitional: Q,
      paramsSerializer: Z,
      headers: G
    } = B;
    if (Q !== undefined) {
      $21.assertOptions(Q, {
        silentJSONParsing: hq.transitional(hq.boolean),
        forcedJSONParsing: hq.transitional(hq.boolean),
        clarifyTimeoutError: hq.transitional(hq.boolean)
      }, false);
    }
    if (Z != null) {
      if (P0.isFunction(Z)) {
        B.paramsSerializer = {
          serialize: Z
        };
      } else {
        $21.assertOptions(Z, {
          encode: hq.function,
          serialize: hq.function
        }, true);
      }
    }
    if (B.allowAbsoluteUrls !== undefined) ;else if (this.defaults.allowAbsoluteUrls !== undefined) {
      B.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls;
    } else {
      B.allowAbsoluteUrls = true;
    }
    $21.assertOptions(B, {
      baseUrl: hq.spelling("baseURL"),
      withXsrfToken: hq.spelling("withXSRFToken")
    }, true);
    B.method = (B.method || this.defaults.method || "get").toLowerCase();
    let Y = G && P0.merge(G.common, G[B.method]);
    if (G) {
      P0.forEach(["delete", "get", "head", "post", "put", "patch", "common"], H => {
        delete G[H];
      });
    }
    B.headers = hZ.concat(Y, G);
    let I = [];
    let W = true;
    this.interceptors.request.forEach(function H(z) {
      if (typeof z.runWhen === "function" && z.runWhen(B) === false) {
        return;
      }
      W = W && z.synchronous;
      I.unshift(z.fulfilled, z.rejected);
    });
    let J = [];
    this.interceptors.response.forEach(function H(z) {
      J.push(z.fulfilled, z.rejected);
    });
    let X;
    let F = 0;
    let V;
    if (!W) {
      let H = [kX1.bind(this), undefined];
      H.unshift.apply(H, I);
      H.push.apply(H, J);
      V = H.length;
      X = Promise.resolve(B);
      while (F < V) {
        X = X.then(H[F++], H[F++]);
      }
      return X;
    }
    V = I.length;
    let K = B;
    F = 0;
    while (F < V) {
      let H = I[F++];
      let z = I[F++];
      try {
        K = H(K);
      } catch (D) {
        z.call(this, D);
        break;
      }
    }
    try {
      X = kX1.call(this, K);
    } catch (H) {
      return Promise.reject(H);
    }
    F = 0;
    V = J.length;
    while (F < V) {
      X = X.then(J[F++], J[F++]);
    }
    return X;
  }
  getUri(A) {
    A = Z$(this.defaults, A);
    let B = Af(A.baseURL, A.url, A.allowAbsoluteUrls);
    return eb(B, A.params, A.paramsSerializer);
  }
}