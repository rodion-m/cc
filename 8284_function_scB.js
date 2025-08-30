function scB({
  onSelect: A,
  inputValue: B,
  setInputValue: Q
}) {
  let Z = JJ.useRef(B);
  JJ.useEffect(() => {
    if (B !== Z.current) {
      let G = B.slice(-1);
      if (eT0(G)) {
        Q(B.slice(0, -1));
        A(CT5[G]);
      }
    }
  }, [B, A, Q]);
  return JJ.default.createElement(k, {
    flexDirection: "column",
    marginTop: 1
  }, JJ.default.createElement(k, null, JJ.default.createElement(O, null, o1.red("● ")), JJ.default.createElement(O, {
    bold: true
  }, "How is Claude doing this session? (optional)")), JJ.default.createElement(k, {
    marginLeft: 2
  }, JJ.default.createElement(k, {
    width: 10
  }, JJ.default.createElement(O, null, o1.cyan("1"), ": Bad")), JJ.default.createElement(k, {
    width: 10
  }, JJ.default.createElement(O, null, o1.cyan("2"), ": Fine")), JJ.default.createElement(k, {
    width: 10
  }, JJ.default.createElement(O, null, o1.cyan("3"), ": Good")), JJ.default.createElement(k, null, JJ.default.createElement(O, null, o1.cyan("0"), ": Dismiss"))));
}