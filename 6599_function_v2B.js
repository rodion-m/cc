function () {
  var A;
  let B = {
    mode: "cors",
    redirect: "follow",
    headers: {
      Accept: "text/event-stream",
      ...(z6(this, vZ1) ? {
        "Last-Event-ID": z6(this, vZ1)
      } : undefined)
    },
    cache: "no-store",
    signal: (A = z6(this, vx)) == null ? undefined : A.signal
  };
  if ("window" in globalThis) {
    B.credentials = this.withCredentials ? "include" : "same-origin";
  }
  return B;
}