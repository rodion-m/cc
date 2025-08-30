(df8, Aj2) => {
  var TW0 = X1("node:path");
  var i1 = dL();
  var co = I71();
  var rS2 = new Map([["heic", "heif"], ["heif", "heif"], ["avif", "avif"], ["jpeg", "jpeg"], ["jpg", "jpeg"], ["jpe", "jpeg"], ["tile", "tile"], ["dz", "tile"], ["png", "png"], ["raw", "raw"], ["tiff", "tiff"], ["tif", "tiff"], ["webp", "webp"], ["gif", "gif"], ["jp2", "jp2"], ["jpx", "jp2"], ["j2k", "jp2"], ["j2c", "jp2"], ["jxl", "jxl"]]);
  var b26 = /\.(jp[2x]|j2[kc])$/i;
  var oS2 = () => new Error("JP2 output requires libvips with support for OpenJPEG");
  var tS2 = A => 1 << 31 - Math.clz32(Math.ceil(Math.log2(A)));
  function f26(A, B) {
    let Q;
    if (!i1.string(A)) {
      Q = new Error("Missing output file path");
    } else if (i1.string(this.options.input.file) && TW0.resolve(this.options.input.file) === TW0.resolve(A)) {
      Q = new Error("Cannot use same file for input and output");
    } else if (b26.test(TW0.extname(A)) && !this.constructor.format.jp2k.output.file) {
      Q = oS2();
    }
    if (Q) {
      if (i1.fn(B)) {
        B(Q);
      } else {
        return Promise.reject(Q);
      }
    } else {
      this.options.fileOut = A;
      let Z = Error();
      return this._pipeline(B, Z);
    }
    return this;
  }
  function h26(A, B) {
    if (i1.object(A)) {
      this._setBooleanOption("resolveWithObject", A.resolveWithObject);
    } else if (this.options.resolveWithObject) {
      this.options.resolveWithObject = false;
    }
    this.options.fileOut = "";
    let Q = Error();
    return this._pipeline(i1.fn(A) ? A : B, Q);
  }
  function g26() {
    this.options.keepMetadata |= 1;
    return this;
  }
  function u26(A) {
    if (i1.object(A)) {
      for (let [B, Q] of Object.entries(A)) {
        if (i1.object(Q)) {
          for (let [Z, G] of Object.entries(Q)) {
            if (i1.string(G)) {
              this.options.withExif[`exif-${B.toLowerCase()}-${Z}`] = G;
            } else {
              throw i1.invalidParameterError(`${B}.${Z}`, "string", G);
            }
          }
        } else {
          throw i1.invalidParameterError(B, "object", Q);
        }
      }
    } else {
      throw i1.invalidParameterError("exif", "object", A);
    }
    this.options.withExifMerge = false;
    return this.keepExif();
  }
  function m26(A) {
    this.withExif(A);
    this.options.withExifMerge = true;
    return this;
  }
  function d26() {
    this.options.keepMetadata |= 8;
    return this;
  }
  function c26(A, B) {
    if (i1.string(A)) {
      this.options.withIccProfile = A;
    } else {
      throw i1.invalidParameterError("icc", "string", A);
    }
    this.keepIccProfile();
    if (i1.object(B)) {
      if (i1.defined(B.attach)) {
        if (i1.bool(B.attach)) {
          if (!B.attach) {
            this.options.keepMetadata &= -9;
          }
        } else {
          throw i1.invalidParameterError("attach", "boolean", B.attach);
        }
      }
    }
    return this;
  }
  function l26() {
    this.options.keepMetadata = 31;
    return this;
  }
  function p26(A) {
    this.keepMetadata();
    this.withIccProfile("srgb");
    if (i1.object(A)) {
      if (i1.defined(A.orientation)) {
        if (i1.integer(A.orientation) && i1.inRange(A.orientation, 1, 8)) {
          this.options.withMetadataOrientation = A.orientation;
        } else {
          throw i1.invalidParameterError("orientation", "integer between 1 and 8", A.orientation);
        }
      }
      if (i1.defined(A.density)) {
        if (i1.number(A.density) && A.density > 0) {
          this.options.withMetadataDensity = A.density;
        } else {
          throw i1.invalidParameterError("density", "positive number", A.density);
        }
      }
      if (i1.defined(A.icc)) {
        this.withIccProfile(A.icc);
      }
      if (i1.defined(A.exif)) {
        this.withExifMerge(A.exif);
      }
    }
    return this;
  }
  function i26(A, B) {
    let Q = rS2.get((i1.object(A) && i1.string(A.id) ? A.id : A).toLowerCase());
    if (!Q) {
      throw i1.invalidParameterError("format", `one of: ${[...rS2.keys()].join(", ")}`, A);
    }
    return this[Q](B);
  }
  function n26(A) {
    if (i1.object(A)) {
      if (i1.defined(A.quality)) {
        if (i1.integer(A.quality) && i1.inRange(A.quality, 1, 100)) {
          this.options.jpegQuality = A.quality;
        } else {
          throw i1.invalidParameterError("quality", "integer between 1 and 100", A.quality);
        }
      }
      if (i1.defined(A.progressive)) {
        this._setBooleanOption("jpegProgressive", A.progressive);
      }
      if (i1.defined(A.chromaSubsampling)) {
        if (i1.string(A.chromaSubsampling) && i1.inArray(A.chromaSubsampling, ["4:2:0", "4:4:4"])) {
          this.options.jpegChromaSubsampling = A.chromaSubsampling;
        } else {
          throw i1.invalidParameterError("chromaSubsampling", "one of: 4:2:0, 4:4:4", A.chromaSubsampling);
        }
      }
      let B = i1.bool(A.optimizeCoding) ? A.optimizeCoding : A.optimiseCoding;
      if (i1.defined(B)) {
        this._setBooleanOption("jpegOptimiseCoding", B);
      }
      if (i1.defined(A.mozjpeg)) {
        if (i1.bool(A.mozjpeg)) {
          if (A.mozjpeg) {
            this.options.jpegTrellisQuantisation = true;
            this.options.jpegOvershootDeringing = true;
            this.options.jpegOptimiseScans = true;
            this.options.jpegProgressive = true;
            this.options.jpegQuantisationTable = 3;
          }
        } else {
          throw i1.invalidParameterError("mozjpeg", "boolean", A.mozjpeg);
        }
      }
      let Q = i1.bool(A.trellisQuantization) ? A.trellisQuantization : A.trellisQuantisation;
      if (i1.defined(Q)) {
        this._setBooleanOption("jpegTrellisQuantisation", Q);
      }
      if (i1.defined(A.overshootDeringing)) {
        this._setBooleanOption("jpegOvershootDeringing", A.overshootDeringing);
      }
      let Z = i1.bool(A.optimizeScans) ? A.optimizeScans : A.optimiseScans;
      if (i1.defined(Z)) {
        this._setBooleanOption("jpegOptimiseScans", Z);
        if (Z) {
          this.options.jpegProgressive = true;
        }
      }
      let G = i1.number(A.quantizationTable) ? A.quantizationTable : A.quantisationTable;
      if (i1.defined(G)) {
        if (i1.integer(G) && i1.inRange(G, 0, 8)) {
          this.options.jpegQuantisationTable = G;
        } else {
          throw i1.invalidParameterError("quantisationTable", "integer between 0 and 8", G);
        }
      }
    }
    return this._updateFormatOut("jpeg", A);
  }
  function a26(A) {
    if (i1.object(A)) {
      if (i1.defined(A.progressive)) {
        this._setBooleanOption("pngProgressive", A.progressive);
      }
      if (i1.defined(A.compressionLevel)) {
        if (i1.integer(A.compressionLevel) && i1.inRange(A.compressionLevel, 0, 9)) {
          this.options.pngCompressionLevel = A.compressionLevel;
        } else {
          throw i1.invalidParameterError("compressionLevel", "integer between 0 and 9", A.compressionLevel);
        }
      }
      if (i1.defined(A.adaptiveFiltering)) {
        this._setBooleanOption("pngAdaptiveFiltering", A.adaptiveFiltering);
      }
      let B = A.colours || A.colors;
      if (i1.defined(B)) {
        if (i1.integer(B) && i1.inRange(B, 2, 256)) {
          this.options.pngBitdepth = tS2(B);
        } else {
          throw i1.invalidParameterError("colours", "integer between 2 and 256", B);
        }
      }
      if (i1.defined(A.palette)) {
        this._setBooleanOption("pngPalette", A.palette);
      } else if ([A.quality, A.effort, A.colours, A.colors, A.dither].some(i1.defined)) {
        this._setBooleanOption("pngPalette", true);
      }
      if (this.options.pngPalette) {
        if (i1.defined(A.quality)) {
          if (i1.integer(A.quality) && i1.inRange(A.quality, 0, 100)) {
            this.options.pngQuality = A.quality;
          } else {
            throw i1.invalidParameterError("quality", "integer between 0 and 100", A.quality);
          }
        }
        if (i1.defined(A.effort)) {
          if (i1.integer(A.effort) && i1.inRange(A.effort, 1, 10)) {
            this.options.pngEffort = A.effort;
          } else {
            throw i1.invalidParameterError("effort", "integer between 1 and 10", A.effort);
          }
        }
        if (i1.defined(A.dither)) {
          if (i1.number(A.dither) && i1.inRange(A.dither, 0, 1)) {
            this.options.pngDither = A.dither;
          } else {
            throw i1.invalidParameterError("dither", "number between 0.0 and 1.0", A.dither);
          }
        }
      }
    }
    return this._updateFormatOut("png", A);
  }
  function s26(A) {
    if (i1.object(A)) {
      if (i1.defined(A.quality)) {
        if (i1.integer(A.quality) && i1.inRange(A.quality, 1, 100)) {
          this.options.webpQuality = A.quality;
        } else {
          throw i1.invalidParameterError("quality", "integer between 1 and 100", A.quality);
        }
      }
      if (i1.defined(A.alphaQuality)) {
        if (i1.integer(A.alphaQuality) && i1.inRange(A.alphaQuality, 0, 100)) {
          this.options.webpAlphaQuality = A.alphaQuality;
        } else {
          throw i1.invalidParameterError("alphaQuality", "integer between 0 and 100", A.alphaQuality);
        }
      }
      if (i1.defined(A.lossless)) {
        this._setBooleanOption("webpLossless", A.lossless);
      }
      if (i1.defined(A.nearLossless)) {
        this._setBooleanOption("webpNearLossless", A.nearLossless);
      }
      if (i1.defined(A.smartSubsample)) {
        this._setBooleanOption("webpSmartSubsample", A.smartSubsample);
      }
      if (i1.defined(A.preset)) {
        if (i1.string(A.preset) && i1.inArray(A.preset, ["default", "photo", "picture", "drawing", "icon", "text"])) {
          this.options.webpPreset = A.preset;
        } else {
          throw i1.invalidParameterError("preset", "one of: default, photo, picture, drawing, icon, text", A.preset);
        }
      }
      if (i1.defined(A.effort)) {
        if (i1.integer(A.effort) && i1.inRange(A.effort, 0, 6)) {
          this.options.webpEffort = A.effort;
        } else {
          throw i1.invalidParameterError("effort", "integer between 0 and 6", A.effort);
        }
      }
      if (i1.defined(A.minSize)) {
        this._setBooleanOption("webpMinSize", A.minSize);
      }
      if (i1.defined(A.mixed)) {
        this._setBooleanOption("webpMixed", A.mixed);
      }
    }
    eS2(A, this.options);
    return this._updateFormatOut("webp", A);
  }
  function r26(A) {
    if (i1.object(A)) {
      if (i1.defined(A.reuse)) {
        this._setBooleanOption("gifReuse", A.reuse);
      }
      if (i1.defined(A.progressive)) {
        this._setBooleanOption("gifProgressive", A.progressive);
      }
      let B = A.colours || A.colors;
      if (i1.defined(B)) {
        if (i1.integer(B) && i1.inRange(B, 2, 256)) {
          this.options.gifBitdepth = tS2(B);
        } else {
          throw i1.invalidParameterError("colours", "integer between 2 and 256", B);
        }
      }
      if (i1.defined(A.effort)) {
        if (i1.number(A.effort) && i1.inRange(A.effort, 1, 10)) {
          this.options.gifEffort = A.effort;
        } else {
          throw i1.invalidParameterError("effort", "integer between 1 and 10", A.effort);
        }
      }
      if (i1.defined(A.dither)) {
        if (i1.number(A.dither) && i1.inRange(A.dither, 0, 1)) {
          this.options.gifDither = A.dither;
        } else {
          throw i1.invalidParameterError("dither", "number between 0.0 and 1.0", A.dither);
        }
      }
      if (i1.defined(A.interFrameMaxError)) {
        if (i1.number(A.interFrameMaxError) && i1.inRange(A.interFrameMaxError, 0, 32)) {
          this.options.gifInterFrameMaxError = A.interFrameMaxError;
        } else {
          throw i1.invalidParameterError("interFrameMaxError", "number between 0.0 and 32.0", A.interFrameMaxError);
        }
      }
      if (i1.defined(A.interPaletteMaxError)) {
        if (i1.number(A.interPaletteMaxError) && i1.inRange(A.interPaletteMaxError, 0, 256)) {
          this.options.gifInterPaletteMaxError = A.interPaletteMaxError;
        } else {
          throw i1.invalidParameterError("interPaletteMaxError", "number between 0.0 and 256.0", A.interPaletteMaxError);
        }
      }
    }
    eS2(A, this.options);
    return this._updateFormatOut("gif", A);
  }
  function o26(A) {
    if (!this.constructor.format.jp2k.output.buffer) {
      throw oS2();
    }
    if (i1.object(A)) {
      if (i1.defined(A.quality)) {
        if (i1.integer(A.quality) && i1.inRange(A.quality, 1, 100)) {
          this.options.jp2Quality = A.quality;
        } else {
          throw i1.invalidParameterError("quality", "integer between 1 and 100", A.quality);
        }
      }
      if (i1.defined(A.lossless)) {
        if (i1.bool(A.lossless)) {
          this.options.jp2Lossless = A.lossless;
        } else {
          throw i1.invalidParameterError("lossless", "boolean", A.lossless);
        }
      }
      if (i1.defined(A.tileWidth)) {
        if (i1.integer(A.tileWidth) && i1.inRange(A.tileWidth, 1, 32768)) {
          this.options.jp2TileWidth = A.tileWidth;
        } else {
          throw i1.invalidParameterError("tileWidth", "integer between 1 and 32768", A.tileWidth);
        }
      }
      if (i1.defined(A.tileHeight)) {
        if (i1.integer(A.tileHeight) && i1.inRange(A.tileHeight, 1, 32768)) {
          this.options.jp2TileHeight = A.tileHeight;
        } else {
          throw i1.invalidParameterError("tileHeight", "integer between 1 and 32768", A.tileHeight);
        }
      }
      if (i1.defined(A.chromaSubsampling)) {
        if (i1.string(A.chromaSubsampling) && i1.inArray(A.chromaSubsampling, ["4:2:0", "4:4:4"])) {
          this.options.jp2ChromaSubsampling = A.chromaSubsampling;
        } else {
          throw i1.invalidParameterError("chromaSubsampling", "one of: 4:2:0, 4:4:4", A.chromaSubsampling);
        }
      }
    }
    return this._updateFormatOut("jp2", A);
  }
  function eS2(A, B) {
    if (i1.object(A) && i1.defined(A.loop)) {
      if (i1.integer(A.loop) && i1.inRange(A.loop, 0, 65535)) {
        B.loop = A.loop;
      } else {
        throw i1.invalidParameterError("loop", "integer between 0 and 65535", A.loop);
      }
    }
    if (i1.object(A) && i1.defined(A.delay)) {
      if (i1.integer(A.delay) && i1.inRange(A.delay, 0, 65535)) {
        B.delay = [A.delay];
      } else if (Array.isArray(A.delay) && A.delay.every(i1.integer) && A.delay.every(Q => i1.inRange(Q, 0, 65535))) {
        B.delay = A.delay;
      } else {
        throw i1.invalidParameterError("delay", "integer or an array of integers between 0 and 65535", A.delay);
      }
    }
  }
  function t26(A) {
    if (i1.object(A)) {
      if (i1.defined(A.quality)) {
        if (i1.integer(A.quality) && i1.inRange(A.quality, 1, 100)) {
          this.options.tiffQuality = A.quality;
        } else {
          throw i1.invalidParameterError("quality", "integer between 1 and 100", A.quality);
        }
      }
      if (i1.defined(A.bitdepth)) {
        if (i1.integer(A.bitdepth) && i1.inArray(A.bitdepth, [1, 2, 4, 8])) {
          this.options.tiffBitdepth = A.bitdepth;
        } else {
          throw i1.invalidParameterError("bitdepth", "1, 2, 4 or 8", A.bitdepth);
        }
      }
      if (i1.defined(A.tile)) {
        this._setBooleanOption("tiffTile", A.tile);
      }
      if (i1.defined(A.tileWidth)) {
        if (i1.integer(A.tileWidth) && A.tileWidth > 0) {
          this.options.tiffTileWidth = A.tileWidth;
        } else {
          throw i1.invalidParameterError("tileWidth", "integer greater than zero", A.tileWidth);
        }
      }
      if (i1.defined(A.tileHeight)) {
        if (i1.integer(A.tileHeight) && A.tileHeight > 0) {
          this.options.tiffTileHeight = A.tileHeight;
        } else {
          throw i1.invalidParameterError("tileHeight", "integer greater than zero", A.tileHeight);
        }
      }
      if (i1.defined(A.miniswhite)) {
        this._setBooleanOption("tiffMiniswhite", A.miniswhite);
      }
      if (i1.defined(A.pyramid)) {
        this._setBooleanOption("tiffPyramid", A.pyramid);
      }
      if (i1.defined(A.xres)) {
        if (i1.number(A.xres) && A.xres > 0) {
          this.options.tiffXres = A.xres;
        } else {
          throw i1.invalidParameterError("xres", "number greater than zero", A.xres);
        }
      }
      if (i1.defined(A.yres)) {
        if (i1.number(A.yres) && A.yres > 0) {
          this.options.tiffYres = A.yres;
        } else {
          throw i1.invalidParameterError("yres", "number greater than zero", A.yres);
        }
      }
      if (i1.defined(A.compression)) {
        if (i1.string(A.compression) && i1.inArray(A.compression, ["none", "jpeg", "deflate", "packbits", "ccittfax4", "lzw", "webp", "zstd", "jp2k"])) {
          this.options.tiffCompression = A.compression;
        } else {
          throw i1.invalidParameterError("compression", "one of: none, jpeg, deflate, packbits, ccittfax4, lzw, webp, zstd, jp2k", A.compression);
        }
      }
      if (i1.defined(A.predictor)) {
        if (i1.string(A.predictor) && i1.inArray(A.predictor, ["none", "horizontal", "float"])) {
          this.options.tiffPredictor = A.predictor;
        } else {
          throw i1.invalidParameterError("predictor", "one of: none, horizontal, float", A.predictor);
        }
      }
      if (i1.defined(A.resolutionUnit)) {
        if (i1.string(A.resolutionUnit) && i1.inArray(A.resolutionUnit, ["inch", "cm"])) {
          this.options.tiffResolutionUnit = A.resolutionUnit;
        } else {
          throw i1.invalidParameterError("resolutionUnit", "one of: inch, cm", A.resolutionUnit);
        }
      }
    }
    return this._updateFormatOut("tiff", A);
  }
  function e26(A) {
    return this.heif({
      ...A,
      compression: "av1"
    });
  }
  function AB6(A) {
    if (i1.object(A)) {
      if (i1.string(A.compression) && i1.inArray(A.compression, ["av1", "hevc"])) {
        this.options.heifCompression = A.compression;
      } else {
        throw i1.invalidParameterError("compression", "one of: av1, hevc", A.compression);
      }
      if (i1.defined(A.quality)) {
        if (i1.integer(A.quality) && i1.inRange(A.quality, 1, 100)) {
          this.options.heifQuality = A.quality;
        } else {
          throw i1.invalidParameterError("quality", "integer between 1 and 100", A.quality);
        }
      }
      if (i1.defined(A.lossless)) {
        if (i1.bool(A.lossless)) {
          this.options.heifLossless = A.lossless;
        } else {
          throw i1.invalidParameterError("lossless", "boolean", A.lossless);
        }
      }
      if (i1.defined(A.effort)) {
        if (i1.integer(A.effort) && i1.inRange(A.effort, 0, 9)) {
          this.options.heifEffort = A.effort;
        } else {
          throw i1.invalidParameterError("effort", "integer between 0 and 9", A.effort);
        }
      }
      if (i1.defined(A.chromaSubsampling)) {
        if (i1.string(A.chromaSubsampling) && i1.inArray(A.chromaSubsampling, ["4:2:0", "4:4:4"])) {
          this.options.heifChromaSubsampling = A.chromaSubsampling;
        } else {
          throw i1.invalidParameterError("chromaSubsampling", "one of: 4:2:0, 4:4:4", A.chromaSubsampling);
        }
      }
      if (i1.defined(A.bitdepth)) {
        if (i1.integer(A.bitdepth) && i1.inArray(A.bitdepth, [8, 10, 12])) {
          if (A.bitdepth !== 8 && this.constructor.versions.heif) {
            throw i1.invalidParameterError("bitdepth when using prebuilt binaries", 8, A.bitdepth);
          }
          this.options.heifBitdepth = A.bitdepth;
        } else {
          throw i1.invalidParameterError("bitdepth", "8, 10 or 12", A.bitdepth);
        }
      }
    } else {
      throw i1.invalidParameterError("options", "Object", A);
    }
    return this._updateFormatOut("heif", A);
  }
  function BB6(A) {
    if (i1.object(A)) {
      if (i1.defined(A.quality)) {
        if (i1.integer(A.quality) && i1.inRange(A.quality, 1, 100)) {
          this.options.jxlDistance = A.quality >= 30 ? 0.1 + (100 - A.quality) * 0.09 : A.quality * 0.017666666666666667 * A.quality - A.quality * 1.15 + 25;
        } else {
          throw i1.invalidParameterError("quality", "integer between 1 and 100", A.quality);
        }
      } else if (i1.defined(A.distance)) {
        if (i1.number(A.distance) && i1.inRange(A.distance, 0, 15)) {
          this.options.jxlDistance = A.distance;
        } else {
          throw i1.invalidParameterError("distance", "number between 0.0 and 15.0", A.distance);
        }
      }
      if (i1.defined(A.decodingTier)) {
        if (i1.integer(A.decodingTier) && i1.inRange(A.decodingTier, 0, 4)) {
          this.options.jxlDecodingTier = A.decodingTier;
        } else {
          throw i1.invalidParameterError("decodingTier", "integer between 0 and 4", A.decodingTier);
        }
      }
      if (i1.defined(A.lossless)) {
        if (i1.bool(A.lossless)) {
          this.options.jxlLossless = A.lossless;
        } else {
          throw i1.invalidParameterError("lossless", "boolean", A.lossless);
        }
      }
      if (i1.defined(A.effort)) {
        if (i1.integer(A.effort) && i1.inRange(A.effort, 3, 9)) {
          this.options.jxlEffort = A.effort;
        } else {
          throw i1.invalidParameterError("effort", "integer between 3 and 9", A.effort);
        }
      }
    }
    return this._updateFormatOut("jxl", A);
  }
  function QB6(A) {
    if (i1.object(A)) {
      if (i1.defined(A.depth)) {
        if (i1.string(A.depth) && i1.inArray(A.depth, ["char", "uchar", "short", "ushort", "int", "uint", "float", "complex", "double", "dpcomplex"])) {
          this.options.rawDepth = A.depth;
        } else {
          throw i1.invalidParameterError("depth", "one of: char, uchar, short, ushort, int, uint, float, complex, double, dpcomplex", A.depth);
        }
      }
    }
    return this._updateFormatOut("raw");
  }
  function ZB6(A) {
    if (i1.object(A)) {
      if (i1.defined(A.size)) {
        if (i1.integer(A.size) && i1.inRange(A.size, 1, 8192)) {
          this.options.tileSize = A.size;
        } else {
          throw i1.invalidParameterError("size", "integer between 1 and 8192", A.size);
        }
      }
      if (i1.defined(A.overlap)) {
        if (i1.integer(A.overlap) && i1.inRange(A.overlap, 0, 8192)) {
          if (A.overlap > this.options.tileSize) {
            throw i1.invalidParameterError("overlap", `<= size (${this.options.tileSize})`, A.overlap);
          }
          this.options.tileOverlap = A.overlap;
        } else {
          throw i1.invalidParameterError("overlap", "integer between 0 and 8192", A.overlap);
        }
      }
      if (i1.defined(A.container)) {
        if (i1.string(A.container) && i1.inArray(A.container, ["fs", "zip"])) {
          this.options.tileContainer = A.container;
        } else {
          throw i1.invalidParameterError("container", "one of: fs, zip", A.container);
        }
      }
      if (i1.defined(A.layout)) {
        if (i1.string(A.layout) && i1.inArray(A.layout, ["dz", "google", "iiif", "iiif3", "zoomify"])) {
          this.options.tileLayout = A.layout;
        } else {
          throw i1.invalidParameterError("layout", "one of: dz, google, iiif, iiif3, zoomify", A.layout);
        }
      }
      if (i1.defined(A.angle)) {
        if (i1.integer(A.angle) && !(A.angle % 90)) {
          this.options.tileAngle = A.angle;
        } else {
          throw i1.invalidParameterError("angle", "positive/negative multiple of 90", A.angle);
        }
      }
      this._setBackgroundColourOption("tileBackground", A.background);
      if (i1.defined(A.depth)) {
        if (i1.string(A.depth) && i1.inArray(A.depth, ["onepixel", "onetile", "one"])) {
          this.options.tileDepth = A.depth;
        } else {
          throw i1.invalidParameterError("depth", "one of: onepixel, onetile, one", A.depth);
        }
      }
      if (i1.defined(A.skipBlanks)) {
        if (i1.integer(A.skipBlanks) && i1.inRange(A.skipBlanks, -1, 65535)) {
          this.options.tileSkipBlanks = A.skipBlanks;
        } else {
          throw i1.invalidParameterError("skipBlanks", "integer between -1 and 255/65535", A.skipBlanks);
        }
      } else if (i1.defined(A.layout) && A.layout === "google") {
        this.options.tileSkipBlanks = 5;
      }
      let B = i1.bool(A.center) ? A.center : A.centre;
      if (i1.defined(B)) {
        this._setBooleanOption("tileCentre", B);
      }
      if (i1.defined(A.id)) {
        if (i1.string(A.id)) {
          this.options.tileId = A.id;
        } else {
          throw i1.invalidParameterError("id", "string", A.id);
        }
      }
      if (i1.defined(A.basename)) {
        if (i1.string(A.basename)) {
          this.options.tileBasename = A.basename;
        } else {
          throw i1.invalidParameterError("basename", "string", A.basename);
        }
      }
    }
    if (i1.inArray(this.options.formatOut, ["jpeg", "png", "webp"])) {
      this.options.tileFormat = this.options.formatOut;
    } else if (this.options.formatOut !== "input") {
      throw i1.invalidParameterError("format", "one of: jpeg, png, webp", this.options.formatOut);
    }
    return this._updateFormatOut("dz");
  }
  function GB6(A) {
    if (!i1.plainObject(A)) {
      throw i1.invalidParameterError("options", "object", A);
    }
    if (i1.integer(A.seconds) && i1.inRange(A.seconds, 0, 3600)) {
      this.options.timeoutSeconds = A.seconds;
    } else {
      throw i1.invalidParameterError("seconds", "integer between 0 and 3600", A.seconds);
    }
    return this;
  }
  function YB6(A, B) {
    if (!i1.object(B) || B.force !== false) {
      this.options.formatOut = A;
    }
    return this;
  }
  function IB6(A, B) {
    if (i1.bool(B)) {
      this.options[A] = B;
    } else {
      throw i1.invalidParameterError(A, "boolean", B);
    }
  }
  function WB6() {
    if (!this.options.streamOut) {
      this.options.streamOut = true;
      let A = Error();
      this._pipeline(undefined, A);
    }
  }
  function JB6(A, B) {
    if (typeof A === "function") {
      if (this._isStreamInput()) {
        this.on("finish", () => {
          this._flattenBufferIn();
          co.pipeline(this.options, (Q, Z, G) => {
            if (Q) {
              A(i1.nativeError(Q, B));
            } else {
              A(null, Z, G);
            }
          });
        });
      } else {
        co.pipeline(this.options, (Q, Z, G) => {
          if (Q) {
            A(i1.nativeError(Q, B));
          } else {
            A(null, Z, G);
          }
        });
      }
      return this;
    } else if (this.options.streamOut) {
      if (this._isStreamInput()) {
        this.once("finish", () => {
          this._flattenBufferIn();
          co.pipeline(this.options, (Q, Z, G) => {
            if (Q) {
              this.emit("error", i1.nativeError(Q, B));
            } else {
              this.emit("info", G);
              this.push(Z);
            }
            this.push(null);
            this.on("end", () => this.emit("close"));
          });
        });
        if (this.streamInFinished) {
          this.emit("finish");
        }
      } else {
        co.pipeline(this.options, (Q, Z, G) => {
          if (Q) {
            this.emit("error", i1.nativeError(Q, B));
          } else {
            this.emit("info", G);
            this.push(Z);
          }
          this.push(null);
          this.on("end", () => this.emit("close"));
        });
      }
      return this;
    } else if (this._isStreamInput()) {
      return new Promise((Q, Z) => {
        this.once("finish", () => {
          this._flattenBufferIn();
          co.pipeline(this.options, (G, Y, I) => {
            if (G) {
              Z(i1.nativeError(G, B));
            } else if (this.options.resolveWithObject) {
              Q({
                data: Y,
                info: I
              });
            } else {
              Q(Y);
            }
          });
        });
      });
    } else {
      return new Promise((Q, Z) => {
        co.pipeline(this.options, (G, Y, I) => {
          if (G) {
            Z(i1.nativeError(G, B));
          } else if (this.options.resolveWithObject) {
            Q({
              data: Y,
              info: I
            });
          } else {
            Q(Y);
          }
        });
      });
    }
  }
  Aj2.exports = function (A) {
    Object.assign(A.prototype, {
      toFile: f26,
      toBuffer: h26,
      keepExif: g26,
      withExif: u26,
      withExifMerge: m26,
      keepIccProfile: d26,
      withIccProfile: c26,
      keepMetadata: l26,
      withMetadata: p26,
      toFormat: i26,
      jpeg: n26,
      jp2: o26,
      png: a26,
      webp: s26,
      tiff: t26,
      avif: e26,
      heif: AB6,
      jxl: BB6,
      gif: r26,
      raw: QB6,
      tile: ZB6,
      timeout: GB6,
      _updateFormatOut: YB6,
      _setBooleanOption: IB6,
      _read: WB6,
      _pipeline: JB6
    });
  };
}