#h(A, B, Q, Z) {
    let G = B === undefined ? undefined : this.#W[B];
    if (this.#K(G)) {
      return G;
    }
    let Y = new SH1();
    let {
      signal: I
    } = Q;
    I?.addEventListener("abort", () => Y.abort(I.reason), {
      signal: Y.signal
    });
    let W = {
      signal: Y.signal,
      options: Q,
      context: Z
    };
    let J = (z, D = false) => {
      let {
        aborted: C
      } = Y.signal;
      let w = Q.ignoreFetchAbort && z !== undefined;
      if (Q.status) {
        if (C && !D) {
          Q.status.fetchAborted = true;
          Q.status.fetchError = Y.signal.reason;
          if (w) {
            Q.status.fetchAbortIgnored = true;
          }
        } else {
          Q.status.fetchResolved = true;
        }
      }
      if (C && !w && !D) {
        return F(Y.signal.reason);
      }
      let L = K;
      if (this.#W[B] === K) {
        if (z === undefined) {
          if (L.__staleWhileFetching) {
            this.#W[B] = L.__staleWhileFetching;
          } else {
            this.#y(A, "fetch");
          }
        } else {
          if (Q.status) {
            Q.status.fetchUpdated = true;
          }
          this.set(A, z, W.options);
        }
      }
      return z;
    };
    let X = z => {
      if (Q.status) {
        Q.status.fetchRejected = true;
        Q.status.fetchError = z;
      }
      return F(z);
    };
    let F = z => {
      let {
        aborted: D
      } = Y.signal;
      let C = D && Q.allowStaleOnFetchAbort;
      let w = C || Q.allowStaleOnFetchRejection;
      let L = w || Q.noDeleteOnFetchRejection;
      let N = K;
      if (this.#W[B] === K) {
        if (!L || N.__staleWhileFetching === undefined) {
          this.#y(A, "fetch");
        } else if (!C) {
          this.#W[B] = N.__staleWhileFetching;
        }
      }
      if (w) {
        if (Q.status && N.__staleWhileFetching !== undefined) {
          Q.status.returnedStale = true;
        }
        return N.__staleWhileFetching;
      } else if (N.__returned === N) {
        throw z;
      }
    };
    let V = (z, D) => {
      let C = this.#G?.(A, G, W);
      if (C && C instanceof Promise) {
        C.then(w => z(w === undefined ? undefined : w), D);
      }
      Y.signal.addEventListener("abort", () => {
        if (!Q.ignoreFetchAbort || Q.allowStaleOnFetchAbort) {
          z(undefined);
          if (Q.allowStaleOnFetchAbort) {
            z = w => J(w, true);
          }
        }
      });
    };
    if (Q.status) {
      Q.status.fetchDispatched = true;
    }
    let K = new Promise(V).then(J, X);
    let H = Object.assign(K, {
      __abortController: Y,
      __staleWhileFetching: G,
      __returned: undefined
    });
    if (B === undefined) {
      this.set(A, H, {
        ...W.options,
        status: undefined
      });
      B = this.#X.get(A);
    } else {
      this.#W[B] = H;
    }
    return H;
  }