Tq5 => {
  var xhB = fI1();
  var vhB = Th1();
  var Ff7 = kR0();
  var bhB = yR0();
  Tq5.createDOMImplementation = function () {
    return new xhB(null);
  };
  Tq5.createDocument = function (A, B) {
    if (A || B) {
      var Q = new vhB();
      Q.parse(A || "", true);
      return Q.document();
    }
    return new xhB(null).createHTMLDocument("");
  };
  Tq5.createIncrementalHTMLParser = function () {
    var A = new vhB();
    return {
      write: function (B) {
        if (B.length > 0) {
          A.parse(B, false, function () {
            return true;
          });
        }
      },
      end: function (B) {
        A.parse(B || "", true, function () {
          return true;
        });
      },
      process: function (B) {
        return A.parse("", false, B);
      },
      document: function () {
        return A.document();
      }
    };
  };
  Tq5.createWindow = function (A, B) {
    var Q = Tq5.createDocument(A);
    if (B !== undefined) {
      Q._address = B;
    }
    return new bhB.Window(Q);
  };
  Tq5.impl = bhB;
}