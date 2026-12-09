/* global PptxGenJS */
(() => {
  "use strict";

  const font = "Microsoft YaHei";
  const width = 13.3333;
  const margin = 0.82;
  const palette = {
    ink: "173933",
    dark: "123E35",
    pale: "EFF5EB",
    lime: "D7ED98",
    white: "FFFFFF",
  };

  function addText(slide, text, options) {
    slide.addText(text, {
      fontFace: font, lang: "zh-CN", margin: 0,
      valign: "mid", fit: "shrink", breakLine: false,
      ...options,
    });
  }

  async function exportMeetingBriefPptx(deck) {
    if (!deck?.slides?.length) throw new Error("请先生成一份简报。");
    const pptx = new PptxGenJS();
    pptx.layout = "LAYOUT_WIDE";
    pptx.author = "ice";
    pptx.title = deck.title;
    pptx.theme = { headFontFace: font, bodyFontFace: font, lang: "zh-CN" };

    deck.slides.forEach((page, index) => {
      const slide = pptx.addSlide();
      const first = index === 0;
      const accent = first ? palette.lime : palette.dark;
      const text = first ? palette.white : palette.ink;
      slide.background = { color: first ? palette.dark : palette.pale };
      addText(slide, page.section, {
        x: margin, y: 0.55, w: width - 2 * margin, h: 0.34,
        color: accent, fontSize: 15, bold: true,
      });
      addText(slide, page.title, {
        x: margin, y: 1.02, w: width - 2 * margin, h: 1.5,
        color: text, fontSize: first ? 42 : 36, bold: true,
      });
      const itemHeight = Math.min(1.16, 3.75 / Math.max(1, page.points.length));
      page.points.forEach((point, itemIndex) => {
        const top = 2.67 + itemIndex * itemHeight;
        slide.addShape(pptx.ShapeType.ellipse, {
          x: margin, y: top + 0.20, w: 0.10, h: 0.10,
          fill: { color: accent }, line: { color: accent, transparency: 100 },
        });
        addText(slide, point, {
          x: margin + 0.28, y: top, w: width - 2 * margin - 0.28, h: itemHeight - 0.09,
          valign: "top", color: text, fontSize: 23,
        });
      });
      slide.addShape(pptx.ShapeType.line, {
        x: margin, y: 6.77, w: width - 2 * margin, h: 0,
        line: { color: accent, transparency: 65, width: 0.8 },
      });
      addText(slide, deck.title, {
        x: margin, y: 6.90, w: width - 3.4, h: 0.28, fontSize: 11, color: accent,
      });
      addText(slide, (index + 1) + " / " + deck.slides.length, {
        x: width - margin - 1.3, y: 6.90, w: 1.3, h: 0.28, fontSize: 11,
        align: "right", color: accent,
      });
    });
    const name = deck.title.replace(/[\\/:*?"<>|]/g, "-").trim().slice(0, 64) || "会议简报";
    await pptx.writeFile({ fileName: name + ".pptx", compression: true });
  }

  window.exportMeetingBriefPptx = exportMeetingBriefPptx;
})();
