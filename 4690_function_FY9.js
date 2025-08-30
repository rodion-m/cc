(A, B) => {
  switch (B.$refStrategy) {
    case "root":
      return {
        $ref: A.path.join("/")
      };
    case "relative":
      return {
        $ref: VY9(B.currentPath, A.path)
      };
    case "none":
    case "seen":
      {
        if (A.path.length < B.currentPath.length && A.path.every((Q, Z) => B.currentPath[Z] === Q)) {
          console.warn(`Recursive reference detected at ${B.currentPath.join("/")}! Defaulting to any`);
          return {};
        }
        if (B.$refStrategy === "seen") {
          return {};
        } else {
          return undefined;
        }
      }
  }
}