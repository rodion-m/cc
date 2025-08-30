(A, B = false) => {
  let [Q, Z] = $81.default.useState(B);
  $81.default.useEffect(() => {
    _W(A).then(Z);
  }, [A]);
  return Q;
}