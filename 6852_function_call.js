async *call({
    file_path: A,
    old_string: B,
    new_string: Q,
    replace_all: Z = false
  }, {
    readFileState: G,
    userModified: Y
  }) {
    let I = M1();
    let W = P7(A);
    let J = I.existsSync(W) ? sF(W) : "";
    await yw.beforeFileEdited(W);
    let X = ze(J, B) || B;
    let {
      patch: F,
      updatedFile: V
    } = Lz0({
      filePath: W,
      fileContents: J,
      oldString: X,
      newString: Q,
      replaceAll: Z
    });
    let K = pv6(W);
    I.mkdirSync(K);
    let H = I.existsSync(W) ? _R(W) : "LF";
    let z = I.existsSync(W) ? RJ(W) : "utf8";
    xy(W, V, z, H);
    G.set(W, {
      content: V,
      timestamp: I.statSync(W).mtimeMs
    });
    if (W.endsWith(`${nv6}CLAUDE.md`)) {
      J1("tengu_write_claudemd", {});
    }
    Am(F);
    yield {
      type: "result",
      data: {
        filePath: A,
        oldString: X,
        newString: Q,
        originalFile: J,
        structuredPatch: F,
        userModified: Y ?? false,
        replaceAll: Z
      }
    };
  }