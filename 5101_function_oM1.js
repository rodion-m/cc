(A, B) => {
  let [Q, Z] = $81.default.useState(B);
  $81.default.useEffect(() => {
    BP(A, B).then(Z);
  }, [A, B]);
  return Q;
}