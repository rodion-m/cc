async function vW0(A) {
  let B = "";
  switch (dA.terminal) {
    case "iTerm.app":
      B = await gB6(A);
      break;
    case "Apple_Terminal":
      B = await uB6(A);
      break;
    case "vscode":
      B = _W0("VSCode", A);
      break;
    case "cursor":
      B = _W0("Cursor", A);
      break;
    case "windsurf":
      B = _W0("Windsurf", A);
      break;
    case "ghostty":
      B = await hB6(A);
      break;
    case null:
      break;
  }
  let Q = V0();
  if (["iTerm.app", "vscode", "cursor", "windsurf", "ghostty"].includes(dA.terminal ?? "")) {
    Q.shiftEnterKeyBindingInstalled = true;
  } else if (dA.terminal === "Apple_Terminal") {
    Q.optionAsMetaKeyInstalled = true;
  }
  PA(Q);
  po();
  return B;
}