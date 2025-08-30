(tE8, vaA) => {
  var PaA = ["GET", "HEAD", "POST"];
  var G44 = new Set(PaA);
  var Y44 = [101, 204, 205, 304];
  var SaA = [301, 302, 303, 307, 308];
  var I44 = new Set(SaA);
  var jaA = ["1", "7", "9", "11", "13", "15", "17", "19", "20", "21", "22", "23", "25", "37", "42", "43", "53", "69", "77", "79", "87", "95", "101", "102", "103", "104", "109", "110", "111", "113", "115", "117", "119", "123", "135", "137", "139", "143", "161", "179", "389", "427", "465", "512", "513", "514", "515", "526", "530", "531", "532", "540", "548", "554", "556", "563", "587", "601", "636", "989", "990", "993", "995", "1719", "1720", "1723", "2049", "3659", "4045", "4190", "5060", "5061", "6000", "6566", "6665", "6666", "6667", "6668", "6669", "6679", "6697", "10080"];
  var W44 = new Set(jaA);
  var yaA = ["", "no-referrer", "no-referrer-when-downgrade", "same-origin", "origin", "strict-origin", "origin-when-cross-origin", "strict-origin-when-cross-origin", "unsafe-url"];
  var J44 = new Set(yaA);
  var X44 = ["follow", "manual", "error"];
  var kaA = ["GET", "HEAD", "OPTIONS", "TRACE"];
  var F44 = new Set(kaA);
  var V44 = ["navigate", "same-origin", "no-cors", "cors"];
  var K44 = ["omit", "same-origin", "include"];
  var H44 = ["default", "no-store", "reload", "no-cache", "force-cache", "only-if-cached"];
  var z44 = ["content-encoding", "content-language", "content-location", "content-type", "content-length"];
  var D44 = ["half"];
  var _aA = ["CONNECT", "TRACE", "TRACK"];
  var C44 = new Set(_aA);
  var xaA = ["audio", "audioworklet", "font", "image", "manifest", "paintworklet", "script", "style", "track", "video", "xslt", ""];
  var U44 = new Set(xaA);
  vaA.exports = {
    subresource: xaA,
    forbiddenMethods: _aA,
    requestBodyHeader: z44,
    referrerPolicy: yaA,
    requestRedirect: X44,
    requestMode: V44,
    requestCredentials: K44,
    requestCache: H44,
    redirectStatus: SaA,
    corsSafeListedMethods: PaA,
    nullBodyStatus: Y44,
    safeMethods: kaA,
    badPorts: jaA,
    requestDuplex: D44,
    subresourceSet: U44,
    badPortsSet: W44,
    redirectStatusSet: I44,
    corsSafeListedMethodsSet: G44,
    safeMethodsSet: F44,
    forbiddenMethodsSet: C44,
    referrerPolicySet: J44
  };
}