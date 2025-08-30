async validateInput({
    file_path: A,
    old_string: B,
    new_string: Q,
    replace_all: Z = false
  }, {
    readFileState: G
  }) {
    if (B === Q) {
      return {
        result: false,
        behavior: "ask",
        message: "No changes to make: old_string and new_string are exactly the same.",
        errorCode: 1
      };
    }
    let Y = rk1(A) ? A : iv6(BA(), A);
    if (zC(Y)) {
      return {
        result: false,
        behavior: "ask",
        message: "File is in a directory that is ignored by your project configuration.",
        errorCode: 2
      };
    }
    let I = M1();
    if (I.existsSync(Y) && B === "") {
      if (I.readFileSync(Y, {
        encoding: RJ(Y)
      }).replaceAll(`\r
`, `
`).trim() !== "") {
        return {
          result: false,
          behavior: "ask",
          message: "Cannot create new file - file already exists.",
          errorCode: 3
        };
      }
      return {
        result: true
      };
    }
    if (!I.existsSync(Y) && B === "") {
      return {
        result: true
      };
    }
    if (!I.existsSync(Y)) {
      let z = tz1(Y);
      let D = "File does not exist.";
      let C = BA();
      let w = KQ();
      if (C !== w) {
        D += ` Current working directory: ${C}`;
      }
      if (z) {
        D += ` Did you mean ${z}?`;
      }
      return {
        result: false,
        behavior: "ask",
        message: D,
        errorCode: 4
      };
    }
    if (Y.endsWith(".ipynb")) {
      return {
        result: false,
        behavior: "ask",
        message: `File is a Jupyter Notebook. Use the ${Ux} to edit this file.`,
        errorCode: 5
      };
    }
    let W = G.get(Y);
    if (!W) {
      return {
        result: false,
        behavior: "ask",
        message: "File has not been read yet. Read it first before writing to it.",
        meta: {
          isFilePathAbsolute: String(rk1(A))
        },
        errorCode: 6
      };
    }
    let J = I.statSync(Y);
    if (Math.floor(J.mtimeMs) > W.timestamp) {
      return {
        result: false,
        behavior: "ask",
        message: "File has been modified since read, either by the user or by a linter. Read it again before attempting to write it.",
        errorCode: 7
      };
    }
    let F = I.readFileSync(Y, {
      encoding: RJ(Y)
    }).replaceAll(`\r
`, `
`);
    let V = ze(F, B);
    if (!V) {
      return {
        result: false,
        behavior: "ask",
        message: `String to replace not found in file.
String: ${B}`,
        meta: {
          isFilePathAbsolute: String(rk1(A))
        },
        errorCode: 8
      };
    }
    let K = F.split(V).length - 1;
    if (K > 1 && !Z) {
      return {
        result: false,
        behavior: "ask",
        message: `Found ${K} matches of the string to replace, but replace_all is false. To replace all occurrences, set replace_all to true. To replace only one occurrence, please provide more context to uniquely identify the instance.
String: ${B}`,
        meta: {
          isFilePathAbsolute: String(rk1(A)),
          actualOldString: V
        },
        errorCode: 9
      };
    }
    let H = sk1(Y, F, () => {
      if (Z) {
        return F.replaceAll(V, Q);
      } else {
        return F.replace(V, Q);
      }
    });
    if (H !== null) {
      return H;
    }
    return {
      result: true,
      meta: {
        actualOldString: V
      }
    };
  }