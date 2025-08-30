async function HF5(A, B) {
  if (!A || A.length === 0) {
    return [];
  }
  let {
    turnsSinceLastTodoWrite: Q,
    turnsSinceLastReminder: Z
  } = KF5(A);
  if (Q >= RPB.TURNS_SINCE_WRITE && Z >= RPB.TURNS_BETWEEN_REMINDERS) {
    let G = ZS(B.agentId);
    return [{
      type: "todo_reminder",
      content: G,
      itemCount: G.length
    }];
  }
  return [];
}