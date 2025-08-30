function nZ1(A, B) {
  return A.map(Q => {
    switch (Q.type) {
      case "tool_use":
        {
          if (typeof Q.input !== "string" && !t3(Q.input)) {
            throw new Error("Tool use input must be a string or object");
          }
          let Z = typeof Q.input === "string" ? S3(Q.input) ?? {} : Q.input;
          if (typeof Z === "object" && Z !== null) {
            let G = B.find(Y => Y.name === Q.name);
            if (G) {
              try {
                Z = CQB(G, Z);
              } catch (Y) {
                w1(new Error("Error normalizing tool input: " + Y));
              }
            }
          }
          return {
            ...Q,
            input: Z
          };
        }
      case "text":
        if (Q.text.trim().length === 0) {
          J1("tengu_empty_model_response", {});
          return {
            type: "text",
            text: XH
          };
        }
        return Q;
      default:
        return Q;
    }
  });
}