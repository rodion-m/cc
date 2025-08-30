function HpB({
  onSelect: A,
  onCancel: B,
  isEmbedded: Q = false
}) {
  let {
    rows: Z
  } = CQ();
  let [G, Y] = x9.useState([]);
  let [I, W] = x9.useState(null);
  let [J, X] = x9.useState(true);
  let [F, V] = x9.useState(null);
  let [K, H] = x9.useState(false);
  let [z, D] = x9.useState(false);
  let C = x9.useCallback(async () => {
    try {
      X(true);
      V(null);
      let b = await jW1();
      W(b);
      x1(`Current repository: ${b || "not detected"}`);
      let j = await zpB();
      let l = j;
      if (b) {
        l = j.filter(o => {
          if (!o.repo) {
            return false;
          }
          return `${o.repo.owner.login}/${o.repo.name}` === b;
        });
        x1(`Filtered ${l.length} sessions for repo ${b} from ${j.length} total`);
      }
      let u = [...l].sort((o, m) => {
        let S = new Date(o.updated_at);
        return new Date(m.updated_at).getTime() - S.getTime();
      });
      Y(u);
    } catch (b) {
      let j = b instanceof Error ? b.message : String(b);
      x1(`Error loading code sessions: ${j}`);
      V(iP5(j));
    } finally {
      X(false);
      H(false);
    }
  }, []);
  let w = () => {
    H(true);
    C();
  };
  s0((b, j) => {
    if (j.escape || j.ctrl && b === "c") {
      B();
      return;
    }
    if (j.ctrl && b === "r" && F) {
      w();
      return;
    }
    if (F !== null && j.return) {
      B();
      return;
    }
  });
  let L = x9.useCallback(() => {
    D(true);
    C();
  }, [D, C]);
  if (!z) {
    return x9.default.createElement(fg1, {
      onComplete: L
    });
  }
  if (J) {
    return x9.default.createElement(k, {
      flexDirection: "column",
      padding: 1
    }, x9.default.createElement(k, {
      flexDirection: "row"
    }, x9.default.createElement(c6, null), x9.default.createElement(O, {
      bold: true
    }, "Loading Claude Code sessions…")), x9.default.createElement(O, {
      dimColor: true
    }, K ? "Retrying…" : "Fetching your Claude Code sessions…"));
  }
  if (F) {
    return x9.default.createElement(k, {
      flexDirection: "column",
      padding: 1
    }, x9.default.createElement(O, {
      bold: true,
      color: "error"
    }, "Error loading Claude Code sessions"), nP5(F), x9.default.createElement(O, {
      dimColor: true
    }, "Press ", x9.default.createElement(O, {
      bold: true
    }, "Ctrl+R"), " to retry · Press ", x9.default.createElement(O, {
      bold: true
    }, "Esc"), " ", "to cancel"));
  }
  if (G.length === 0) {
    return x9.default.createElement(k, {
      flexDirection: "column",
      padding: 1
    }, x9.default.createElement(O, {
      bold: true
    }, "No Claude Code sessions found", I && x9.default.createElement(O, null, " for ", I)), x9.default.createElement(k, {
      marginTop: 1
    }, x9.default.createElement(O, {
      dimColor: true
    }, "Press ", x9.default.createElement(O, {
      bold: true
    }, "Esc"), " to cancel")));
  }
  let N = G.map(b => ({
    ...b,
    timeString: WD1(new Date(b.updated_at))
  }));
  let T = Math.max(KpB.length, ...N.map(b => b.timeString.length));
  let M = N.map(({
    timeString: b,
    title: j,
    id: l
  }) => {
    return {
      label: `${b.padEnd(T, " ")}  ${j}`,
      value: l
    };
  });
  let P = Q ? Math.min(G.length + 7, Z - 6) : Z - 1;
  let _ = Q ? Math.min(G.length, 12) : Math.min(G.length, Z - 6);
  return x9.default.createElement(k, {
    flexDirection: "column",
    padding: 1,
    height: P
  }, x9.default.createElement(O, {
    bold: true
  }, "Select a session to resume", I && x9.default.createElement(O, {
    dimColor: true
  }, " (", I, ")"), ":"), x9.default.createElement(k, {
    flexDirection: "column",
    marginY: 1,
    flexGrow: 1
  }, x9.default.createElement(k, {
    marginLeft: 2
  }, x9.default.createElement(O, {
    bold: true
  }, KpB.padEnd(T, " "), pP5, "Session Title")), x9.default.createElement(FpB, {
    visibleOptionCount: _,
    options: M,
    onChange: b => {
      let j = G.find(l => l.id === b);
      if (j) {
        A(j);
      }
    }
  })), x9.default.createElement(k, {
    flexDirection: "row"
  }, x9.default.createElement(O, {
    dimColor: true
  }, "↑/↓ to select · Enter to confirm · Esc to cancel")));
}