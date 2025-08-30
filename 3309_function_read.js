read(A) {
    let B = document.cookie.match(new RegExp("(^|;\\s*)(" + A + ")=([^;]*)"));
    if (B) {
      return decodeURIComponent(B[3]);
    } else {
      return null;
    }
  }