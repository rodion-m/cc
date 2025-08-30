function tZ(A) {
  return A.map(B => {
    if (typeof B.message.content === "string") {
      return {
        ...B,
        message: {
          ...B.message,
          content: vC0(B.message.content)
        }
      };
    } else if (Array.isArray(B.message.content)) {
      let Q = B.message.content.map(Z => {
        if (Z.type === "text") {
          return {
            ...Z,
            text: vC0(Z.text)
          };
        }
        return Z;
      });
      return {
        ...B,
        message: {
          ...B.message,
          content: Q
        }
      };
    }
    return B;
  });
}