function Lz0({
  filePath: A,
  fileContents: B,
  oldString: Q,
  newString: Z,
  replaceAll: G = false
}) {
  return fP({
    filePath: A,
    fileContents: B,
    edits: [{
      old_string: Q,
      new_string: Z,
      replace_all: G
    }]
  });
}