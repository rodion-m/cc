function h7({
  children: A,
  initialState: B,
  onChangeAppState: Q
}) {
  if (WX.useContext(k9B)) {
    throw new Error("AppStateProvider can not be nested within another AppStateProvider");
  }
  let [G, Y] = WX.useState({
    currentState: B ?? Uf6(),
    previousState: null
  });
  let I = WX.useCallback(J => Y(({
    currentState: X
  }) => ({
    currentState: J(X),
    previousState: X
  })), []);
  let W = WX.useMemo(() => {
    let J = [G.currentState, I];
    J.__IS_INITIALIZED__ = true;
    return J;
  }, [G.currentState, I]);
  WX.useEffect(() => {
    Q?.({
      newState: G.currentState,
      oldState: G.previousState
    });
  }, [Q, G]);
  k_1(WX.useCallback(() => {
    let J = Lz1();
    I(X => {
      return {
        ...X,
        toolPermissionContext: fXA(X.toolPermissionContext, J)
      };
    });
  }, [I]));
  return WX.default.createElement(k9B.Provider, {
    value: true
  }, WX.default.createElement(_9B.Provider, {
    value: W
  }, A));
}