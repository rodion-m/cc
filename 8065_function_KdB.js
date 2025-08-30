function KdB({
  notebook_path: A,
  cell_id: B,
  new_source: Q,
  cell_type: Z,
  edit_mode: G = "replace",
  verbose: Y,
  width: I
}) {
  let W = VA1.useMemo(() => M1().existsSync(A), [A]);
  let J = VA1.useMemo(() => {
    if (!W) {
      return null;
    }
    try {
      let H = sF(A);
      return S3(H);
    } catch (H) {
      return null;
    }
  }, [A, W]);
  let X = VA1.useMemo(() => {
    if (!J || !B) {
      return "";
    }
    let H = CZ1(B);
    if (H !== undefined) {
      if (J.cells[H]) {
        let D = J.cells[H].source;
        if (Array.isArray(D)) {
          return D.join("");
        } else {
          return D;
        }
      }
      return "";
    }
    let z = J.cells.find(D => D.id === B);
    if (!z) {
      return "";
    }
    if (Array.isArray(z.source)) {
      return z.source.join("");
    } else {
      return z.source;
    }
  }, [J, B]);
  let F = VA1.useMemo(() => {
    if (!J || !J.metadata.language_info) {
      return "python";
    }
    return J.metadata.language_info.name || "python";
  }, [J]);
  let V = VA1.useMemo(() => {
    if (!W || G === "insert" || G === "delete") {
      return null;
    }
    return mU({
      filePath: A,
      fileContents: X,
      edits: [{
        old_string: X,
        new_string: Q,
        replace_all: false
      }],
      ignoreWhitespace: false
    });
  }, [W, A, X, Q, G]);
  let K;
  switch (G) {
    case "insert":
      K = "Insert new cell";
      break;
    case "delete":
      K = "Delete cell";
      break;
    default:
      K = "Replace cell contents";
  }
  return n3.createElement(k, {
    flexDirection: "column"
  }, n3.createElement(k, {
    borderColor: "secondaryBorder",
    borderStyle: "round",
    flexDirection: "column",
    paddingX: 1
  }, n3.createElement(k, {
    paddingBottom: 1,
    flexDirection: "column"
  }, n3.createElement(O, {
    bold: true
  }, Y ? A : bO5(BA(), A)), n3.createElement(O, {
    color: "secondaryText"
  }, K, " for cell ", B, Z ? ` (${Z})` : "")), G === "delete" ? n3.createElement(k, {
    flexDirection: "column",
    paddingLeft: 2
  }, n3.createElement(ZH, {
    code: X,
    language: F
  })) : G === "insert" ? n3.createElement(k, {
    flexDirection: "column",
    paddingLeft: 2
  }, n3.createElement(ZH, {
    code: Q,
    language: Z === "markdown" ? "markdown" : F
  })) : V ? GH(V.map(H => n3.createElement(YH, {
    key: H.newStart,
    patch: H,
    dim: false,
    width: I
  })), H => n3.createElement(O, {
    color: "secondaryText",
    key: `ellipsis-${H}`
  }, "...")) : n3.createElement(ZH, {
    code: Q,
    language: Z === "markdown" ? "markdown" : F
  })));
}