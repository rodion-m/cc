async function HO0() {
  await Promise.resolve();
  if (!(await dv())) {
    return;
  }
  let A = M1();
  let B = y01();
  if (Nd().startsWith("win32")) {
    try {
      let Z = $S(B.executable);
      if (A.existsSync(Z)) {
        let Y = A.readdirStringSync(Z).filter(W => W.startsWith("claude.exe.old.") && W.match(/claude\.exe\.old\.\d+$/));
        let I = 0;
        for (let W of Y) {
          try {
            let J = MH(Z, W);
            A.unlinkSync(J);
            I++;
          } catch {}
        }
        if (I > 0) {
          x1(`Cleaned up ${I} old Windows executables on startup`);
        }
      }
    } catch (Z) {
      x1(`Failed to clean up old Windows executables: ${Z}`);
    }
  }
  if (A.existsSync(B.staging)) {
    try {
      let Z = A.readdirStringSync(B.staging);
      let G = Date.now() - 3600000;
      let Y = 0;
      for (let I of Z) {
        let W = MH(B.staging, I);
        try {
          if (A.statSync(W).mtime.getTime() < G) {
            A.rmSync(W, {
              recursive: true,
              force: true
            });
            Y++;
            x1(`Cleaned up old staging directory: ${I}`);
          }
        } catch {}
      }
      if (Y > 0) {
        x1(`Cleaned up ${Y} orphaned staging directories`);
        J1("tengu_native_staging_cleanup", {
          cleaned_count: Y
        });
      }
    } catch (Z) {
      x1(`Failed to clean up staging directories: ${Z}`);
    }
  }
  if (A.existsSync(B.versions)) {
    try {
      let Z = A.readdirStringSync(B.versions);
      let G = Date.now() - 3600000;
      let Y = 0;
      for (let I of Z) {
        if (I.match(/\.tmp\.\d+\.\d+$/)) {
          let W = MH(B.versions, I);
          try {
            if (A.statSync(W).mtime.getTime() < G) {
              A.unlinkSync(W);
              Y++;
              x1(`Cleaned up orphaned temp install file: ${I}`);
            }
          } catch {}
        }
      }
      if (Y > 0) {
        x1(`Cleaned up ${Y} orphaned temp install files`);
        J1("tengu_native_temp_files_cleanup", {
          cleaned_count: Y
        });
      }
    } catch (Z) {
      x1(`Failed to clean up temp install files: ${Z}`);
    }
  }
  if (!A.existsSync(B.versions)) {
    return;
  }
  try {
    let Z = A.readdirStringSync(B.versions).filter(V => {
      let K = MH(B.versions, V);
      try {
        let H = A.statSync(K);
        return H.isFile() && (H.size === 0 || j01(K));
      } catch {
        return false;
      }
    });
    let G = process.execPath;
    let Y = G && G.includes(B.versions) ? mv(G) : null;
    let I = new Set([...(Y ? [Y] : [])]);
    let W = xU5(B.executable);
    if (W) {
      I.add(W);
    }
    let J = Z.map(V => {
      let K = mv(B.versions, V);
      return {
        name: V,
        path: K,
        mtime: A.statSync(K).mtime
      };
    }).filter(V => !I.has(V.path)).sort((V, K) => K.mtime.getTime() - V.mtime.getTime());
    let X = J.slice(TU5);
    if (X.length === 0) {
      return;
    }
    let F = 0;
    for (let V of X) {
      try {
        if (await wvB(V.path, () => {
          A.unlinkSync(V.path);
        })) {
          F++;
        }
      } catch (K) {
        w1(new Error(`Failed to delete version ${V.name}: ${K}`));
      }
    }
    if (F > 0) {
      J1("tengu_native_version_cleanup", {
        deleted_count: F,
        protected_count: I.size,
        retained_count: J.length - F
      });
    }
  } catch (Z) {
    w1(new Error(`Version cleanup failed: ${Z}`));
  }
}