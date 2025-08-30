Yb0 => {
  Object.defineProperty(Yb0, "__esModule", {
    value: true
  });
  Yb0.getUUID = undefined;
  function v4Q() {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
    let A = new Date().getTime();
    let B = typeof performance !== "undefined" && performance.now && performance.now() * 1000 || 0;
    return `xxxxxxxx-xxxx-4xxx-${"89ab"[Math.floor(Math.random() * 4)]}xxx-xxxxxxxxxxxx`.replace(/[xy]/g, Z => {
      let G = Math.random() * 16;
      if (A > 0) {
        G = (A + G) % 16 | 0;
        A = Math.floor(A / 16);
      } else {
        G = (B + G) % 16 | 0;
        B = Math.floor(B / 16);
      }
      return (Z === "x" ? G : G & 7 | 8).toString(16);
    });
  }
  Yb0.getUUID = v4Q;
}