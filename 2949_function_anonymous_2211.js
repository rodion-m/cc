Rw5 => {
  var UR0 = CX();
  var xfB = c01();
  var Nw5 = zh1();
  var FD = vG();
  var vfB = DR0();
  var Lw5 = CR0();
  var qS = Rw5.elements = {};
  var xI1 = Object.create(null);
  Rw5.createElement = function (A, B, Q) {
    var Z = xI1[B] || Ow5;
    return new Z(A, B, Q);
  };
  function AB(A) {
    return Lw5(A, UQ, qS, xI1);
  }
  function bG(A) {
    return {
      get: function () {
        var B = this._getattr(A);
        if (B === null) {
          return "";
        }
        var Q = this.doc._resolve(B);
        if (Q === null) {
          return B;
        } else {
          return Q;
        }
      },
      set: function (B) {
        this._setattr(A, B);
      }
    };
  }
  function Dh1(A) {
    return {
      get: function () {
        var B = this._getattr(A);
        if (B === null) {
          return null;
        }
        if (B.toLowerCase() === "use-credentials") {
          return "use-credentials";
        }
        return "anonymous";
      },
      set: function (B) {
        if (B === null || B === undefined) {
          this.removeAttribute(A);
        } else {
          this._setattr(A, B);
        }
      }
    };
  }
  var p01 = {
    type: ["", "no-referrer", "no-referrer-when-downgrade", "same-origin", "origin", "strict-origin", "origin-when-cross-origin", "strict-origin-when-cross-origin", "unsafe-url"],
    missing: ""
  };
  var Mw5 = {
    A: true,
    LINK: true,
    BUTTON: true,
    INPUT: true,
    SELECT: true,
    TEXTAREA: true,
    COMMAND: true
  };
  function Bq(A, B, Q) {
    UQ.call(this, A, B, Q);
    this._form = null;
  }
  var UQ = Rw5.HTMLElement = AB({
    superclass: xfB,
    name: "HTMLElement",
    ctor: function A(B, Q, Z) {
      xfB.call(this, B, Q, FD.NAMESPACE.HTML, Z);
    },
    props: {
      dangerouslySetInnerHTML: {
        set: function (A) {
          this._innerHTML = A;
        }
      },
      innerHTML: {
        get: function () {
          return this.serialize();
        },
        set: function (A) {
          var B = this.ownerDocument.implementation.mozHTMLParser(this.ownerDocument._address, this);
          B.parse(A === null ? "" : String(A), true);
          var Q = this instanceof xI1.template ? this.content : this;
          while (Q.hasChildNodes()) {
            Q.removeChild(Q.firstChild);
          }
          Q.appendChild(B._asDocumentFragment());
        }
      },
      style: {
        get: function () {
          if (!this._style) {
            this._style = new Nw5(this);
          }
          return this._style;
        },
        set: function (A) {
          if (A === null || A === undefined) {
            A = "";
          }
          this._setattr("style", String(A));
        }
      },
      blur: {
        value: function () {}
      },
      focus: {
        value: function () {}
      },
      forceSpellCheck: {
        value: function () {}
      },
      click: {
        value: function () {
          if (this._click_in_progress) {
            return;
          }
          this._click_in_progress = true;
          try {
            if (this._pre_click_activation_steps) {
              this._pre_click_activation_steps();
            }
            var A = this.ownerDocument.createEvent("MouseEvent");
            A.initMouseEvent("click", true, true, this.ownerDocument.defaultView, 1, 0, 0, 0, 0, false, false, false, false, 0, null);
            var B = this.dispatchEvent(A);
            if (B) {
              if (this._post_click_activation_steps) {
                this._post_click_activation_steps(A);
              }
            } else if (this._cancelled_activation_steps) {
              this._cancelled_activation_steps();
            }
          } finally {
            this._click_in_progress = false;
          }
        }
      },
      submit: {
        value: FD.nyi
      }
    },
    attributes: {
      title: String,
      lang: String,
      dir: {
        type: ["ltr", "rtl", "auto"],
        missing: ""
      },
      draggable: {
        type: ["true", "false"],
        treatNullAsEmptyString: true
      },
      spellcheck: {
        type: ["true", "false"],
        missing: ""
      },
      enterKeyHint: {
        type: ["enter", "done", "go", "next", "previous", "search", "send"],
        missing: ""
      },
      autoCapitalize: {
        type: ["off", "on", "none", "sentences", "words", "characters"],
        missing: ""
      },
      autoFocus: Boolean,
      accessKey: String,
      nonce: String,
      hidden: Boolean,
      translate: {
        type: ["no", "yes"],
        missing: ""
      },
      tabIndex: {
        type: "long",
        default: function () {
          if (this.tagName in Mw5 || this.contentEditable) {
            return 0;
          } else {
            return -1;
          }
        }
      }
    },
    events: ["abort", "canplay", "canplaythrough", "change", "click", "contextmenu", "cuechange", "dblclick", "drag", "dragend", "dragenter", "dragleave", "dragover", "dragstart", "drop", "durationchange", "emptied", "ended", "input", "invalid", "keydown", "keypress", "keyup", "loadeddata", "loadedmetadata", "loadstart", "mousedown", "mousemove", "mouseout", "mouseover", "mouseup", "mousewheel", "pause", "play", "playing", "progress", "ratechange", "readystatechange", "reset", "seeked", "seeking", "select", "show", "stalled", "submit", "suspend", "timeupdate", "volumechange", "waiting", "blur", "error", "focus", "load", "scroll"]
  });
  var Ow5 = AB({
    name: "HTMLUnknownElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    }
  });
  var Qq = {
    form: {
      get: function () {
        return this._form;
      }
    }
  };
  AB({
    tag: "a",
    name: "HTMLAnchorElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    props: {
      _post_click_activation_steps: {
        value: function (A) {
          if (this.href) {
            this.ownerDocument.defaultView.location = this.href;
          }
        }
      }
    },
    attributes: {
      href: bG,
      ping: String,
      download: String,
      target: String,
      rel: String,
      media: String,
      hreflang: String,
      type: String,
      referrerPolicy: p01,
      coords: String,
      charset: String,
      name: String,
      rev: String,
      shape: String
    }
  });
  vfB._inherit(xI1.a.prototype);
  AB({
    tag: "area",
    name: "HTMLAreaElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      alt: String,
      target: String,
      download: String,
      rel: String,
      media: String,
      href: bG,
      hreflang: String,
      type: String,
      shape: String,
      coords: String,
      ping: String,
      referrerPolicy: p01,
      noHref: Boolean
    }
  });
  vfB._inherit(xI1.area.prototype);
  AB({
    tag: "br",
    name: "HTMLBRElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      clear: String
    }
  });
  AB({
    tag: "base",
    name: "HTMLBaseElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      target: String
    }
  });
  AB({
    tag: "body",
    name: "HTMLBodyElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    events: ["afterprint", "beforeprint", "beforeunload", "blur", "error", "focus", "hashchange", "load", "message", "offline", "online", "pagehide", "pageshow", "popstate", "resize", "scroll", "storage", "unload"],
    attributes: {
      text: {
        type: String,
        treatNullAsEmptyString: true
      },
      link: {
        type: String,
        treatNullAsEmptyString: true
      },
      vLink: {
        type: String,
        treatNullAsEmptyString: true
      },
      aLink: {
        type: String,
        treatNullAsEmptyString: true
      },
      bgColor: {
        type: String,
        treatNullAsEmptyString: true
      },
      background: String
    }
  });
  AB({
    tag: "button",
    name: "HTMLButtonElement",
    ctor: function A(B, Q, Z) {
      Bq.call(this, B, Q, Z);
    },
    props: Qq,
    attributes: {
      name: String,
      value: String,
      disabled: Boolean,
      autofocus: Boolean,
      type: {
        type: ["submit", "reset", "button", "menu"],
        missing: "submit"
      },
      formTarget: String,
      formAction: bG,
      formNoValidate: Boolean,
      formMethod: {
        type: ["get", "post", "dialog"],
        invalid: "get",
        missing: ""
      },
      formEnctype: {
        type: ["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"],
        invalid: "application/x-www-form-urlencoded",
        missing: ""
      }
    }
  });
  AB({
    tag: "dl",
    name: "HTMLDListElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      compact: Boolean
    }
  });
  AB({
    tag: "data",
    name: "HTMLDataElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      value: String
    }
  });
  AB({
    tag: "datalist",
    name: "HTMLDataListElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    }
  });
  AB({
    tag: "details",
    name: "HTMLDetailsElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      open: Boolean
    }
  });
  AB({
    tag: "div",
    name: "HTMLDivElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      align: String
    }
  });
  AB({
    tag: "embed",
    name: "HTMLEmbedElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      src: bG,
      type: String,
      width: String,
      height: String,
      align: String,
      name: String
    }
  });
  AB({
    tag: "fieldset",
    name: "HTMLFieldSetElement",
    ctor: function A(B, Q, Z) {
      Bq.call(this, B, Q, Z);
    },
    props: Qq,
    attributes: {
      disabled: Boolean,
      name: String
    }
  });
  AB({
    tag: "form",
    name: "HTMLFormElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      action: String,
      autocomplete: {
        type: ["on", "off"],
        missing: "on"
      },
      name: String,
      acceptCharset: {
        name: "accept-charset"
      },
      target: String,
      noValidate: Boolean,
      method: {
        type: ["get", "post", "dialog"],
        invalid: "get",
        missing: "get"
      },
      enctype: {
        type: ["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"],
        invalid: "application/x-www-form-urlencoded",
        missing: "application/x-www-form-urlencoded"
      },
      encoding: {
        name: "enctype",
        type: ["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"],
        invalid: "application/x-www-form-urlencoded",
        missing: "application/x-www-form-urlencoded"
      }
    }
  });
  AB({
    tag: "hr",
    name: "HTMLHRElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      align: String,
      color: String,
      noShade: Boolean,
      size: String,
      width: String
    }
  });
  AB({
    tag: "head",
    name: "HTMLHeadElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    }
  });
  AB({
    tags: ["h1", "h2", "h3", "h4", "h5", "h6"],
    name: "HTMLHeadingElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      align: String
    }
  });
  AB({
    tag: "html",
    name: "HTMLHtmlElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      xmlns: bG,
      version: String
    }
  });
  AB({
    tag: "iframe",
    name: "HTMLIFrameElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      src: bG,
      srcdoc: String,
      name: String,
      width: String,
      height: String,
      seamless: Boolean,
      allow: Boolean,
      allowFullscreen: Boolean,
      allowUserMedia: Boolean,
      allowPaymentRequest: Boolean,
      referrerPolicy: p01,
      loading: {
        type: ["eager", "lazy"],
        treatNullAsEmptyString: true
      },
      align: String,
      scrolling: String,
      frameBorder: String,
      longDesc: bG,
      marginHeight: {
        type: String,
        treatNullAsEmptyString: true
      },
      marginWidth: {
        type: String,
        treatNullAsEmptyString: true
      }
    }
  });
  AB({
    tag: "img",
    name: "HTMLImageElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      alt: String,
      src: bG,
      srcset: String,
      crossOrigin: Dh1,
      useMap: String,
      isMap: Boolean,
      sizes: String,
      height: {
        type: "unsigned long",
        default: 0
      },
      width: {
        type: "unsigned long",
        default: 0
      },
      referrerPolicy: p01,
      loading: {
        type: ["eager", "lazy"],
        missing: ""
      },
      name: String,
      lowsrc: bG,
      align: String,
      hspace: {
        type: "unsigned long",
        default: 0
      },
      vspace: {
        type: "unsigned long",
        default: 0
      },
      longDesc: bG,
      border: {
        type: String,
        treatNullAsEmptyString: true
      }
    }
  });
  AB({
    tag: "input",
    name: "HTMLInputElement",
    ctor: function A(B, Q, Z) {
      Bq.call(this, B, Q, Z);
    },
    props: {
      form: Qq.form,
      _post_click_activation_steps: {
        value: function (A) {
          if (this.type === "checkbox") {
            this.checked = !this.checked;
          } else if (this.type === "radio") {
            var B = this.form.getElementsByName(this.name);
            for (var Q = B.length - 1; Q >= 0; Q--) {
              var Z = B[Q];
              Z.checked = Z === this;
            }
          }
        }
      }
    },
    attributes: {
      name: String,
      disabled: Boolean,
      autofocus: Boolean,
      accept: String,
      alt: String,
      max: String,
      min: String,
      pattern: String,
      placeholder: String,
      step: String,
      dirName: String,
      defaultValue: {
        name: "value"
      },
      multiple: Boolean,
      required: Boolean,
      readOnly: Boolean,
      checked: Boolean,
      value: String,
      src: bG,
      defaultChecked: {
        name: "checked",
        type: Boolean
      },
      size: {
        type: "unsigned long",
        default: 20,
        min: 1,
        setmin: 1
      },
      width: {
        type: "unsigned long",
        min: 0,
        setmin: 0,
        default: 0
      },
      height: {
        type: "unsigned long",
        min: 0,
        setmin: 0,
        default: 0
      },
      minLength: {
        type: "unsigned long",
        min: 0,
        setmin: 0,
        default: -1
      },
      maxLength: {
        type: "unsigned long",
        min: 0,
        setmin: 0,
        default: -1
      },
      autocomplete: String,
      type: {
        type: ["text", "hidden", "search", "tel", "url", "email", "password", "datetime", "date", "month", "week", "time", "datetime-local", "number", "range", "color", "checkbox", "radio", "file", "submit", "image", "reset", "button"],
        missing: "text"
      },
      formTarget: String,
      formNoValidate: Boolean,
      formMethod: {
        type: ["get", "post"],
        invalid: "get",
        missing: ""
      },
      formEnctype: {
        type: ["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"],
        invalid: "application/x-www-form-urlencoded",
        missing: ""
      },
      inputMode: {
        type: ["verbatim", "latin", "latin-name", "latin-prose", "full-width-latin", "kana", "kana-name", "katakana", "numeric", "tel", "email", "url"],
        missing: ""
      },
      align: String,
      useMap: String
    }
  });
  AB({
    tag: "keygen",
    name: "HTMLKeygenElement",
    ctor: function A(B, Q, Z) {
      Bq.call(this, B, Q, Z);
    },
    props: Qq,
    attributes: {
      name: String,
      disabled: Boolean,
      autofocus: Boolean,
      challenge: String,
      keytype: {
        type: ["rsa"],
        missing: ""
      }
    }
  });
  AB({
    tag: "li",
    name: "HTMLLIElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      value: {
        type: "long",
        default: 0
      },
      type: String
    }
  });
  AB({
    tag: "label",
    name: "HTMLLabelElement",
    ctor: function A(B, Q, Z) {
      Bq.call(this, B, Q, Z);
    },
    props: Qq,
    attributes: {
      htmlFor: {
        name: "for",
        type: String
      }
    }
  });
  AB({
    tag: "legend",
    name: "HTMLLegendElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      align: String
    }
  });
  AB({
    tag: "link",
    name: "HTMLLinkElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      href: bG,
      rel: String,
      media: String,
      hreflang: String,
      type: String,
      crossOrigin: Dh1,
      nonce: String,
      integrity: String,
      referrerPolicy: p01,
      imageSizes: String,
      imageSrcset: String,
      charset: String,
      rev: String,
      target: String
    }
  });
  AB({
    tag: "map",
    name: "HTMLMapElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      name: String
    }
  });
  AB({
    tag: "menu",
    name: "HTMLMenuElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      type: {
        type: ["context", "popup", "toolbar"],
        missing: "toolbar"
      },
      label: String,
      compact: Boolean
    }
  });
  AB({
    tag: "meta",
    name: "HTMLMetaElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      name: String,
      content: String,
      httpEquiv: {
        name: "http-equiv",
        type: String
      },
      scheme: String
    }
  });
  AB({
    tag: "meter",
    name: "HTMLMeterElement",
    ctor: function A(B, Q, Z) {
      Bq.call(this, B, Q, Z);
    },
    props: Qq
  });
  AB({
    tags: ["ins", "del"],
    name: "HTMLModElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      cite: bG,
      dateTime: String
    }
  });
  AB({
    tag: "ol",
    name: "HTMLOListElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    props: {
      _numitems: {
        get: function () {
          var A = 0;
          this.childNodes.forEach(function (B) {
            if (B.nodeType === UR0.ELEMENT_NODE && B.tagName === "LI") {
              A++;
            }
          });
          return A;
        }
      }
    },
    attributes: {
      type: String,
      reversed: Boolean,
      start: {
        type: "long",
        default: function () {
          if (this.reversed) {
            return this._numitems;
          } else {
            return 1;
          }
        }
      },
      compact: Boolean
    }
  });
  AB({
    tag: "object",
    name: "HTMLObjectElement",
    ctor: function A(B, Q, Z) {
      Bq.call(this, B, Q, Z);
    },
    props: Qq,
    attributes: {
      data: bG,
      type: String,
      name: String,
      useMap: String,
      typeMustMatch: Boolean,
      width: String,
      height: String,
      align: String,
      archive: String,
      code: String,
      declare: Boolean,
      hspace: {
        type: "unsigned long",
        default: 0
      },
      standby: String,
      vspace: {
        type: "unsigned long",
        default: 0
      },
      codeBase: bG,
      codeType: String,
      border: {
        type: String,
        treatNullAsEmptyString: true
      }
    }
  });
  AB({
    tag: "optgroup",
    name: "HTMLOptGroupElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      disabled: Boolean,
      label: String
    }
  });
  AB({
    tag: "option",
    name: "HTMLOptionElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    props: {
      form: {
        get: function () {
          var A = this.parentNode;
          while (A && A.nodeType === UR0.ELEMENT_NODE) {
            if (A.localName === "select") {
              return A.form;
            }
            A = A.parentNode;
          }
        }
      },
      value: {
        get: function () {
          return this._getattr("value") || this.text;
        },
        set: function (A) {
          this._setattr("value", A);
        }
      },
      text: {
        get: function () {
          return this.textContent.replace(/[ \t\n\f\r]+/g, " ").trim();
        },
        set: function (A) {
          this.textContent = A;
        }
      }
    },
    attributes: {
      disabled: Boolean,
      defaultSelected: {
        name: "selected",
        type: Boolean
      },
      label: String
    }
  });
  AB({
    tag: "output",
    name: "HTMLOutputElement",
    ctor: function A(B, Q, Z) {
      Bq.call(this, B, Q, Z);
    },
    props: Qq,
    attributes: {
      name: String
    }
  });
  AB({
    tag: "p",
    name: "HTMLParagraphElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      align: String
    }
  });
  AB({
    tag: "param",
    name: "HTMLParamElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      name: String,
      value: String,
      type: String,
      valueType: String
    }
  });
  AB({
    tags: ["pre", "listing", "xmp"],
    name: "HTMLPreElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      width: {
        type: "long",
        default: 0
      }
    }
  });
  AB({
    tag: "progress",
    name: "HTMLProgressElement",
    ctor: function A(B, Q, Z) {
      Bq.call(this, B, Q, Z);
    },
    props: Qq,
    attributes: {
      max: {
        type: Number,
        float: true,
        default: 1,
        min: 0
      }
    }
  });
  AB({
    tags: ["q", "blockquote"],
    name: "HTMLQuoteElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      cite: bG
    }
  });
  AB({
    tag: "script",
    name: "HTMLScriptElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    props: {
      text: {
        get: function () {
          var A = "";
          for (var B = 0, Q = this.childNodes.length; B < Q; B++) {
            var Z = this.childNodes[B];
            if (Z.nodeType === UR0.TEXT_NODE) {
              A += Z._data;
            }
          }
          return A;
        },
        set: function (A) {
          this.removeChildren();
          if (A !== null && A !== "") {
            this.appendChild(this.ownerDocument.createTextNode(A));
          }
        }
      }
    },
    attributes: {
      src: bG,
      type: String,
      charset: String,
      referrerPolicy: p01,
      defer: Boolean,
      async: Boolean,
      nomodule: Boolean,
      crossOrigin: Dh1,
      nonce: String,
      integrity: String
    }
  });
  AB({
    tag: "select",
    name: "HTMLSelectElement",
    ctor: function A(B, Q, Z) {
      Bq.call(this, B, Q, Z);
    },
    props: {
      form: Qq.form,
      options: {
        get: function () {
          return this.getElementsByTagName("option");
        }
      }
    },
    attributes: {
      autocomplete: String,
      name: String,
      disabled: Boolean,
      autofocus: Boolean,
      multiple: Boolean,
      required: Boolean,
      size: {
        type: "unsigned long",
        default: 0
      }
    }
  });
  AB({
    tag: "span",
    name: "HTMLSpanElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    }
  });
  AB({
    tag: "style",
    name: "HTMLStyleElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      media: String,
      type: String,
      scoped: Boolean
    }
  });
  AB({
    tag: "caption",
    name: "HTMLTableCaptionElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      align: String
    }
  });
  AB({
    name: "HTMLTableCellElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      colSpan: {
        type: "unsigned long",
        default: 1
      },
      rowSpan: {
        type: "unsigned long",
        default: 1
      },
      scope: {
        type: ["row", "col", "rowgroup", "colgroup"],
        missing: ""
      },
      abbr: String,
      align: String,
      axis: String,
      height: String,
      width: String,
      ch: {
        name: "char",
        type: String
      },
      chOff: {
        name: "charoff",
        type: String
      },
      noWrap: Boolean,
      vAlign: String,
      bgColor: {
        type: String,
        treatNullAsEmptyString: true
      }
    }
  });
  AB({
    tags: ["col", "colgroup"],
    name: "HTMLTableColElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      span: {
        type: "limited unsigned long with fallback",
        default: 1,
        min: 1
      },
      align: String,
      ch: {
        name: "char",
        type: String
      },
      chOff: {
        name: "charoff",
        type: String
      },
      vAlign: String,
      width: String
    }
  });
  AB({
    tag: "table",
    name: "HTMLTableElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    props: {
      rows: {
        get: function () {
          return this.getElementsByTagName("tr");
        }
      }
    },
    attributes: {
      align: String,
      border: String,
      frame: String,
      rules: String,
      summary: String,
      width: String,
      bgColor: {
        type: String,
        treatNullAsEmptyString: true
      },
      cellPadding: {
        type: String,
        treatNullAsEmptyString: true
      },
      cellSpacing: {
        type: String,
        treatNullAsEmptyString: true
      }
    }
  });
  AB({
    tag: "template",
    name: "HTMLTemplateElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
      this._contentFragment = B._templateDoc.createDocumentFragment();
    },
    props: {
      content: {
        get: function () {
          return this._contentFragment;
        }
      },
      serialize: {
        value: function () {
          return this.content.serialize();
        }
      }
    }
  });
  AB({
    tag: "tr",
    name: "HTMLTableRowElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    props: {
      cells: {
        get: function () {
          return this.querySelectorAll("td,th");
        }
      }
    },
    attributes: {
      align: String,
      ch: {
        name: "char",
        type: String
      },
      chOff: {
        name: "charoff",
        type: String
      },
      vAlign: String,
      bgColor: {
        type: String,
        treatNullAsEmptyString: true
      }
    }
  });
  AB({
    tags: ["thead", "tfoot", "tbody"],
    name: "HTMLTableSectionElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    props: {
      rows: {
        get: function () {
          return this.getElementsByTagName("tr");
        }
      }
    },
    attributes: {
      align: String,
      ch: {
        name: "char",
        type: String
      },
      chOff: {
        name: "charoff",
        type: String
      },
      vAlign: String
    }
  });
  AB({
    tag: "textarea",
    name: "HTMLTextAreaElement",
    ctor: function A(B, Q, Z) {
      Bq.call(this, B, Q, Z);
    },
    props: {
      form: Qq.form,
      type: {
        get: function () {
          return "textarea";
        }
      },
      defaultValue: {
        get: function () {
          return this.textContent;
        },
        set: function (A) {
          this.textContent = A;
        }
      },
      value: {
        get: function () {
          return this.defaultValue;
        },
        set: function (A) {
          this.defaultValue = A;
        }
      },
      textLength: {
        get: function () {
          return this.value.length;
        }
      }
    },
    attributes: {
      autocomplete: String,
      name: String,
      disabled: Boolean,
      autofocus: Boolean,
      placeholder: String,
      wrap: String,
      dirName: String,
      required: Boolean,
      readOnly: Boolean,
      rows: {
        type: "limited unsigned long with fallback",
        default: 2
      },
      cols: {
        type: "limited unsigned long with fallback",
        default: 20
      },
      maxLength: {
        type: "unsigned long",
        min: 0,
        setmin: 0,
        default: -1
      },
      minLength: {
        type: "unsigned long",
        min: 0,
        setmin: 0,
        default: -1
      },
      inputMode: {
        type: ["verbatim", "latin", "latin-name", "latin-prose", "full-width-latin", "kana", "kana-name", "katakana", "numeric", "tel", "email", "url"],
        missing: ""
      }
    }
  });
  AB({
    tag: "time",
    name: "HTMLTimeElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      dateTime: String,
      pubDate: Boolean
    }
  });
  AB({
    tag: "title",
    name: "HTMLTitleElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    props: {
      text: {
        get: function () {
          return this.textContent;
        }
      }
    }
  });
  AB({
    tag: "ul",
    name: "HTMLUListElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      type: String,
      compact: Boolean
    }
  });
  AB({
    name: "HTMLMediaElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      src: bG,
      crossOrigin: Dh1,
      preload: {
        type: ["metadata", "none", "auto", {
          value: "",
          alias: "auto"
        }],
        missing: "auto"
      },
      loop: Boolean,
      autoplay: Boolean,
      mediaGroup: String,
      controls: Boolean,
      defaultMuted: {
        name: "muted",
        type: Boolean
      }
    }
  });
  AB({
    name: "HTMLAudioElement",
    tag: "audio",
    superclass: qS.HTMLMediaElement,
    ctor: function A(B, Q, Z) {
      qS.HTMLMediaElement.call(this, B, Q, Z);
    }
  });
  AB({
    name: "HTMLVideoElement",
    tag: "video",
    superclass: qS.HTMLMediaElement,
    ctor: function A(B, Q, Z) {
      qS.HTMLMediaElement.call(this, B, Q, Z);
    },
    attributes: {
      poster: bG,
      width: {
        type: "unsigned long",
        min: 0,
        default: 0
      },
      height: {
        type: "unsigned long",
        min: 0,
        default: 0
      }
    }
  });
  AB({
    tag: "td",
    name: "HTMLTableDataCellElement",
    superclass: qS.HTMLTableCellElement,
    ctor: function A(B, Q, Z) {
      qS.HTMLTableCellElement.call(this, B, Q, Z);
    }
  });
  AB({
    tag: "th",
    name: "HTMLTableHeaderCellElement",
    superclass: qS.HTMLTableCellElement,
    ctor: function A(B, Q, Z) {
      qS.HTMLTableCellElement.call(this, B, Q, Z);
    }
  });
  AB({
    tag: "frameset",
    name: "HTMLFrameSetElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    }
  });
  AB({
    tag: "frame",
    name: "HTMLFrameElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    }
  });
  AB({
    tag: "canvas",
    name: "HTMLCanvasElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    props: {
      getContext: {
        value: FD.nyi
      },
      probablySupportsContext: {
        value: FD.nyi
      },
      setContext: {
        value: FD.nyi
      },
      transferControlToProxy: {
        value: FD.nyi
      },
      toDataURL: {
        value: FD.nyi
      },
      toBlob: {
        value: FD.nyi
      }
    },
    attributes: {
      width: {
        type: "unsigned long",
        default: 300
      },
      height: {
        type: "unsigned long",
        default: 150
      }
    }
  });
  AB({
    tag: "dialog",
    name: "HTMLDialogElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    props: {
      show: {
        value: FD.nyi
      },
      showModal: {
        value: FD.nyi
      },
      close: {
        value: FD.nyi
      }
    },
    attributes: {
      open: Boolean,
      returnValue: String
    }
  });
  AB({
    tag: "menuitem",
    name: "HTMLMenuItemElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    props: {
      _label: {
        get: function () {
          var A = this._getattr("label");
          if (A !== null && A !== "") {
            return A;
          }
          A = this.textContent;
          return A.replace(/[ \t\n\f\r]+/g, " ").trim();
        }
      },
      label: {
        get: function () {
          var A = this._getattr("label");
          if (A !== null) {
            return A;
          }
          return this._label;
        },
        set: function (A) {
          this._setattr("label", A);
        }
      }
    },
    attributes: {
      type: {
        type: ["command", "checkbox", "radio"],
        missing: "command"
      },
      icon: bG,
      disabled: Boolean,
      checked: Boolean,
      radiogroup: String,
      default: Boolean
    }
  });
  AB({
    tag: "source",
    name: "HTMLSourceElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      srcset: String,
      sizes: String,
      media: String,
      src: bG,
      type: String,
      width: String,
      height: String
    }
  });
  AB({
    tag: "track",
    name: "HTMLTrackElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      src: bG,
      srclang: String,
      label: String,
      default: Boolean,
      kind: {
        type: ["subtitles", "captions", "descriptions", "chapters", "metadata"],
        missing: "subtitles",
        invalid: "metadata"
      }
    },
    props: {
      NONE: {
        get: function () {
          return 0;
        }
      },
      LOADING: {
        get: function () {
          return 1;
        }
      },
      LOADED: {
        get: function () {
          return 2;
        }
      },
      ERROR: {
        get: function () {
          return 3;
        }
      },
      readyState: {
        get: FD.nyi
      },
      track: {
        get: FD.nyi
      }
    }
  });
  AB({
    tag: "font",
    name: "HTMLFontElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      color: {
        type: String,
        treatNullAsEmptyString: true
      },
      face: {
        type: String
      },
      size: {
        type: String
      }
    }
  });
  AB({
    tag: "dir",
    name: "HTMLDirectoryElement",
    ctor: function A(B, Q, Z) {
      UQ.call(this, B, Q, Z);
    },
    attributes: {
      compact: Boolean
    }
  });
  AB({
    tags: ["abbr", "address", "article", "aside", "b", "bdi", "bdo", "cite", "content", "code", "dd", "dfn", "dt", "em", "figcaption", "figure", "footer", "header", "hgroup", "i", "kbd", "main", "mark", "nav", "noscript", "rb", "rp", "rt", "rtc", "ruby", "s", "samp", "section", "small", "strong", "sub", "summary", "sup", "u", "var", "wbr", "acronym", "basefont", "big", "center", "nobr", "noembed", "noframes", "plaintext", "strike", "tt"]
  });
}