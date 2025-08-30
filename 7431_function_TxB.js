function TxB({
  message: A,
  title: B
}) {
  try {
    let Q = Math.floor(Math.random() * 10000);
    process.stdout.write(`\x1B]99;i=${Q}:d=0:p=title;${B || "Claude Code"}\x1B\\`);
    process.stdout.write(`\x1B]99;i=${Q}:p=body;${A}\x1B\\`);
    process.stdout.write(`\x1B]99;i=${Q}:d=1:a=focus;\x1B\\`);
  } catch {}
}