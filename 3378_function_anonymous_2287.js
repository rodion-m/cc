A => {
  if (!HK1.has(A)) {
    throw new Error(`The given function \`${A.name}\` is not wrapped by the \`onetime\` package`);
  }
  return HK1.get(A);
}