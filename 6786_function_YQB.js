async function YQB(A, B, Q, Z) {
  GQB(A, B);
  J1("tengu_mcp_oauth_flow_start", {
    isOAuthFlow: true
  });
  let G = await fv6();
  let Y = `http://localhost:${G}/callback`;
  $2(A, `Using redirect port: ${G}`);
  let I = new Im(A, B, Y, true);
  let W;
  let J = await I.state();
  let X = null;
  let F = null;
  let V = () => {
    if (X) {
      X.close();
      X = null;
    }
    if (F) {
      clearTimeout(F);
      F = null;
    }
    $2(A, "MCP OAuth server cleaned up");
  };
  let K = await new Promise((H, z) => {
    if (Z) {
      let D = () => {
        V();
        z(new nk1());
      };
      if (Z.aborted) {
        D();
        return;
      }
      Z.addEventListener("abort", D);
    }
    X = rD0((D, C) => {
      let w = yv6(D.url || "", true);
      if (w.pathname === "/callback") {
        let L = w.query.code;
        let N = w.query.state;
        let T = w.query.error;
        let M = w.query.error_description;
        let P = w.query.error_uri;
        if (!T && N !== J) {
          C.writeHead(400, {
            "Content-Type": "text/html"
          });
          C.end("<h1>Authentication Error</h1><p>Invalid state parameter. Please try again.</p><p>You can close this window.</p>");
          V();
          z(new Error("OAuth state mismatch - possible CSRF attack"));
          return;
        }
        if (T) {
          C.writeHead(200, {
            "Content-Type": "text/html"
          });
          let _ = oD0.default(String(T));
          let b = M ? oD0.default(String(M)) : "";
          C.end(`<h1>Authentication Error</h1><p>${_}: ${b}</p><p>You can close this window.</p>`);
          V();
          let j = `OAuth error: ${T}`;
          if (M) {
            j += ` - ${M}`;
          }
          if (P) {
            j += ` (See: ${P})`;
          }
          z(new Error(j));
          return;
        }
        if (L) {
          C.writeHead(200, {
            "Content-Type": "text/html"
          });
          C.end("<h1>Authentication Successful</h1><p>You can close this window. Return to Claude Code.</p>");
          V();
          H(L);
        }
      }
    });
    X.listen(G, async () => {
      try {
        $2(A, "Starting SDK auth");
        $2(A, `Server URL: ${B.url}`);
        let D = await Sw(I, {
          serverUrl: B.url
        });
        $2(A, `Initial auth result: ${D}`);
        W = I.authorizationUrl;
        if (W) {
          Q(W);
        }
        if (D !== "REDIRECT") {
          $2(A, `Unexpected auth result, expected REDIRECT: ${D}`);
        }
      } catch (D) {
        $2(A, `SDK auth error: ${D}`);
        V();
        z(D);
      }
    });
    F = setTimeout(() => {
      V();
      z(new Error("Authentication timeout"));
    }, 300000);
  });
  try {
    $2(A, "Completing auth flow with authorization code");
    let H = await Sw(I, {
      serverUrl: B.url,
      authorizationCode: K
    });
    $2(A, `Auth result: ${H}`);
    if (H === "AUTHORIZED") {
      let z = await I.tokens();
      $2(A, `Tokens after auth: ${z ? "Present" : "Missing"}`);
      if (z) {
        $2(A, `Token access_token length: ${z.access_token?.length}`);
        $2(A, `Token expires_in: ${z.expires_in}`);
      }
      J1("tengu_mcp_oauth_flow_success", {});
    } else {
      throw new Error("Unexpected auth result: " + H);
    }
  } catch (H) {
    $2(A, `Error during auth completion: ${H}`);
    if (GB.isAxiosError(H)) {
      try {
        let z = Hk1.parse(H.response?.data);
        if (z.error === "invalid_client" && z.error_description?.includes("Client not found")) {
          let D = Kz();
          let C = D.read() || {};
          let w = Ym(A, B);
          if (C.mcpOAuth?.[w]) {
            delete C.mcpOAuth[w].clientId;
            delete C.mcpOAuth[w].clientSecret;
            D.update(C);
          }
        }
      } catch {}
    }
    J1("tengu_mcp_oauth_flow_error", {});
    throw H;
  }
}