yM6 => {
  var {
    DOCUMENT_MODE: SM6
  } = Lx();
  yM6.createDocument = function () {
    return {
      nodeName: "#document",
      mode: SM6.NO_QUIRKS,
      childNodes: []
    };
  };
  yM6.createDocumentFragment = function () {
    return {
      nodeName: "#document-fragment",
      childNodes: []
    };
  };
  yM6.createElement = function (A, B, Q) {
    return {
      nodeName: A,
      tagName: A,
      attrs: Q,
      namespaceURI: B,
      childNodes: [],
      parentNode: null
    };
  };
  yM6.createCommentNode = function (A) {
    return {
      nodeName: "#comment",
      data: A,
      parentNode: null
    };
  };
  function ft2(A) {
    return {
      nodeName: "#text",
      value: A,
      parentNode: null
    };
  }
  var ht2 = yM6.appendChild = function (A, B) {
    A.childNodes.push(B);
    B.parentNode = A;
  };
  var jM6 = yM6.insertBefore = function (A, B, Q) {
    let Z = A.childNodes.indexOf(Q);
    A.childNodes.splice(Z, 0, B);
    B.parentNode = A;
  };
  yM6.setTemplateContent = function (A, B) {
    A.content = B;
  };
  yM6.getTemplateContent = function (A) {
    return A.content;
  };
  yM6.setDocumentType = function (A, B, Q, Z) {
    let G = null;
    for (let Y = 0; Y < A.childNodes.length; Y++) {
      if (A.childNodes[Y].nodeName === "#documentType") {
        G = A.childNodes[Y];
        break;
      }
    }
    if (G) {
      G.name = B;
      G.publicId = Q;
      G.systemId = Z;
    } else {
      ht2(A, {
        nodeName: "#documentType",
        name: B,
        publicId: Q,
        systemId: Z
      });
    }
  };
  yM6.setDocumentMode = function (A, B) {
    A.mode = B;
  };
  yM6.getDocumentMode = function (A) {
    return A.mode;
  };
  yM6.detachNode = function (A) {
    if (A.parentNode) {
      let B = A.parentNode.childNodes.indexOf(A);
      A.parentNode.childNodes.splice(B, 1);
      A.parentNode = null;
    }
  };
  yM6.insertText = function (A, B) {
    if (A.childNodes.length) {
      let Q = A.childNodes[A.childNodes.length - 1];
      if (Q.nodeName === "#text") {
        Q.value += B;
        return;
      }
    }
    ht2(A, ft2(B));
  };
  yM6.insertTextBefore = function (A, B, Q) {
    let Z = A.childNodes[A.childNodes.indexOf(Q) - 1];
    if (Z && Z.nodeName === "#text") {
      Z.value += B;
    } else {
      jM6(A, ft2(B), Q);
    }
  };
  yM6.adoptAttributes = function (A, B) {
    let Q = [];
    for (let Z = 0; Z < A.attrs.length; Z++) {
      Q.push(A.attrs[Z].name);
    }
    for (let Z = 0; Z < B.length; Z++) {
      if (Q.indexOf(B[Z].name) === -1) {
        A.attrs.push(B[Z]);
      }
    }
  };
  yM6.getFirstChild = function (A) {
    return A.childNodes[0];
  };
  yM6.getChildNodes = function (A) {
    return A.childNodes;
  };
  yM6.getParentNode = function (A) {
    return A.parentNode;
  };
  yM6.getAttrList = function (A) {
    return A.attrs;
  };
  yM6.getTagName = function (A) {
    return A.tagName;
  };
  yM6.getNamespaceURI = function (A) {
    return A.namespaceURI;
  };
  yM6.getTextNodeContent = function (A) {
    return A.value;
  };
  yM6.getCommentNodeContent = function (A) {
    return A.data;
  };
  yM6.getDocumentTypeNodeName = function (A) {
    return A.name;
  };
  yM6.getDocumentTypeNodePublicId = function (A) {
    return A.publicId;
  };
  yM6.getDocumentTypeNodeSystemId = function (A) {
    return A.systemId;
  };
  yM6.isTextNode = function (A) {
    return A.nodeName === "#text";
  };
  yM6.isCommentNode = function (A) {
    return A.nodeName === "#comment";
  };
  yM6.isDocumentTypeNode = function (A) {
    return A.nodeName === "#documentType";
  };
  yM6.isElementNode = function (A) {
    return !!A.tagName;
  };
  yM6.setNodeSourceCodeLocation = function (A, B) {
    A.sourceCodeLocation = B;
  };
  yM6.getNodeSourceCodeLocation = function (A) {
    return A.sourceCodeLocation;
  };
}