/* Clothing rail hero: vanilla JS port. Mount with ClothingRail.mount(el, {items, ...}) */
(function (global) {
  "use strict";
  const CREW = "M80,34 C88,45 112,45 120,34";
  
  const ART = {
    tee: {
      front: {
        body: `${CREW} C132,36 146,40 156,45 C160,48 163,52 164,57 C158,72 152,88 152,102 L153,236 C128,241 72,241 47,236 L48,102 C48,88 42,72 36,57 C37,52 40,48 44,45 C54,40 68,36 80,34 Z`,
        sleeves: ["M44,45 C38,47 33,50 31,55 C24,64 17,76 13,92 C18,100 24,106 30,110 C35,106 42,102 48,102 C47,84 45,62 44,45 Z", "M156,45 C162,47 167,50 169,55 C176,64 183,76 187,92 C182,100 176,106 170,110 C165,106 158,102 152,102 C153,84 155,62 156,45 Z"],
        under: "M80,34 C90,30 110,30 120,34 C112,45 88,45 80,34 Z",
        ribs: ["M80,34 C88,45 112,45 120,34 L124,36 C114,50 86,50 76,36 Z"],
        panels: [],
        seams: ["M80,34 C68,36 54,40 44,45", "M120,34 C132,36 146,40 156,45", "M48,102 C47,84 45,62 44,45", "M152,102 C153,84 155,62 156,45"],
        stitches: ["M14,93 C19,101 25,106 30,109", "M186,93 C181,101 175,106 170,109", "M50,229 C74,233 126,233 150,229"],
        folds: ["M40,56 C58,76 76,94 90,120", "M160,56 C142,76 124,94 110,120", "M70,126 C66,164 72,204 66,234", "M131,128 C135,164 129,204 134,234", "M100,112 C98,160 103,204 100,236", "M31,62 C27,74 23,84 21,96", "M169,62 C173,74 177,84 179,96", "M78,50 C88,58 112,58 122,50"],
      },
      back: {
        body: "M80,34 C90,31 110,31 120,34 C132,36 146,40 156,45 C160,48 163,52 164,57 C158,72 152,88 152,102 L153,236 C128,241 72,241 47,236 L48,102 C48,88 42,72 36,57 C37,52 40,48 44,45 C54,40 68,36 80,34 Z",
        sleeves: ["M44,45 C38,47 33,50 31,55 C24,64 17,76 13,92 C18,100 24,106 30,110 C35,106 42,102 48,102 C47,84 45,62 44,45 Z", "M156,45 C162,47 167,50 169,55 C176,64 183,76 187,92 C182,100 176,106 170,110 C165,106 158,102 152,102 C153,84 155,62 156,45 Z"],
        ribs: ["M80,34 C90,31 110,31 120,34 L121,38 C110,35 90,35 79,38 Z"],
        panels: [],
        seams: ["M80,34 C68,36 54,40 44,45", "M120,34 C132,36 146,40 156,45"],
        stitches: ["M14,93 C19,101 25,106 30,109", "M186,93 C181,101 175,106 170,109", "M50,229 C74,233 126,233 150,229"],
        folds: ["M40,56 C60,74 80,88 96,104", "M160,56 C140,74 120,88 104,104", "M72,120 C68,164 74,204 68,234", "M128,122 C132,164 126,204 132,234", "M100,60 C98,150 102,200 100,236", "M31,62 C27,74 23,84 21,96", "M169,62 C173,74 177,84 179,96"],
      },
    },
    knit: {
      front: {
        body: "M80,34 C88,46 112,46 120,34 L158,46 C162,52 163,60 163,70 L163,226 C140,231 60,231 37,226 L37,70 C37,60 38,52 42,46 Z",
        sleeves: ["M42,46 C32,52 27,62 26,76 L20,216 C26,221 36,222 44,219 L47,98 C46,80 45,62 42,46 Z", "M158,46 C168,52 173,62 174,76 L180,216 C174,221 164,222 156,219 L153,98 C154,80 155,62 158,46 Z"],
        under: "M80,34 C90,30 110,30 120,34 C112,46 88,46 80,34 Z",
        ribs: ["M37,211 L163,211 L163,226 C140,231 60,231 37,226 Z", "M21,203 L45,206 L44,219 C36,222 26,221 20,216 Z", "M179,203 L155,206 L156,219 C164,222 174,221 180,216 Z", "M80,34 C88,46 112,46 120,34 L125,37 C115,53 85,53 75,37 Z"],
        panels: [],
        seams: ["M47,98 C46,80 45,62 42,46", "M153,98 C154,80 155,62 158,46"],
        stitches: [],
        folds: ["M66,60 C62,110 70,160 64,210", "M134,62 C138,112 130,162 136,210", "M100,56 C98,110 102,160 100,210", "M33,80 C31,130 33,170 30,204", "M167,80 C169,130 167,170 170,204"],
      },
      back: {
        body: "M80,34 C90,31 110,31 120,34 L158,46 C162,52 163,60 163,70 L163,226 C140,231 60,231 37,226 L37,70 C37,60 38,52 42,46 Z",
        sleeves: ["M42,46 C32,52 27,62 26,76 L20,216 C26,221 36,222 44,219 L47,98 C46,80 45,62 42,46 Z", "M158,46 C168,52 173,62 174,76 L180,216 C174,221 164,222 156,219 L153,98 C154,80 155,62 158,46 Z"],
        ribs: ["M37,211 L163,211 L163,226 C140,231 60,231 37,226 Z", "M21,203 L45,206 L44,219 C36,222 26,221 20,216 Z", "M179,203 L155,206 L156,219 C164,222 174,221 180,216 Z", "M80,34 C90,31 110,31 120,34 L122,39 C110,35 90,35 78,39 Z"],
        panels: [],
        seams: ["M47,98 C46,80 45,62 42,46", "M153,98 C154,80 155,62 158,46"],
        stitches: [],
        folds: ["M68,60 C64,110 70,160 66,210", "M132,62 C136,112 130,162 134,210", "M100,50 C99,110 101,160 100,210"],
      },
    },
    hoodie: {
      front: {
        body: "M80,36 C88,47 112,47 120,36 L160,48 C164,54 165,62 165,72 L165,228 C141,233 59,233 35,228 L35,72 C35,62 36,54 40,48 Z",
        sleeves: ["M40,48 C30,54 25,64 24,80 L18,218 C24,223 35,224 43,221 L46,100 C45,82 43,64 40,48 Z", "M160,48 C170,54 175,64 176,80 L182,218 C176,223 165,224 157,221 L154,100 C155,82 157,64 160,48 Z"],
        hood: "M72,42 C64,28 68,12 86,8 L114,8 C132,12 136,28 128,42 C116,30 84,30 72,42 Z",
        under: "M78,38 C88,31 112,31 122,38 C112,48 88,48 78,38 Z",
        ribs: ["M35,213 L165,213 L165,228 C141,233 59,233 35,228 Z", "M19,205 L45,208 L43,221 C35,224 24,223 18,218 Z", "M181,205 L155,208 L157,221 C165,224 176,223 182,218 Z"],
        panels: [{ d: "M62,148 L138,148 L150,196 L50,196 Z", t: 0.035 }, { d: "M80,36 C76,46 80,56 92,60 L96,55 C88,52 84,45 85,38 Z", t: -0.12 }, { d: "M120,36 C124,46 120,56 108,60 L104,55 C112,52 116,45 115,38 Z", t: -0.12 }],
        seams: ["M62,148 L52,186", "M138,148 L148,186", "M46,100 C45,82 43,64 40,48", "M154,100 C155,82 157,64 160,48"],
        stitches: ["M64,151 L136,151", "M51,193 L149,193"],
        folds: ["M68,64 C64,110 70,140 66,148", "M132,66 C136,110 130,140 134,148", "M100,62 C98,100 102,130 100,148", "M31,84 C29,130 31,170 28,206", "M169,84 C171,130 169,170 172,206", "M76,198 C74,204 76,208 74,212", "M124,198 C126,204 124,208 126,212"],
        cords: ["M92,50 C91,72 89,88 90,104", "M108,50 C109,72 111,88 110,104"],
      },
      back: {
        body: "M80,36 C90,32 110,32 120,36 L160,48 C164,54 165,62 165,72 L165,228 C141,233 59,233 35,228 L35,72 C35,62 36,54 40,48 Z",
        sleeves: ["M40,48 C30,54 25,64 24,80 L18,218 C24,223 35,224 43,221 L46,100 C45,82 43,64 40,48 Z", "M160,48 C170,54 175,64 176,80 L182,218 C176,223 165,224 157,221 L154,100 C155,82 157,64 160,48 Z"],
        ribs: ["M35,213 L165,213 L165,228 C141,233 59,233 35,228 Z", "M19,205 L45,208 L43,221 C35,224 24,223 18,218 Z", "M181,205 L155,208 L157,221 C165,224 176,223 182,218 Z"],
        panels: [{ d: "M76,36 C66,50 64,82 80,110 C88,120 112,120 120,110 C136,82 134,50 124,36 C112,30 88,30 76,36 Z", t: -0.06 }],
        seams: ["M100,32 L100,118", "M46,100 C45,82 43,64 40,48", "M154,100 C155,82 157,64 160,48"],
        stitches: ["M80,108 C90,116 110,116 120,108"],
        folds: ["M70,120 C66,160 72,190 68,212", "M130,120 C134,160 128,190 132,212", "M31,84 C29,130 31,170 28,206", "M169,84 C171,130 169,170 172,206"],
      },
    },
    shirt: {
      front: {
        body: "M80,34 C88,40 112,40 120,34 L160,47 C164,53 165,60 165,70 L163,232 C150,244 124,242 100,238 C76,242 50,244 37,232 L35,70 C35,60 36,53 40,47 Z",
        sleeves: ["M40,47 C30,53 26,63 25,78 L21,204 L45,206 L47,98 C46,80 44,63 40,47 Z", "M160,47 C170,53 174,63 175,78 L179,204 L155,206 L153,98 C154,80 156,63 160,47 Z"],
        under: "M80,34 C90,29 110,29 120,34 L120,39 C110,34 90,34 80,39 Z",
        ribs: [],
        panels: [{ d: "M21,204 L45,206 L45,218 C37,220 28,220 21,217 Z", t: -0.05 }, { d: "M179,204 L155,206 L155,218 C163,220 172,220 179,217 Z", t: -0.05 }, { d: "M96,46 L104,46 L104,238 L96,238 Z", t: -0.03 }, { d: "M55,84 L87,84 L87,118 L71,124 L55,118 Z", t: 0.02 }, { d: "M113,84 L145,84 L145,118 L129,124 L113,118 Z", t: 0.02 }, { d: "M54,81 L88,81 L88,92 L71,96 L54,92 Z", t: -0.06 }, { d: "M112,81 L146,81 L146,92 L129,96 L112,92 Z", t: -0.06 }, { d: "M100,48 L80,34 C78,42 74,52 69,62 L90,64 Z", t: 0.04 }, { d: "M100,48 L120,34 C122,42 126,52 131,62 L110,64 Z", t: 0.04 }],
        seams: ["M96,64 L96,238", "M104,64 L104,238", "M47,98 C46,80 44,63 40,47", "M153,98 C154,80 156,63 160,47"],
        stitches: ["M57,116 L71,121 L85,116", "M115,116 L129,121 L143,116", "M39,230 C54,239 76,238 100,234 C124,238 146,239 161,230"],
        folds: ["M66,128 C62,170 68,200 62,234", "M134,128 C138,170 132,200 138,234", "M31,90 C29,130 31,170 28,200", "M169,90 C171,130 169,170 172,200"],
        buttons: [[100, 72], [100, 102], [100, 132], [100, 162], [100, 192], [100, 222], [71, 92], [129, 92]],
      },
      back: {
        body: "M80,34 C90,30 110,30 120,34 L160,47 C164,53 165,60 165,70 L163,232 C150,244 124,242 100,238 C76,242 50,244 37,232 L35,70 C35,60 36,53 40,47 Z",
        sleeves: ["M40,47 C30,53 26,63 25,78 L21,204 L45,206 L47,98 C46,80 44,63 40,47 Z", "M160,47 C170,53 174,63 175,78 L179,204 L155,206 L153,98 C154,80 156,63 160,47 Z"],
        ribs: [],
        panels: [{ d: "M21,204 L45,206 L45,218 C37,220 28,220 21,217 Z", t: -0.05 }, { d: "M179,204 L155,206 L155,218 C163,220 172,220 179,217 Z", t: -0.05 }, { d: "M80,34 C90,30 110,30 120,34 L122,41 C110,36 90,36 78,41 Z", t: 0.03 }, { d: "M40,47 L80,34 C90,30 110,30 120,34 L160,47 C162,56 163,62 164,68 C130,74 70,74 36,68 C37,62 38,56 40,47 Z", t: 0.025 }],
        seams: ["M36,68 C70,74 130,74 164,68", "M97,72 L97,238", "M103,72 L103,238"],
        stitches: ["M39,230 C54,239 76,238 100,234 C124,238 146,239 161,230"],
        folds: ["M70,90 C66,150 72,200 66,234", "M130,90 C134,150 128,200 134,234", "M31,90 C29,130 31,170 28,200", "M169,90 C171,130 169,170 172,200"],
      },
    },
    jacket: {
      front: {
        body: "M80,34 C88,40 112,40 120,34 L162,48 C166,54 167,61 167,72 L166,230 L34,230 L33,72 C33,61 34,54 38,48 Z",
        sleeves: ["M38,48 C28,54 24,64 23,80 L19,218 C26,222 37,222 44,219 L46,100 C45,82 42,64 38,48 Z", "M162,48 C172,54 176,64 177,80 L181,218 C174,222 163,222 156,219 L154,100 C155,82 158,64 162,48 Z"],
        under: "M80,34 C90,30 110,30 120,34 L122,40 C110,35 90,35 78,40 Z",
        ribs: [],
        panels: [{ d: "M100,58 L106,58 L106,230 L100,230 Z", t: -0.07 }, { d: "M112,86 L142,86 L142,118 L112,118 Z", t: 0.025 }, { d: "M46,152 L88,152 L88,198 L46,198 Z", t: 0.025 }, { d: "M112,152 L154,152 L154,198 L112,198 Z", t: 0.025 }, { d: "M100,58 L80,34 C72,40 64,50 58,64 L90,72 Z", t: -0.04 }, { d: "M100,58 L120,34 C128,40 136,50 142,64 L110,72 Z", t: -0.04 }],
        seams: ["M100,58 L100,230", "M46,100 C45,82 42,64 38,48", "M154,100 C155,82 158,64 162,48"],
        stitches: ["M114,88 L140,88 L140,116 L114,116 Z", "M48,154 L86,154 L86,196 L48,196 Z", "M114,154 L152,154 L152,196 L114,196 Z", "M35,224 L165,224", "M22,208 L44,210", "M178,208 L156,210"],
        folds: ["M70,74 C66,110 72,130 68,150", "M130,122 C134,136 130,146 132,150", "M68,200 C66,212 70,220 66,228", "M30,92 C28,140 30,180 27,214", "M170,92 C172,140 170,180 173,214"],
        buttons: [[106, 84], [106, 118], [106, 152], [106, 186], [106, 218]],
      },
      back: {
        body: "M80,34 C90,30 110,30 120,34 L162,48 C166,54 167,61 167,72 L166,230 L34,230 L33,72 C33,61 34,54 38,48 Z",
        sleeves: ["M38,48 C28,54 24,64 23,80 L19,218 C26,222 37,222 44,219 L46,100 C45,82 42,64 38,48 Z", "M162,48 C172,54 176,64 177,80 L181,218 C174,222 163,222 156,219 L154,100 C155,82 158,64 162,48 Z"],
        ribs: [],
        panels: [{ d: "M80,34 C90,30 110,30 120,34 L126,46 C110,39 90,39 74,46 Z", t: -0.04 }],
        seams: ["M36,76 C70,82 130,82 164,76", "M46,100 C45,82 42,64 38,48", "M154,100 C155,82 158,64 162,48"],
        stitches: ["M35,224 L165,224", "M36,80 C70,86 130,86 164,80"],
        folds: ["M70,90 C66,150 72,196 68,228", "M130,90 C134,150 128,196 132,228", "M30,92 C28,140 30,180 27,214", "M170,92 C172,140 170,180 173,214"],
      },
    },
    coat: {
      front: {
        body: "M80,34 C88,40 112,40 120,34 L164,50 C168,56 169,63 169,74 L174,294 L26,294 L31,74 C31,63 32,56 36,50 Z",
        sleeves: ["M36,50 C26,56 22,66 21,82 L16,240 C23,244 34,244 42,241 L45,104 C44,86 40,66 36,50 Z", "M164,50 C174,56 178,66 179,82 L184,240 C177,244 166,244 158,241 L155,104 C156,86 160,66 164,50 Z"],
        under: "M80,34 C90,28 110,28 120,34 L118,42 C110,37 90,37 82,42 Z",
        ribs: [],
        panels: [{ d: "M100,128 L106,128 L106,294 L100,294 Z", t: -0.06 }, { d: "M100,128 L80,34 C74,44 70,56 66,72 L76,78 L70,90 Z", t: 0.045 }, { d: "M100,128 L120,34 C126,44 130,56 134,72 L124,78 L130,90 Z", t: 0.045 }, { d: "M42,206 L84,206 L84,217 L42,217 Z", t: -0.05 }, { d: "M116,206 L158,206 L158,217 L116,217 Z", t: -0.05 }],
        seams: ["M100,128 L100,294", "M45,104 C44,86 40,66 36,50", "M155,104 C156,86 160,66 164,50", "M42,217 L84,217", "M116,217 L158,217"],
        stitches: ["M28,288 L172,288"],
        folds: ["M60,96 C56,170 64,230 54,292", "M140,96 C144,170 136,230 146,292", "M84,140 C82,200 86,250 82,292", "M28,96 C26,150 28,200 24,236", "M172,96 C174,150 172,200 176,236"],
        buttons: [[112, 146], [112, 180], [112, 214]],
      },
      back: {
        body: "M80,34 C90,30 110,30 120,34 L164,50 C168,56 169,63 169,74 L174,294 L26,294 L31,74 C31,63 32,56 36,50 Z",
        sleeves: ["M36,50 C26,56 22,66 21,82 L16,240 C23,244 34,244 42,241 L45,104 C44,86 40,66 36,50 Z", "M164,50 C174,56 178,66 179,82 L184,240 C177,244 166,244 158,241 L155,104 C156,86 160,66 164,50 Z"],
        ribs: [],
        panels: [{ d: "M80,34 C90,30 110,30 120,34 L124,48 C110,41 90,41 76,48 Z", t: 0.04 }, { d: "M100,232 L106,232 L106,294 L100,294 Z", t: -0.07 }],
        seams: ["M100,44 L100,294", "M45,104 C44,86 40,66 36,50", "M155,104 C156,86 160,66 164,50"],
        stitches: ["M28,288 L172,288"],
        folds: ["M62,96 C58,170 66,230 56,292", "M138,96 C142,170 134,230 144,292", "M28,96 C26,150 28,200 24,236", "M172,96 C174,150 172,200 176,236"],
      },
    },
  };
  
  const KINDS = ["tee", "knit", "hoodie", "shirt", "jacket", "coat"];
  
  const SIDE = {
    tee: { hem: 240, long: false, hood: false, width: 0.23 },
    knit: { hem: 232, long: true, hood: false, width: 0.25 },
    hoodie: { hem: 234, long: true, hood: true, width: 0.33 },
    shirt: { hem: 244, long: true, hood: false, width: 0.25 },
    jacket: { hem: 234, long: true, hood: false, width: 0.27 },
    coat: { hem: 296, long: true, hood: false, width: 0.27 },
  };

  /* ============ geometry helpers ============ */
  const VB_W = 200, VB_H = 310, ASPECT = VB_W / VB_H, HOOK_TOP = 4, RAIL_R = 4.6, REST = -70;
  const PERSPECTIVE = 1100, GAP = 0.035, MAX_H = 400, MIN_WIDE_H = 200, CAROUSEL_H = 340;
  const DEFAULT_LABELS = { front: "Front", back: "Back", close: "Close", show: "Show" };
  const VB = 'viewBox="0 0 ' + VB_W + ' ' + VB_H + '" preserveAspectRatio="xMidYMin meet"';

  const sideCache = {};
  function sideShapes(kind) {
    if (sideCache[kind]) return sideCache[kind];
    const side = SIDE[kind], hem = side.hem, cuff = side.long ? hem - 24 : 104;
    const body = `M86,60 C85,96 88,132 85,168 C83,196 84,${hem - 18} 85,${hem} C92,${hem + 5} 109,${hem + 5} 116,${hem} C117,${hem - 18} 118,196 116,168 C113,132 116,96 114,60 Z`;
    const sleeve = `M84,56 C84,47 90,43 100,43 C110,43 116,47 116,56 C117,${Math.round(cuff * 0.62)} 119,${cuff - 14} 119,${cuff - 2} C119,${cuff + 4} 116,${cuff + 7} 111,${cuff + 7} C100,${cuff + 8} 90,${cuff + 6} 83,${cuff + 2} C80,${cuff - 1} 80,${cuff - 6} 81,${cuff - 10} C83,${cuff - 24} 83,70 84,56 Z`;
    const hood = side.hood ? "M110,46 C128,36 138,54 134,76 C130,90 118,94 113,86 C113,74 112,60 110,46 Z" : null;
    return (sideCache[kind] = { body, sleeve, hood, cuff });
  }
  const artFor = (kind, side) => (side === "front" ? ART[kind].front : ART[kind].back);
  const silhouettePaths = (art) => [art.body, ...art.sleeves, ...(art.hood ? [art.hood] : [])];
  const maskCache = {};
  function silhouetteMask(kind, side) {
    const key = kind + ":" + side;
    if (maskCache[key]) return maskCache[key];
    const paths = silhouettePaths(artFor(kind, side)).map((d) => `<path d='${d}'/>`).join("");
    return (maskCache[key] = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${VB_W} ${VB_H}' preserveAspectRatio='xMidYMin meet'>${paths}</svg>`)}")`);
  }
  function mix(color, amount) {
    if (amount === 0) return color;
    const keep = Math.round((1 - Math.min(1, Math.abs(amount))) * 1000) / 10;
    return `color-mix(in oklab, ${color} ${keep}%, ${amount > 0 ? "white" : "black"})`;
  }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function lambert(angle) {
    const r = (angle * Math.PI) / 180;
    return 0.66 + 0.34 * Math.max(0, Math.sin(r) * 0.42 + Math.cos(r) * 0.91);
  }
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function footprint(h, angle, sideW) {
    sideW = sideW == null ? 0.4 : sideW;
    const e = clamp(1 - angle / REST, 0, 1), ease = e * e * (3 - 2 * e);
    return h * ASPECT * (sideW + (0.94 - sideW) * ease);
  }

  /* ============ SVG builders ============ */
  function defsSVG(uid) {
    let o = '<svg aria-hidden="true" width="0" height="0" class="rl-defs" focusable="false"><defs>';
    KINDS.forEach((k) => ["front", "back"].forEach((sd) => {
      o += `<clipPath id="${uid}-clip-${k}-${sd}">${silhouettePaths(artFor(k, sd)).map((d) => `<path d="${d}"/>`).join("")}</clipPath>`;
    }));
    o += `<linearGradient id="${uid}-volume" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="black" stop-opacity="0.34"/><stop offset="0.16" stop-color="black" stop-opacity="0.1"/><stop offset="0.42" stop-color="white" stop-opacity="0.07"/><stop offset="0.58" stop-color="white" stop-opacity="0.04"/><stop offset="0.84" stop-color="black" stop-opacity="0.12"/><stop offset="1" stop-color="black" stop-opacity="0.38"/></linearGradient>`;
    o += `<linearGradient id="${uid}-drape" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="white" stop-opacity="0.16"/><stop offset="0.22" stop-color="white" stop-opacity="0"/><stop offset="0.75" stop-color="black" stop-opacity="0.04"/><stop offset="1" stop-color="black" stop-opacity="0.2"/></linearGradient>`;
    o += `<linearGradient id="${uid}-sidevol" gradientUnits="userSpaceOnUse" x1="80" x2="120" y1="0" y2="0"><stop offset="0" stop-color="white" stop-opacity="0.14"/><stop offset="0.28" stop-color="white" stop-opacity="0.04"/><stop offset="0.7" stop-color="black" stop-opacity="0.08"/><stop offset="0.95" stop-color="black" stop-opacity="0.3"/><stop offset="1" stop-color="black" stop-opacity="0.18"/></linearGradient>`;
    o += `<filter id="${uid}-cloth" x="-12%" y="-4%" width="124%" height="108%"><feTurbulence type="fractalNoise" baseFrequency="0.016 0.028" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G"/></filter>`;
    KINDS.forEach((k) => {
      o += `<clipPath id="${uid}-sb-${k}"><path d="${sideShapes(k).body}"/></clipPath><clipPath id="${uid}-ss-${k}"><path d="${sideShapes(k).sleeve}"/></clipPath>`;
    });
    o += `<linearGradient id="${uid}-wood" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="color-mix(in oklab, sienna 55%, white)"/><stop offset="0.45" stop-color="color-mix(in oklab, sienna 80%, black)"/><stop offset="1" stop-color="color-mix(in oklab, sienna 45%, black)"/></linearGradient>`;
    o += `<linearGradient id="${uid}-woodgrain" gradientUnits="userSpaceOnUse" spreadMethod="repeat" x1="0" x2="11" y1="0" y2="0.6"><stop offset="0" stop-color="black" stop-opacity="0"/><stop offset="0.45" stop-color="black" stop-opacity="0.16"/><stop offset="0.6" stop-color="white" stop-opacity="0.08"/><stop offset="1" stop-color="black" stop-opacity="0"/></linearGradient>`;
    o += `<linearGradient id="${uid}-chrome" gradientUnits="userSpaceOnUse" x1="98.5" x2="101.7" y1="0" y2="0"><stop offset="0" stop-color="color-mix(in oklab, white 45%, gray)"/><stop offset="0.35" stop-color="white"/><stop offset="0.78" stop-color="color-mix(in oklab, gray 65%, black)"/><stop offset="1" stop-color="color-mix(in oklab, gray 75%, white)"/></linearGradient>`;
    o += `<pattern id="${uid}-rib" width="2.6" height="8" patternUnits="userSpaceOnUse"><rect width="1.1" height="8" fill="black" fill-opacity="0.2"/><rect x="1.3" width="0.7" height="8" fill="white" fill-opacity="0.08"/></pattern>`;
    o += `<pattern id="${uid}-knit" width="5" height="4" patternUnits="userSpaceOnUse"><path d="M0,0 L2.5,4 L5,0" fill="none" stroke="black" stroke-opacity="0.09" stroke-width="0.7"/></pattern>`;
    o += `<filter id="${uid}-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 0.55"/></feComponentTransfer></filter>`;
    o += `<filter id="${uid}-soft" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur stdDeviation="2.4"/></filter>`;
    return o + "</defs></svg>";
  }

  const HOOK = "M100,36 L100,-0.4 C100,-3.4 102.2,-4.2 103.9,-2.8 C104.9,-2 105.4,-1.2 105.6,-0.2";
  const HOOK_HI = "M99.5,30 L99.5,-0.2 C99.5,-2.4 101,-3.2 102.4,-2.6";
  const BAR = "M38,57 Q70,38 100,36 Q130,38 162,57";
  const BAR_HI = "M40,54.5 Q71,35.5 100,33.5 Q129,35.5 160,54.5";

  const hookSVG = (uid) =>
    `<path d="${HOOK}" fill="none" stroke="black" stroke-opacity="0.28" stroke-width="3.4" stroke-linecap="round" transform="translate(0.9 1.1)"/>` +
    `<path d="${HOOK}" fill="none" stroke="url(#${uid}-chrome)" stroke-width="2.6" stroke-linecap="round"/>` +
    `<path d="${HOOK_HI}" fill="none" stroke="white" stroke-opacity="0.6" stroke-width="0.6" stroke-linecap="round"/>` +
    `<ellipse cx="105.9" cy="0.6" rx="1.9" ry="0.9" fill="black" fill-opacity="0.4"/>` +
    `<rect x="96" y="27" width="8" height="9" rx="2" fill="url(#${uid}-chrome)"/>` +
    `<rect x="97.2" y="28.2" width="2" height="6.6" rx="1" fill="white" fill-opacity="0.5"/>`;

  function hangerSVG(uid, side, kind, material) {
    const art = kind ? artFor(kind, side) : null;
    const bar = material === "wood" ? `url(#${uid}-wood)` : "currentColor";
    let o = `<svg aria-hidden="true" ${VB} class="rl-svg${material === "matte" ? " rl-matte" : ""}">`;
    if (art && art.hood) o += `<path d="${art.hood}" style="fill:var(--garment-color)"/><path d="${art.hood}" fill="black" fill-opacity="0.22"/>`;
    if (art && art.under) o += `<path d="${art.under}" style="fill:var(--garment-under)"/>`;
    if (material !== "none") {
      o += `<path d="${BAR}" fill="none" stroke="black" stroke-opacity="0.25" stroke-width="9.5" stroke-linecap="round" transform="translate(0.6 1.6)"/>`;
      o += `<path d="${BAR}" fill="none" stroke="${bar}" stroke-width="8.5" stroke-linecap="round"/>`;
      if (material === "wood") o += `<path d="${BAR}" fill="none" stroke="url(#${uid}-woodgrain)" stroke-width="8.5" stroke-linecap="round"/>`;
      o += `<path d="${BAR_HI}" fill="none" stroke="white" stroke-opacity="${material === "wood" ? 0.3 : 0.14}" stroke-width="1.1" stroke-linecap="round"/>`;
      o += hookSVG(uid);
    }
    return o + "</svg>";
  }

  function sideHangerSVG(uid, material) {
    if (material === "none") return "";
    const bar = material === "wood" ? `url(#${uid}-wood)` : "currentColor";
    return `<svg aria-hidden="true" ${VB} class="rl-svg${material === "matte" ? " rl-matte" : ""}"><path d="M97.8,35 L102.2,35 L104.5,50 L95.5,50 Z" fill="${bar}"/><path d="M98.6,36 L100,36 L100,49 L97.3,49 Z" fill="white" fill-opacity="0.22"/>${hookSVG(uid)}</svg>`;
  }

  const stroke = (d, c, op, w, extra) => `<path d="${d}" stroke="${c}" stroke-opacity="${op}" stroke-width="${w}"${extra || ""}/>`;

  function fabricSVG(uid, kind, side, color, trim) {
    const art = artFor(kind, side), clip = `url(#${uid}-clip-${kind}-${side})`, knitted = kind === "knit";
    const full = (fill, extra) => `<rect width="${VB_W}" height="${VB_H}" fill="${fill}"${extra || ""}/>`;
    let o = `<svg aria-hidden="true" ${VB} class="rl-svg">`;
    o += `<path d="${art.body}" fill="${color}"/>`;
    art.sleeves.forEach((d) => (o += `<path d="${d}" fill="${color}"/>`));
    o += `<g clip-path="${clip}">`;
    if (knitted) o += full(`url(#${uid}-knit)`);
    art.panels.forEach((p) => (o += `<path d="${p.d}" fill="${mix(color, p.t)}"/>`));
    art.ribs.forEach((d) => (o += `<path d="${d}" fill="${mix(trim, 0)}"/>`));
    art.ribs.forEach((d) => (o += `<path d="${d}" fill="url(#${uid}-rib)"/>`));
    o += `<g filter="url(#${uid}-soft)" fill="none" stroke-linecap="round">`;
    art.folds.forEach((d) => (o += stroke(d, "black", 0.22, 4)));
    art.folds.forEach((d) => (o += stroke(d, "white", 0.1, 2, ' transform="translate(2.2 0)"')));
    art.sleeves.forEach((d) => (o += stroke(d, "black", 0.2, 3)));
    o += "</g>" + full(`url(#${uid}-volume)`) + full(`url(#${uid}-drape)`) + full("none", ` filter="url(#${uid}-grain)" opacity="0.16" style="mix-blend-mode:multiply"`).replace('fill="none"', "") + "</g>";
    o += '<g fill="none" stroke-linecap="round" stroke-linejoin="round">';
    art.seams.forEach((d) => (o += stroke(d, "black", 0.22, 0.8)));
    art.stitches.forEach((d) => (o += stroke(d, mix(color, 0.35), 0.5, 0.6, ' stroke-dasharray="1.6 1.4"')));
    (art.cords || []).forEach((d) => (o += stroke(d, trim, 1, 1.8)));
    o += "</g>";
    (art.cords || []).forEach((d) => {
      const end = d.trim().split(" ").pop().split(",").map(Number);
      o += `<rect x="${(end[0] || 0) - 1.4}" y="${(end[1] || 0) - 1}" width="2.8" height="6" rx="1" fill="${mix(trim, -0.3)}"/>`;
    });
    (art.buttons || []).forEach(([x, y]) => {
      o += `<circle cx="${x}" cy="${y}" r="2.6" fill="${mix(trim, -0.15)}"/><circle cx="${x - 0.6}" cy="${y - 0.7}" r="0.9" fill="white" fill-opacity="0.45"/>`;
    });
    return o + "</svg>";
  }

  function sideArtSVG(uid, kind, color, trim) {
    const { body, sleeve, hood, cuff } = sideShapes(kind), knitted = kind === "knit", soft = `url(#${uid}-soft)`, hem = SIDE[kind].hem;
    const full = (fill, extra) => `<rect width="${VB_W}" height="${VB_H}" fill="${fill}"${extra || ""}/>`;
    const kn = knitted ? full(`url(#${uid}-knit)`) : "";
    const tex = full(`url(#${uid}-sidevol)`) + full(`url(#${uid}-drape)`) + `<rect width="${VB_W}" height="${VB_H}" filter="url(#${uid}-grain)" opacity="0.16" style="mix-blend-mode:multiply"/>`;
    const dash = (d, op) => stroke(d, mix(color, 0.35), op, 0.6, ' fill="none" stroke-dasharray="1.6 1.4"');
    let o = `<svg aria-hidden="true" ${VB} class="rl-svg"><g filter="url(#${uid}-cloth)">`;
    if (hood) o += `<path d="${hood}" fill="${mix(color, -0.14)}"/><path d="${hood}" fill="none" stroke="black" stroke-opacity="0.2" stroke-width="1.2"/>`;
    o += `<path d="${body}" fill="${color}"/><g clip-path="url(#${uid}-sb-${kind})">${kn}<g filter="${soft}" fill="none" stroke-linecap="round">`;
    o += stroke(`M90,${cuff + 10} C87,150 92,190 88,${hem - 4}`, "black", 0.24, 2.6);
    o += stroke(`M92,${cuff + 10} C89,150 94,190 90,${hem - 4}`, "white", 0.14, 1.2);
    o += stroke(`M106,${cuff + 6} C109,140 104,186 108,${hem - 2}`, "black", 0.17, 2.2);
    o += stroke(`M107.6,${cuff + 6} C110.6,140 105.6,186 109.6,${hem - 2}`, "white", 0.1, 1);
    o += stroke(`M99,${cuff + 30} C97,170 101,205 98,${hem - 2}`, "black", 0.1, 2);
    o += stroke(`M112,${cuff + 40} C113,170 111,200 113,${hem - 10}`, "black", 0.12, 1.6);
    o += stroke(`M84,${cuff + 50} C86,160 85,200 86,${hem - 6}`, "white", 0.2, 1.4);
    o += stroke(`M80,${cuff + 6} C90,${cuff + 12} 110,${cuff + 12} 120,${cuff + 7}`, "black", 0.4, 6);
    o += stroke(`M84,${hem + 1} C92,${hem + 6} 108,${hem + 6} 116,${hem + 1}`, "black", 0.32, 6);
    o += `</g>${tex}</g><path d="${sleeve}" fill="${color}"/><g clip-path="url(#${uid}-ss-${kind})">${kn}<g filter="${soft}" fill="none" stroke-linecap="round">`;
    o += stroke(`M91,62 C88,78 90,${cuff - 14} 91,${cuff}`, "black", 0.16, 2.6);
    o += stroke(`M92.6,62 C89.6,78 91.6,${cuff - 14} 92.6,${cuff}`, "white", 0.12, 1.1);
    o += stroke(`M109,58 C112,76 110,${cuff - 14} 109,${cuff}`, "black", 0.2, 2.6);
    o += stroke(`M86,72 C94,80 104,86 115,${cuff - 10}`, "black", 0.1, 2.4);
    o += stroke("M84,53 C92,49 108,49 116,53", "black", 0.24, 3.6);
    o += stroke(`M81,${cuff - 2} C92,${cuff + 4} 108,${cuff + 5} 119,${cuff + 2}`, "black", 0.34, 3.2);
    o += stroke(`M85,60 C84,80 85,${cuff - 20} 85,${cuff - 4}`, "white", 0.22, 1.4);
    o += `<ellipse cx="94" cy="47.5" rx="6" ry="2.4" fill="white" fill-opacity="0.22" stroke="none"/></g>${tex}</g>`;
    o += dash(`M82,${cuff + 1} C92,${cuff + 6} 108,${cuff + 7} 118,${cuff + 4}`, 0.45);
    o += dash(`M86,${hem - 3} C92,${hem + 1} 109,${hem + 1} 115,${hem - 3}`, 0.4);
    o += `</g><ellipse cx="100" cy="46" rx="10" ry="3.2" fill="${trim}"/><ellipse cx="100" cy="46" rx="10" ry="3.2" fill="url(#${uid}-rib)"/><ellipse cx="100" cy="46" rx="10" ry="3.2" fill="none" stroke="black" stroke-opacity="0.2" stroke-width="0.6"/></svg>`;
    return o;
  }

  const photoHTML = (src, alt, full) => `<img class="rl-photo ${full ? "is-full" : ""}" src="${esc(src)}" alt="${esc(alt)}" draggable="false">`;

  /* ============ component ============ */
  let seq = 0;

  function mount(root, opts) {
    const items = opts.items || [], count = items.length;
    const hanger = opts.hanger || "matte", interval = opts.interval || 2600;
    const labels = Object.assign({}, DEFAULT_LABELS, opts.labels);
    const uid = "rl" + ++seq;
    const sideWidths = items.map((it) => (it.image ? (it.sideImage ? 0.3 : 0.4) : SIDE[it.kind || "tee"].width));
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const st = { size: { width: 0, h: 300, carousel: false }, active: null, focusIndex: 0, openIndex: null, reduced: mq.matches, playing: !!opts.autoplay, lifted: null, carouselIndex: 0, visible: true };
    const s = { x: [], vx: [], tx: [], px: [], turn: [], vturn: [], tturn: [], swing: [], vswing: [], tag: [], vtag: [], drag: -1, grab: 0, free: 0, last: 0, raf: 0 };
    const pointer = { id: -1, index: -1, x: 0, y: 0, t: 0, moved: false, kind: "", swipe: 0, lastX: 0, lastT: 0, v: 0 };
    let pendingOpen = -1, returnFocus = null, brushed = false, autoTimer = 0, brushTimers = [];
    const H = opts.headingTag || "h2";

    /* ---- markup ---- */
    const garment = (item, i) => {
      const kind = item.kind || "tee", color = item.color || "#8a857d", trim = item.trim || mix(color, -0.12);
      const box = item.image ? (hanger === "none" ? "rl-box-full" : "rl-box-hang") : "rl-box-full";
      const faces = ["front", "back"].map((sd) => {
        const src = item.image ? (sd === "back" && item.backImage) || item.image : null;
        return `<span data-face="${sd}" class="rl-face" style="${sd === "back" ? "transform:rotateY(180deg);" : ""}--garment-color:${color};--garment-under:${mix(color, -0.42)}">` +
          hangerSVG(uid, sd, item.image ? null : kind, hanger) +
          `<span class="rl-drape${sd === "back" ? " is-back" : ""}"${sd === "front" ? " data-drape-front" : ""}>` +
          (item.image ? photoHTML(src, "", hanger === "none") : fabricSVG(uid, kind, sd, color, trim)) +
          `<span class="rl-shade ${box}" data-shade="${sd}" aria-hidden="true"></span></span></span>`;
      }).join("");
      const sideFace = item.sideImage || !item.image
        ? `<span data-face="side" class="rl-side" style="transform:perspective(${PERSPECTIVE}px) rotateY(0deg)">${sideHangerSVG(uid, hanger)}${item.sideImage ? photoHTML(item.sideImage, "", hanger === "none") : sideArtSVG(uid, kind, color, trim)}</span>` : "";
      const tag = item.tag ? `<span class="rl-tag" data-tag aria-hidden="true"><span class="rl-tag-string"></span><span class="rl-tag-card"><i></i>${esc(item.tag)}</span></span>` : "";
      return `<button type="button" class="rl-g" data-garment="${i}" aria-label="${esc(item.name)}" aria-describedby="${uid}-caption" aria-pressed="false" tabindex="${i === 0 ? 0 : -1}">` +
        `<span class="rl-swing" data-swing><span class="rl-blur" aria-hidden="true"><span class="rl-shadow ${box}" data-shadow></span></span>${sideFace}` +
        `<span class="rl-turn" data-turn style="transform:perspective(${PERSPECTIVE}px) rotateY(${REST}deg);opacity:${item.image && !item.sideImage ? 1 : 0}">${faces}</span>${tag}</span></button>`;
    };

    root.classList.add("rl");
    root.setAttribute("aria-roledescription", "clothing rail");
    root.innerHTML = defsSVG(uid) + '<div class="rl-bgfx" aria-hidden="true"></div>' +
      (opts.eyebrow || opts.heading ? `<header class="rl-head">${opts.eyebrow ? `<p class="rl-eyebrow">${esc(opts.eyebrow)}</p>` : ""}${opts.heading ? `<${H} class="rl-title">${esc(opts.heading)}</${H}>` : ""}</header>` : "") +
      `<div class="rl-stage" data-stage role="group" aria-label="${esc(opts.heading || "Clothing rail")}"><div class="rl-bar" data-rail aria-hidden="true"><i class="rl-bar-shadow"></i><i class="rl-bar-body"></i><i class="rl-bar-tex"></i><b class="rl-cap is-l"><u></u><u></u></b><b class="rl-cap is-r"><u></u><u></u></b></div>${items.map(garment).join("")}</div>` +
      `<div class="rl-dots" data-dots role="group" aria-label="${esc(labels.show)}" hidden></div>` +
      `<div class="rl-foot"><div id="${uid}-caption" class="rl-caption" aria-live="polite"></div><div data-action></div></div>`;

    const stage = root.querySelector("[data-stage]"), railEl = root.querySelector("[data-rail]"), dotsEl = root.querySelector("[data-dots]"), capEl = root.querySelector(".rl-caption");
    if (opts.action) root.querySelector("[data-action]").append(opts.action);
    const els = items.map((it, i) => {
      const b = stage.querySelector(`[data-garment="${i}"]`);
      const kind = it.kind || "tee";
      const sm = (sd) => (it.image ? `url("${(sd === "back" && it.backImage) || it.image}")` : silhouetteMask(kind, sd));
      const shadow = b.querySelector("[data-shadow]");
      shadow.style.webkitMask = shadow.style.mask = `${it.image ? `url("${it.image}")` : silhouetteMask(kind, "front")} top center / contain no-repeat`;
      b.querySelectorAll("[data-shade]").forEach((n) => { n.style.webkitMask = n.style.mask = `${sm(n.dataset.shade)} top center / contain no-repeat`; });
      return { slot: b, swing: b.querySelector("[data-swing]"), blur: b.querySelector(".rl-blur"), shadow, side: b.querySelector('[data-face="side"]'), turn: b.querySelector("[data-turn]"), drape: b.querySelector("[data-drape-front]"), shade: b.querySelector('[data-shade="front"]'), tag: b.querySelector("[data-tag]") };
    });

    const put = (el, prop, v) => { if (el && el["_" + prop] !== v) { el["_" + prop] = v; el.style[prop] = v; } };
    const putVar = (el, name, v) => { if (el && el["_" + name] !== v) { el["_" + name] = v; el.style.setProperty(name, v); } };

    /* ---- painting ---- */
    function paint(i) {
      const e = els[i], { h } = st.size, w = h * ASPECT;
      const angle = s.turn[i] ?? REST, swing = s.swing[i] ?? 0;
      put(e.slot, "transform", `translate3d(${((s.x[i] ?? 0) - w / 2).toFixed(2)}px,0,0)`);
      put(e.swing, "transform", `rotate(${swing.toFixed(3)}deg)`);
      const k = clamp(1 - angle / REST, 0, 1);
      if (e.turn) {
        put(e.turn, "transform", `perspective(${PERSPECTIVE}px) rotateY(${angle.toFixed(2)}deg)`);
        put(e.turn, "opacity", e.side ? clamp((k - 0.44) / 0.12, 0, 1).toFixed(3) : "1");
      }
      if (e.side) {
        put(e.side, "opacity", clamp((0.56 - k) / 0.12, 0, 1).toFixed(3));
        put(e.side, "transform", `perspective(${PERSPECTIVE}px) rotateY(${(Math.min(1, k * 2) * -84).toFixed(2)}deg)`);
      }
      putVar(e.drape, "--drape", `${clamp(-(s.vswing[i] ?? 0) * 0.018, -5, 5).toFixed(2)}deg`);
      putVar(e.shade, "--shade", (1 - lambert(angle)).toFixed(3));
      put(e.shadow, "transform", `translate3d(${(w * 0.05).toFixed(1)}px, ${(h * 0.035).toFixed(1)}px, 0) scaleX(${Math.max(0.12, Math.abs(Math.cos((angle * Math.PI) / 180))).toFixed(3)})`);
      put(e.tag, "transform", `rotate(${(-12 + (s.tag[i] ?? 0)).toFixed(2)}deg)`);
    }

    function step(now) {
      const n = count, dt = s.last ? Math.min(0.034, (now - s.last) / 1000) : 1 / 60;
      s.last = now;
      const { h, width, carousel } = st.size;
      let busy = false;
      const sub = 2, sdt = dt / sub;
      for (let k = 0; k < sub; k++) {
        for (let i = 0; i < n; i++) {
          const before = s.vx[i] ?? 0;
          if (i !== s.drag) {
            const restoring = now > s.free, stiff = restoring ? 130 : 0, damp = restoring ? 2 * Math.sqrt(130) * 0.86 : 3.2;
            const ax = -stiff * ((s.x[i] ?? 0) - (s.tx[i] ?? 0)) - damp * before;
            s.vx[i] = before + ax * sdt;
            s.x[i] = (s.x[i] ?? 0) + (s.vx[i] ?? 0) * sdt;
          }
          const accel = ((s.vx[i] ?? 0) - before) / sdt;
          const ta = -150 * ((s.turn[i] ?? 0) - (s.tturn[i] ?? 0)) - 2 * Math.sqrt(150) * 0.78 * (s.vturn[i] ?? 0);
          s.vturn[i] = (s.vturn[i] ?? 0) + ta * sdt;
          s.turn[i] = (s.turn[i] ?? 0) + (s.vturn[i] ?? 0) * sdt;
          const sa = -24 * (s.swing[i] ?? 0) - 2.1 * (s.vswing[i] ?? 0) - clamp(accel, -6000, 6000) * 0.0045;
          s.vswing[i] = (s.vswing[i] ?? 0) + sa * sdt;
          s.swing[i] = clamp((s.swing[i] ?? 0) + (s.vswing[i] ?? 0) * sdt, -12, 12);
          const tagA = -46 * ((s.tag[i] ?? 0) - (s.swing[i] ?? 0) * 0.6) - 3.4 * (s.vtag[i] ?? 0) - (s.vswing[i] ?? 0) * 0.9;
          s.vtag[i] = (s.vtag[i] ?? 0) + tagA * sdt;
          s.tag[i] = clamp((s.tag[i] ?? 0) + (s.vtag[i] ?? 0) * sdt, -30, 30);
        }
        for (let pass = 0; pass < 2; pass++) {
          for (let i = 0; i < n - 1; i++) {
            const a = s.x[i] ?? 0, b = s.x[i + 1] ?? 0;
            const minGap = (footprint(h, s.turn[i] ?? REST, sideWidths[i]) + footprint(h, s.turn[i + 1] ?? REST, sideWidths[i + 1])) / 2 + h * 0.012;
            const overlap = minGap - (b - a);
            if (overlap <= 0) continue;
            if (i === s.drag) s.x[i + 1] = b + overlap;
            else if (i + 1 === s.drag) s.x[i] = a - overlap;
            else { s.x[i] = a - overlap / 2; s.x[i + 1] = b + overlap / 2; }
            const va = s.vx[i] ?? 0, vb = s.vx[i + 1] ?? 0;
            if (va > vb) {
              const shared = (va + vb) / 2;
              if (i !== s.drag) s.vx[i] = shared;
              if (i + 1 !== s.drag) s.vx[i + 1] = shared;
            }
          }
        }
        if (!carousel && n > 0) {
          const edge = h * 0.06;
          const first = edge + footprint(h, s.turn[0] ?? REST, sideWidths[0]) / 2;
          const last = width - edge - footprint(h, s.turn[n - 1] ?? REST, sideWidths[n - 1]) / 2;
          if ((s.x[0] ?? 0) < first) { s.x[0] = first; s.vx[0] = Math.abs(s.vx[0] ?? 0) * 0.3; }
          if ((s.x[n - 1] ?? 0) > last) { s.x[n - 1] = last; s.vx[n - 1] = -Math.abs(s.vx[n - 1] ?? 0) * 0.3; }
        }
      }
      for (let i = 0; i < n; i++) {
        paint(i);
        if (Math.abs(s.vx[i] ?? 0) > 0.4 || (now > s.free && Math.abs((s.x[i] ?? 0) - (s.tx[i] ?? 0)) > 0.25) || Math.abs((s.turn[i] ?? 0) - (s.tturn[i] ?? 0)) > 0.05 || Math.abs(s.vturn[i] ?? 0) > 0.05 || Math.abs(s.swing[i] ?? 0) > 0.02 || Math.abs(s.vswing[i] ?? 0) > 0.05 || Math.abs(s.tag[i] ?? 0) > 0.05 || Math.abs(s.vtag[i] ?? 0) > 0.08) busy = true;
      }
      if (s.drag >= 0 || now < s.free) busy = true;
      if (busy) s.raf = requestAnimationFrame(step);
      else {
        s.raf = 0; s.last = 0;
        for (let i = 0; i < n; i++) { if (now > s.free) s.x[i] = s.tx[i] ?? 0; s.swing[i] = 0; s.vswing[i] = 0; s.tag[i] = 0; s.vtag[i] = 0; paint(i); }
      }
    }
    function kick() {
      if (st.reduced) {
        for (let i = 0; i < count; i++) { s.x[i] = s.tx[i] ?? 0; s.turn[i] = s.tturn[i] ?? REST; s.vx[i] = 0; s.vturn[i] = 0; s.swing[i] = 0; s.vswing[i] = 0; paint(i); }
        return;
      }
      if (!s.raf) { s.last = 0; s.raf = requestAnimationFrame(step); }
    }
    function impulse(i, amount) {
      if (st.reduced || i < 0 || i >= count) return;
      s.vswing[i] = (s.vswing[i] ?? 0) + amount;
      kick();
    }

    /* ---- layout ---- */
    function targets(h, width, carousel, front) {
      const feet = items.map((_, i) => footprint(h, i === front ? 0 : REST, sideWidths[i]) + h * GAP);
      if (carousel) {
        const c = front ?? 0, xs = feet.map(() => 0);
        xs[c] = width / 2;
        for (let i = c + 1; i < feet.length; i++) xs[i] = xs[i - 1] + (feet[i - 1] + feet[i]) / 2;
        for (let i = c - 1; i >= 0; i--) xs[i] = xs[i + 1] - (feet[i + 1] + feet[i]) / 2;
        return xs;
      }
      const total = feet.reduce((a, f) => a + f, 0);
      let cursor = (width - total) / 2;
      return feet.map((f) => { const x = cursor + f / 2; cursor += f; return x; });
    }

    function applySize() {
      const { h, carousel } = st.size, boxW = h * ASPECT, railY = Math.round(h * 0.07) + 10;
      const railR = Math.max(3, Math.round((RAIL_R / VB_H) * h * 10) / 10);
      const bottom = count ? Math.max(...items.map((it) => (it.image ? VB_H : SIDE[it.kind || "tee"].hem + 8))) / VB_H : 1;
      stage.style.height = Math.round(railY + h * bottom + h * 0.05 + 12) + "px";
      railEl.style.top = railY - railR + "px"; railEl.style.height = railR * 2 + "px";
      railEl.querySelector(".rl-bar-shadow").style.top = railR * 2 + 1 + "px";
      els.forEach((e) => {
        e.slot.style.top = railY - (HOOK_TOP / VB_H) * h + "px"; e.slot.style.width = boxW + "px"; e.slot.style.height = h + "px";
        e.blur.style.filter = `blur(${Math.max(3, h * 0.022).toFixed(1)}px)`;
        if (e.tag) e.tag.style.top = (32 / VB_H) * h + "px";
      });
      root.dataset.mode = carousel ? "carousel" : "rail";
    }

    function relayout() {
      if (!st.size.width) return;
      const front = st.size.carousel ? st.active ?? st.carouselIndex : st.active;
      const xs = targets(st.size.h, st.size.width, st.size.carousel, front);
      const fresh = s.x.length !== count;
      for (let i = 0; i < count; i++) {
        s.tx[i] = (xs[i] ?? 0) + (st.size.carousel ? pointer.swipe : 0);
        s.tturn[i] = i === front ? 0 : REST;
        if (fresh || st.reduced) {
          s.x[i] = s.tx[i] ?? 0; s.vx[i] = 0; s.px[i] = 0; s.turn[i] = s.tturn[i] ?? REST; s.vturn[i] = 0;
          s.swing[i] = s.swing[i] ?? 0; s.vswing[i] = s.vswing[i] ?? 0; s.tag[i] = 0; s.vtag[i] = 0;
        }
      }
      if (fresh) { s.x.length = count; for (let i = 0; i < count; i++) paint(i); }
      kick();
    }

    function measure(width) {
      const sw = sideWidths.reduce((a, w) => a + w, 0) / Math.max(1, sideWidths.length);
      const restK = footprint(1, REST, sw) + GAP, activeK = footprint(1, 0, sw) + GAP;
      const fit = (width - 24) / (count * restK + (activeK - restK));
      const carousel = fit < MIN_WIDE_H;
      const h = carousel ? Math.min(CAROUSEL_H, Math.max(220, width * 0.86)) : Math.min(MAX_H, fit);
      const o = st.size;
      if (Math.abs(o.width - width) < 0.5 && o.carousel === carousel && Math.abs(o.h - h) < 0.5) return;
      st.size = { width, h: Math.round(h), carousel };
      applySize(); renderDots(); relayout(); brush(); scheduleAuto();
    }

    function brush() {
      if (!st.size.width || brushed || st.reduced) return;
      brushed = true;
      brushTimers = items.map((_, i) => setTimeout(() => impulse(i, 46 - i * 2.5), 120 + i * 55));
    }

    /* ---- state ---- */
    function renderCaption() {
      const cur = st.active === null ? null : items[st.active];
      capEl.innerHTML = `<p class="rl-cap-name">${esc(cur ? cur.name : opts.caption || "")}</p>` + (cur && cur.description ? `<p class="rl-cap-desc">${esc(cur.description)}</p>` : "");
    }
    function renderDots() {
      const on = st.size.carousel && count > 1;
      dotsEl.hidden = !on;
      if (!on) { dotsEl.innerHTML = ""; return; }
      const ci = st.active ?? st.carouselIndex;
      dotsEl.innerHTML = items.map((it, i) => `<button type="button" class="rl-dot" data-dot="${i}" aria-label="${esc(labels.show + " " + it.name)}" aria-current="${ci === i}"></button>`).join("");
    }
    function sync() {
      root.dataset.active = st.active ?? "";
      els.forEach((e, i) => {
        const on = st.active === i;
        e.slot.setAttribute("aria-pressed", String(on));
        if (on) e.slot.dataset.front = ""; else delete e.slot.dataset.front;
        e.slot.style.zIndex = on ? 30 : 10 + i;
        e.slot.tabIndex = i === (st.active ?? st.focusIndex) ? 0 : -1;
      });
      renderCaption();
      if (st.size.carousel) dotsEl.querySelectorAll("[data-dot]").forEach((d, i) => d.setAttribute("aria-current", String(i === (st.active ?? st.carouselIndex))));
      relayout();
      scheduleAuto();
    }
    function choose(index) {
      const old = st.active;
      if (old === index) return;
      if (index !== null) { impulse(index - 1, -30); impulse(index + 1, 30); }
      if (old !== null && old !== index) { impulse(old - 1, 14); impulse(old + 1, -14); }
      if (index !== null) st.carouselIndex = index;
      st.active = index;
      sync();
    }
    function stop() { st.playing = false; clearTimeout(autoTimer); }
    function scheduleAuto() {
      clearTimeout(autoTimer);
      if (!st.playing || st.reduced || st.openIndex !== null || !count || !st.size.width || !st.visible) return;
      autoTimer = setTimeout(() => {
        if (document.hidden) { scheduleAuto(); return; }
        choose(st.active === null ? 0 : (st.active + 1) % count);
        scheduleAuto();
      }, st.active === null ? 1100 : interval);
    }

    /* ---- pointer ---- */
    function nearest(cx, cy) {
      const box = stage.getBoundingClientRect(), x = cx - box.left, y = cy - box.top, { h } = st.size;
      if (y < 0 || y > h + 46) return null;
      let best = null, dist = Infinity;
      for (let i = 0; i < count; i++) {
        const half = footprint(h, s.turn[i] ?? REST, sideWidths[i]) / 2 + 4, d = Math.abs(x - (s.x[i] ?? 0));
        if (d < half && d < dist) { best = i; dist = d; }
      }
      return best;
    }
    stage.addEventListener("pointermove", (ev) => {
      const p = pointer;
      if (p.id === ev.pointerId) {
        const dx = ev.clientX - p.x, now = performance.now();
        if (!p.moved && Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(ev.clientY - p.y)) {
          p.moved = true; stop();
          if (stage.isConnected) try { stage.setPointerCapture(ev.pointerId); } catch (e) {}
          if (!st.size.carousel && p.index >= 0) { s.drag = p.index; s.grab = ev.clientX - stage.getBoundingClientRect().left - (s.x[p.index] ?? 0); }
        }
        if (p.moved) {
          const v = (ev.clientX - p.lastX) / Math.max(1, now - p.lastT);
          p.v = p.v * 0.6 + v * 0.4; p.lastX = ev.clientX; p.lastT = now;
          if (s.drag >= 0) {
            s.vx[s.drag] = p.v * 1000; s.x[s.drag] = ev.clientX - stage.getBoundingClientRect().left - s.grab; s.free = now + 900; kick();
          } else if (st.size.carousel) {
            p.swipe = dx;
            const xs = targets(st.size.h, st.size.width, true, st.active ?? st.carouselIndex);
            for (let i = 0; i < count; i++) s.tx[i] = (xs[i] ?? 0) + dx;
            kick();
          }
        }
        return;
      }
      if (ev.pointerType !== "mouse" || st.size.carousel || st.openIndex !== null) return;
      const hit = nearest(ev.clientX, ev.clientY), cur = st.active;
      if (cur !== null && hit !== cur) {
        const box = stage.getBoundingClientRect();
        const keep = Math.abs(ev.clientX - box.left - (s.x[cur] ?? 0)) < footprint(st.size.h, 0) / 2 + 14;
        if (keep && (hit === null || Math.abs(ev.clientY - box.top) < st.size.h + 40)) return;
      }
      if (hit !== null) { stop(); choose(hit); }
    });
    stage.addEventListener("pointerdown", (ev) => {
      if (ev.button !== 0) return;
      const hit = nearest(ev.clientX, ev.clientY), now = performance.now();
      pendingOpen = -1;
      Object.assign(pointer, { id: ev.pointerId, index: hit ?? -1, x: ev.clientX, y: ev.clientY, t: now, moved: false, kind: ev.pointerType, swipe: 0, lastX: ev.clientX, lastT: now, v: 0 });
    });
    function finish(ev, cancelled) {
      const p = pointer;
      if (p.id !== ev.pointerId) return;
      try { if (stage.hasPointerCapture(ev.pointerId)) stage.releasePointerCapture(ev.pointerId); } catch (e) {}
      p.id = -1;
      if (s.drag >= 0) { s.drag = -1; s.free = performance.now() + 700; kick(); return; }
      if (p.moved && st.size.carousel) {
        const dx = ev.clientX - p.x, cur = st.active ?? st.carouselIndex;
        const stp = Math.abs(dx) > 40 || Math.abs(p.v) > 0.45 ? (dx < 0 ? 1 : -1) : 0;
        p.swipe = 0;
        const nxt = clamp(cur + stp, 0, count - 1);
        if (nxt === st.active) sync(); else choose(nxt);
        for (let i = 0; i < count; i++) impulse(i, clamp(-p.v * 22, -30, 30));
        return;
      }
      if (cancelled || p.moved || p.index < 0) return;
      stop();
      if (p.kind !== "mouse" && st.active !== p.index) choose(p.index);
      else pendingOpen = p.index;
    }
    stage.addEventListener("pointerup", (e) => finish(e, false));
    stage.addEventListener("pointercancel", (e) => finish(e, true));
    stage.addEventListener("pointerleave", (e) => {
      if (e.pointerType === "mouse" && pointer.id < 0 && !st.size.carousel && !(document.activeElement && document.activeElement.matches("[data-garment]:focus-visible"))) choose(null);
    });
    stage.addEventListener("keydown", (e) => {
      if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
      e.preventDefault(); stop();
      const from = st.active ?? st.focusIndex;
      const next = e.key === "Home" ? 0 : e.key === "End" ? count - 1 : clamp(from + (e.key === "ArrowRight" ? 1 : -1), 0, count - 1);
      st.focusIndex = next; choose(next); sync();
      els[next].slot.focus({ preventScroll: true });
    });
    els.forEach((e, i) => {
      e.slot.addEventListener("focus", () => { st.focusIndex = i; if (pointer.id < 0) { stop(); choose(i); } });
      e.slot.addEventListener("click", (ev) => { const pend = pendingOpen; pendingOpen = -1; if (ev.detail === 0 || pend === i) openDetail(i); });
    });
    dotsEl.addEventListener("click", (e) => { const d = e.target.closest("[data-dot]"); if (d) { stop(); choose(+d.dataset.dot); } });

    /* ---- detail view ---- */
    function openDetail(index) {
      stop();
      st.active = index; sync();
      st.openIndex = index;
      if (opts.onOpenChange) opts.onOpenChange(index);
      const item = items[index], kind = item.kind || "tee", color = item.color || "#8a857d", trim = item.trim || mix(color, -0.12);
      const titleId = uid + "-detail-title";
      const dlg = document.createElement("div");
      dlg.className = "rl-dialog";
      dlg.setAttribute("role", "dialog"); dlg.setAttribute("aria-modal", "true"); dlg.setAttribute("aria-labelledby", titleId);
      const face = (f) => `<div class="rl-face" style="${f === "back" ? "transform:rotateY(180deg);" : ""}--garment-color:${color};--garment-under:${mix(color, -0.42)}">` + hangerSVG(uid, f, item.image ? null : kind, hanger) + (item.image ? photoHTML((f === "back" && item.backImage) || item.image, f === "front" ? item.name : "", hanger === "none") : fabricSVG(uid, kind, f, color, trim)) + "</div>";
      dlg.innerHTML = `<div class="rl-backdrop" aria-hidden="true"></div>` +
        `<button type="button" class="rl-close">${esc(labels.close)}<svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 3l10 10M13 3L3 13"/></svg></button>` +
        `<div class="rl-dgrid"><div class="rl-figure"><div class="rl-wire" aria-hidden="true"></div><div class="rl-spinwrap"><div class="rl-spin">${face("front")}${face("back")}</div></div></div>` +
        `<div class="rl-info"><p class="rl-count">${String(index + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}</p><h3 id="${titleId}" class="rl-dtitle">${esc(item.name)}</h3>` +
        (item.description ? `<p class="rl-ddesc">${esc(item.description)}</p>` : "") +
        (item.details && item.details.length ? `<ul class="rl-chips">${item.details.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>` : "") +
        `<div class="rl-toggle" role="group" aria-label="${esc(labels.front + " / " + labels.back)}"><button type="button" data-face="front" aria-pressed="true">${esc(labels.front)}<span></span></button><button type="button" data-face="back" aria-pressed="false">${esc(labels.back)}<span></span></button></div></div></div>`;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      document.body.appendChild(dlg);
      const figure = dlg.querySelector(".rl-figure"), spinEl = dlg.querySelector(".rl-spin"), wrap = dlg.querySelector(".rl-spinwrap"), closeBtn = dlg.querySelector(".rl-close");
      let side = "front", closing = false;
      const a = { value: 0, target: 0, velocity: 0, raf: 0, last: 0, dragging: false, startX: 0, startAngle: 0 };
      const source = () => (els[index].turn ? els[index].turn.getBoundingClientRect() : null);

      function spin() {
        const loop = (now) => {
          const dt = a.last ? Math.min(0.034, (now - a.last) / 1000) : 1 / 60; a.last = now;
          a.velocity += (-90 * (a.value - a.target) - 2 * Math.sqrt(90) * 0.82 * a.velocity) * dt;
          a.value += a.velocity * dt;
          spinEl.style.transform = `rotateY(${a.value.toFixed(2)}deg)`;
          if (Math.abs(a.value - a.target) < 0.05 && Math.abs(a.velocity) < 0.05) { a.value = a.target; spinEl.style.transform = `rotateY(${a.value}deg)`; a.raf = 0; a.last = 0; return; }
          a.raf = requestAnimationFrame(loop);
        };
        if (st.reduced) { a.value = a.target; spinEl.style.transform = `rotateY(${a.value}deg)`; return; }
        if (!a.raf) a.raf = requestAnimationFrame(loop);
      }
      function turnTo(next) {
        const base = Math.round(a.value / 360) * 360;
        a.target = base + (next === "back" ? 180 : 0);
        if (Math.abs(a.target - a.value) > 180) a.target -= 360 * Math.sign(a.target - a.value);
        side = next;
        dlg.querySelectorAll(".rl-toggle button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.face === next)));
        spin();
      }
      function end() {
        cancelAnimationFrame(a.raf);
        document.removeEventListener("keydown", onDocKey);
        dlg.remove();
        document.body.style.overflow = prevOverflow;
        st.openIndex = null; st.lifted = null;
        els[index].slot.style.visibility = "";
        returnFocus = index;
        els[index].slot.focus({ preventScroll: true });
        impulse(index, (index % 2 ? 1 : -1) * 44);
        if (opts.onOpenChange) opts.onOpenChange(null);
      }
      function dismiss() {
        if (closing) return; closing = true;
        dlg.classList.remove("is-shown");
        const to = source();
        if (st.reduced || !to || to.width === 0) { end(); return; }
        const from = figure.getBoundingClientRect(), scale = to.height / from.height;
        const dx = to.left + to.width / 2 - (from.left + from.width / 2), dy = to.top - from.top;
        const an = figure.animate([{ transform: "none" }, { transform: `translate(${dx * 0.6}px, ${dy * 0.6 - 30}px) scale(${(scale + 1) / 2})`, offset: 0.55 }, { transform: `translate(${dx}px, ${dy}px) scale(${scale})` }], { duration: 560, easing: "cubic-bezier(.45,0,.55,1)", fill: "forwards" });
        an.onfinish = end;
      }
      const trap = (e) => {
        if (e.key === "Escape") { e.preventDefault(); dismiss(); return true; }
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") { turnTo(side === "front" ? "back" : "front"); return true; }
        return false;
      };
      function onDocKey(e) {
        if (dlg.contains(e.target)) return;
        if (trap(e)) return;
        if (e.key === "Tab") { e.preventDefault(); closeBtn.focus(); }
      }
      dlg.addEventListener("keydown", (e) => {
        if (trap(e) || e.key !== "Tab") return;
        const c = [...dlg.querySelectorAll("button")].filter((n) => !n.disabled), f = c[0], l = c[c.length - 1];
        if (e.shiftKey && document.activeElement === f) { e.preventDefault(); l.focus(); }
        else if (!e.shiftKey && document.activeElement === l) { e.preventDefault(); f.focus(); }
      });
      document.addEventListener("keydown", onDocKey);
      dlg.querySelector(".rl-backdrop").addEventListener("click", dismiss);
      closeBtn.addEventListener("click", dismiss);
      dlg.querySelectorAll(".rl-toggle button").forEach((b) => b.addEventListener("click", () => turnTo(b.dataset.face)));
      wrap.addEventListener("pointerdown", (e) => { a.dragging = true; a.startX = e.clientX; a.startAngle = a.value; cancelAnimationFrame(a.raf); a.raf = 0; a.last = 0; wrap.setPointerCapture(e.pointerId); });
      wrap.addEventListener("pointermove", (e) => { if (!a.dragging) return; a.value = clamp(a.startAngle + (e.clientX - a.startX) * 0.45, a.startAngle - 220, a.startAngle + 220); spinEl.style.transform = `rotateY(${a.value.toFixed(2)}deg)`; });
      wrap.addEventListener("pointerup", () => { if (!a.dragging) return; a.dragging = false; const f = ((a.value % 360) + 360) % 360; turnTo(f > 90 && f < 270 ? "back" : "front"); });
      wrap.addEventListener("pointercancel", () => { a.dragging = false; turnTo(side); });

      closeBtn.focus({ preventScroll: true });
      const from = source();
      if (!st.reduced && from && from.width > 0) {
        const to = figure.getBoundingClientRect(), scale = from.height / to.height;
        const dx = from.left + from.width / 2 - (to.left + to.width / 2), dy = from.top - to.top;
        const lift = Math.min(90, Math.abs(dy) * 0.25 + 30);
        st.lifted = index; els[index].slot.style.visibility = "hidden";
        figure.animate([{ transform: `translate(${dx}px, ${dy}px) scale(${scale})` }, { transform: `translate(${dx * 0.4}px, ${dy * 0.4 - lift}px) scale(${((scale + 1) / 2) * 1.03}) rotate(${dx > 0 ? -2.5 : 2.5}deg)`, offset: 0.5 }, { transform: "none" }], { duration: 680, easing: "cubic-bezier(.22,.85,.3,1)" });
      }
      requestAnimationFrame(() => dlg.classList.add("is-shown"));
    }

    /* ---- boot ---- */
    mq.addEventListener("change", () => { st.reduced = mq.matches; relayout(); });
    const ro = new ResizeObserver((en) => { if (en[0]) measure(en[0].contentRect.width); });
    const io = new IntersectionObserver((en) => { st.visible = en[0].isIntersecting; scheduleAuto(); }, { threshold: 0.05 });
    renderCaption();
    measure(stage.clientWidth);
    ro.observe(stage); io.observe(root);

    return {
      choose: (i) => { stop(); choose(i); },
      destroy() { ro.disconnect(); io.disconnect(); cancelAnimationFrame(s.raf); clearTimeout(autoTimer); brushTimers.forEach(clearTimeout); root.innerHTML = ""; },
    };
  }

  global.ClothingRail = { mount };
})(window);