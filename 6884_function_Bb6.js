function Bb6(A, B) {
  return A.map(Q => {
    if (typeof Q === "string") {
      return B(Q);
    }
    return Q.map(Z => {
      switch (Z.type) {
        case "tool_result":
          if (typeof Z.content === "string") {
            return {
              ...Z,
              content: B(Z.content)
            };
          }
          if (Array.isArray(Z.content)) {
            return {
              ...Z,
              content: Z.content.map(G => {
                switch (G.type) {
                  case "text":
                    return {
                      ...G,
                      text: B(G.text)
                    };
                  case "image":
                    return G;
                  default:
                    return;
                }
              })
            };
          }
          return Z;
        case "text":
          return {
            ...Z,
            text: B(Z.text)
          };
        case "tool_use":
          return {
            ...Z,
            input: ek1(Z.input, B)
          };
        case "image":
          return Z;
        default:
          return;
      }
    });
  });
}