function FgB({
  onExit: A,
  getToolPermissionContext: B,
  setToolPermissionContext: Q
}) {
  let [Z, G] = NY.useState([]);
  let [Y, I] = NY.useState(B());
  let W = NY.useCallback(I1 => {
    I(I1);
    Q(I1);
  }, [Q, I]);
  let [J, X] = NY.useState("allow");
  let [F, V] = NY.useState();
  let [K, H] = NY.useState(false);
  let [z, D] = NY.useState(null);
  let [C, w] = NY.useState(false);
  let [L, N] = NY.useState(null);
  let T = NY.useMemo(() => {
    let I1 = new Map();
    Fh(Y).forEach(P1 => {
      I1.set(JSON.stringify(P1), P1);
    });
    return I1;
  }, [Y]);
  let M = NY.useMemo(() => {
    let I1 = new Map();
    gi(Y).forEach(P1 => {
      I1.set(JSON.stringify(P1), P1);
    });
    return I1;
  }, [Y]);
  let P = NY.useMemo(() => {
    let I1 = new Map();
    jz1(Y).forEach(P1 => {
      I1.set(JSON.stringify(P1), P1);
    });
    return I1;
  }, [Y]);
  let _ = (() => {
    switch (J) {
      case "allow":
        return T;
      case "deny":
        return M;
      case "ask":
        return P;
      case "workspace":
        return new Map();
    }
  })();
  let b = NY.useMemo(() => {
    let I1 = [];
    if (J !== "workspace") {
      I1.push({
        label: `Add a new rule${AA.ellipsis}`,
        value: "add-new-rule"
      });
    }
    let P1 = Array.from(_.keys()).sort((n1, Y0) => {
      let R0 = _.get(n1);
      let q0 = _.get(Y0);
      if (R0 && q0) {
        let H1 = r6(R0.ruleValue).toLowerCase();
        let m1 = r6(q0.ruleValue).toLowerCase();
        return H1.localeCompare(m1);
      }
      return 0;
    });
    for (let n1 of P1) {
      let Y0 = _.get(n1);
      if (Y0) {
        I1.push({
          label: r6(Y0.ruleValue),
          value: n1
        });
      }
    }
    return I1;
  }, [_, J]);
  let j = I2();
  s0((I1, P1) => {
    if (F || K || z || C || L) {
      return;
    }
    if (P1.tab && !P1.shift) {
      X(n1 => {
        let R0 = (OF.indexOf(n1) + 1) % OF.length;
        return OF[R0];
      });
    } else if (P1.tab && P1.shift || P1.leftArrow) {
      X(n1 => {
        let R0 = (OF.indexOf(n1) - 1 + OF.length) % OF.length;
        return OF[R0];
      });
    } else if (P1.rightArrow) {
      X(n1 => {
        let R0 = (OF.indexOf(n1) + 1) % OF.length;
        return OF[R0];
      });
    }
  });
  let l = NY.useCallback(I1 => {
    if (I1 === "add-new-rule") {
      H(true);
      return;
    } else {
      V(_.get(I1));
      return;
    }
  }, [V, _]);
  let u = NY.useCallback(() => {
    H(false);
  }, []);
  let o = NY.useCallback((I1, P1) => {
    D({
      ruleValue: I1,
      ruleBehavior: P1
    });
    H(false);
  }, []);
  let m = NY.useCallback(I1 => {
    D(null);
    for (let P1 of I1) {
      G(n1 => [...n1, `Added ${P1.ruleBehavior} rule ${o1.bold(r6(P1.ruleValue))}`]);
    }
  }, []);
  let S = NY.useCallback(() => {
    D(null);
  }, []);
  let a = () => {
    if (!F) {
      return;
    }
    xXA({
      rule: F,
      initialContext: Y,
      setToolPermissionContext: W
    });
    G(I1 => [...I1, `Deleted ${F.ruleBehavior} rule ${o1.bold(r6(F.ruleValue))}`]);
    V(undefined);
  };
  if (F) {
    return FB.createElement(DN5, {
      rule: F,
      onDelete: a,
      onCancel: () => V(undefined)
    });
  }
  if (K && J !== "workspace") {
    return FB.createElement(YgB, {
      onCancel: u,
      onSubmit: o,
      ruleBehavior: J
    });
  }
  if (z) {
    return FB.createElement(jvB, {
      onAddRules: m,
      onCancel: S,
      ruleValues: [z.ruleValue],
      ruleBehavior: z.ruleBehavior,
      initialContext: Y,
      setToolPermissionContext: W
    });
  }
  if (C) {
    return FB.createElement(FT1, {
      onAddDirectory: (I1, P1) => {
        let Y0 = {
          type: "addDirectories",
          directories: [I1],
          destination: P1 ? "localSettings" : "session"
        };
        let R0 = iF(Y, Y0);
        W(R0);
        if (P1) {
          Jh(Y0);
        }
        G(q0 => [...q0, `Added directory ${o1.bold(I1)} to workspace${P1 ? " and saved to local settings" : " for this session"}`]);
        w(false);
      },
      onCancel: () => w(false),
      permissionContext: Y
    });
  }
  if (L) {
    return FB.createElement(XgB, {
      directoryPath: L,
      onRemove: () => {
        G(I1 => [...I1, `Removed directory ${o1.bold(L)} from workspace`]);
        N(null);
      },
      onCancel: () => N(null),
      permissionContext: Y,
      setPermissionContext: W
    });
  }
  function W1() {
    if (J === "workspace") {
      return FB.createElement(WgB, {
        onExit: A,
        getToolPermissionContext: () => Y,
        onRequestAddDirectory: () => w(true),
        onRequestRemoveDirectory: I1 => N(I1)
      });
    }
    return FB.createElement(k, {
      marginY: 1
    }, FB.createElement(SA, {
      options: b,
      onChange: l,
      onCancel: () => {
        if (Z.length > 0) {
          A(Z.join(`
`));
        } else {
          A();
        }
      },
      visibleOptionCount: Math.min(10, b.length)
    }));
  }
  return FB.createElement(FB.Fragment, null, FB.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    paddingLeft: 1,
    paddingRight: 1,
    borderColor: "permission"
  }, FB.createElement(JgB, {
    selectedTab: J
  }), W1()), FB.createElement(k, {
    marginLeft: 3
  }, j.pending ? FB.createElement(O, {
    dimColor: true
  }, "Press ", j.keyName, " again to exit") : FB.createElement(O, {
    dimColor: true
  }, "Tab to select tab · Enter to confirm · Esc to cancel")));
}