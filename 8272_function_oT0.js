function oT0(A, B) {
  return gcB.useMemo(() => {
    if (B.length > 0) {
      return rb([...A, ...B], "name");
    }
    return A;
  }, [A, B]);
}