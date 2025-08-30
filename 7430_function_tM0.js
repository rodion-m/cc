function tM0({
  message: A,
  title: B
}) {
  let Q = B ? `${B}:
${A}` : A;
  try {
    process.stdout.write(`\x1B]9;

${Q}\x07`);
  } catch {}
}