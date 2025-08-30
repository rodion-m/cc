function HgB({
  settings: A,
  domainExcluded: B,
  onDone: Q
}) {
  let Z = I2();
  let [G, Y] = BB.useState(A.grove_enabled);
  BB.default.useEffect(() => {
    J1("tengu_grove_privacy_settings_viewed", {});
  }, []);
  s0(async (W, J) => {
    if (J.escape) {
      Q();
    }
    if (!B && (J.tab || J.return || W === " ")) {
      let X = !G;
      Y(X);
      await Vf1(X);
    }
  });
  let I = BB.default.createElement(O, {
    color: "error"
  }, "false");
  if (B) {
    I = BB.default.createElement(O, {
      color: "error"
    }, "false (for emails with your domain)");
  } else if (G) {
    I = BB.default.createElement(O, {
      color: "success"
    }, "true");
  }
  return BB.default.createElement(BB.default.Fragment, null, BB.default.createElement(k, {
    flexDirection: "column",
    gap: 1,
    padding: 1,
    borderStyle: "round",
    borderColor: "professionalBlue"
  }, BB.default.createElement(k, {
    flexDirection: "column",
    gap: 1
  }, BB.default.createElement(O, {
    bold: true,
    color: "professionalBlue"
  }, "Data Privacy"), BB.default.createElement(O, null, "Review and manage your privacy settings at", " ", BB.default.createElement(D5, {
    url: "https://claude.ai/settings/data-privacy-controls"
  })), BB.default.createElement(k, null, BB.default.createElement(k, {
    width: 44
  }, BB.default.createElement(O, {
    bold: true
  }, "Help improve Claude")), BB.default.createElement(k, null, I)))), BB.default.createElement(k, {
    marginLeft: 1
  }, B ? BB.default.createElement(O, {
    dimColor: true
  }, Z.pending ? BB.default.createElement(BB.default.Fragment, null, "Press ", Z.keyName, " again to exit") : BB.default.createElement(BB.default.Fragment, null, "Esc to exit")) : BB.default.createElement(O, {
    dimColor: true
  }, Z.pending ? BB.default.createElement(BB.default.Fragment, null, "Press ", Z.keyName, " again to exit") : BB.default.createElement(BB.default.Fragment, null, "Enter/Tab/Space to toggle · Esc to exit"))));
}