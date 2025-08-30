function oh1(A, B) {
  return iuB.useMemo(() => {
    return rb([...A, ...B], "name");
  }, [A, B]);
}