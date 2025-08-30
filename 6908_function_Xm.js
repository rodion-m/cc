function Xm() {
  if (process.env.IS_DEMO) {
    return false;
  }
  return V0().isQualifiedForDataSharing ?? false;
}