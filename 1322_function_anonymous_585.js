(n68, P7A) => {
  function _49(A) {
    if (!A) {
      return null;
    }
    if (typeof A === "string") {
      return A;
    }
    return A.source;
  }
  function x49(A) {
    return Vr1("(?=", A, ")");
  }
  function Bz1(A) {
    return Vr1("(", A, ")?");
  }
  function Vr1(...A) {
    return A.map(Q => _49(Q)).join("");
  }
  function v49(A) {
    let B = A.COMMENT("//", "$", {
      contains: [{
        begin: /\\\n/
      }]
    });
    let Q = "decltype\\(auto\\)";
    let Z = "[a-zA-Z_]\\w*::";
    let G = "<[^<>]+>";
    let Y = "(decltype\\(auto\\)|" + Bz1("[a-zA-Z_]\\w*::") + "[a-zA-Z_]\\w*" + Bz1("<[^<>]+>") + ")";
    let I = {
      className: "keyword",
      begin: "\\b[a-z\\d_]*_t\\b"
    };
    let W = "\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4,8}|[0-7]{3}|\\S)";
    let J = {
      className: "string",
      variants: [{
        begin: "(u8?|U|L)?\"",
        end: "\"",
        illegal: "\\n",
        contains: [A.BACKSLASH_ESCAPE]
      }, {
        begin: "(u8?|U|L)?'(\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4,8}|[0-7]{3}|\\S)|.)",
        end: "'",
        illegal: "."
      }, A.END_SAME_AS_BEGIN({
        begin: /(?:u8?|U|L)?R"([^()\\ ]{0,16})\(/,
        end: /\)([^()\\ ]{0,16})"/
      })]
    };
    let X = {
      className: "number",
      variants: [{
        begin: "\\b(0b[01']+)"
      }, {
        begin: "(-?)\\b([\\d']+(\\.[\\d']*)?|\\.[\\d']+)((ll|LL|l|L)(u|U)?|(u|U)(ll|LL|l|L)?|f|F|b|B)"
      }, {
        begin: "(-?)(\\b0[xX][a-fA-F0-9']+|(\\b[\\d']+(\\.[\\d']*)?|\\.[\\d']+)([eE][-+]?[\\d']+)?)"
      }],
      relevance: 0
    };
    let F = {
      className: "meta",
      begin: /#\s*[a-z]+\b/,
      end: /$/,
      keywords: {
        "meta-keyword": "if else elif endif define undef warning error line pragma _Pragma ifdef ifndef include"
      },
      contains: [{
        begin: /\\\n/,
        relevance: 0
      }, A.inherit(J, {
        className: "meta-string"
      }), {
        className: "meta-string",
        begin: /<.*?>/
      }, B, A.C_BLOCK_COMMENT_MODE]
    };
    let V = {
      className: "title",
      begin: Bz1("[a-zA-Z_]\\w*::") + A.IDENT_RE,
      relevance: 0
    };
    let K = Bz1("[a-zA-Z_]\\w*::") + A.IDENT_RE + "\\s*\\(";
    let z = {
      keyword: "int float while private char char8_t char16_t char32_t catch import module export virtual operator sizeof dynamic_cast|10 typedef const_cast|10 const for static_cast|10 union namespace unsigned long volatile static protected bool template mutable if public friend do goto auto void enum else break extern using asm case typeid wchar_t short reinterpret_cast|10 default double register explicit signed typename try this switch continue inline delete alignas alignof constexpr consteval constinit decltype concept co_await co_return co_yield requires noexcept static_assert thread_local restrict final override atomic_bool atomic_char atomic_schar atomic_uchar atomic_short atomic_ushort atomic_int atomic_uint atomic_long atomic_ulong atomic_llong atomic_ullong new throw return and and_eq bitand bitor compl not not_eq or or_eq xor xor_eq",
      built_in: "_Bool _Complex _Imaginary",
      _relevance_hints: ["asin", "atan2", "atan", "calloc", "ceil", "cosh", "cos", "exit", "exp", "fabs", "floor", "fmod", "fprintf", "fputs", "free", "frexp", "auto_ptr", "deque", "list", "queue", "stack", "vector", "map", "set", "pair", "bitset", "multiset", "multimap", "unordered_set", "fscanf", "future", "isalnum", "isalpha", "iscntrl", "isdigit", "isgraph", "islower", "isprint", "ispunct", "isspace", "isupper", "isxdigit", "tolower", "toupper", "labs", "ldexp", "log10", "log", "malloc", "realloc", "memchr", "memcmp", "memcpy", "memset", "modf", "pow", "printf", "putchar", "puts", "scanf", "sinh", "sin", "snprintf", "sprintf", "sqrt", "sscanf", "strcat", "strchr", "strcmp", "strcpy", "strcspn", "strlen", "strncat", "strncmp", "strncpy", "strpbrk", "strrchr", "strspn", "strstr", "tanh", "tan", "unordered_map", "unordered_multiset", "unordered_multimap", "priority_queue", "make_pair", "array", "shared_ptr", "abort", "terminate", "abs", "acos", "vfprintf", "vprintf", "vsprintf", "endl", "initializer_list", "unique_ptr", "complex", "imaginary", "std", "string", "wstring", "cin", "cout", "cerr", "clog", "stdin", "stdout", "stderr", "stringstream", "istringstream", "ostringstream"],
      literal: "true false nullptr NULL"
    };
    let D = {
      className: "function.dispatch",
      relevance: 0,
      keywords: z,
      begin: Vr1(/\b/, /(?!decltype)/, /(?!if)/, /(?!for)/, /(?!while)/, A.IDENT_RE, x49(/\s*\(/))
    };
    let C = [D, F, I, B, A.C_BLOCK_COMMENT_MODE, X, J];
    let w = {
      variants: [{
        begin: /=/,
        end: /;/
      }, {
        begin: /\(/,
        end: /\)/
      }, {
        beginKeywords: "new throw return else",
        end: /;/
      }],
      keywords: z,
      contains: C.concat([{
        begin: /\(/,
        end: /\)/,
        keywords: z,
        contains: C.concat(["self"]),
        relevance: 0
      }]),
      relevance: 0
    };
    let L = {
      className: "function",
      begin: "(" + Y + "[\\*&\\s]+)+" + K,
      returnBegin: true,
      end: /[{;=]/,
      excludeEnd: true,
      keywords: z,
      illegal: /[^\w\s\*&:<>.]/,
      contains: [{
        begin: "decltype\\(auto\\)",
        keywords: z,
        relevance: 0
      }, {
        begin: K,
        returnBegin: true,
        contains: [V],
        relevance: 0
      }, {
        begin: /::/,
        relevance: 0
      }, {
        begin: /:/,
        endsWithParent: true,
        contains: [J, X]
      }, {
        className: "params",
        begin: /\(/,
        end: /\)/,
        keywords: z,
        relevance: 0,
        contains: [B, A.C_BLOCK_COMMENT_MODE, J, X, I, {
          begin: /\(/,
          end: /\)/,
          keywords: z,
          relevance: 0,
          contains: ["self", B, A.C_BLOCK_COMMENT_MODE, J, X, I]
        }]
      }, I, B, A.C_BLOCK_COMMENT_MODE, F]
    };
    return {
      name: "C++",
      aliases: ["cc", "c++", "h++", "hpp", "hh", "hxx", "cxx"],
      keywords: z,
      illegal: "</",
      classNameAliases: {
        "function.dispatch": "built_in"
      },
      contains: [].concat(w, L, D, C, [F, {
        begin: "\\b(deque|list|queue|priority_queue|pair|stack|vector|map|set|bitset|multiset|multimap|unordered_map|unordered_set|unordered_multiset|unordered_multimap|array)\\s*<",
        end: ">",
        keywords: z,
        contains: ["self", I]
      }, {
        begin: A.IDENT_RE + "::",
        keywords: z
      }, {
        className: "class",
        beginKeywords: "enum class struct union",
        end: /[{;:<>=]/,
        contains: [{
          beginKeywords: "final class struct"
        }, A.TITLE_MODE]
      }]),
      exports: {
        preprocessor: F,
        strings: J,
        keywords: z
      }
    };
  }
  function b49(A) {
    let B = {
      keyword: "boolean byte word String",
      built_in: "KeyboardController MouseController SoftwareSerial EthernetServer EthernetClient LiquidCrystal RobotControl GSMVoiceCall EthernetUDP EsploraTFT HttpClient RobotMotor WiFiClient GSMScanner FileSystem Scheduler GSMServer YunClient YunServer IPAddress GSMClient GSMModem Keyboard Ethernet Console GSMBand Esplora Stepper Process WiFiUDP GSM_SMS Mailbox USBHost Firmata PImage Client Server GSMPIN FileIO Bridge Serial EEPROM Stream Mouse Audio Servo File Task GPRS WiFi Wire TFT GSM SPI SD ",
      _: "setup loop runShellCommandAsynchronously analogWriteResolution retrieveCallingNumber printFirmwareVersion analogReadResolution sendDigitalPortPair noListenOnLocalhost readJoystickButton setFirmwareVersion readJoystickSwitch scrollDisplayRight getVoiceCallStatus scrollDisplayLeft writeMicroseconds delayMicroseconds beginTransmission getSignalStrength runAsynchronously getAsynchronously listenOnLocalhost getCurrentCarrier readAccelerometer messageAvailable sendDigitalPorts lineFollowConfig countryNameWrite runShellCommand readStringUntil rewindDirectory readTemperature setClockDivider readLightSensor endTransmission analogReference detachInterrupt countryNameRead attachInterrupt encryptionType readBytesUntil robotNameWrite readMicrophone robotNameRead cityNameWrite userNameWrite readJoystickY readJoystickX mouseReleased openNextFile scanNetworks noInterrupts digitalWrite beginSpeaker mousePressed isActionDone mouseDragged displayLogos noAutoscroll addParameter remoteNumber getModifiers keyboardRead userNameRead waitContinue processInput parseCommand printVersion readNetworks writeMessage blinkVersion cityNameRead readMessage setDataMode parsePacket isListening setBitOrder beginPacket isDirectory motorsWrite drawCompass digitalRead clearScreen serialEvent rightToLeft setTextSize leftToRight requestFrom keyReleased compassRead analogWrite interrupts WiFiServer disconnect playMelody parseFloat autoscroll getPINUsed setPINUsed setTimeout sendAnalog readSlider analogRead beginWrite createChar motorsStop keyPressed tempoWrite readButton subnetMask debugPrint macAddress writeGreen randomSeed attachGPRS readString sendString remotePort releaseAll mouseMoved background getXChange getYChange answerCall getResult voiceCall endPacket constrain getSocket writeJSON getButton available connected findUntil readBytes exitValue readGreen writeBlue startLoop IPAddress isPressed sendSysex pauseMode gatewayIP setCursor getOemKey tuneWrite noDisplay loadImage switchPIN onRequest onReceive changePIN playFile noBuffer parseInt overflow checkPIN knobRead beginTFT bitClear updateIR bitWrite position writeRGB highByte writeRed setSpeed readBlue noStroke remoteIP transfer shutdown hangCall beginSMS endWrite attached maintain noCursor checkReg checkPUK shiftOut isValid shiftIn pulseIn connect println localIP pinMode getIMEI display noBlink process getBand running beginSD drawBMP lowByte setBand release bitRead prepare pointTo readRed setMode noFill remove listen stroke detach attach noTone exists buffer height bitSet circle config cursor random IRread setDNS endSMS getKey micros millis begin print write ready flush width isPIN blink clear press mkdir rmdir close point yield image BSSID click delay read text move peek beep rect line open seek fill size turn stop home find step tone sqrt RSSI SSID end bit tan cos sin pow map abs max min get run put",
      literal: "DIGITAL_MESSAGE FIRMATA_STRING ANALOG_MESSAGE REPORT_DIGITAL REPORT_ANALOG INPUT_PULLUP SET_PIN_MODE INTERNAL2V56 SYSTEM_RESET LED_BUILTIN INTERNAL1V1 SYSEX_START INTERNAL EXTERNAL DEFAULT OUTPUT INPUT HIGH LOW"
    };
    let Q = v49(A);
    let Z = Q.keywords;
    Z.keyword += " " + B.keyword;
    Z.literal += " " + B.literal;
    Z.built_in += " " + B.built_in;
    Z._ += " " + B._;
    Q.name = "Arduino";
    Q.aliases = ["ino"];
    Q.supersetOf = "cpp";
    return Q;
  }
  P7A.exports = b49;
}