function bo({
  children: A,
  transform: B
}) {
  if (A === undefined || A === null) {
    return null;
  }
  return MP2.default.createElement("ink-text", {
    style: {
      flexGrow: 0,
      flexShrink: 1,
      flexDirection: "row"
    },
    internal_transform: B
  }, A);
}