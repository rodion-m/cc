async function hmB() {
  try {
    let A = V0();
    let B = A.checkpointingShadowRepos || [];
    if (B.length === 0) {
      return;
    }
    let Q = M1();
    let Z = new Date();
    Z.setMonth(Z.getMonth() - 1);
    let G = Z.getTime();
    let Y = [];
    let I = 0;
    for (let W of B) {
      if (!Q.existsSync(W.path)) {
        zA(`Checkpointing: Cleaned up shadow repo that no longer exists: ${W.path}`);
        continue;
      }
      try {
        if (W.lastAccessedTime < G) {
          zA(`Checkpointing: Cleaned up old shadow repo: ${W.path}`);
          Q.rmSync(W.path, {
            recursive: true,
            force: true
          });
          I++;
        } else {
          Y.push(W);
        }
      } catch (J) {
        zA(`Checkpointing: Failed to clean up shadow repo ${W.path}: ${J}`);
        Y.push(W);
      }
    }
    if (Y.length !== B.length) {
      PA({
        ...A,
        checkpointingShadowRepos: Y
      });
      if (I > 0) {
        J1("tengu_checkpoint_cleanup", {
          shadowReposCleaned: I
        });
      }
    }
  } catch (A) {
    zA(`Checkpointing: Failed to cleanup old shadow repos: ${A}`);
  }
}