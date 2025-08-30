mT6 => {
  var hT6 = $e2();
  var {
    DOCUMENT_MODE: gT6
  } = hH0();
  var we2 = {
    element: 1,
    text: 3,
    cdata: 4,
    comment: 8
  };
  var qe2 = {
    tagName: "name",
    childNodes: "children",
    parentNode: "parent",
    previousSibling: "prev",
    nextSibling: "next",
    nodeValue: "data"
  };
  class Rx {
    constructor(A) {
      for (let B of Object.keys(A)) {
        this[B] = A[B];
      }
    }
    get firstChild() {
      let A = this.children;
      return A && A[0] || null;
    }
    get lastChild() {
      let A = this.children;
      return A && A[A.length - 1] || null;
    }
    get nodeType() {
      return we2[this.type] || we2.element;
    }
  }
  Object.keys(qe2).forEach(A => {
    let B = qe2[A];
    Object.defineProperty(Rx.prototype, A, {
      get: function () {
        return this[B] || null;
      },
      set: function (Q) {
        this[B] = Q;
        return Q;
      }
    });
  });
  mT6.createDocument = function () {
    return new Rx({
      type: "root",
      name: "root",
      parent: null,
      prev: null,
      next: null,
      children: [],
      "x-mode": gT6.NO_QUIRKS
    });
  };
  mT6.createDocumentFragment = function () {
    return new Rx({
      type: "root",
      name: "root",
      parent: null,
      prev: null,
      next: null,
      children: []
    });
  };
  mT6.createElement = function (A, B, Q) {
    let Z = Object.create(null);
    let G = Object.create(null);
    let Y = Object.create(null);
    for (let I = 0; I < Q.length; I++) {
      let W = Q[I].name;
      Z[W] = Q[I].value;
      G[W] = Q[I].namespace;
      Y[W] = Q[I].prefix;
    }
    return new Rx({
      type: A === "script" || A === "style" ? A : "tag",
      name: A,
      namespace: B,
      attribs: Z,
      "x-attribsNamespace": G,
      "x-attribsPrefix": Y,
      children: [],
      parent: null,
      prev: null,
      next: null
    });
  };
  mT6.createCommentNode = function (A) {
    return new Rx({
      type: "comment",
      data: A,
      parent: null,
      prev: null,
      next: null
    });
  };
  function Ne2(A) {
    return new Rx({
      type: "text",
      data: A,
      parent: null,
      prev: null,
      next: null
    });
  }
  var gH0 = mT6.appendChild = function (A, B) {
    let Q = A.children[A.children.length - 1];
    if (Q) {
      Q.next = B;
      B.prev = Q;
    }
    A.children.push(B);
    B.parent = A;
  };
  var uT6 = mT6.insertBefore = function (A, B, Q) {
    let Z = A.children.indexOf(Q);
    let G = Q.prev;
    if (G) {
      G.next = B;
      B.prev = G;
    }
    Q.prev = B;
    B.next = Q;
    A.children.splice(Z, 0, B);
    B.parent = A;
  };
  mT6.setTemplateContent = function (A, B) {
    gH0(A, B);
  };
  mT6.getTemplateContent = function (A) {
    return A.children[0];
  };
  mT6.setDocumentType = function (A, B, Q, Z) {
    let G = hT6.serializeContent(B, Q, Z);
    let Y = null;
    for (let I = 0; I < A.children.length; I++) {
      if (A.children[I].type === "directive" && A.children[I].name === "!doctype") {
        Y = A.children[I];
        break;
      }
    }
    if (Y) {
      Y.data = G;
      Y["x-name"] = B;
      Y["x-publicId"] = Q;
      Y["x-systemId"] = Z;
    } else {
      gH0(A, new Rx({
        type: "directive",
        name: "!doctype",
        data: G,
        "x-name": B,
        "x-publicId": Q,
        "x-systemId": Z
      }));
    }
  };
  mT6.setDocumentMode = function (A, B) {
    A["x-mode"] = B;
  };
  mT6.getDocumentMode = function (A) {
    return A["x-mode"];
  };
  mT6.detachNode = function (A) {
    if (A.parent) {
      let B = A.parent.children.indexOf(A);
      let Q = A.prev;
      let Z = A.next;
      A.prev = null;
      A.next = null;
      if (Q) {
        Q.next = Z;
      }
      if (Z) {
        Z.prev = Q;
      }
      A.parent.children.splice(B, 1);
      A.parent = null;
    }
  };
  mT6.insertText = function (A, B) {
    let Q = A.children[A.children.length - 1];
    if (Q && Q.type === "text") {
      Q.data += B;
    } else {
      gH0(A, Ne2(B));
    }
  };
  mT6.insertTextBefore = function (A, B, Q) {
    let Z = A.children[A.children.indexOf(Q) - 1];
    if (Z && Z.type === "text") {
      Z.data += B;
    } else {
      uT6(A, Ne2(B), Q);
    }
  };
  mT6.adoptAttributes = function (A, B) {
    for (let Q = 0; Q < B.length; Q++) {
      let Z = B[Q].name;
      if (typeof A.attribs[Z] === "undefined") {
        A.attribs[Z] = B[Q].value;
        A["x-attribsNamespace"][Z] = B[Q].namespace;
        A["x-attribsPrefix"][Z] = B[Q].prefix;
      }
    }
  };
  mT6.getFirstChild = function (A) {
    return A.children[0];
  };
  mT6.getChildNodes = function (A) {
    return A.children;
  };
  mT6.getParentNode = function (A) {
    return A.parent;
  };
  mT6.getAttrList = function (A) {
    let B = [];
    for (let Q in A.attribs) {
      B.push({
        name: Q,
        value: A.attribs[Q],
        namespace: A["x-attribsNamespace"][Q],
        prefix: A["x-attribsPrefix"][Q]
      });
    }
    return B;
  };
  mT6.getTagName = function (A) {
    return A.name;
  };
  mT6.getNamespaceURI = function (A) {
    return A.namespace;
  };
  mT6.getTextNodeContent = function (A) {
    return A.data;
  };
  mT6.getCommentNodeContent = function (A) {
    return A.data;
  };
  mT6.getDocumentTypeNodeName = function (A) {
    return A["x-name"];
  };
  mT6.getDocumentTypeNodePublicId = function (A) {
    return A["x-publicId"];
  };
  mT6.getDocumentTypeNodeSystemId = function (A) {
    return A["x-systemId"];
  };
  mT6.isTextNode = function (A) {
    return A.type === "text";
  };
  mT6.isCommentNode = function (A) {
    return A.type === "comment";
  };
  mT6.isDocumentTypeNode = function (A) {
    return A.type === "directive" && A.name === "!doctype";
  };
  mT6.isElementNode = function (A) {
    return !!A.attribs;
  };
  mT6.setNodeSourceCodeLocation = function (A, B) {
    A.sourceCodeLocation = B;
  };
  mT6.getNodeSourceCodeLocation = function (A) {
    return A.sourceCodeLocation;
  };
  mT6.updateNodeSourceCodeLocation = function (A, B) {
    A.sourceCodeLocation = Object.assign(A.sourceCodeLocation, B);
  };
}