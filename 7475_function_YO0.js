function YO0({
  tool: A,
  server: B,
  onBack: Q
}) {
  let Z = I2();
  let [G, Y] = q5.default.useState("");
  s0((K, H) => {
    if (H.escape) {
      Q();
    }
  });
  let I = Tz1(A.name, B.name);
  let W = A.userFacingName ? A.userFacingName({}) : I;
  let J = Pz1(W);
  let X = A.isReadOnly?.({}) ?? false;
  let F = A.isDestructive?.({}) ?? false;
  let V = A.isOpenWorld?.({}) ?? false;
  q5.default.useEffect(() => {
    async function K() {
      try {
        let H = await A.description({}, {
          isNonInteractiveSession: false,
          getToolPermissionContext: () => ({
            mode: "default",
            additionalWorkingDirectories: new Map(),
            alwaysAllowRules: {},
            alwaysDenyRules: {},
            alwaysAskRules: {},
            isBypassPermissionsModeAvailable: false
          }),
          tools: []
        });
        Y(H);
      } catch {
        Y("Failed to load description");
      }
    }
    K();
  }, [A]);
  return q5.default.createElement(k, {
    flexDirection: "column"
  }, q5.default.createElement(k, {
    flexDirection: "column",
    paddingX: 1,
    borderStyle: "round"
  }, q5.default.createElement(k, {
    marginBottom: 1
  }, q5.default.createElement(O, {
    bold: true
  }, J, q5.default.createElement(O, {
    color: "secondaryText"
  }, " (", B.name, ")"), X && q5.default.createElement(O, {
    color: "success"
  }, " [read-only]"), F && q5.default.createElement(O, {
    color: "error"
  }, " [destructive]"), V && q5.default.createElement(O, {
    color: "secondaryText"
  }, " [open-world]"))), q5.default.createElement(k, {
    flexDirection: "column"
  }, q5.default.createElement(k, null, q5.default.createElement(O, {
    bold: true
  }, "Tool name: "), q5.default.createElement(O, {
    color: "secondaryText"
  }, I)), q5.default.createElement(k, null, q5.default.createElement(O, {
    bold: true
  }, "Full name: "), q5.default.createElement(O, {
    color: "secondaryText"
  }, A.name)), G && q5.default.createElement(k, {
    flexDirection: "column",
    marginTop: 1
  }, q5.default.createElement(O, {
    bold: true
  }, "Description:"), q5.default.createElement(O, {
    wrap: "wrap"
  }, G)), A.inputJSONSchema && A.inputJSONSchema.properties && Object.keys(A.inputJSONSchema.properties).length > 0 && q5.default.createElement(k, {
    flexDirection: "column",
    marginTop: 1
  }, q5.default.createElement(O, {
    bold: true
  }, "Parameters:"), q5.default.createElement(k, {
    marginLeft: 2,
    flexDirection: "column"
  }, Object.entries(A.inputJSONSchema.properties).map(([K, H]) => {
    let D = A.inputJSONSchema?.required?.includes(K);
    return q5.default.createElement(O, {
      key: K
    }, "• ", K, D && q5.default.createElement(O, {
      color: "secondaryText"
    }, " (required)"), ":", " ", q5.default.createElement(O, {
      color: "secondaryText"
    }, typeof H === "object" && H && "type" in H ? String(H.type) : "unknown"), typeof H === "object" && H && "description" in H && q5.default.createElement(O, {
      color: "secondaryText"
    }, " ", "- ", String(H.description)));
  }))))), q5.default.createElement(k, {
    marginLeft: 3
  }, q5.default.createElement(O, {
    dimColor: true
  }, Z.pending ? q5.default.createElement(q5.default.Fragment, null, "Press ", Z.keyName, " again to exit") : q5.default.createElement(q5.default.Fragment, null, "Esc to go back"))));
}