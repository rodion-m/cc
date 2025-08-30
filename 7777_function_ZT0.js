function ZT0(A) {
  let B = d31();
  if (A.length <= B) {
    return {
      totalLines: A.split(`
`).length,
      truncatedContent: A
    };
  }
  let Q = A.slice(0, B);
  let Z = A.slice(B).split(`
`).length;
  let G = `${Q}

... [${Z} lines truncated] ...`;
  return {
    totalLines: A.split(`
`).length,
    truncatedContent: G
  };
}