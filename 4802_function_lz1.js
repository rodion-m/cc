function lz1(A) {
  switch (A) {
    case "userSettings":
      return A91(iB());
    case "policySettings":
    case "projectSettings":
    case "localSettings":
      return A91(KQ());
    case "flagSettings":
      {
        let B = Li1();
        if (B) {
          return WVA(A91(B));
        } else {
          return A91(KQ());
        }
      }
  }
}