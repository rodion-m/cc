A => {
  let B = new oM2();
  let Q = new oM2();
  B.write = G => {
    A("stdout", G);
  };
  Q.write = G => {
    A("stderr", G);
  };
  let Z = new console.Console(B, Q);
  for (let G of tM2) {
    oY0[G] = console[G];
    console[G] = Z[G];
  }
  return () => {
    for (let G of tM2) {
      console[G] = oY0[G];
    }
    oY0 = {};
  };
}