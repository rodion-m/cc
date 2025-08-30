async *call({
    notebook_path: A,
    new_source: B,
    cell_id: Q,
    cell_type: Z,
    edit_mode: G
  }) {
    let Y = cPB(A) ? A : lPB(BA(), A);
    try {
      let I = RJ(Y);
      let W = M1().readFileSync(Y, {
        encoding: I
      });
      let J = JSON.parse(W);
      let X;
      if (!Q) {
        X = 0;
      } else {
        let D = CZ1(Q);
        if (D !== undefined) {
          X = D;
          if (G === "insert") {
            X += 1;
          }
        } else {
          X = J.cells.findIndex(C => C.id === Q);
          if (G === "insert") {
            X += 1;
          }
        }
      }
      let F = G;
      if (F === "replace" && X === J.cells.length) {
        F = "insert";
        if (!Z) {
          Z = "code";
        }
      }
      let V = J.metadata.language_info?.name ?? "python";
      let K = undefined;
      if (J.nbformat > 4 || J.nbformat === 4 && J.nbformat_minor >= 5) {
        if (F === "insert") {
          K = Math.random().toString(36).substring(2, 15);
        } else if (Q !== null) {
          K = Q;
        }
      }
      if (F === "delete") {
        J.cells.splice(X, 1);
      } else if (F === "insert") {
        let D;
        if (Z === "markdown") {
          D = {
            cell_type: "markdown",
            id: K,
            source: B,
            metadata: {}
          };
        } else {
          D = {
            cell_type: "code",
            id: K,
            source: B,
            metadata: {},
            execution_count: null,
            outputs: []
          };
        }
        J.cells.splice(X, 0, D);
      } else {
        let D = J.cells[X];
        D.source = B;
        if (D.cell_type === "code") {
          D.execution_count = null;
          D.outputs = [];
        }
        if (Z && Z !== D.cell_type) {
          D.cell_type = Z;
        }
      }
      let H = _R(Y);
      xy(Y, JSON.stringify(J, null, 1), I, H);
      yield {
        type: "result",
        data: {
          new_source: B,
          cell_type: Z ?? "code",
          language: V,
          edit_mode: F ?? "replace",
          cell_id: K || undefined,
          error: ""
        }
      };
    } catch (I) {
      if (I instanceof Error) {
        yield {
          type: "result",
          data: {
            new_source: B,
            cell_type: Z ?? "code",
            language: "python",
            edit_mode: "replace",
            error: I.message,
            cell_id: Q
          }
        };
        return;
      }
      yield {
        type: "result",
        data: {
          new_source: B,
          cell_type: Z ?? "code",
          language: "python",
          edit_mode: "replace",
          error: "Unknown error occurred while editing notebook",
          cell_id: Q
        }
      };
    }
  }