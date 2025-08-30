async function gB6(A) {
  let B = ZT1();
  try {
    if (!(await $j2())) {
      throw new Error("Failed to create backup of iTerm2 preferences, bailing out");
    }
    let {
      code: Z
    } = await Q2("defaults", ["write", "com.googlecode.iterm2", "GlobalKeyMap", "-dict-add", "0xd-0x20000-0x24", `<dict>
        <key>Text</key>
        <string>\\n</string>
        <key>Action</key>
        <integer>12</integer>
        <key>Version</key>
        <integer>1</integer>
        <key>Keycode</key>
        <integer>13</integer>
        <key>Modifiers</key>
        <integer>131072</integer>
      </dict>`]);
    if (Z !== 0) {
      throw new Error("Failed to install iTerm2 Shift+Enter key binding");
    }
    await Q2("defaults", ["export", "com.googlecode.iterm2", B]);
    no();
    return `${eB("success", A)("Installed iTerm2 Shift+Enter key binding")}${PG}${o1.dim("See iTerm2 → Preferences → Keys")}${PG}`;
  } catch (Q) {
    w1(Q instanceof Error ? Q : new Error(String(Q)));
    let Z = V0().iterm2BackupPath;
    let G = false;
    if (Z && M1().existsSync(Z)) {
      try {
        await Q2("defaults", ["import", "com.googlecode.iterm2", Z]);
        G = true;
        no();
      } catch (Y) {
        w1(new Error(`Failed to restore from backup: ${String(Y)}`));
      }
    }
    throw new Error(`Failed to install iTerm2 Shift+Enter key binding. ${G ? "Your settings have been restored from backup." : Z && M1().existsSync(Z) ? `Restoring from backup failed, try manually with: defaults import com.googlecode.iterm2 ${Z}` : "No backup was available to restore from."}`);
  }
}