function nh1({
  tools: A,
  initialTools: B,
  onComplete: Q,
  onCancel: Z
}) {
  let G = wI.useMemo(() => EuB(A), [A]);
  let Y = B.includes("*") ? G.map(j => j.name) : B;
  let [I, W] = wI.useState(Y);
  let [J, X] = wI.useState(0);
  let [F, V] = wI.useState(false);
  let K = wI.useMemo(() => {
    let j = new Set(G.map(l => l.name));
    return I.filter(l => j.has(l));
  }, [I, G]);
  let H = new Set(K);
  let z = K.length === G.length && G.length > 0;
  let D = j => {
    if (!j) {
      return;
    }
    W(l => l.includes(j) ? l.filter(u => u !== j) : [...l, j]);
  };
  let C = (j, l) => {
    W(u => {
      if (l) {
        let o = j.filter(m => !u.includes(m));
        return [...u, ...o];
      } else {
        return u.filter(o => !j.includes(o));
      }
    });
  };
  let w = () => {
    let j = G.map(o => o.name);
    let u = K.length === j.length && j.every(o => K.includes(o)) ? ["*"] : K;
    Q(u);
  };
  let L = wI.useMemo(() => {
    let j = fuB();
    let l = {
      readOnly: [],
      edit: [],
      execution: [],
      mcp: [],
      other: []
    };
    G.forEach(u => {
      if (dr1(u)) {
        l.mcp.push(u);
      } else if (j.READ_ONLY.toolNames.has(u.name)) {
        l.readOnly.push(u);
      } else if (j.EDIT.toolNames.has(u.name)) {
        l.edit.push(u);
      } else if (j.EXECUTION.toolNames.has(u.name)) {
        l.execution.push(u);
      } else if (u.name !== v3) {
        l.other.push(u);
      }
    });
    return l;
  }, [G]);
  let N = j => {
    let u = j.filter(o => H.has(o.name)).length < j.length;
    return () => {
      let o = j.map(m => m.name);
      C(o, u);
    };
  };
  let T = [];
  T.push({
    id: "continue",
    label: "Continue",
    action: w,
    isContinue: true
  });
  T.push({
    id: "bucket-all",
    label: `${z ? AA.checkboxOn : AA.checkboxOff} All tools`,
    action: () => {
      let j = G.map(l => l.name);
      C(j, !z);
    }
  });
  let M = fuB();
  [{
    id: "bucket-readonly",
    name: M.READ_ONLY.name,
    tools: L.readOnly
  }, {
    id: "bucket-edit",
    name: M.EDIT.name,
    tools: L.edit
  }, {
    id: "bucket-execution",
    name: M.EXECUTION.name,
    tools: L.execution
  }, {
    id: "bucket-mcp",
    name: M.MCP.name,
    tools: L.mcp
  }, {
    id: "bucket-other",
    name: M.OTHER.name,
    tools: L.other
  }].forEach(({
    id: j,
    name: l,
    tools: u
  }) => {
    if (u.length === 0) {
      return;
    }
    let m = u.filter(S => H.has(S.name)).length === u.length;
    T.push({
      id: j,
      label: `${m ? AA.checkboxOn : AA.checkboxOff} ${l}`,
      action: N(u)
    });
  });
  let _ = T.length;
  T.push({
    id: "toggle-individual",
    label: F ? "Hide advanced options" : "Show advanced options",
    action: () => {
      V(!F);
      if (F && J > _) {
        X(_);
      }
    },
    isToggle: true
  });
  let b = wI.useMemo(() => UL5(G), [G]);
  if (F) {
    if (b.length > 0) {
      T.push({
        id: "mcp-servers-header",
        label: "MCP Servers:",
        action: () => {},
        isHeader: true
      });
      b.forEach(({
        serverName: j,
        tools: l
      }) => {
        let o = l.filter(m => H.has(m.name)).length === l.length;
        T.push({
          id: `mcp-server-${j}`,
          label: `${o ? AA.checkboxOn : AA.checkboxOff} ${j} (${l.length} tool${l.length === 1 ? "" : "s"})`,
          action: () => {
            let m = l.map(S => S.name);
            C(m, !o);
          }
        });
      });
      T.push({
        id: "tools-header",
        label: "Individual Tools:",
        action: () => {},
        isHeader: true
      });
    }
    G.forEach(j => {
      let l = j.name;
      if (j.name.startsWith("mcp__")) {
        let u = yy(j.name);
        l = u ? `${u.toolName} (${u.serverName})` : j.name;
      }
      T.push({
        id: `tool-${j.name}`,
        label: `${H.has(j.name) ? AA.checkboxOn : AA.checkboxOff} ${l}`,
        action: () => D(j.name)
      });
    });
  }
  s0((j, l) => {
    if (l.return) {
      let u = T[J];
      if (u && !u.isHeader) {
        u.action();
      }
    } else if (l.escape) {
      if (Z) {
        Z();
      } else {
        Q(B);
      }
    } else if (l.upArrow) {
      let u = J - 1;
      while (u > 0 && T[u]?.isHeader) {
        u--;
      }
      X(Math.max(0, u));
    } else if (l.downArrow) {
      let u = J + 1;
      while (u < T.length - 1 && T[u]?.isHeader) {
        u++;
      }
      X(Math.min(T.length - 1, u));
    }
  });
  return wI.default.createElement(k, {
    flexDirection: "column",
    marginTop: 1
  }, wI.default.createElement(O, {
    color: J === 0 ? "suggestion" : undefined,
    bold: J === 0
  }, J === 0 ? `${AA.pointer} ` : "  ", "[ Continue ]"), wI.default.createElement(O, {
    dimColor: true
  }, "─".repeat(40)), T.slice(1).map((j, l) => {
    let u = l + 1 === J;
    let o = j.isToggle;
    let m = j.isHeader;
    return wI.default.createElement(wI.default.Fragment, {
      key: j.id
    }, o && wI.default.createElement(O, {
      dimColor: true
    }, "─".repeat(40)), m && l > 0 && wI.default.createElement(k, {
      marginTop: 1
    }), wI.default.createElement(O, {
      color: m ? undefined : u ? "suggestion" : undefined,
      dimColor: m,
      bold: o && u
    }, m ? "" : u ? `${AA.pointer} ` : "  ", o ? `[ ${j.label} ]` : j.label));
  }), wI.default.createElement(k, {
    marginTop: 1,
    flexDirection: "column"
  }, wI.default.createElement(O, {
    dimColor: true
  }, z ? "All tools selected" : `${H.size} of ${G.length} tools selected`)));
}