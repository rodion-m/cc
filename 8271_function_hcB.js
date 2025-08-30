function hcB(A, B) {
  return fcB.useMemo(() => {
    if (A && B && B.length > 0) {
      return rb([...A, ...B], "name");
    }
    return A || [];
  }, [A, B]);
}