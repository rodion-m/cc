function Sx(A, B, Q) {
  return {
    type: "image",
    file: {
      base64: A.toString("base64"),
      type: `image/${B}`,
      originalSize: Q
    }
  };
}