async function zF5() {
  let A = U1B().filter(Q => Q.hasNewOutput).map(Q => ({
    type: "background_task_status",
    taskId: Q.id,
    command: Q.command,
    status: "running",
    hasNewOutput: Q.hasNewOutput
  }));
  let B = E1B().map(Q => {
    $1B(Q.id);
    return {
      type: "background_task_status",
      taskId: Q.id,
      command: Q.command,
      status: Q.status,
      exitCode: Q.result?.code,
      hasNewOutput: Qz0(Q)
    };
  });
  return [...A, ...B];
}