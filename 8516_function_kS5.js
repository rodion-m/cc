function kS5() {
  (process.stderr.isTTY ? process.stderr : process.stdout.isTTY ? process.stdout : undefined)?.write(`\x1B[?25h${sY0}`);
}