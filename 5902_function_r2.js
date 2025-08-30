function _r2(A) {
  return {
    background: () => null,
    kill: () => {},
    result: Promise.resolve({
      code: 145,
      stdout: "",
      stderr: "Command aborted before execution",
      interrupted: true,
      backgroundTaskId: A
    })
  };
}