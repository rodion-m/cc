async function VO5(A, B, Q, Z) {
  let G = false;
  let Y = M1();
  let I = P7(A);
  let W = Y.existsSync(I) ? sF(I) : "";
  async function J() {
    if (G) {
      return;
    }
    G = true;
    try {
      await rmB(Z, Q, X);
    } catch (F) {
      w1(F);
    }
    process.off("beforeExit", J);
    Q.abortController.signal.removeEventListener("abort", J);
  }
  Q.abortController.signal.addEventListener("abort", J);
  process.on("beforeExit", J);
  let X = JH(Q.options.mcpClients);
  try {
    let {
      updatedFile: F
    } = fP({
      filePath: I,
      fileContents: W,
      edits: B
    });
    if (!X || X.type !== "connected") {
      throw new Error("IDE client not available");
    }
    let V = I;
    let K = X.config.ideRunningInWindows === true;
    if (JQ() === "wsl" && K && process.env.WSL_DISTRO_NAME) {
      V = new Oe(process.env.WSL_DISTRO_NAME).toIDEPath(I);
    }
    let H = await mP("openDiff", {
      old_file_path: V,
      new_file_path: V,
      new_file_contents: F,
      tab_name: Z
    }, X, Q.options.isNonInteractiveSession);
    let z = {
      type: "result",
      data: Array.isArray(H) ? H : [H]
    };
    if (zO5(z)) {
      J();
      return {
        oldContent: W,
        newContent: z.data[1].text
      };
    } else if (KO5(z)) {
      J();
      return {
        oldContent: W,
        newContent: F
      };
    } else if (HO5(z)) {
      J();
      return {
        oldContent: W,
        newContent: W
      };
    }
    throw new Error("Not accepted");
  } catch (F) {
    w1(F);
    J();
    throw F;
  }
}