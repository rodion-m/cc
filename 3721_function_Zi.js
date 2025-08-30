(A, {
  windowsPathsNoEscape: B = false
} = {}) => {
  if (B) {
    return A.replace(/[?*()[\]]/g, "[$&]");
  } else {
    return A.replace(/[?*()[\]\\]/g, "\\$&");
  }
}