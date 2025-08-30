async function jmB(A, B, Q, Z, G, Y) {
  if (Z.saving && !B) {
    let W = new Error("Failed to save checkpoint (another save is in progress)");
    w1(W);
    zA(W.message);
    throw W;
  }
  G({
    ...Z,
    saving: true
  });
  let I = Date.now();
  try {
    let W = Z.shadowRepoPath;
    let J = undefined;
    let {
      stdout: X,
      code: F
    } = await P3("git", ["status", "--porcelain", BA()], {
      cwd: W,
      abortSignal: Y
    });
    if (F === 0 && X.trim() === "") {
      let {
        stdout: V,
        code: K
      } = await P3("git", ["rev-parse", "HEAD"], {
        cwd: W,
        abortSignal: Y
      });
      if (K === 0) {
        J = V.trim();
      }
    }
    if (!J) {
      await ud(["add", "--ignore-errors", BA()], W, "Failed to save checkpointing (add)", Y);
      await ud(["commit", "-m", A.label, "--allow-empty"], W, "Failed to save checkpoint (commit)", Y);
      let {
        stdout: V
      } = await ud(["rev-parse", "HEAD"], W, "Failed to save checkpoint (no new commit hash)", Y);
      J = V.trim();
    }
    if (!J) {
      throw new Error("Failed to save checkpoint (no commit hash)");
    }
    A.commit = J;
    G({
      ...Z,
      saving: false,
      saveError: undefined,
      checkpoints: {
        ...Z.checkpoints,
        [A.id]: A
      }
    });
    qo1(A).catch(V => {});
    if (!Q) {
      let V = Date.now() - I;
      J1("tengu_checkpoint_save_success", {
        duration: V
      });
    }
  } catch (W) {
    G({
      ...Z,
      saving: false,
      saveError: `${W}`
    });
    w1(W);
    zA(`${W}`);
    if (!Q) {
      let J = Date.now() - I;
      J1("tengu_checkpoint_save_failed", {
        duration: J
      });
    }
    throw W;
  }
}