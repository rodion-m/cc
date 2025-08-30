function bgB({
  toolNames: A,
  onExit: B
}) {
  let [Q, Z] = IJ.useState([]);
  let [G, Y] = IJ.useState({
    mode: "select-event"
  });
  let [I, W] = IJ.useState(0);
  let [J, X] = IJ.useState("");
  let [F, V] = IJ.useState("");
  let K = G.mode;
  let H = "event" in G ? G.event : "PreToolUse";
  let z = "matcher" in G ? G.matcher : null;
  let [{
    mcp: D
  }] = k9();
  let C = IJ.useMemo(() => [...A, ...D.tools.map(m => m.name)], [A, D.tools]);
  let w = IJ.useMemo(() => kgB(C), [C, I]);
  let L = IJ.useMemo(() => _gB(w, H), [w, H]);
  let N = IJ.useMemo(() => xgB(w, H, z), [w, H, z]);
  let T = I2();
  s0((m, S) => {
    if (K === "save-hook") {
      return;
    }
    if (S.escape) {
      switch (K) {
        case "select-event":
          if (Q.length > 0) {
            B(Q.join(`
`));
          } else {
            B();
          }
          break;
        case "select-matcher":
          Y({
            mode: "select-event"
          });
          break;
        case "add-matcher":
          if ("event" in G) {
            Y({
              mode: "select-matcher",
              event: G.event,
              matcherMetadata: G.matcherMetadata
            });
          }
          V("");
          break;
        case "delete-matcher":
          if ("event" in G) {
            Y({
              mode: "select-matcher",
              event: G.event,
              matcherMetadata: G.matcherMetadata
            });
          }
          break;
        case "select-hook":
          if ("event" in G) {
            let a = LS(G.event, C);
            if (a !== undefined) {
              Y({
                mode: "select-matcher",
                event: G.event,
                matcherMetadata: a
              });
            } else {
              Y({
                mode: "select-event"
              });
            }
          }
          break;
        case "add-hook":
          if ("event" in G && "matcher" in G) {
            Y({
              mode: "select-hook",
              event: G.event,
              matcher: G.matcher
            });
          }
          X("");
          break;
        case "delete-hook":
          if ("event" in G && G.mode === "delete-hook") {
            let {
              hook: a
            } = G;
            Y({
              mode: "select-hook",
              event: G.event,
              matcher: a.matcher || ""
            });
          }
          break;
      }
      return;
    }
    switch (K) {
      case "select-event":
        if (S.return) {
          let a = H;
          let W1 = LS(a, C);
          if (W1 !== undefined) {
            Y({
              mode: "select-matcher",
              event: a,
              matcherMetadata: W1
            });
          } else {
            Y({
              mode: "select-hook",
              event: a,
              matcher: ""
            });
          }
        }
        break;
      case "add-matcher":
        if (S.return && F.trim() && "event" in G) {
          Y({
            mode: "select-hook",
            event: G.event,
            matcher: F.trim()
          });
        }
        break;
      case "add-hook":
        if (S.return && J.trim() && "event" in G && "matcher" in G) {
          let a = {
            event: G.event,
            config: {
              type: "command",
              command: J.trim()
            },
            matcher: LS(G.event, C) !== undefined ? G.matcher : ""
          };
          Y({
            mode: "save-hook",
            event: G.event,
            hookToSave: a
          });
        }
        break;
      case "delete-matcher":
      case "delete-hook":
      case "select-matcher":
      case "select-hook":
        break;
    }
  });
  let M = IJ.useCallback(() => {
    if (G.mode === "save-hook") {
      let {
        hookToSave: m
      } = G;
      Z(S => [...S, `Added ${m.event} hook: ${o1.bold(m.config.command)}`]);
      Y({
        mode: "select-hook",
        event: m.event,
        matcher: m.matcher
      });
    }
    X("");
    W(m => m + 1);
  }, [G]);
  let P = IJ.useCallback(() => {
    if (G.mode === "save-hook") {
      let {
        hookToSave: m
      } = G;
      Y({
        mode: "select-hook",
        event: m.event,
        matcher: m.matcher
      });
    }
    X("");
  }, [G]);
  let _ = IJ.useCallback(async () => {
    if (G.mode !== "delete-hook") {
      return;
    }
    let {
      hook: m,
      event: S
    } = G;
    await $gB(m);
    Z(I1 => [...I1, `Deleted ${m.event} hook: ${o1.bold(m.config.command)}`]);
    W(I1 => I1 + 1);
    let a = m.matcher || "";
    let W1 = w[S]?.[a]?.filter(I1 => I1.config.command !== m.config.command);
    if (!W1 || W1.length === 0) {
      let I1 = LS(S, C);
      if (I1 !== undefined) {
        Y({
          mode: "select-matcher",
          event: S,
          matcherMetadata: I1
        });
      } else {
        Y({
          mode: "select-event"
        });
      }
    } else {
      Y({
        mode: "select-hook",
        event: S,
        matcher: a
      });
    }
  }, [G, w, C]);
  let b = IJ.useCallback(() => {
    if (G.mode === "delete-matcher") {
      let {
        matcher: m,
        event: S
      } = G;
      Z(a => [...a, `Deleted matcher: ${o1.bold(m)}`]);
      Y({
        mode: "select-matcher",
        event: S,
        matcherMetadata: G.matcherMetadata
      });
    }
  }, [G]);
  let j = mI1(C);
  let l = F9B();
  IJ.useEffect(() => {
    ZG1();
  }, []);
  if (g2()?.disableAllHooks === true) {
    let m = Object.values(w).reduce((S, a) => {
      return S + Object.values(a).reduce((W1, I1) => W1 + I1.length, 0);
    }, 0);
    return hQ.createElement(hQ.Fragment, null, hQ.createElement(k, {
      flexDirection: "column",
      borderStyle: "round",
      paddingLeft: 1,
      paddingRight: 1,
      borderColor: "warning"
    }, hQ.createElement(k, {
      flexDirection: "column",
      marginBottom: 1
    }, hQ.createElement(k, null, hQ.createElement(O, {
      bold: true,
      color: "warning"
    }, "Hook Configuration - Disabled")), hQ.createElement(k, {
      flexDirection: "column",
      marginTop: 0.5
    }, hQ.createElement(O, null, "All hooks are currently ", o1.red("disabled"), ". You have", " ", o1.bold(m), " configured hook", m !== 1 ? "s" : "", " that", " ", m !== 1 ? "are" : "is", " not running."), hQ.createElement(k, {
      marginTop: 0.5
    }, hQ.createElement(O, null, "When hooks are disabled:")), hQ.createElement(O, null, "• No hook commands will execute"), hQ.createElement(O, null, "• StatusLine will not be displayed"), hQ.createElement(O, null, "• Tool operations will proceed without hook validation"))), hQ.createElement(k, {
      flexDirection: "column"
    }, hQ.createElement(O, {
      bold: true
    }, "Options:"), hQ.createElement(SA, {
      options: [{
        label: "Re-enable all hooks",
        value: "enable"
      }, {
        label: "Exit",
        value: "exit"
      }],
      onChange: S => {
        if (S === "enable") {
          y4("localSettings", {
            disableAllHooks: false
          });
          B("Re-enabled all hooks");
        } else {
          B(Q.length > 0 ? Q.join(`
`) : undefined);
        }
      },
      onCancel: () => B(Q.length > 0 ? Q.join(`
`) : undefined)
    }))), hQ.createElement(k, {
      marginLeft: 3
    }, hQ.createElement(O, {
      dimColor: true
    }, "Enter to select · Esc to exit")));
  }
  switch (G.mode) {
    case "save-hook":
      return hQ.createElement(MgB, {
        event: G.hookToSave.event,
        eventSummary: j[G.hookToSave.event].summary,
        config: G.hookToSave.config,
        matcher: G.hookToSave.matcher,
        onSuccess: M,
        onCancel: P
      });
    case "select-event":
      return hQ.createElement(OgB, {
        hookEventMetadata: j,
        exitStatePending: T.pending,
        exitStateKeyName: T.keyName || undefined,
        configDifference: l,
        onSelectEvent: m => {
          if (m === "disable-all") {
            y4("localSettings", {
              disableAllHooks: true
            });
            B("All hooks have been disabled");
          } else {
            let S = LS(m, C);
            if (S !== undefined) {
              Y({
                mode: "select-matcher",
                event: m,
                matcherMetadata: S
              });
            } else {
              Y({
                mode: "select-hook",
                event: m,
                matcher: ""
              });
            }
          }
        }
      });
    case "select-matcher":
      return hQ.createElement(RgB, {
        selectedEvent: G.event,
        matchersForSelectedEvent: L,
        hooksByEventAndMatcher: w,
        eventDescription: j[G.event].description,
        onSelect: m => {
          if (m === null) {
            Y({
              mode: "add-matcher",
              event: G.event,
              matcherMetadata: G.matcherMetadata
            });
          } else if ((w[G.event]?.[m] || []).length === 0) {
            Y({
              mode: "delete-matcher",
              event: G.event,
              matcher: m,
              matcherMetadata: G.matcherMetadata
            });
          } else {
            Y({
              mode: "select-hook",
              event: G.event,
              matcher: m
            });
          }
        },
        onCancel: () => {
          Y({
            mode: "select-event"
          });
        }
      });
    case "add-matcher":
      return hQ.createElement(TgB, {
        selectedEvent: G.event,
        newMatcher: F,
        onChangeNewMatcher: V,
        eventDescription: j[G.event].description,
        matcherMetadata: G.matcherMetadata
      });
    case "delete-matcher":
      return hQ.createElement(SgB, {
        selectedMatcher: G.matcher,
        selectedEvent: G.event,
        onDelete: b,
        onCancel: () => Y({
          mode: "select-matcher",
          event: G.event,
          matcherMetadata: G.matcherMetadata
        })
      });
    case "select-hook":
      return hQ.createElement(jgB, {
        selectedEvent: G.event,
        selectedMatcher: G.matcher,
        hooksForSelectedMatcher: N,
        hookEventMetadata: j[G.event],
        onSelect: m => {
          if (m === null) {
            Y({
              mode: "add-hook",
              event: G.event,
              matcher: G.matcher
            });
          } else {
            Y({
              mode: "delete-hook",
              event: G.event,
              hook: m
            });
          }
        },
        onCancel: () => {
          let m = LS(G.event, C);
          if (m !== undefined) {
            Y({
              mode: "select-matcher",
              event: G.event,
              matcherMetadata: m
            });
          } else {
            Y({
              mode: "select-event"
            });
          }
        }
      });
    case "add-hook":
      return hQ.createElement(PgB, {
        selectedEvent: G.event,
        selectedMatcher: G.matcher,
        eventDescription: vgB(G.event, C),
        fullDescription: j[G.event].description,
        supportsMatcher: LS(G.event, C) !== undefined,
        command: J,
        onChangeCommand: X
      });
    case "delete-hook":
      return hQ.createElement(ygB, {
        selectedHook: G.hook,
        eventSupportsMatcher: LS(G.event, C) !== undefined,
        onDelete: _,
        onCancel: () => {
          let {
            event: m,
            hook: S
          } = G;
          Y({
            mode: "select-hook",
            event: m,
            matcher: S.matcher || ""
          });
        }
      });
  }
}