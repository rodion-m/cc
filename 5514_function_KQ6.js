function KQ6(A) {
  let B = JV.useRef(A);
  B.current = A;
  JV.useEffect(() => () => {
    B.current();
  }, []);
}