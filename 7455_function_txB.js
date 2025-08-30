function txB({
  onSuccess: A,
  onCancel: B
}) {
  let [Q, Z] = pQ.useState({
    state: "starting"
  });
  let [G] = pQ.useState(() => new BI1());
  let [Y, I] = pQ.useState("");
  let [W, J] = pQ.useState(0);
  let [X, F] = pQ.useState(false);
  let [V] = pQ.useState(() => new _Y1());
  let K = pQ.useRef(new Set());
  let H = CQ();
  let z = Math.max(50, H.columns - oxB.length - 4);
  s0((L, N) => {
    if (Q.state === "error") {
      if (N.return && Q.toRetry) {
        I("");
        J(0);
        Z({
          state: "about_to_retry",
          nextState: Q.toRetry
        });
      } else {
        B();
      }
    }
  });
  async function D(L, N) {
    try {
      let [T, M] = L.split("#");
      if (!T || !M) {
        Z({
          state: "error",
          message: "Invalid code. Please make sure the full code was copied",
          toRetry: {
            state: "waiting_for_login",
            url: N
          }
        });
        return;
      }
      J1("tengu_oauth_manual_entry", {});
      G.handleManualAuthCodeInput({
        authorizationCode: T,
        state: M
      });
    } catch (T) {
      w1(T instanceof Error ? T : new Error(String(T)));
      Z({
        state: "error",
        message: T.message,
        toRetry: {
          state: "waiting_for_login",
          url: N
        }
      });
    }
  }
  let C = pQ.useCallback(async () => {
    K.current.forEach(L => clearTimeout(L));
    K.current.clear();
    try {
      let L = await G.startOAuthFlow(async M => {
        Z({
          state: "waiting_for_login",
          url: M
        });
        let P = setTimeout(() => F(true), 3000);
        K.current.add(P);
      }, {
        loginWithClaudeAi: true,
        inferenceOnly: true,
        expiresIn: 31536000
      });
      await G3();
      V.reset();
      Z({
        state: "processing"
      });
      let N = z81(L);
      if (N.warning) {
        J1("tengu_oauth_storage_warning", {
          warning: N.warning
        });
      }
      let T = setTimeout(() => {
        Z({
          state: "success",
          token: L.accessToken
        });
        let M = setTimeout(() => {
          A(L.accessToken);
        }, 1000);
        K.current.add(M);
      }, 100);
      K.current.add(T);
    } catch (L) {
      let N = L.message;
      await G3();
      V.reset();
      Z({
        state: "error",
        message: N,
        toRetry: {
          state: "starting"
        }
      });
      w1(L instanceof Error ? L : new Error(String(L)));
      J1("tengu_oauth_error", {
        error: N
      });
    }
  }, [G, A, V]);
  pQ.useEffect(() => {
    if (Q.state === "starting") {
      C();
    }
  }, [Q.state, C]);
  pQ.useEffect(() => {
    if (Q.state === "about_to_retry") {
      G3();
      V.reset();
      let L = setTimeout(() => {
        if (Q.nextState.state === "waiting_for_login") {
          F(true);
        } else {
          F(false);
        }
        Z(Q.nextState);
      }, 500);
      K.current.add(L);
    }
  }, [Q, V]);
  pQ.useEffect(() => {
    let L = {};
    if (Q.state !== "success" && Q.state !== "starting" && Q.state !== "processing") {
      L.header = pQ.default.createElement(k, {
        key: "header",
        flexDirection: "column",
        gap: 1,
        paddingBottom: 1
      }, pQ.default.createElement(O, {
        bold: true
      }, "Create Authentication Token"), pQ.default.createElement(O, {
        dimColor: true
      }, "Creating a long-lived token for GitHub Actions"));
    }
    if (Q.state === "waiting_for_login" && X) {
      L.urlToCopy = pQ.default.createElement(k, {
        flexDirection: "column",
        key: "urlToCopy",
        gap: 1,
        paddingBottom: 1
      }, pQ.default.createElement(k, {
        paddingX: 1
      }, pQ.default.createElement(O, {
        dimColor: true
      }, "Browser didn't open? Use the url below to sign in:")), pQ.default.createElement(k, {
        width: 1000
      }, pQ.default.createElement(O, {
        dimColor: true
      }, Q.url)));
    }
    V.renderStatic(L);
  }, [V, Q, X]);
  pQ.useEffect(() => {
    let L = K.current;
    return () => {
      G.cleanup();
      L.forEach(N => clearTimeout(N));
      L.clear();
    };
  }, [G]);
  function w() {
    switch (Q.state) {
      case "starting":
        return pQ.default.createElement(k, null, pQ.default.createElement(c6, null), pQ.default.createElement(O, null, "Starting authentication…"));
      case "waiting_for_login":
        return pQ.default.createElement(k, {
          flexDirection: "column",
          gap: 1
        }, !X && pQ.default.createElement(k, null, pQ.default.createElement(c6, null), pQ.default.createElement(O, null, "Opening browser to sign in with your Claude account…")), X && pQ.default.createElement(k, null, pQ.default.createElement(O, null, oxB), pQ.default.createElement(g6, {
          value: Y,
          onChange: I,
          onSubmit: L => D(L, Q.url),
          cursorOffset: W,
          onChangeCursorOffset: J,
          columns: z
        })));
      case "processing":
        return pQ.default.createElement(k, null, pQ.default.createElement(c6, null), pQ.default.createElement(O, null, "Processing authentication…"));
      case "success":
        return pQ.default.createElement(k, {
          flexDirection: "column",
          gap: 1
        }, pQ.default.createElement(O, {
          color: "success"
        }, "✓ Authentication token created successfully!"), pQ.default.createElement(O, {
          dimColor: true
        }, "Using token for GitHub Actions setup…"));
      case "error":
        return pQ.default.createElement(k, {
          flexDirection: "column",
          gap: 1
        }, pQ.default.createElement(O, {
          color: "error"
        }, "OAuth error: ", Q.message), Q.toRetry ? pQ.default.createElement(O, {
          dimColor: true
        }, "Press Enter to try again, or any other key to cancel") : pQ.default.createElement(O, {
          dimColor: true
        }, "Press any key to return to API key selection"));
      case "about_to_retry":
        return pQ.default.createElement(k, {
          flexDirection: "column",
          gap: 1
        }, pQ.default.createElement(O, {
          color: "permission"
        }, "Retrying…"));
      default:
        return null;
    }
  }
  return pQ.default.createElement(k, {
    flexDirection: "column",
    gap: 1
  }, Q.state === "starting" && pQ.default.createElement(k, {
    flexDirection: "column",
    gap: 1,
    paddingBottom: 1
  }, pQ.default.createElement(O, {
    bold: true
  }, "Create Authentication Token"), pQ.default.createElement(O, {
    dimColor: true
  }, "Creating a long-lived token for GitHub Actions")), pQ.default.createElement(k, {
    paddingLeft: 1,
    flexDirection: "column",
    gap: 1
  }, w()));
}