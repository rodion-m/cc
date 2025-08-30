function FPB(A, B) {
  let Z = `This session is being continued from a previous conversation that ran out of context. The conversation is summarized below:
${OX5(A)}.`;
  if (B) {
    return `${Z}
Please continue the conversation from where we left it off without asking the user any further questions. Continue with the last task that you were asked to work on.`;
  }
  return Z;
}