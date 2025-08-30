lD6 => {
  var {
    URL: dD6,
    URLSearchParams: cD6
  } = wp2();
  var Vw = cF0();
  var qp2 = lS1();
  var rS1 = {
    Array,
    Object,
    Promise,
    String,
    TypeError
  };
  dD6.install(rS1, ["Window"]);
  cD6.install(rS1, ["Window"]);
  lD6.URL = rS1.URL;
  lD6.URLSearchParams = rS1.URLSearchParams;
  lD6.parseURL = Vw.parseURL;
  lD6.basicURLParse = Vw.basicURLParse;
  lD6.serializeURL = Vw.serializeURL;
  lD6.serializePath = Vw.serializePath;
  lD6.serializeHost = Vw.serializeHost;
  lD6.serializeInteger = Vw.serializeInteger;
  lD6.serializeURLOrigin = Vw.serializeURLOrigin;
  lD6.setTheUsername = Vw.setTheUsername;
  lD6.setThePassword = Vw.setThePassword;
  lD6.cannotHaveAUsernamePasswordPort = Vw.cannotHaveAUsernamePasswordPort;
  lD6.hasAnOpaquePath = Vw.hasAnOpaquePath;
  lD6.percentDecodeString = qp2.percentDecodeString;
  lD6.percentDecodeBytes = qp2.percentDecodeBytes;
}