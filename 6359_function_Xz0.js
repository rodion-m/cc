A => {
  return A.match(/^(.+):\*$/)?.[1] ?? null;
}