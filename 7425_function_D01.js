function D01(A) {
  let [B, Q] = Hf1.useState(false);
  Hf1.useEffect(() => {
    Q(false);
    let Z = setTimeout(() => {
      Q(true);
    }, A);
    return () => clearTimeout(Z);
  }, [A]);
  return B;
}