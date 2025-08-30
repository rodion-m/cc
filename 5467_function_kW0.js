function kW0() {
  let A = BT1.useMemo(Uj2, []);
  BT1.useEffect(() => {
    if (!AT1()) {
      return;
    }
    let B = D9();
    u8({
      ...B,
      projectOnboardingSeenCount: B.projectOnboardingSeenCount + 1
    });
  }, []);
  if (!AT1()) {
    return null;
  }
  return _7.createElement(k, {
    flexDirection: "column",
    gap: 1,
    paddingX: 1
  }, _7.createElement(O, {
    color: "secondaryText"
  }, "Tips for getting started:"), _7.createElement(qu, null, A.filter(({
    isEnabled: B
  }) => B).sort((B, Q) => Number(B.isComplete) - Number(Q.isComplete)).map(({
    key: B,
    text: Q,
    isComplete: Z
  }) => _7.createElement(qu.Item, {
    key: B
  }, _7.createElement(O, null, Z ? _7.createElement(O, {
    color: "success"
  }, AA.tick, " ") : "", Q)))), BA() === TB6() && _7.createElement(O, {
    color: "warning"
  }, "Note: You have launched ", _7.createElement(O, {
    bold: true
  }, "claude"), " in your home directory. For the best experience, launch it in a project directory instead."));
}