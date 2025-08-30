function NFA(A, B) {
  if (A.rest) {
    return {
      type: "array",
      minItems: A.items.length,
      items: A.items.map((Q, Z) => C9(Q._def, {
        ...B,
        currentPath: [...B.currentPath, "items", `${Z}`]
      })).reduce((Q, Z) => Z === undefined ? Q : [...Q, Z], []),
      additionalItems: C9(A.rest._def, {
        ...B,
        currentPath: [...B.currentPath, "additionalItems"]
      })
    };
  } else {
    return {
      type: "array",
      minItems: A.items.length,
      maxItems: A.items.length,
      items: A.items.map((Q, Z) => C9(Q._def, {
        ...B,
        currentPath: [...B.currentPath, "items", `${Z}`]
      })).reduce((Q, Z) => Z === undefined ? Q : [...Q, Z], [])
    };
  }
}