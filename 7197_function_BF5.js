function BF5(A) {
  if (!A?.filePath || A.text) {
    return [];
  }
  if (zC(A.filePath)) {
    return [];
  }
  return [{
    type: "opened_file_in_ide",
    filename: A.filePath
  }];
}