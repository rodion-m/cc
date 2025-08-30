function Cj2() {
  return Uj2().filter(({
    isCompletable: A,
    isEnabled: B
  }) => A && B).every(({
    isComplete: A
  }) => A);
}