async function fv6() {
  let A = bv6();
  if (A) {
    return A;
  }
  let {
    min: B,
    max: Q
  } = xv6;
  let Z = Q - B + 1;
  let G = Math.min(Z, 100);
  for (let Y = 0; Y < G; Y++) {
    let I = B + Math.floor(Math.random() * Z);
    try {
      await new Promise((W, J) => {
        let X = rD0();
        X.once("error", J);
        X.listen(I, () => {
          X.close(() => W());
        });
      });
      return I;
    } catch {
      continue;
    }
  }
  try {
    await new Promise((Y, I) => {
      let W = rD0();
      W.once("error", I);
      W.listen(ZQB, () => {
        W.close(() => Y());
      });
    });
    return ZQB;
  } catch {
    throw new Error("No available ports for OAuth redirect");
  }
}