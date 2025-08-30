kw5 => {
  var bfB = c01();
  var Pw5 = CR0();
  var Sw5 = vG();
  var jw5 = zh1();
  var yw5 = kw5.elements = {};
  var ffB = Object.create(null);
  kw5.createElement = function (A, B, Q) {
    var Z = ffB[B] || $R0;
    return new Z(A, B, Q);
  };
  function ER0(A) {
    return Pw5(A, $R0, yw5, ffB);
  }
  var $R0 = ER0({
    superclass: bfB,
    name: "SVGElement",
    ctor: function A(B, Q, Z) {
      bfB.call(this, B, Q, Sw5.NAMESPACE.SVG, Z);
    },
    props: {
      style: {
        get: function () {
          if (!this._style) {
            this._style = new jw5(this);
          }
          return this._style;
        }
      }
    }
  });
  ER0({
    name: "SVGSVGElement",
    ctor: function A(B, Q, Z) {
      $R0.call(this, B, Q, Z);
    },
    tag: "svg",
    props: {
      createSVGRect: {
        value: function () {
          return kw5.createElement(this.ownerDocument, "rect", null);
        }
      }
    }
  });
  ER0({
    tags: ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "linearGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"]
  });
}