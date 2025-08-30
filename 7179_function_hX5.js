function hX5(A, B) {
  let Z = JSON.stringify(A).replace(/\$\{CLAUDE_PLUGIN_ROOT\}/g, B);
  return JSON.parse(Z);
}