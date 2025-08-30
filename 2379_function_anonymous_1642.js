xT6 => {
  var {
    DOCUMENT_MODE: Xe
  } = hH0();
  var Ue2 = ["+//silmaril//dtd html pro v0r11 19970101//", "-//as//dtd html 3.0 aswedit + extensions//", "-//advasoft ltd//dtd html 3.0 aswedit + extensions//", "-//ietf//dtd html 2.0 level 1//", "-//ietf//dtd html 2.0 level 2//", "-//ietf//dtd html 2.0 strict level 1//", "-//ietf//dtd html 2.0 strict level 2//", "-//ietf//dtd html 2.0 strict//", "-//ietf//dtd html 2.0//", "-//ietf//dtd html 2.1e//", "-//ietf//dtd html 3.0//", "-//ietf//dtd html 3.2 final//", "-//ietf//dtd html 3.2//", "-//ietf//dtd html 3//", "-//ietf//dtd html level 0//", "-//ietf//dtd html level 1//", "-//ietf//dtd html level 2//", "-//ietf//dtd html level 3//", "-//ietf//dtd html strict level 0//", "-//ietf//dtd html strict level 1//", "-//ietf//dtd html strict level 2//", "-//ietf//dtd html strict level 3//", "-//ietf//dtd html strict//", "-//ietf//dtd html//", "-//metrius//dtd metrius presentational//", "-//microsoft//dtd internet explorer 2.0 html strict//", "-//microsoft//dtd internet explorer 2.0 html//", "-//microsoft//dtd internet explorer 2.0 tables//", "-//microsoft//dtd internet explorer 3.0 html strict//", "-//microsoft//dtd internet explorer 3.0 html//", "-//microsoft//dtd internet explorer 3.0 tables//", "-//netscape comm. corp.//dtd html//", "-//netscape comm. corp.//dtd strict html//", "-//o'reilly and associates//dtd html 2.0//", "-//o'reilly and associates//dtd html extended 1.0//", "-//o'reilly and associates//dtd html extended relaxed 1.0//", "-//sq//dtd html 2.0 hotmetal + extensions//", "-//softquad software//dtd hotmetal pro 6.0::19990601::extensions to html 4.0//", "-//softquad//dtd hotmetal pro 4.0::19971010::extensions to html 4.0//", "-//spyglass//dtd html 2.0 extended//", "-//sun microsystems corp.//dtd hotjava html//", "-//sun microsystems corp.//dtd hotjava strict html//", "-//w3c//dtd html 3 1995-03-24//", "-//w3c//dtd html 3.2 draft//", "-//w3c//dtd html 3.2 final//", "-//w3c//dtd html 3.2//", "-//w3c//dtd html 3.2s draft//", "-//w3c//dtd html 4.0 frameset//", "-//w3c//dtd html 4.0 transitional//", "-//w3c//dtd html experimental 19960712//", "-//w3c//dtd html experimental 970421//", "-//w3c//dtd w3 html//", "-//w3o//dtd w3 html 3.0//", "-//webtechs//dtd mozilla html 2.0//", "-//webtechs//dtd mozilla html//"];
  var yT6 = Ue2.concat(["-//w3c//dtd html 4.01 frameset//", "-//w3c//dtd html 4.01 transitional//"]);
  var kT6 = ["-//w3o//dtd w3 html strict 3.0//en//", "-/w3c/dtd html 4.0 transitional/en", "html"];
  var Ee2 = ["-//w3c//dtd xhtml 1.0 frameset//", "-//w3c//dtd xhtml 1.0 transitional//"];
  var _T6 = Ee2.concat(["-//w3c//dtd html 4.01 frameset//", "-//w3c//dtd html 4.01 transitional//"]);
  function De2(A) {
    let B = A.indexOf("\"") !== -1 ? "'" : "\"";
    return B + A + B;
  }
  function Ce2(A, B) {
    for (let Q = 0; Q < B.length; Q++) {
      if (A.indexOf(B[Q]) === 0) {
        return true;
      }
    }
    return false;
  }
  xT6.isConforming = function (A) {
    return A.name === "html" && A.publicId === null && (A.systemId === null || A.systemId === "about:legacy-compat");
  };
  xT6.getDocumentMode = function (A) {
    if (A.name !== "html") {
      return Xe.QUIRKS;
    }
    let B = A.systemId;
    if (B && B.toLowerCase() === "http://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd") {
      return Xe.QUIRKS;
    }
    let Q = A.publicId;
    if (Q !== null) {
      Q = Q.toLowerCase();
      if (kT6.indexOf(Q) > -1) {
        return Xe.QUIRKS;
      }
      let Z = B === null ? yT6 : Ue2;
      if (Ce2(Q, Z)) {
        return Xe.QUIRKS;
      }
      Z = B === null ? Ee2 : _T6;
      if (Ce2(Q, Z)) {
        return Xe.LIMITED_QUIRKS;
      }
    }
    return Xe.NO_QUIRKS;
  };
  xT6.serializeContent = function (A, B, Q) {
    let Z = "!DOCTYPE ";
    if (A) {
      Z += A;
    }
    if (B) {
      Z += " PUBLIC " + De2(B);
    } else if (Q) {
      Z += " SYSTEM";
    }
    if (Q !== null) {
      Z += " " + De2(Q);
    }
    return Z;
  };
}