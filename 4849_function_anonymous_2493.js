async A => {
  let {
    messages: B,
    checkpoints: Q
  } = await Lo1(A);
  return {
    messageSet: new Set(B.keys()),
    checkpointSet: new Set(Q.keys())
  };
}