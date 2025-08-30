function Vo() {
  let A = V0();
  return !!process.env.DISABLE_AUTOUPDATER || !!process.env.CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC || A.autoUpdates === false;
}