function fP({
  filePath: A,
  fileContents: B,
  edits: Q
}) {
  let Z = B;
  let G = [];
  if (!B && Q.length === 1 && Q[0] && Q[0].old_string === "" && Q[0].new_string === "") {
    return {
      patch: mU({
        filePath: A,
        fileContents: B,
        edits: [{
          old_string: B,
          new_string: Z,
          replace_all: false
        }]
      }),
      updatedFile: ""
    };
  }
  for (let I of Q) {
    let W = I.old_string.replace(/\n+$/, "");
    for (let X of G) {
      if (W !== "" && X.includes(W)) {
        throw new Error("Cannot edit file: old_string is a substring of a new_string from a previous edit.");
      }
    }
    let J = Z;
    Z = I.old_string === "" ? I.new_string : K0B(Z, I.old_string, I.new_string, I.replace_all);
    if (Z === J) {
      throw new Error("String not found in file. Failed to apply edit.");
    }
    G.push(I.new_string);
  }
  if (Z === B) {
    throw new Error("Original and edited file match exactly. Failed to apply edit.");
  }
  return {
    patch: mU({
      filePath: A,
      fileContents: B,
      edits: [{
        old_string: B,
        new_string: Z,
        replace_all: false
      }]
    }),
    updatedFile: Z
  };
}