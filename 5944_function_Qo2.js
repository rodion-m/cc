function Qo2(A, B, Q) {
  return `Command executed: \`${A}\`

Recent conversation context:
${B || "No recent conversation context"}

Bash output to analyze:
${Q}

Should this output be summarized? If yes, provide a summary focusing on the most relevant information.`;
}