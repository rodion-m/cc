function BU5({
  message: A,
  title: B
}) {
  try {
    let Q = B || "Claude Code";
    process.stdout.write(`\x1B]777;notify;${Q};${A}\x07`);
  } catch {}
}