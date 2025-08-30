function XF(A, B) {
  let Q = JV.useRef(A);
  VQ6(() => {
    Q.current = A;
  }, [A]);
  JV.useEffect(() => {
    if (B === null) {
      return;
    }
    let Z = setInterval(() => {
      Q.current();
    }, B);
    return () => {
      clearInterval(Z);
    };
  }, [B]);
}