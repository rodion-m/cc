function FL0(A) {
  let [B, Q] = USB.useState(0);
  XF(() => {
    if (A === "tool-use") {
      Q(() => {
        let Z = Date.now() / 1000;
        return (Math.sin(Z * Math.PI) + 1) / 2;
      });
    } else {
      Q(0);
    }
  }, 50);
  return B;
}