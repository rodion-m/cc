function oZ1(A, B) {
  return sA({
    content: `Called the ${A} tool with the following input: ${JSON.stringify(B)}`,
    isMeta: true
  });
}