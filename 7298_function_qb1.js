function qb1({
  initialStyle: A,
  onComplete: B,
  onCancel: Q
}) {
  let [Z, G] = Wd.useState([]);
  let [Y, I] = Wd.useState(true);
  Wd.useEffect(() => {
    Ru().then(J => {
      let X = ASB(J);
      G(X);
      I(false);
    }).catch(() => {
      let J = ASB(Ou);
      G(J);
      I(false);
    });
  }, []);
  let W = Wd.useCallback(J => {
    B(J);
  }, [B]);
  return YD.createElement($v, {
    title: "Choose your preferred output style:",
    onCancel: Q
  }, YD.createElement(k, {
    flexDirection: "column",
    gap: 1
  }, YD.createElement(O, {
    dimColor: true
  }, "This changes how Claude Code communicates with you"), YD.createElement(O, {
    dimColor: true
  }, "Use /output-style:new to create custom output styles"), Y ? YD.createElement(O, {
    dimColor: true
  }, "Loading output styles…") : YD.createElement(SA, {
    options: Z,
    onChange: W,
    onCancel: Q,
    visibleOptionCount: 10,
    defaultValue: A
  })));
}