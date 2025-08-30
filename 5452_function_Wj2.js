function Wj2() {
  let A = process.platform;
  let B = {
    darwin: "/tmp/claude_cli_latest_screenshot.png",
    linux: "/tmp/claude_cli_latest_screenshot.png",
    win32: process.env.TEMP ? `${process.env.TEMP}\\claude_cli_latest_screenshot.png` : "C:\\Temp\\claude_cli_latest_screenshot.png"
  };
  let Q = B[A] || B.linux;
  let Z = {
    darwin: {
      checkImage: "osascript -e 'the clipboard as «class PNGf»'",
      saveImage: `osascript -e 'set png_data to (the clipboard as «class PNGf»)' -e 'set fp to open for access POSIX file "${Q}" with write permission' -e 'write png_data to fp' -e 'close access fp'`,
      getPath: "osascript -e 'get POSIX path of (the clipboard as «class furl»)'",
      deleteFile: `rm -f "${Q}"`
    },
    linux: {
      checkImage: "xclip -selection clipboard -t TARGETS -o | grep -E \"image/(png|jpeg|jpg|gif|webp)\"",
      saveImage: `xclip -selection clipboard -t image/png -o > "${Q}" || wl-paste --type image/png > "${Q}"`,
      getPath: "xclip -selection clipboard -t text/plain -o",
      deleteFile: `rm -f "${Q}"`
    },
    win32: {
      checkImage: "powershell -NoProfile -Command \"(Get-Clipboard -Format Image) -ne $null\"",
      saveImage: `powershell -NoProfile -Command "$img = Get-Clipboard -Format Image; if ($img) { $img.Save('${Q.replace(/\\/g, "\\\\")}', [System.Drawing.Imaging.ImageFormat]::Png) }"`,
      getPath: "powershell -NoProfile -Command \"Get-Clipboard\"",
      deleteFile: `del /f "${Q}"`
    }
  };
  return {
    commands: Z[A] || Z.linux,
    screenshotPath: Q
  };
}