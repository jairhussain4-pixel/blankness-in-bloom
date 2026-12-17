/* The Night [Name] Saved Christmas — shared story data + client-side PDF builder (jsPDF). No backend. */
window.BOOK = {
  defaults: { name: "Noah", char: "boy-light", variant: "boy-1", from: "Love, Grandma & Grandpa" },
  chars: {
    "boy-light":  { label: "Boy · light skin, sandy-brown hair" },
    "boy-dark":   { label: "Boy · brown skin, dark curly hair" },
    "girl-light": { label: "Girl · light skin, golden-brown hair" },
    "girl-dark":  { label: "Girl · brown skin, dark curly hair" }
  },
  variants: [
    { key: "boy-1",  gender: "boy",  pdfChar: "boy-light",  label: "Light · Blonde Hair",  thumb: "menino-opcao-01.png" },
    { key: "boy-2",  gender: "boy",  pdfChar: "boy-dark",   label: "Brown Skin · Curly",   thumb: "menino-opcao-02.png" },
    { key: "boy-3",  gender: "boy",  pdfChar: "boy-light",  label: "Fair · Ginger Hair",   thumb: "menino-opcao-03.png" },
    { key: "boy-4",  gender: "boy",  pdfChar: "boy-light",  label: "Light Tan · Straight", thumb: "menino-opcao-04.png" },
    { key: "boy-5",  gender: "boy",  pdfChar: "boy-dark",   label: "Deep Brown · Afro",    thumb: "menino-opcao-05.png" },
    { key: "boy-6",  gender: "boy",  pdfChar: "boy-light",  label: "Olive Tan · Wavy",     thumb: "menino-opcao-06.png" },
    { key: "girl-1", gender: "girl", pdfChar: "girl-dark",  label: "Deep Brown · Puffs",   thumb: "menina-opcao-01.png" },
    { key: "girl-2", gender: "girl", pdfChar: "girl-light", label: "Fair · Ginger Braid",  thumb: "menina-opcao-02.png" },
    { key: "girl-3", gender: "girl", pdfChar: "girl-light", label: "Light · Dark Bangs",   thumb: "menina-opcao-03.png" },
    { key: "girl-4", gender: "girl", pdfChar: "girl-dark",  label: "Deep Brown · Braids",  thumb: "menina-opcao-04.png" },
    { key: "girl-5", gender: "girl", pdfChar: "girl-light", label: "Medium Tan · Wavy",    thumb: "menina-opcao-05.png" },
    { key: "girl-6", gender: "girl", pdfChar: "girl-light", label: "Fair · Blonde Bob",    thumb: "menina-opcao-06.png" }
  ],
  pages: [
    { title: "A Light in the Sky",
      text: "It was Christmas Eve, and the snow was falling softly. {name} was supposed to be asleep, but something sparkled outside the window. High in the starry sky, a tiny golden light flickered... and fell from Santa's sleigh!" },
    { title: "A Little Lost Reindeer",
      text: "{name} tiptoed out into the snowy backyard. There stood a little reindeer in a red scarf. \"I'm Twinkle,\" the reindeer whispered. \"I fell from Santa's sleigh, and now my nose won't glow.\" {name} gave Twinkle a gentle hug. \"Don't worry. I'll help you.\"" },
    { title: "Up, Up and Away!",
      text: "Warmed by {name}'s kindness, Twinkle's nose began to glow again. \"Hold on tight!\" Up, up, up they flew, over sleeping rooftops, past twinkling stars and dancing northern lights. {name} had never felt so brave!" },
    { title: "The Christmas Lantern",
      text: "At the North Pole, the elves were worried. \"The Christmas Lantern is fading! Without its light, Santa can't find his way.\" Only a kind and brave heart could make it shine. {name} stepped forward and lifted the lantern high, and it glowed brighter than ever!" },
    { title: "Lighting the Way",
      text: "A great snowstorm swirled across the sky, but Santa just smiled. \"{name}, will you light the way?\" Holding the lantern up high, {name} guided the sleigh through the storm, house after house, until every single present was delivered." },
    { title: "Christmas Morning",
      text: "On Christmas morning, {name} woke up to find a little gift with a golden bow. The tag said: \"Thank you for saving Christmas. Love, Santa.\" Outside the window, Twinkle gave a happy wink... and flew off into the sunrise." }
  ],
  year: "2026"
};

window.sanitizeName = function (n) {
  return String(n || "").replace(/[^\p{L}\p{M}' .-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 18);
};
window.cleanName = function (n) {
  return window.sanitizeName(n) || BOOK.defaults.name;
};
window.cleanFrom = function (f) { return String(f == null ? "" : f).replace(/\s+/g, " ").trim().slice(0, 60); };
window.fillName = function (t, name) { return t.split("{name}").join(name); };

window.findVariant = function (val) {
  return BOOK.variants.find(function (v) { return v.key === val; }) || null;
};
window.variantForPdfChar = function (pdfChar) {
  const legacy = { "boy-light": "boy-1", "boy-dark": "boy-2", "girl-light": "girl-6", "girl-dark": "girl-1" };
  return window.findVariant(legacy[pdfChar]) || BOOK.variants[0];
};

window.loadState = function () {
  const s = { name: "", char: "boy-light", variant: "boy-1", from: "" };
  try {
    const parsed = JSON.parse(localStorage.getItem("xmasBook") || "null");
    if (parsed && typeof parsed === "object") {
      if (typeof parsed.name === "string") s.name = parsed.name;
      if (typeof parsed.from === "string") s.from = parsed.from;
      const matched = window.findVariant(parsed.variant);
      if (matched) {
        s.variant = matched.key;
        s.char = matched.pdfChar;
      } else if (typeof parsed.char === "string" && BOOK.chars[parsed.char]) {
        s.char = parsed.char;
        s.variant = window.variantForPdfChar(parsed.char).key;
      }
    }
  } catch { /* ignore */ }

  const q = new URLSearchParams(location.search);
  if (q.get("name") !== null) s.name = q.get("name");
  if (q.get("from") !== null) s.from = q.get("from");
  const qVariant = window.findVariant(q.get("variant")) || window.findVariant(q.get("char"));
  if (qVariant) {
    s.variant = qVariant.key;
    s.char = qVariant.pdfChar;
  } else if (q.get("char") && BOOK.chars[q.get("char")]) {
    s.char = q.get("char");
    s.variant = window.variantForPdfChar(s.char).key;
  }

  if (!BOOK.chars[s.char]) s.char = BOOK.defaults.char;
  if (!window.findVariant(s.variant)) s.variant = window.variantForPdfChar(s.char).key;
  return s;
};

window.saveState = function (s) {
  const matched = window.findVariant(s && s.variant);
  const pdfChar = matched ? matched.pdfChar : (s && BOOK.chars[s.char] ? s.char : BOOK.defaults.char);
  const variantKey = matched ? matched.key : window.variantForPdfChar(pdfChar).key;
  const payload = {
    name: window.sanitizeName(s && s.name),
    char: pdfChar,
    variant: variantKey,
    from: window.cleanFrom(s && s.from)
  };
  try { localStorage.setItem("xmasBook", JSON.stringify(payload)); } catch { /* ignore */ }
};

/* ---------------- PDF builder ---------------- */
function col(doc, c, kind) {
  return kind === "fill" ? doc.setFillColor(c[0], c[1], c[2]) : kind === "draw" ? doc.setDrawColor(c[0], c[1], c[2]) : doc.setTextColor(c[0], c[1], c[2]);
}
(function () {
  const W = 612, H = 792; // US Letter in points
  const C = { cream: [251, 245, 230], red: [170, 32, 34], green: [28, 77, 52], gold: [196, 150, 52], certGold: [166, 118, 24], ink: [45, 38, 33], navy: [12, 24, 52], light: [244, 205, 110], grey: [130, 120, 110] };
  const FONTS = [["BerkshireSwash-Regular.ttf", "Berk", "normal"], ["Andika-Regular.ttf", "Andika", "normal"], ["Andika-Bold.ttf", "Andika", "bold"], ["GreatVibes-Regular.ttf", "Vibes", "normal"]];
  const cache = {};
  const base = (document.currentScript && document.currentScript.src) ? document.currentScript.src.replace(/[^/]*$/, "") : "./";

  async function fetchB64(url) {
    if (cache[url]) return cache[url];
    const buf = await (await fetch(base + url)).arrayBuffer();
    const u = new Uint8Array(buf); let s = "";
    for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
    return (cache[url] = btoa(s));
  }
  async function img(name) { return "data:image/jpeg;base64," + await fetchB64("img/" + name); }
  async function imgWithFmt(name) {
    const isPng = name.toLowerCase().endsWith(".png");
    return {
      url: "data:" + (isPng ? "image/png" : "image/jpeg") + ";base64," + await fetchB64("img/" + name),
      fmt: isPng ? "PNG" : "JPEG"
    };
  }

  async function newDoc(orientation) {
    const doc = new window.jspdf.jsPDF({ unit: "pt", format: "letter", orientation: orientation || "portrait", compress: true });
    for (const [file, name, style] of FONTS) { doc.addFileToVFS(file, await fetchB64("fonts/" + file)); doc.addFont(file, name, style); }
    return doc;
  }
  function fit(doc, text, font, style, maxW, size, min) {
    doc.setFont(font, style); let s = size;
    while (s > min) { doc.setFontSize(s); if (doc.getTextWidth(text) <= maxW) break; s -= 1; }
    doc.setFontSize(s); return s;
  }
  function center(doc, text, y, opts) { doc.text(text, (opts && opts.cx) || W / 2, y, Object.assign({ align: "center" }, opts || {})); }
  function shadowText(doc, text, y, color, cx) {
    col(doc, C.navy, "text"); doc.text(text, (cx || W / 2) + 2, y + 2.5, { align: "center" });
    col(doc, color, "text"); doc.text(text, cx || W / 2, y, { align: "center" });
  }
  function paragraph(doc, text, cx, yTop, maxW, size, lh) {
    doc.setFontSize(size); const lines = doc.splitTextToSize(text, maxW);
    lines.forEach((l, i) => doc.text(l, cx, yTop + i * lh, { align: "center" })); return lines.length;
  }
  function creamPage(doc, w, h) { col(doc, C.cream, "fill"); doc.rect(0, 0, w || W, h || H, "F"); }
  function frame(doc) { col(doc, C.gold, "draw"); doc.setLineWidth(2); doc.rect(28, 28, W - 56, H - 56); doc.setLineWidth(0.7); doc.rect(36, 36, W - 72, H - 72); }
  function dots(doc, y) { col(doc, C.gold, "fill"); [-24, 0, 24].forEach((dx, i) => doc.circle(W / 2 + dx, y, i === 1 ? 3.2 : 2.2, "F")); col(doc, C.gold, "draw"); doc.setLineWidth(0.8); doc.line(W / 2 - 110, y, W / 2 - 36, y); doc.line(W / 2 + 36, y, W / 2 + 110, y); }

  function resolvePdfChar(st) {
    const v = window.findVariant(st && st.variant);
    if (v) return v.pdfChar;
    return (st && BOOK.chars[st.char]) ? st.char : BOOK.defaults.char;
  }
  function resolveVariantKey(st) {
    const v = window.findVariant(st && st.variant);
    if (v) return v.key;
    return window.variantForPdfChar(resolvePdfChar(st)).key;
  }
  function resolveThumbFile(st) {
    const v = window.findVariant(st && st.variant);
    if (v && v.thumb) return v.thumb;
    return "thumb-" + resolvePdfChar(st) + ".jpg";
  }

  async function storybook(st) {
    const name = sanitizeName(st.name);
    if (!name) throw new Error("Child's name is required.");
    const from = cleanFrom(st.from), ch = resolvePdfChar(st), variantKey = resolveVariantKey(st), thumbFile = resolveThumbFile(st);
    const doc = await newDoc();
    // 1. Cover
    doc.addImage(await img("cover-" + variantKey + ".jpg"), "JPEG", 0, -12, W, 816);
    col(doc, C.navy, "fill"); for (let g = 0; g < 24; g++) { doc.setGState(new doc.GState({ opacity: 0.42 * (1 - g / 24) })); doc.rect(0, g * 13, W, 13, "F"); } doc.setGState(new doc.GState({ opacity: 1 }));
    doc.setFont("Berk", "normal"); doc.setFontSize(40); shadowText(doc, "The Night", 92, [255, 255, 255]);
    fit(doc, name, "Berk", "normal", 490, 84, 24); shadowText(doc, name, 178, C.light);
    doc.setFont("Berk", "normal"); doc.setFontSize(44); shadowText(doc, "Saved Christmas", 236, [255, 255, 255]);
    // 2. Dedication
    doc.addPage(); creamPage(doc); frame(doc);
    const thumbImg = await imgWithFmt(thumbFile);
    col(doc, C.gold, "draw"); doc.setLineWidth(3); doc.rect(W / 2 - 84, 96, 168, 168); doc.addImage(thumbImg.url, thumbImg.fmt, W / 2 - 82, 98, 164, 164);
    doc.setFont("Andika", "normal"); doc.setFontSize(19); col(doc, C.ink, "text"); center(doc, "This book was made especially for", 330);
    fit(doc, name, "Berk", "normal", 460, 60, 22); col(doc, C.red, "text"); center(doc, name, 404);
    doc.setFont("Andika", "normal"); doc.setFontSize(16); col(doc, C.green, "text"); center(doc, "Christmas " + BOOK.year, 444);
    dots(doc, 480);
    if (from) { doc.setFont("Vibes", "normal"); col(doc, C.green, "text"); const s = from.length > 34 ? 28 : 38; paragraph(doc, from, W / 2, 560, 440, s, s * 1.15); }
    doc.setFont("Andika", "normal"); doc.setFontSize(12); col(doc, C.grey, "text"); center(doc, "Every word of this story was written with you in it.", 700);
    // 3-8. Story pages
    for (let i = 0; i < BOOK.pages.length; i++) {
      const p = BOOK.pages[i];
      doc.addPage(); creamPage(doc);
      const sceneFile = i === 0 ? "scene1-" + variantKey + ".jpg" : "scene" + (i + 1) + "-" + ch + ".jpg";
      doc.addImage(await img(sceneFile), "JPEG", 0, 0, W, 459);
      col(doc, C.gold, "fill"); doc.rect(0, 459, W, 4, "F");
      doc.setFont("Berk", "normal"); doc.setFontSize(24); col(doc, C.red, "text"); center(doc, p.title, 506);
      doc.setFont("Andika", "normal"); col(doc, C.ink, "text");
      let size = 19.5; let lines;
      while (true) { doc.setFontSize(size); lines = doc.splitTextToSize(fillName(p.text, name), 500); if (lines.length <= 7 || size <= 13) break; size -= 0.5; }
      const lh = size * 1.5, block = lines.length * lh, top = 532 + (210 - block) / 2 + size * 0.8;
      lines.forEach((l, k) => doc.text(l, W / 2, top + k * lh, { align: "center" }));
      doc.setFontSize(11); col(doc, C.grey, "text"); center(doc, String(i + 1), 768);
    }
    // 9. The End / keepsake
    doc.addPage(); creamPage(doc); frame(doc);
    doc.setFont("Berk", "normal"); doc.setFontSize(64); col(doc, C.red, "text"); center(doc, "The End", 170);
    dots(doc, 205);
    doc.setFont("Andika", "normal"); col(doc, C.ink, "text");
    paragraph(doc, name + ", your kind and brave heart lit up the whole sky. Keep shining, this Christmas and always.", W / 2, 260, 440, 19, 29);
    doc.setFont("Andika", "bold"); doc.setFontSize(17); col(doc, C.green, "text"); center(doc, "My Christmas wish this year:", 400);
    col(doc, C.gold, "draw"); doc.setLineWidth(0.8); [450, 495, 540].forEach(y => doc.line(110, y, W - 110, y));
    if (from) { doc.setFont("Vibes", "normal"); col(doc, C.green, "text"); const s = from.length > 34 ? 26 : 34; paragraph(doc, from, W / 2, 630, 440, s, s * 1.15); }
    doc.setFont("Andika", "normal"); doc.setFontSize(11); col(doc, C.grey, "text"); fit(doc, "The Night " + name + " Saved Christmas  ·  Christmas " + BOOK.year, "Andika", "normal", 480, 11, 8.5); center(doc, "The Night " + name + " Saved Christmas  ·  Christmas " + BOOK.year, 728);
    return doc;
  }

  async function coloring(st) {
    const name = sanitizeName(st.name);
    if (!name) throw new Error("Child's name is required.");
    const ch = resolvePdfChar(st);
    const doc = await newDoc();
    const LW = 792;
    // cover (portrait)
    doc.setLineWidth(1.6); col(doc, [0, 0, 0], "draw"); doc.rect(30, 30, W - 60, H - 60);
    doc.setFont("Berk", "normal"); col(doc, [0, 0, 0], "text"); doc.setLineWidth(1.4);
    fit(doc, name + "'s", "Berk", "normal", 500, 64, 22); doc.text(name + "'s", W / 2, 120, { align: "center", renderingMode: "stroke" });
    doc.setFontSize(46); doc.text("Christmas", W / 2, 180, { align: "center", renderingMode: "stroke" });
    doc.text("Coloring Book", W / 2, 234, { align: "center", renderingMode: "stroke" });
    doc.addImage(await img("color3-" + ch + ".jpg"), "JPEG", 56, 300, 500, 375);
    doc.setFont("Andika", "normal"); doc.setFontSize(13); col(doc, [60, 60, 60], "text"); center(doc, "Color your very own Christmas adventure!", 722);
    for (let i = 0; i < BOOK.pages.length; i++) {
      doc.addPage("letter", "landscape");
      const header = fillName(BOOK.pages[i].title, name) + "  ·  " + name + "'s Christmas Adventure";
      col(doc, [0, 0, 0], "text"); fit(doc, header, "Andika", "bold", LW - 80, 15, 10.5);
      doc.text(header, LW / 2, 40, { align: "center" });
      doc.addImage(await img("color" + (i + 1) + "-" + ch + ".jpg"), "JPEG", (LW - 704) / 2, 56, 704, 528);
      doc.setFont("Andika", "normal"); doc.setFontSize(10); col(doc, [120, 120, 120], "text"); doc.text(String(i + 1), LW / 2, 600, { align: "center" });
    }
    doc.addPage("letter", "portrait");
    doc.setFont("Berk", "normal"); doc.setFontSize(40); col(doc, [0, 0, 0], "text"); doc.setLineWidth(1.2);
    doc.text("Draw Yourself with Santa!", W / 2, 90, { align: "center", renderingMode: "stroke" });
    col(doc, [0, 0, 0], "draw"); doc.setLineWidth(2); doc.roundedRect(56, 120, W - 112, 560, 14, 14);
    doc.setFont("Andika", "normal"); doc.setFontSize(14); col(doc, [60, 60, 60], "text"); fit(doc, "Artist: " + name + "      Age: ______", "Andika", "normal", 480, 14, 10); center(doc, "Artist: " + name + "      Age: ______", 720);
    return doc;
  }

  async function certificate(st) {
    const name = sanitizeName(st && st.name);
    if (!name) throw new Error("Child's name is required.");
    const from = cleanFrom(st && st.from);
    const doc = await newDoc();
    col(doc, [241, 228, 200], "fill"); doc.rect(0, 0, W, H, "F");
    doc.addImage(await img("slide-5-certificate-ready.jpg"), "JPEG", 9, 0, 594, 792);
    col(doc, C.certGold, "text");
    fit(doc, name, "Vibes", "normal", 310, 56, 22);
    center(doc, name, 392);
    if (from) {
      col(doc, C.green, "text");
      fit(doc, from, "Vibes", "normal", 160, 22, 10);
      center(doc, from, 578, { cx: 400 });
    }
    return doc;
  }

  window.BookPDF = {
    storybook, coloring, certificate,
    fileName: (kind, st) => sanitizeName(st.name).replace(/[^A-Za-z0-9-]+/g, "-") + "-" + ({ storybook: "Christmas-Storybook", coloring: "Christmas-Coloring-Book", certificate: "Santas-Helper-Certificate" })[kind] + ".pdf",
    async build(kind, st) { return (await this[kind](st)); },
    async dataUri(kind, st) { return (await this[kind](st)).output("datauristring"); }
  };
})();
