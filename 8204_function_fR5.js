async function fR5() {
  return (await Promise.all(Ay2.map(B => nL(B)))).flatMap(B => B.map(Q => Q.filePath));
}