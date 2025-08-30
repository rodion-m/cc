function aZ1() {
  let A = Ko();
  let B = V0().oauthAccount?.accountUuid ?? "";
  let Q = i2();
  return {
    user_id: `user_${A}_account_${B}_session_${Q}`
  };
}