function YmB(A) {
  let B = JQ();
  let Z = {
    macos: ["pbcopy"],
    linux: ["xclip -selection clipboard", "wl-copy"],
    wsl: ["clip.exe"],
    windows: ["clip"],
    unknown: ["xclip -selection clipboard", "wl-copy"]
  }[B];
  for (let G of Z) {
    try {
      AM5(G, {
        input: A,
        encoding: "utf-8"
      });
      return true;
    } catch (Y) {
      w1(new Error(`Failed to execute clipboard command "${G}": ${Y}`));
      continue;
    }
  }
  w1(new Error(`Failed to copy to clipboard on ${B}`));
  return false;
}