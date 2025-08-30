function _01() {
  let [A, B] = k01.useState([]);
  let Q = k01.useCallback(() => {
    B(C1B());
  }, []);
  k01.useEffect(() => {
    Q();
    let Z = H1B(() => {
      Q();
    });
    return () => {
      Z();
    };
  }, [Q]);
  return {
    shells: A,
    killShell: Z => wy1(Z)
  };
}