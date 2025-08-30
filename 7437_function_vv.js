function vv({
  onDone: A,
  startingMessage: B,
  mode: Q = "login",
  forceLoginMethod: Z
}) {
  let G = g2() || {};
  let Y = Z ?? G.forceLoginMethod;
  let I = G.forceLoginOrgUUID;
  let [W, J] = a2.useState(false);
  let X = Y === "claudeai" ? "Login method pre-selected: Subscription Plan (Claude Pro/Max)" : Y === "console" ? "Login method pre-selected: API Usage Billing (Anthropic Console)" : null;
  let [F, V] = a2.useState(() => {
    if (Q === "setup-token") {
      return {
        state: "ready_to_start"
      };
    }
    if (Y === "claudeai" || Y === "console") {
      return {
        state: "ready_to_start"
      };
    }
    return {
      state: "idle"
    };
  });
  let [K, H] = a2.useState("");
  let [z, D] = a2.useState(0);
  let [C] = a2.useState(() => new BI1());
  let [w, L] = a2.useState(() => {
    return Q === "setup-token" || Y === "claudeai";
  });
  let [N, T] = a2.useState(false);
  let [M] = a2.useState(() => new _Y1());
  let P = CQ().columns - SxB.length - 1;
  a2.useEffect(() => {
    _W("tengu_show_all_subscription_types").then(J);
  }, []);
  a2.useEffect(() => {
    if (Y === "claudeai") {
      J1("tengu_oauth_claudeai_forced", {});
    } else if (Y === "console") {
      J1("tengu_oauth_console_forced", {});
    }
  }, [Y]);
  a2.useEffect(() => {
    if (F.state === "about_to_retry") {
      G3();
      M.reset();
      setTimeout(() => {
        V(F.nextState);
      }, 1000);
    }
  }, [F, M]);
  s0(async (u, o) => {
    if (o.return) {
      if (F.state === "success" && Q !== "setup-token") {
        J1("tengu_oauth_success", {
          loginWithClaudeAi: w
        });
        await G3();
        A();
      } else if (F.state === "error" && F.toRetry) {
        H("");
        V({
          state: "about_to_retry",
          nextState: F.toRetry
        });
      }
    }
  });
  async function _(u, o) {
    try {
      let [m, S] = u.split("#");
      if (!m || !S) {
        V({
          state: "error",
          message: "Invalid code. Please make sure the full code was copied",
          toRetry: {
            state: "waiting_for_login",
            url: o
          }
        });
        return;
      }
      J1("tengu_oauth_manual_entry", {});
      C.handleManualAuthCodeInput({
        authorizationCode: m,
        state: S
      });
    } catch (m) {
      w1(m instanceof Error ? m : new Error(String(m)));
      V({
        state: "error",
        message: m.message,
        toRetry: {
          state: "waiting_for_login",
          url: o
        }
      });
    }
  }
  let b = a2.useCallback(async () => {
    try {
      let u = await C.startOAuthFlow(async m => {
        V({
          state: "waiting_for_login",
          url: m
        });
        setTimeout(() => T(true), 3000);
      }, {
        loginWithClaudeAi: w,
        inferenceOnly: Q === "setup-token",
        expiresIn: Q === "setup-token" ? 31536000 : undefined,
        orgUUID: I
      }).catch(m => {
        let S = m.message.includes("Token exchange failed");
        V({
          state: "error",
          message: S ? "Failed to exchange authorization code for access token. Please try again." : m.message,
          toRetry: Q === "setup-token" ? {
            state: "ready_to_start"
          } : {
            state: "idle"
          }
        });
        J1("tengu_oauth_token_exchange_error", {
          error: m.message
        });
        throw m;
      });
      let o = z81(u);
      if (o.warning) {
        J1("tengu_oauth_storage_warning", {
          warning: o.warning
        });
      }
      V({
        state: "creating_api_key"
      });
      if (Q === "setup-token") {
        V({
          state: "success",
          token: u.accessToken
        });
      } else {
        await cVA(u.accessToken).catch(S => {
          V({
            state: "error",
            message: "Failed to fetch user roles: " + S.message,
            toRetry: {
              state: "idle"
            }
          });
          J1("tengu_oauth_user_roles_error", {
            error: S.message
          });
          throw S;
        });
        if (xR(u.scopes) ? true : await lVA(u.accessToken).catch(S => {
          V({
            state: "error",
            message: "Failed to create API key: " + S.message,
            toRetry: {
              state: "idle"
            }
          });
          J1("tengu_oauth_api_key_error", {
            error: S.message
          });
          throw S;
        })) {
          await Promise.all([Z_1(), ...(xR(u.scopes) ? [UA2()] : [])]);
          RM0();
          V({
            state: "success"
          });
          O01({
            message: "Claude Code login successful"
          });
        } else {
          V({
            state: "error",
            message: "Unable to create API key. The server accepted the request but didn't return a key.",
            toRetry: {
              state: "idle"
            }
          });
          J1("tengu_oauth_api_key_error", {
            error: "server_returned_no_key"
          });
        }
      }
    } catch (u) {
      let o = u.message;
      J1("tengu_oauth_error", {
        error: o
      });
    }
  }, [C, T, w, Q, I]);
  let j = a2.useRef(false);
  a2.useEffect(() => {
    if (F.state === "ready_to_start" && !j.current) {
      j.current = true;
      process.nextTick(() => {
        b();
        j.current = false;
      });
    }
  }, [F.state, b]);
  a2.useEffect(() => {
    if (Q === "setup-token" && F.state === "success") {
      let u = setTimeout(async () => {
        J1("tengu_oauth_success", {
          loginWithClaudeAi: w
        });
        A();
      }, 500);
      return () => clearTimeout(u);
    }
  }, [Q, F, w, A]);
  a2.useEffect(() => {
    return () => {
      C.cleanup();
    };
  }, [C]);
  function l() {
    switch (F.state) {
      case "idle":
        return a2.default.createElement(k, {
          flexDirection: "column",
          gap: 1
        }, a2.default.createElement(O, {
          bold: true
        }, B ? B : "Claude Code can now be used with your Claude subscription or billed based on API usage through your Console account."), a2.default.createElement(k, {
          marginTop: 1
        }, a2.default.createElement(O, {
          bold: true
        }, "Select login method:")), a2.default.createElement(k, null, a2.default.createElement(SA, {
          options: [{
            label: W ? `Claude account with subscription
 ${o1.dim("Pro, Max, Team, or Enterprise")}
` : `Claude account with subscription
 ${o1.dim("Starting at $20/mo for Pro, $100/mo for Max - Best value, predictable pricing")}
`,
            value: "claudeai"
          }, {
            label: `Anthropic Console account
 ${o1.dim("API usage billing")}
`,
            value: "console"
          }],
          onCancel: () => {},
          onChange: u => {
            V({
              state: "ready_to_start"
            });
            if (u === "claudeai") {
              J1("tengu_oauth_claudeai_selected", {});
              L(true);
            } else {
              J1("tengu_oauth_console_selected", {});
              L(false);
            }
          }
        })));
      case "waiting_for_login":
        return a2.default.createElement(k, {
          flexDirection: "column",
          gap: 1
        }, X && a2.default.createElement(k, null, a2.default.createElement(O, {
          dimColor: true
        }, X)), !N && a2.default.createElement(k, null, a2.default.createElement(c6, null), a2.default.createElement(O, null, "Opening browser to sign in…")), N && a2.default.createElement(k, null, a2.default.createElement(O, null, SxB), a2.default.createElement(g6, {
          value: K,
          onChange: H,
          onSubmit: u => _(u, F.url),
          cursorOffset: z,
          onChangeCursorOffset: D,
          columns: P
        })));
      case "creating_api_key":
        return a2.default.createElement(k, {
          flexDirection: "column",
          gap: 1
        }, a2.default.createElement(k, null, a2.default.createElement(c6, null), a2.default.createElement(O, null, "Creating API key for Claude Code…")));
      case "about_to_retry":
        return a2.default.createElement(k, {
          flexDirection: "column",
          gap: 1
        }, a2.default.createElement(O, {
          color: "permission"
        }, "Retrying…"));
      case "success":
        return a2.default.createElement(k, {
          flexDirection: "column",
          gap: 2
        }, Q === "setup-token" && F.token ? null : a2.default.createElement(a2.default.Fragment, null, V0().oauthAccount?.emailAddress ? a2.default.createElement(O, {
          dimColor: true
        }, "Logged in as", " ", a2.default.createElement(O, null, V0().oauthAccount?.emailAddress)) : null, a2.default.createElement(O, {
          color: "success"
        }, "Login successful. Press ", a2.default.createElement(O, {
          bold: true
        }, "Enter"), " to continue…")));
      case "error":
        return a2.default.createElement(k, {
          flexDirection: "column",
          gap: 1
        }, a2.default.createElement(O, {
          color: "error"
        }, "OAuth error: ", F.message), F.toRetry && a2.default.createElement(k, {
          marginTop: 1
        }, a2.default.createElement(O, {
          color: "permission"
        }, "Press ", a2.default.createElement(O, {
          bold: true
        }, "Enter"), " to retry.")));
      default:
        return null;
    }
  }
  a2.useEffect(() => {
    let u = {};
    u.header = a2.default.createElement(k, {
      key: "header",
      flexDirection: "column",
      gap: 1
    }, a2.default.createElement(PM0, null), a2.default.createElement(k, {
      paddingBottom: 1,
      paddingLeft: 1
    }, a2.default.createElement(QkB, null)));
    if (F.state === "waiting_for_login" && N) {
      u.urlToCopy = a2.default.createElement(k, {
        flexDirection: "column",
        key: "urlToCopy",
        gap: 1,
        paddingBottom: 1
      }, a2.default.createElement(k, {
        paddingX: 1
      }, a2.default.createElement(O, {
        dimColor: true
      }, "Browser didn't open? Use the url below to sign in:")), a2.default.createElement(k, {
        width: 1000
      }, a2.default.createElement(O, {
        dimColor: true
      }, F.url)));
    }
    if (Q === "setup-token" && F.state === "success" && F.token) {
      u.tokenOutput = a2.default.createElement(k, {
        key: "tokenOutput",
        flexDirection: "column",
        gap: 1,
        paddingTop: 1
      }, a2.default.createElement(O, {
        color: "success"
      }, "✓ Long-lived authentication token created successfully!"), a2.default.createElement(k, {
        flexDirection: "column",
        gap: 1
      }, a2.default.createElement(O, null, "Your OAuth token (valid for 1 year):"), a2.default.createElement(k, {
        width: 1000
      }, a2.default.createElement(O, {
        color: "warning"
      }, F.token)), a2.default.createElement(O, {
        dimColor: true
      }, "Store this token securely. You won't be able to see it again."), a2.default.createElement(O, {
        dimColor: true
      }, "Use this token by setting: export CLAUDE_CODE_OAUTH_TOKEN=<token>")));
    }
    M.renderStatic(u);
  }, [M, F, N, Q]);
  return a2.default.createElement(k, {
    flexDirection: "column",
    gap: 1
  }, a2.default.createElement(k, {
    paddingLeft: 1,
    flexDirection: "column",
    gap: 1
  }, l()));
}