async function cO2(A) {
  let B = await Vt4({
    instantiateWasm(Q, Z) {
      WebAssembly.instantiate(A, Q).then(G => {
        if (G instanceof WebAssembly.Instance) {
          Z(G);
        } else {
          Z(G.instance);
        }
      });
    }
  });
  return dO2(B);
}