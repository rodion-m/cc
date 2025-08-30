function OL5(A, B) {
  return {
    type: "callback",
    callback: async (Q, Z, G) => {
      let Y = A.replace(/\$\{CLAUDE_PLUGIN_ROOT\}/g, B);
      let I = JSON.stringify(Q);
      let W = ML5(Y, [], {
        env: {
          ...process.env,
          CLAUDE_PLUGIN_ROOT: B
        },
        shell: true,
        signal: G
      });
      let J = "";
      let X = "";
      W.stdout.on("data", V => {
        J += V.toString();
      });
      W.stderr.on("data", V => {
        X += V.toString();
      });
      W.stdin.write(I);
      W.stdin.end();
      let F = await new Promise((V, K) => {
        W.on("close", H => {
          V(H ?? 1);
        });
        W.on("error", K);
      });
      try {
        let V = J.trim();
        if (V.startsWith("{")) {
          return JSON.parse(V);
        }
      } catch {}
      if (F === 0) {
        return {
          continue: true,
          suppressOutput: false
        };
      } else if (F === 2) {
        return {
          continue: false,
          decision: "block",
          reason: X || "Hook blocked operation"
        };
      } else {
        return {
          continue: true,
          suppressOutput: false,
          systemMessage: `Plugin hook error: ${X}`
        };
      }
    }
  };
}