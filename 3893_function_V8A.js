A => !A || A === $Q1 || A === xQ9 ? $Q1 : {
  ...$Q1,
  ...A,
  promises: {
    ...$Q1.promises,
    ...(A.promises || {})
  }
}