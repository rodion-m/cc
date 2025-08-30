A => {
  let B = IXA.quote([A]);
  return kr1(`cygpath -u ${B}`, {
    shell: JXA()
  }).toString().trim();
}