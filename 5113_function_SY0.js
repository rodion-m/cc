function SY0() {
  let A = Zu();
  for (let B of Object.values(A)) {
    let Q = Gu(B);
    if (!Q) {
      continue;
    }
    for (let Z of Q) {
      if (nN2.test(Z)) {
        let G = Z.match(/alias\s+claude=["']?([^"'\s]+)/);
        if (G && G[1]) {
          return G[1];
        }
      }
    }
  }
  return null;
}