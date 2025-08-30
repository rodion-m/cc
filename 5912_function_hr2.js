async A => {
  let B = A.includes("zsh") ? "zsh" : A.includes("bash") ? "bash" : "sh";
  x1(`Creating shell snapshot for ${B} (${A})`);
  return new Promise(async Q => {
    try {
      let Z = fr2(A);
      let G = nK0(Z);
      if (!G) {
        x1(`Shell config file not found: ${Z}, creating snapshot with Claude Code defaults only`);
      }
      let Y = Date.now();
      let I = Math.random().toString(36).substring(2, 8);
      let W = sK0(iB(), "shell-snapshots");
      let J = sK0(W, `snapshot-${B}-${Y}-${I}.sh`);
      iq6(W, {
        recursive: true
      });
      let X = eq6(A, J, G);
      x1(`Creating snapshot at: ${J}`);
      aq6(A, ["-c", "-l", X], {
        env: {
          ...(process.env.CLAUDE_CODE_DONT_INHERIT_ENV ? {} : process.env),
          SHELL: A,
          GIT_EDITOR: "true",
          CLAUDECODE: "1"
        },
        timeout: sq6,
        maxBuffer: 1048576
      }, async (F, V, K) => {
        if (F) {
          x1(`Shell snapshot creation failed: ${F.message}`);
          x1(`stderr: ${K}`);
          w1(new Error(`Failed to create shell snapshot: ${K}`));
          J1("tengu_shell_snapshot_failed", {
            stderr_length: K.length
          });
          Q(undefined);
        } else if (nK0(J)) {
          let H = pq6(J).size;
          x1(`Shell snapshot created successfully (${H} bytes)`);
          FM(async () => {
            try {
              if (nK0(J)) {
                M1().unlinkSync(J);
                x1(`Cleaned up session snapshot: ${J}`);
              }
            } catch (z) {
              x1(`Error cleaning up session snapshot: ${z}`);
            }
          });
          Q(J);
        } else {
          x1(`Shell snapshot file not found after creation: ${J}`);
          J1("tengu_shell_unknown_error", {});
          Q(undefined);
        }
      });
    } catch (Z) {
      x1(`Unexpected error during snapshot creation: ${Z}`);
      w1(Z instanceof Error ? Z : new Error(String(Z)));
      J1("tengu_shell_snapshot_error", {});
      Q(undefined);
    }
  });
}