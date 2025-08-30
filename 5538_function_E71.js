function E71(A) {
  switch (A.resultType) {
    case "emptyPath":
      return "Please provide a directory path.";
    case "pathNotFound":
      return `Path ${o1.bold(A.absolutePath)} was not found.`;
    case "notADirectory":
      {
        let B = qQ6(A.absolutePath);
        return `${o1.bold(A.directoryPath)} is not a directory. Did you mean to add the parent directory ${o1.bold(B)}?`;
      }
    case "alreadyInWorkingDirectory":
      return `${o1.bold(A.directoryPath)} is already accessible within the existing working directory ${o1.bold(A.workingDir)}.`;
    case "success":
      return `Added ${o1.bold(A.absolutePath)} as a working directory.`;
  }
}