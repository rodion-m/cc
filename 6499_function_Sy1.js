function Sy1(A, B) {
  if (A.file_path !== B.file_path) {
    return false;
  }
  if (A.edits.length === B.edits.length && A.edits.every((G, Y) => {
    let I = B.edits[Y];
    return I !== undefined && G.old_string === I.old_string && G.new_string === I.new_string && G.replace_all === I.replace_all;
  })) {
    return true;
  }
  let Z = M1().existsSync(A.file_path) ? jo1(A.file_path) : "";
  return cj6(A.edits, B.edits, Z);
}