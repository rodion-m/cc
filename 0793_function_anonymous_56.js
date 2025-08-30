(dc5, Lx0) => {
  function AQQ(A) {
    Q.debug = Q;
    Q.default = Q;
    Q.coerce = J;
    Q.disable = I;
    Q.enable = G;
    Q.enabled = W;
    Q.humanize = Nx0();
    Q.destroy = X;
    Object.keys(A).forEach(F => {
      Q[F] = A[F];
    });
    Q.names = [];
    Q.skips = [];
    Q.formatters = {};
    function B(F) {
      let V = 0;
      for (let K = 0; K < F.length; K++) {
        V = (V << 5) - V + F.charCodeAt(K);
        V |= 0;
      }
      return Q.colors[Math.abs(V) % Q.colors.length];
    }
    Q.selectColor = B;
    function Q(F) {
      let V;
      let K = null;
      let H;
      let z;
      function D(...C) {
        if (!D.enabled) {
          return;
        }
        let w = D;
        let L = Number(new Date());
        let N = L - (V || L);
        w.diff = N;
        w.prev = V;
        w.curr = L;
        V = L;
        C[0] = Q.coerce(C[0]);
        if (typeof C[0] !== "string") {
          C.unshift("%O");
        }
        let T = 0;
        C[0] = C[0].replace(/%([a-zA-Z%])/g, (P, _) => {
          if (P === "%%") {
            return "%";
          }
          T++;
          let b = Q.formatters[_];
          if (typeof b === "function") {
            let j = C[T];
            P = b.call(w, j);
            C.splice(T, 1);
            T--;
          }
          return P;
        });
        Q.formatArgs.call(w, C);
        (w.log || Q.log).apply(w, C);
      }
      D.namespace = F;
      D.useColors = Q.useColors();
      D.color = Q.selectColor(F);
      D.extend = Z;
      D.destroy = Q.destroy;
      Object.defineProperty(D, "enabled", {
        enumerable: true,
        configurable: false,
        get: () => {
          if (K !== null) {
            return K;
          }
          if (H !== Q.namespaces) {
            H = Q.namespaces;
            z = Q.enabled(F);
          }
          return z;
        },
        set: C => {
          K = C;
        }
      });
      if (typeof Q.init === "function") {
        Q.init(D);
      }
      return D;
    }
    function Z(F, V) {
      let K = Q(this.namespace + (typeof V === "undefined" ? ":" : V) + F);
      K.log = this.log;
      return K;
    }
    function G(F) {
      Q.save(F);
      Q.namespaces = F;
      Q.names = [];
      Q.skips = [];
      let V = (typeof F === "string" ? F : "").trim().replace(" ", ",").split(",").filter(Boolean);
      for (let K of V) {
        if (K[0] === "-") {
          Q.skips.push(K.slice(1));
        } else {
          Q.names.push(K);
        }
      }
    }
    function Y(F, V) {
      let K = 0;
      let H = 0;
      let z = -1;
      let D = 0;
      while (K < F.length) {
        if (H < V.length && (V[H] === F[K] || V[H] === "*")) {
          if (V[H] === "*") {
            z = H;
            D = K;
            H++;
          } else {
            K++;
            H++;
          }
        } else if (z !== -1) {
          H = z + 1;
          D++;
          K = D;
        } else {
          return false;
        }
      }
      while (H < V.length && V[H] === "*") {
        H++;
      }
      return H === V.length;
    }
    function I() {
      let F = [...Q.names, ...Q.skips.map(V => "-" + V)].join(",");
      Q.enable("");
      return F;
    }
    function W(F) {
      for (let V of Q.skips) {
        if (Y(F, V)) {
          return false;
        }
      }
      for (let V of Q.names) {
        if (Y(F, V)) {
          return true;
        }
      }
      return false;
    }
    function J(F) {
      if (F instanceof Error) {
        return F.stack || F.message;
      }
      return F;
    }
    function X() {
      console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
    }
    Q.enable(Q.load());
    return Q;
  }
  Lx0.exports = AQQ;
}