function eK({
  content: A,
  verbose: B,
  isError: Q
}) {
  let {
    columns: Z
  } = CQ();
  let G = Cr2.useMemo(() => {
    if (B) {
      return yj1(Dr2(A));
    } else {
      return yj1(zr2(Dr2(A), Z));
    }
  }, [A, B, Z]);
  return m31.createElement(jA, null, m31.createElement(O, {
    color: Q ? "error" : undefined
  }, G));
}