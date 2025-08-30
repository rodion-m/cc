async (A, B, Q) => {
  let Z = Date.now();
  try {
    let G;
    if (B.type === "sse") {
      let z = new Im(A, B);
      let D = {
        authProvider: z,
        requestInit: {
          headers: {
            "User-Agent": Ls(),
            ...(B.headers || {})
          },
          signal: AbortSignal.timeout(60000)
        }
      };
      if (B.headers) {
        D.eventSourceInit = {
          fetch: async (C, w) => {
            let L = {};
            let N = await z.tokens();
            if (N) {
              L.Authorization = `Bearer ${N.access_token}`;
            }
            let T = Cg();
            return fetch(C, {
              ...w,
              ...T,
              headers: {
                "User-Agent": Ls(),
                ...L,
                ...w?.headers,
                ...B.headers,
                Accept: "text/event-stream"
              }
            });
          }
        };
      }
      G = new Rk1(new URL(B.url), D);
    } else if (B.type === "sse-ide") {
      let z = Cg();
      let D = z.dispatcher ? {
        eventSourceInit: {
          fetch: async (C, w) => {
            return fetch(C, {
              ...w,
              ...z,
              headers: {
                "User-Agent": Ls(),
                ...w?.headers
              }
            });
          }
        }
      } : {};
      G = new Rk1(new URL(B.url), Object.keys(D).length > 0 ? D : undefined);
    } else if (B.type === "ws-ide") {
      let z = ZA2();
      let D = {
        headers: {
          "User-Agent": Ls(),
          ...(B.authToken && {
            "X-Claude-Code-Ide-Authorization": B.authToken
          })
        },
        ...(z || {})
      };
      let C = new VR1.default(B.url, ["mcp"], Object.keys(D).length > 0 ? D : undefined);
      G = new lD0(C);
    } else if (B.type === "http") {
      $2(A, `Initializing HTTP transport to ${B.url}`);
      $2(A, `Node version: ${process.version}, Platform: ${process.platform}`);
      $2(A, `Environment: ${JSON.stringify({
        NODE_OPTIONS: process.env.NODE_OPTIONS || "not set",
        UV_THREADPOOL_SIZE: process.env.UV_THREADPOOL_SIZE || "default",
        HTTP_PROXY: process.env.HTTP_PROXY || "not set",
        HTTPS_PROXY: process.env.HTTPS_PROXY || "not set",
        NO_PROXY: process.env.NO_PROXY || "not set"
      })}`);
      let z = new Im(A, B);
      let D = Cg();
      $2(A, `MTLS options: ${D.dispatcher ? "custom dispatcher" : "default"}`);
      let C = {
        authProvider: z,
        requestInit: {
          ...D,
          headers: {
            "User-Agent": Ls(),
            ...(B.headers || {})
          },
          signal: AbortSignal.timeout(60000)
        }
      };
      $2(A, `HTTP transport options: ${JSON.stringify({
        url: B.url,
        headers: C.requestInit?.headers,
        hasAuthProvider: !!z,
        timeoutMs: 60000
      })}`);
      G = new yD0(new URL(B.url), C);
      $2(A, "HTTP transport created successfully");
    } else if (B.type === "sdk") {
      throw new Error("SDK servers should be handled in print.ts");
    } else {
      let z = process.env.CLAUDE_CODE_SHELL_PREFIX || B.command;
      let D = process.env.CLAUDE_CODE_SHELL_PREFIX ? [[B.command, ...B.args].join(" ")] : B.args;
      G = new VD0({
        command: z,
        args: D,
        env: {
          ...process.env,
          ...B.env
        },
        stderr: "pipe"
      });
    }
    if (B.type === "stdio" || !B.type) {
      let z = G;
      if (z.stderr) {
        z.stderr.on("data", D => {
          let C = D.toString().trim();
          if (C) {
            RG(A, `Server stderr: ${C}`);
          }
        });
      }
    }
    let Y = new Ik1({
      name: "claude-code",
      version: {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://docs.anthropic.com/s/claude-code",
        VERSION: "1.0.98"
      }.VERSION ?? "unknown"
    }, {
      capabilities: {
        roots: {}
      }
    });
    if (B.type === "http") {
      $2(A, "Client created, setting up request handler");
    }
    Y.setRequestHandler(hz0, async () => {
      $2(A, "Received ListRoots request from server");
      return {
        roots: [{
          uri: `file://${KQ()}`
        }]
      };
    });
    $2(A, `Starting connection with timeout of ${ak1()}ms`);
    if (B.type === "http") {
      $2(A, `Testing basic HTTP connectivity to ${B.url}`);
      try {
        let z = new URL(B.url);
        $2(A, `Parsed URL: host=${z.hostname}, port=${z.port || "default"}, protocol=${z.protocol}`);
        if (z.hostname === "127.0.0.1" || z.hostname === "localhost") {
          $2(A, `Using loopback address: ${z.hostname}`);
        }
      } catch (z) {
        $2(A, `Failed to parse URL: ${z}`);
      }
    }
    let I = Y.connect(G);
    let W = new Promise((z, D) => {
      let C = setTimeout(() => {
        let w = Date.now() - Z;
        $2(A, `Connection timeout triggered after ${w}ms (limit: ${ak1()}ms)`);
        D(new Error(`Connection to MCP server "${A}" timed out after ${ak1()}ms`));
      }, ak1());
      I.then(() => {
        clearTimeout(C);
      }, w => {
        clearTimeout(C);
      });
    });
    try {
      await Promise.race([I, W]);
      let z = Date.now() - Z;
      $2(A, `Successfully connected to ${B.type} server in ${z}ms`);
    } catch (z) {
      if (B.type === "sse" && z instanceof Error) {
        $2(A, `SSE Connection error: ${JSON.stringify({
          url: B.url,
          error: z.message,
          stack: z.stack
        })}`);
        RG(A, z);
        if (z.message.includes("401") || z.message.includes("Unauthorized")) {
          J1("tengu_mcp_server_needs_auth", {});
          $2(A, "Authentication required for SSE server");
          return {
            name: A,
            type: "needs-auth",
            config: B
          };
        }
      } else if (B.type === "http" && z instanceof Error) {
        let D = z;
        $2(A, `HTTP Connection error: ${z.message} (code: ${D.code || "none"})`);
        RG(A, z);
        if (z.message.includes("401") || z.message.includes("Unauthorized")) {
          J1("tengu_mcp_server_needs_auth", {});
          $2(A, "Authentication required for HTTP server");
          return {
            name: A,
            type: "needs-auth",
            config: B
          };
        }
      } else if (B.type === "sse-ide" || B.type === "ws-ide") {
        J1("tengu_mcp_ide_server_connection_failed", {});
      }
      throw z;
    }
    let J = Y.getServerCapabilities();
    let X = Y.getServerVersion();
    let F = Y.getInstructions();
    if (B.type === "sse-ide" || B.type === "ws-ide") {
      J1("tengu_mcp_ide_server_connection_succeeded", {
        serverVersion: X
      });
      try {
        XBB(Y);
      } catch (z) {
        RG(A, `Failed to send ide_connected notification: ${z}`);
      }
    }
    let V = async () => {
      if (B.type === "stdio") {
        try {
          let D = G.pid;
          if (D) {
            $2(A, "Sending SIGINT to MCP server process");
            try {
              process.kill(D, "SIGINT");
            } catch (C) {
              $2(A, `Error sending SIGINT: ${C}`);
              return;
            }
            await new Promise(async C => {
              let w = false;
              let L = setInterval(() => {
                try {
                  process.kill(D, 0);
                } catch {
                  if (!w) {
                    w = true;
                    clearInterval(L);
                    clearTimeout(N);
                    $2(A, "MCP server process exited cleanly");
                    C();
                  }
                }
              }, 50);
              let N = setTimeout(() => {
                if (!w) {
                  w = true;
                  clearInterval(L);
                  $2(A, "Cleanup timeout reached, stopping process monitoring");
                  C();
                }
              }, 600);
              try {
                await new Promise(T => setTimeout(T, 100));
                if (!w) {
                  try {
                    process.kill(D, 0);
                    $2(A, "SIGINT failed, sending SIGTERM to MCP server process");
                    try {
                      process.kill(D, "SIGTERM");
                    } catch (T) {
                      $2(A, `Error sending SIGTERM: ${T}`);
                      w = true;
                      clearInterval(L);
                      clearTimeout(N);
                      C();
                      return;
                    }
                  } catch {
                    w = true;
                    clearInterval(L);
                    clearTimeout(N);
                    C();
                    return;
                  }
                  await new Promise(T => setTimeout(T, 400));
                  if (!w) {
                    try {
                      process.kill(D, 0);
                      $2(A, "SIGTERM failed, sending SIGKILL to MCP server process");
                      try {
                        process.kill(D, "SIGKILL");
                      } catch (T) {
                        $2(A, `Error sending SIGKILL: ${T}`);
                      }
                    } catch {
                      w = true;
                      clearInterval(L);
                      clearTimeout(N);
                      C();
                    }
                  }
                }
                if (!w) {
                  w = true;
                  clearInterval(L);
                  clearTimeout(N);
                  C();
                }
              } catch {
                if (!w) {
                  w = true;
                  clearInterval(L);
                  clearTimeout(N);
                  C();
                }
              }
            });
          }
        } catch (z) {
          $2(A, `Error terminating process: ${z}`);
        }
      }
      try {
        await Y.close();
      } catch (z) {
        $2(A, `Error closing client: ${z}`);
      }
    };
    let K = FM(V);
    let H = async () => {
      K?.();
      await V();
    };
    J1("tengu_mcp_server_connection_succeeded", {});
    return {
      name: A,
      client: Y,
      type: "connected",
      capabilities: J ?? {},
      serverInfo: X,
      instructions: F,
      config: B,
      cleanup: H
    };
  } catch (G) {
    J1("tengu_mcp_server_connection_failed", {
      totalServers: Q?.totalServers || 1,
      stdioCount: Q?.stdioCount || (B.type === "stdio" ? 1 : 0),
      sseCount: Q?.sseCount || (B.type === "sse" ? 1 : 0),
      httpCount: Q?.httpCount || (B.type === "http" ? 1 : 0),
      sseIdeCount: Q?.sseIdeCount || (B.type === "sse-ide" ? 1 : 0),
      wsIdeCount: Q?.wsIdeCount || (B.type === "ws-ide" ? 1 : 0),
      transportType: B.type
    });
    let Y = Date.now() - (Z || 0);
    $2(A, `Connection failed after ${Y}ms: ${G instanceof Error ? G.message : String(G)}`);
    RG(A, `Connection failed: ${G instanceof Error ? G.message : String(G)}`);
    return {
      name: A,
      type: "failed",
      config: B
    };
  }
}