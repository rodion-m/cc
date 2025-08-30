function ao(A, B = 500, Q) {
  let Z = JV.useRef();
  KQ6(() => {
    if (Z.current) {
      Z.current.cancel();
    }
  });
  let G = JV.useMemo(() => {
    let Y = uW0.default(A, B, Q);
    let I = (...W) => {
      return Y(...W);
    };
    I.cancel = () => {
      Y.cancel();
    };
    I.isPending = () => {
      return !!Z.current;
    };
    I.flush = () => {
      return Y.flush();
    };
    return I;
  }, [A, B, Q]);
  JV.useEffect(() => {
    Z.current = uW0.default(A, B, Q);
  }, [A, B, Q]);
  return G;
}