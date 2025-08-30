A => {
  let B = [];
  A.map(Q => {
    if (Q.type === "brace") {
      if (Q.value === "{") {
        B.push("}");
      } else {
        B.splice(B.lastIndexOf("}"), 1);
      }
    }
    if (Q.type === "paren") {
      if (Q.value === "[") {
        B.push("]");
      } else {
        B.splice(B.lastIndexOf("]"), 1);
      }
    }
  });
  if (B.length > 0) {
    B.reverse().map(Q => {
      if (Q === "}") {
        A.push({
          type: "brace",
          value: "}"
        });
      } else if (Q === "]") {
        A.push({
          type: "paren",
          value: "]"
        });
      }
    });
  }
  return A;
}