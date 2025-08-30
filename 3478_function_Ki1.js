(A, {
  verbose: B
}) => {
  if (!B) {
    return;
  }
  ibQ.stderr.write(`[${nbQ()}] ${A}
`);
}