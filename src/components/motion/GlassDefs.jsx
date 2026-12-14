/**
 * SVG filter for the edge refraction of small liquid-glass pieces
 * (.glass-lens, globals.css). A displacement map that is neutral in the
 * middle and ramps towards the edges bends what is seen through the rim,
 * like light through the rounded edge of a glass bead. Chromium only:
 * GlassLight adds html.refract where backdrop-filter can use SVG filters.
 */
const MAP = `data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'>" +
    "<defs><linearGradient id='r' x1='0' x2='1'><stop offset='0' stop-color='#000'/><stop offset='1' stop-color='#f00'/></linearGradient>" +
    "<linearGradient id='g' x1='0' x2='0' y1='0' y2='1'><stop offset='0' stop-color='#000'/><stop offset='1' stop-color='#0f0'/></linearGradient>" +
    "<filter id='b'><feGaussianBlur stdDeviation='7'/></filter></defs>" +
    "<rect width='100' height='100' fill='url(#r)'/>" +
    "<rect width='100' height='100' fill='url(#g)' style='mix-blend-mode:screen'/>" +
    "<rect x='14' y='14' width='72' height='72' rx='26' fill='#808000' filter='url(#b)'/></svg>",
)}`;

export default function GlassDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <filter id="kc-lens" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feImage href={MAP} x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="map" />
        <feDisplacementMap in="SourceGraphic" in2="map" scale="-26" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}
