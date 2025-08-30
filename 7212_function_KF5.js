function KF5(A) {
  let B = -1;
  let Q = -1;
  let Z = 0;
  let G = 0;
  for (let Y = A.length - 1; Y >= 0; Y--) {
    let I = A[Y];
    if (I?.type === "assistant") {
      if (B === -1) {
        Z++;
      }
      if (Q === -1) {
        G++;
      }
      if (B === -1 && "message" in I && Array.isArray(I.message?.content) && I.message.content.some(W => W.type === "tool_use" && W.name === "TodoWrite")) {
        B = Y;
      }
    } else if (Q === -1 && I?.type === "attachment" && I.attachment.type === "todo_reminder") {
      Q = Y;
    }
    if (B !== -1 && Q !== -1) {
      break;
    }
  }
  return {
    turnsSinceLastTodoWrite: Z,
    turnsSinceLastReminder: G
  };
}