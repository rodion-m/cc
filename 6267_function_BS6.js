function BS6(A) {
  let B = [];
  if (A.text) {
    B.push({
      text: `
${A.text}`,
      type: "text"
    });
  }
  if (A.image) {
    B.push({
      type: "image",
      source: {
        data: A.image.image_data,
        media_type: A.image.media_type,
        type: "base64"
      }
    });
  }
  return B;
}