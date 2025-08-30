function vk1() {
  let A = [];
  try {
    let B = JQ();
    if (B === "macos") {
      let Q = a7("ps aux | grep -E \"Visual Studio Code|Code Helper|Cursor Helper|Windsurf Helper|IntelliJ IDEA|PyCharm|WebStorm|PhpStorm|RubyMine|CLion|GoLand|Rider|DataGrip|AppCode|DataSpell|Aqua|Gateway|Fleet|Android Studio\" | grep -v grep") ?? "";
      for (let [Z, G] of Object.entries(Re)) {
        for (let Y of G.processKeywordsMac) {
          if (Q.includes(Y)) {
            A.push(Z);
            break;
          }
        }
      }
    } else if (B === "windows") {
      let Z = (a7("tasklist | findstr /I \"Code.exe Cursor.exe Windsurf.exe idea64.exe pycharm64.exe webstorm64.exe phpstorm64.exe rubymine64.exe clion64.exe goland64.exe rider64.exe datagrip64.exe appcode.exe dataspell64.exe aqua64.exe gateway64.exe fleet.exe studio64.exe\"") ?? "").toLowerCase();
      for (let [G, Y] of Object.entries(Re)) {
        for (let I of Y.processKeywordsWindows) {
          if (Z.includes(I.toLowerCase())) {
            A.push(G);
            break;
          }
        }
      }
    } else if (B === "linux") {
      let Z = (a7("ps aux | grep -E \"code|cursor|windsurf|idea|pycharm|webstorm|phpstorm|rubymine|clion|goland|rider|datagrip|dataspell|aqua|gateway|fleet|android-studio\" | grep -v grep") ?? "").toLowerCase();
      for (let [G, Y] of Object.entries(Re)) {
        for (let I of Y.processKeywordsLinux) {
          if (Z.includes(I)) {
            if (G !== "vscode") {
              A.push(G);
              break;
            } else if (!Z.includes("cursor") && !Z.includes("appcode")) {
              A.push(G);
              break;
            }
          }
        }
      }
    }
  } catch (B) {
    w1(B);
  }
  return A;
}