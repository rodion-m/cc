tVB => {
  Object.defineProperty(tVB, "__esModule", {
    value: true
  });
  tVB.envDetector = undefined;
  var m15 = F9();
  var d15 = lP();
  var rVB = g7();
  class oVB {
    _MAX_LENGTH = 255;
    _COMMA_SEPARATOR = ",";
    _LABEL_KEY_VALUE_SPLITTER = "=";
    _ERROR_MESSAGE_INVALID_CHARS = "should be a ASCII string with a length greater than 0 and not exceed " + this._MAX_LENGTH + " characters.";
    _ERROR_MESSAGE_INVALID_VALUE = "should be a ASCII string with a length not exceed " + this._MAX_LENGTH + " characters.";
    detect(A) {
      let B = {};
      let Q = rVB.getStringFromEnv("OTEL_RESOURCE_ATTRIBUTES");
      let Z = rVB.getStringFromEnv("OTEL_SERVICE_NAME");
      if (Q) {
        try {
          let G = this._parseResourceAttributes(Q);
          Object.assign(B, G);
        } catch (G) {
          m15.diag.debug(`EnvDetector failed: ${G.message}`);
        }
      }
      if (Z) {
        B[d15.SEMRESATTRS_SERVICE_NAME] = Z;
      }
      return {
        attributes: B
      };
    }
    _parseResourceAttributes(A) {
      if (!A) {
        return {};
      }
      let B = {};
      let Q = A.split(this._COMMA_SEPARATOR, -1);
      for (let Z of Q) {
        let G = Z.split(this._LABEL_KEY_VALUE_SPLITTER, -1);
        if (G.length !== 2) {
          continue;
        }
        let [Y, I] = G;
        Y = Y.trim();
        I = I.trim().split(/^"|"$/).join("");
        if (!this._isValidAndNotEmpty(Y)) {
          throw new Error(`Attribute key ${this._ERROR_MESSAGE_INVALID_CHARS}`);
        }
        if (!this._isValid(I)) {
          throw new Error(`Attribute value ${this._ERROR_MESSAGE_INVALID_VALUE}`);
        }
        B[Y] = decodeURIComponent(I);
      }
      return B;
    }
    _isValid(A) {
      return A.length <= this._MAX_LENGTH && this._isBaggageOctetString(A);
    }
    _isBaggageOctetString(A) {
      for (let B = 0; B < A.length; B++) {
        let Q = A.charCodeAt(B);
        if (Q < 33 || Q === 44 || Q === 59 || Q === 92 || Q > 126) {
          return false;
        }
      }
      return true;
    }
    _isValidAndNotEmpty(A) {
      return A.length > 0 && this._isValid(A);
    }
  }
  tVB.envDetector = new oVB();
}