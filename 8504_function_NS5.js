async function NS5(A, B) {
  if (I9(false) || process.env.IS_DEMO) {
    return false;
  }
  let Q = V0();
  let Z = false;
  if (!Q.theme || !Q.hasCompletedOnboarding) {
    Z = true;
    await G3();
    await new Promise(G => {
      let {
        unmount: Y
      } = K5(L7.default.createElement(h7, {
        onChangeAppState: pd
      }, L7.default.createElement(YkB, {
        onDone: async () => {
          qS5();
          await G3();
          Y();
          G();
        }
      })), {
        exitOnCtrlC: false
      });
    });
  }
  if (await z01()) {
    await new Promise(G => {
      let {
        unmount: Y
      } = K5(L7.default.createElement(h7, null, L7.default.createElement(_h1, {
        showIfAlreadyViewed: false,
        location: Z ? "onboarding" : "policy_update_modal",
        onDone: I => {
          if (I === "escape") {
            J1("tengu_grove_policy_exited", {});
            C5(0);
            return;
          }
          Y();
          G();
        }
      })), {
        exitOnCtrlC: false
      });
    });
  }
  if (process.env.ANTHROPIC_API_KEY) {
    let G = mz(process.env.ANTHROPIC_API_KEY);
    if (iM1(G) === "new") {
      await new Promise(I => {
        let {
          unmount: W
        } = K5(L7.default.createElement(h7, {
          onChangeAppState: pd
        }, L7.default.createElement(Kf1, {
          customApiKeyTruncated: G,
          onDone: () => {
            W();
            I();
          }
        })), {
          exitOnCtrlC: false
        });
      });
    }
  }
  if (A !== "bypassPermissions" && process.env.CLAUBBIT !== "true") {
    await new Promise(Y => {
      let {
        unmount: I
      } = K5(L7.default.createElement(h7, null, L7.default.createElement(xlB, {
        commands: B,
        onDone: () => {
          I();
          Y();
        }
      })), {
        exitOnCtrlC: false
      });
    });
    let {
      errors: G
    } = ky();
    if (G.length === 0) {
      await slB();
    }
    if (await EPB()) {
      await new Promise(Y => {
        let {
          unmount: I
        } = K5(L7.default.createElement(h7, null, L7.default.createElement(wb1, {
          onDone: () => {
            I();
            Y();
          }
        })), {
          exitOnCtrlC: false
        });
      });
    }
  }
  if (A === "bypassPermissions" && !V0().bypassPermissionsModeAccepted) {
    await new Promise(G => {
      let {
        unmount: Y
      } = K5(L7.default.createElement(h7, null, L7.default.createElement(rlB, {
        onAccept: () => {
          Y();
          G();
        }
      })));
    });
  }
  return Z;
}