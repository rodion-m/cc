function KM(A) {
  let B = /^data:image\/[a-z0-9.+_-]+;base64,/i.test(A);
  if (B) {
    return {
      totalLines: 1,
      truncatedContent: A,
      isImage: B
    };
  }
  let Q = d31();
  if (A.length <= Q) {
    return {
      totalLines: A.split(`
`).length,
      truncatedContent: A,
      isImage: B
    };
  }
  let Z = A.slice(0, Q);
  let G = A.slice(Q).split(`
`).length;
  let Y = `${Z}

... [${G} lines truncated] ...`;
  return {
    totalLines: A.split(`
`).length,
    truncatedContent: Y,
    isImage: B
  };
}