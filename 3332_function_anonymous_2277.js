async A => {
  let {
    url: B,
    method: Q,
    data: Z,
    signal: G,
    cancelToken: Y,
    timeout: I,
    onDownloadProgress: W,
    onUploadProgress: J,
    responseType: X,
    headers: F,
    withCredentials: V = "same-origin",
    fetchOptions: K
  } = PX1(A);
  X = X ? (X + "").toLowerCase() : "text";
  let H = Xv0([G, Y && Y.toAbortSignal()], I);
  let z;
  let D = H && H.unsubscribe && (() => {
    H.unsubscribe();
  });
  let C;
  try {
    if (J && q9Q && Q !== "get" && Q !== "head" && (C = await L9Q(F, Z)) !== 0) {
      let M = new Request(B, {
        method: "POST",
        body: Z,
        duplex: "half"
      });
      let P;
      if (P0.isFormData(Z) && (P = M.headers.get("content-type"))) {
        F.setContentType(P);
      }
      if (M.body) {
        let [_, b] = Il(C, AR(Wl(J)));
        Z = am1(M.body, Fv0, _, b);
      }
    }
    if (!P0.isString(V)) {
      V = V ? "include" : "omit";
    }
    let w = "credentials" in Request.prototype;
    z = new Request(B, {
      ...K,
      signal: H,
      method: Q.toUpperCase(),
      headers: F.normalize().toJSON(),
      body: Z,
      duplex: "half",
      credentials: w ? V : undefined
    });
    let L = await fetch(z);
    let N = sm1 && (X === "stream" || X === "response");
    if (sm1 && (W || N && D)) {
      let M = {};
      ["status", "statusText", "headers"].forEach(j => {
        M[j] = L[j];
      });
      let P = P0.toFiniteNumber(L.headers.get("content-length"));
      let [_, b] = W && Il(P, AR(Wl(W), true)) || [];
      L = new Response(am1(L.body, Fv0, _, () => {
        if (b) {
          b();
        }
        if (D) {
          D();
        }
      }), M);
    }
    X = X || "text";
    let T = await SX1[P0.findKey(SX1, X) || "text"](L, A);
    if (!N && D) {
      D();
    }
    return await new Promise((M, P) => {
      fq(M, P, {
        data: T,
        headers: hZ.from(L.headers),
        status: L.status,
        statusText: L.statusText,
        config: A,
        request: z
      });
    });
  } catch (w) {
    if (D) {
      D();
    }
    if (w && w.name === "TypeError" && /fetch/i.test(w.message)) {
      throw Object.assign(new c2("Network Error", c2.ERR_NETWORK, A, z), {
        cause: w.cause || w
      });
    }
    throw c2.from(w, w && w.code, A, z);
  }
}