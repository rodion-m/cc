function WdB(A, B = YdB) {
  OT0.useEffect(() => {
    SO5();
    yB1();
  }, []);
  OT0.useEffect(() => {
    let Q = false;
    let Z = setInterval(() => {
      if (PO5(B) && !Q) {
        Q = true;
        O01({
          message: A
        });
      }
    }, B);
    return () => clearTimeout(Z);
  }, [A, B]);
}