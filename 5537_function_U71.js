function U71(A, B) {
  if (!A) {
    return {
      resultType: "emptyPath"
    };
  }
  let Q = P7(A);
  let Z = M1();
  if (!Z.existsSync(Q)) {
    return {
      resultType: "pathNotFound",
      directoryPath: A,
      absolutePath: Q
    };
  }
  if (!Z.statSync(Q).isDirectory()) {
    return {
      resultType: "notADirectory",
      directoryPath: A,
      absolutePath: Q
    };
  }
  let G = W91(B);
  for (let Y of G) {
    if (ni(Q, Y)) {
      return {
        resultType: "alreadyInWorkingDirectory",
        directoryPath: A,
        workingDir: Y
      };
    }
  }
  return {
    resultType: "success",
    absolutePath: Q
  };
}