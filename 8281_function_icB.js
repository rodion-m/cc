function icB() {
  let [A, B] = DA1.useState([]);
  let Q = DA1.useRef([]);
  let Z = DA1.useCallback(G => {
    Q.current = G(Q.current);
    B(Q.current);
  }, [B]);
  return {
    queuedCommands: A,
    queuedCommandsRef: Q,
    setQueuedCommands: Z
  };
}