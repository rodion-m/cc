async function zuB() {
  return `Execute a slash command within the main conversation
Usage:
- \`command\` (required): The slash command to execute, including any arguments
- Example: \`command: "/review-pr 123"\`
Important Notes:
- Only available slash commands can be executed.
- Some commands may require arguments as shown in the command list above
- If command validation fails, list up to 5 available commands, not all of them.
Available Commands:
${(await uh1()).map(Q => {
    let Z = `/${Q.userFacingName()}`;
    let G = Q.argumentHint ? ` ${Q.argumentHint}` : "";
    return `- ${Z}${G}: ${Q.description}`;
  }).join(`
`)}
`;
}