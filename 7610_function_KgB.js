function KgB(A, B, Q) {
  if (A !== null && A.grove_enabled !== null) {
    return false;
  }
  if (Q) {
    return true;
  }
  let G = B?.notice_reminder_frequency;
  if (G !== null && G !== undefined && A?.grove_notice_viewed_at) {
    return Math.floor((Date.now() - new Date(A.grove_notice_viewed_at).getTime()) / 86400000) >= G;
  } else {
    let Y = A?.grove_notice_viewed_at;
    return Y === null || Y === undefined;
  }
}