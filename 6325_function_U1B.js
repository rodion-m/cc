function U1B() {
  return wS6().map(A => {
    let B = Qz0(A);
    return {
      id: A.id,
      command: A.command,
      hasNewOutput: B
    };
  });
}