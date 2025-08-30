async validateInput({
    notebook_path: A,
    cell_type: B,
    cell_id: Q,
    edit_mode: Z = "replace"
  }) {
    let G = cPB(A) ? A : lPB(BA(), A);
    let Y = M1();
    if (!Y.existsSync(G)) {
      return {
        result: false,
        message: "Notebook file does not exist.",
        errorCode: 1
      };
    }
    if (iF5(G) !== ".ipynb") {
      return {
        result: false,
        message: "File must be a Jupyter notebook (.ipynb file). For editing other file types, use the FileEdit tool.",
        errorCode: 2
      };
    }
    if (Z !== "replace" && Z !== "insert" && Z !== "delete") {
      return {
        result: false,
        message: "Edit mode must be replace, insert, or delete.",
        errorCode: 4
      };
    }
    if (Z === "insert" && !B) {
      return {
        result: false,
        message: "Cell type is required when using edit_mode=insert.",
        errorCode: 5
      };
    }
    let I = RJ(G);
    let W = Y.readFileSync(G, {
      encoding: I
    });
    let J = S3(W);
    if (!J) {
      return {
        result: false,
        message: "Notebook is not valid JSON.",
        errorCode: 6
      };
    }
    if (!Q) {
      if (Z !== "insert") {
        return {
          result: false,
          message: "Cell ID must be specified when not inserting a new cell.",
          errorCode: 7
        };
      }
    } else {
      let X = CZ1(Q);
      if (X !== undefined) {
        if (!J.cells[X]) {
          return {
            result: false,
            message: `Cell with index ${X} does not exist in notebook.`,
            errorCode: 7
          };
        }
      } else if (!J.cells.find(F => F.id === Q)) {
        return {
          result: false,
          message: `Cell with ID "${Q}" not found in notebook.`,
          errorCode: 8
        };
      }
    }
    return {
      result: true
    };
  }