function Ff1({
  onSelect: A,
  onCancel: B,
  title: Q,
  renderDetails: Z
}) {
  let G = sW();
  let Y = hyB(iB(), "CLAUDE.md");
  let I = hyB(KQ(), "CLAUDE.md");
  let W = G.some(w => w.path === Y);
  let J = G.some(w => w.path === I);
  let X = [...G.map(w => ({
    ...w,
    exists: true
  })), ...(W ? [] : [{
    path: Y,
    type: "User",
    content: "",
    exists: false
  }]), ...(J ? [] : [{
    path: I,
    type: "Project",
    content: "",
    exists: false
  }])];
  let F = new Map();
  let V = X.map(w => {
    let L = SK(w.path);
    let N = w.exists ? "" : " (new)";
    let T = w.parent ? (F.get(w.parent) ?? 0) + 1 : 0;
    F.set(w.path, T);
    let M = T > 0 ? "  ".repeat(T - 1) : "";
    let P;
    if (w.type === "User" && !w.isNested && w.path === Y) {
      P = "User memory";
    } else if (w.type === "Project" && !w.isNested && w.path === I) {
      P = "Project memory";
    } else if (T > 0) {
      P = `${M}L ${L}${N}`;
    } else {
      P = `${L}`;
    }
    let _;
    let b = fyB(KQ());
    if (w.type === "User" && !w.isNested) {
      _ = "Saved in ~/.claude/CLAUDE.md";
    } else if (w.type === "Project" && !w.isNested && w.path === I) {
      _ = `${b ? "Checked in at" : "Saved in"} ./CLAUDE.md`;
    } else {
      w.type;
      if (w.parent) {
        _ = "@-imported";
      } else if (w.isNested) {
        _ = "dynamically loaded";
      } else {
        _ = "";
      }
    }
    return {
      label: P,
      value: w.path,
      description: _
    };
  });
  let K = Xf1 && V.some(w => w.value === Xf1) ? Xf1 : V[0]?.value || "";
  let [H, z] = gyB.useState(K);
  let C = X.find(w => w.path === H)?.type;
  I2();
  s0((w, L) => {
    if (L.escape) {
      B();
    }
  });
  return JD.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    borderColor: "remember",
    padding: 1,
    width: "100%"
  }, JD.createElement(k, {
    marginBottom: 1,
    flexDirection: "row",
    justifyContent: "space-between"
  }, JD.createElement(O, {
    color: "remember",
    bold: true
  }, Q || "Select memory file to edit:")), JD.createElement(k, {
    flexDirection: "column",
    paddingX: 1
  }, JD.createElement(SA, {
    focusValue: H,
    options: V,
    onFocus: w => z(w),
    onChange: w => {
      Xf1 = w;
      A(w);
    },
    onCancel: B
  })), Z && JD.createElement(k, {
    marginTop: 1,
    flexDirection: "column"
  }, Z(H, C)));
}