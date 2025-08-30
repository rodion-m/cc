function ZW0({
  children: A,
  initialState: B
}) {
  let [Q, Z] = __.useState(B);
  let [G, Y] = __.useState(null);
  let I = TR1.useMemo(() => ({
    theme: Q,
    setTheme: W => {
      PA({
        ...V0(),
        theme: W
      });
      Z(W);
      BW0(W);
      Y(null);
    },
    setPreviewTheme: W => {
      Y(W);
      BW0(W);
    },
    savePreview: () => {
      if (G !== null) {
        PA({
          ...V0(),
          theme: G
        });
        Z(G);
        Y(null);
      }
    },
    currentTheme: G ?? Q
  }), [Q, G]);
  return TR1.default.createElement(QW0.Provider, {
    value: I
  }, A);
}