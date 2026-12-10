/**
 * vint-draw tactile-hairline SVG thumbnails for each shape in SQUISHY_CATALOG.
 * Uses CSS custom properties (--glyph-*, --mac-*) from styles.css for Light/Dark
 * dual-theme adaptation and resting vs. selected hierarchy.
 */
export function ShapeGlyph({ id }) {
  if (id === "sugar-cube") {
    return (
      <svg
        viewBox="0 0 28 28"
        aria-hidden="true"
        className="shape-thumbnail shape-glyph-blue"
        fill="none"
      >
        {/* Soft macaron ice-blue base */}
        <path
          className="glyph-fill"
          d="M12.6 5.1 Q14 4.3 15.4 5.1 L21.8 8.6 Q23 9.3 23 10.7 L23 17.5 Q23 18.9 21.8 19.6 L15.4 23.1 Q14 23.9 12.6 23.1 L6.2 19.6 Q5 18.9 5 17.5 L5 10.7 Q5 9.3 6.2 8.6 Z"
        />
        {/* Subtle side-plane depth on right facet */}
        <path
          className="glyph-accent"
          d="M14 14 L22.8 9.4 L23 17.5 Q23 18.9 21.8 19.6 L15.4 23.1 Q14.6 23.5 14 23.5 Z"
        />
        {/* Internal isometric ridges */}
        <path
          className="glyph-detail"
          d="M5.6 9.5 L13.2 13.6 Q14 14 14.8 13.6 L22.4 9.5 M14 14 L14 23.1"
          strokeWidth={1.05}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        {/* Crispy glaze specular + delicate fracture */}
        <path
          className="glyph-highlight"
          d="M10.2 8.6 Q14 7.0 17.8 8.6"
          strokeWidth={1.1}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          className="glyph-detail"
          d="M14.2 13.8 L16.6 11.4 L19.1 11.1"
          strokeWidth={1}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        {/* Outer 1.25px hairline silhouette */}
        <path
          className="glyph-outline"
          d="M12.6 5.1 Q14 4.3 15.4 5.1 L21.8 8.6 Q23 9.3 23 10.7 L23 17.5 Q23 18.9 21.8 19.6 L15.4 23.1 Q14 23.9 12.6 23.1 L6.2 19.6 Q5 18.9 5 17.5 L5 10.7 Q5 9.3 6.2 8.6 Z"
          strokeWidth={1.25}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    );
  }

  if (id === "berry-drop") {
    return (
      <svg
        viewBox="0 0 28 28"
        aria-hidden="true"
        className="shape-thumbnail shape-glyph-rose"
        fill="none"
      >
        {/* Plump berry-pink teardrop fill */}
        <path
          className="glyph-fill"
          d="M14 4.5 C12.1 8.3 6.5 12.6 6.5 17.6 C6.5 21.4 9.7 23.5 14 23.5 C18.3 23.5 21.5 21.4 21.5 17.6 C21.5 12.6 15.9 8.3 14 4.5 Z"
        />
        {/* Soft lower-right depth crescent */}
        <path
          className="glyph-accent"
          d="M14 23.4 C18.2 23.4 21.4 21.3 21.4 17.6 C21.4 14.3 18.7 11.2 16.5 8.8 C18.2 12.0 19.0 14.9 18.7 17.6 C18.3 20.6 16.2 22.5 12.6 23.3 C13.1 23.4 13.5 23.4 14 23.4 Z"
        />
        {/* Glaze specular curve + droplet dot */}
        <path
          className="glyph-highlight"
          d="M9.8 14.6 C9.0 16.7 9.4 19.1 11.2 20.4"
          strokeWidth={1.2}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <circle className="glyph-highlight-fill" cx="11.2" cy="12" r="0.85" />
        {/* Delicate crispy shell crackle */}
        <path
          className="glyph-detail"
          d="M16.1 12.6 L17.7 14.2 L16.8 15.9"
          strokeWidth={1}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        {/* Outer 1.25px hairline silhouette */}
        <path
          className="glyph-outline"
          d="M14 4.5 C12.1 8.3 6.5 12.6 6.5 17.6 C6.5 21.4 9.7 23.5 14 23.5 C18.3 23.5 21.5 21.4 21.5 17.6 C21.5 12.6 15.9 8.3 14 4.5 Z"
          strokeWidth={1.25}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    );
  }

  if (id === "cheese-wedge") {
    return (
      <svg
        viewBox="0 0 28 28"
        aria-hidden="true"
        className="shape-thumbnail shape-glyph-amber"
        fill="none"
      >
        {/* Top triangular plane */}
        <path className="glyph-fill" d="M4.5 13.6 L17.2 6.2 L23.5 12.4 L4.5 13.6 Z" />
        {/* Front vertical plane (slightly richer amber tone) */}
        <path className="glyph-accent" d="M4.5 13.6 L23.5 12.4 L23.5 20.2 L4.5 20.8 Z" />
        {/* Top ridge highlight & crease */}
        <path
          className="glyph-highlight"
          d="M6.4 13.0 L21.7 12.0"
          strokeWidth={1}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          className="glyph-detail"
          d="M4.8 13.6 L23.2 12.4"
          strokeWidth={1.05}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        {/* Recessed Swiss cheese dimples */}
        <ellipse
          className="glyph-dimple"
          cx="15.8"
          cy="10.2"
          rx="2.0"
          ry="1.0"
          transform="rotate(-8 15.8 10.2)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        <circle
          className="glyph-dimple"
          cx="16.8"
          cy="16.8"
          r="2.05"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        <circle
          className="glyph-dimple"
          cx="10.4"
          cy="17.3"
          r="1.45"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        <circle
          className="glyph-dimple"
          cx="21.0"
          cy="15.2"
          r="0.9"
          strokeWidth={0.95}
          vectorEffect="non-scaling-stroke"
        />
        {/* Outer 1.25px hairline silhouette */}
        <path
          className="glyph-outline"
          d="M4.5 13.6 L17.2 6.2 L23.5 12.4 L23.5 20.2 L4.5 20.8 Z"
          strokeWidth={1.25}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    );
  }

  if (id === "caramel-pudding") {
    return (
      <svg
        viewBox="0 0 28 28"
        aria-hidden="true"
        className="shape-thumbnail shape-glyph-amber"
        fill="none"
      >
        {/* Custard body */}
        <path
          className="glyph-fill"
          d="M5.4 20.2 L7.6 9.6 C8.3 6.5 19.7 6.5 20.4 9.6 L22.6 20.2 C20.4 22.4 7.6 22.4 5.4 20.2 Z"
        />
        {/* Caramel glaze dome cap with scalloped drips */}
        <path
          className="glyph-caramel"
          d="M7.6 9.8 C8.4 6.5 19.6 6.5 20.4 9.8 C20.0 11.4 18.6 10.6 17.5 11.8 C16.4 13.0 15.1 11.0 14.0 12.2 C12.9 13.2 11.6 11.0 10.5 12.0 C9.4 12.9 8.1 11.2 7.6 9.8 Z"
          strokeWidth={1.05}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        {/* Specular highlight on caramel cap */}
        <path
          className="glyph-highlight"
          d="M10.2 8.7 Q13.2 7.5 16.1 8.5"
          strokeWidth={1.1}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        {/* Subtle pudding flutes */}
        <path
          className="glyph-detail"
          d="M10.7 14.4 L10.1 19.4 M17.3 14.4 L17.9 19.4"
          strokeWidth={0.95}
          strokeLinecap="round"
          opacity={0.65}
          vectorEffect="non-scaling-stroke"
        />
        {/* Outer 1.25px hairline silhouette */}
        <path
          className="glyph-outline"
          d="M5.4 20.2 L7.6 9.6 C8.3 6.5 19.7 6.5 20.4 9.6 L22.6 20.2 C20.4 22.4 7.6 22.4 5.4 20.2 Z"
          strokeWidth={1.25}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    );
  }

  if (id === "kitty-paw") {
    return (
      <svg
        viewBox="0 0 28 28"
        aria-hidden="true"
        className="shape-thumbnail shape-glyph-rose"
        fill="none"
      >
        {/* Four rounded toe lobes */}
        <ellipse
          className="glyph-fill glyph-outline"
          cx="5.8"
          cy="11.4"
          rx="2.05"
          ry="2.6"
          transform="rotate(-22 5.8 11.4)"
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
        />
        <ellipse
          className="glyph-fill glyph-outline"
          cx="10.9"
          cy="7.9"
          rx="2.15"
          ry="2.75"
          transform="rotate(-8 10.9 7.9)"
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
        />
        <ellipse
          className="glyph-fill glyph-outline"
          cx="17.1"
          cy="7.9"
          rx="2.15"
          ry="2.75"
          transform="rotate(8 17.1 7.9)"
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
        />
        <ellipse
          className="glyph-fill glyph-outline"
          cx="22.2"
          cy="11.4"
          rx="2.05"
          ry="2.6"
          transform="rotate(22 22.2 11.4)"
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
        />
        {/* Plump main palm */}
        <path
          className="glyph-fill glyph-outline"
          d="M7.2 18.4 C7.2 14.8 10.2 13.3 14 13.3 C17.8 13.3 20.8 14.8 20.8 18.4 C20.8 21.8 17.9 23.2 14 23.2 C10.1 23.2 7.2 21.8 7.2 18.4 Z"
          strokeWidth={1.25}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        {/* Soft inner toe cushions + palm cushion */}
        <ellipse
          className="glyph-accent"
          cx="5.8"
          cy="11.5"
          rx="1.05"
          ry="1.35"
          transform="rotate(-22 5.8 11.5)"
        />
        <ellipse
          className="glyph-accent"
          cx="10.9"
          cy="8.0"
          rx="1.1"
          ry="1.45"
          transform="rotate(-8 10.9 8.0)"
        />
        <ellipse
          className="glyph-accent"
          cx="17.1"
          cy="8.0"
          rx="1.1"
          ry="1.45"
          transform="rotate(8 17.1 8.0)"
        />
        <ellipse
          className="glyph-accent"
          cx="22.2"
          cy="11.5"
          rx="1.05"
          ry="1.35"
          transform="rotate(22 22.2 11.5)"
        />
        <path
          className="glyph-accent"
          d="M10.5 18.9 C10.5 16.7 12.2 15.6 14 15.6 C15.8 15.6 17.5 16.7 17.5 18.9 C17.5 20.4 16.1 21.1 14 20.5 C11.9 21.1 10.5 20.4 10.5 18.9 Z"
        />
        {/* Specular highlight */}
        <path
          className="glyph-highlight"
          d="M12.3 17.0 Q14 16.2 15.7 17.0"
          strokeWidth={1}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    );
  }

  /* taro-puff (default fallback) */
  return (
    <svg
      viewBox="0 0 28 28"
      aria-hidden="true"
      className="shape-thumbnail shape-glyph-violet"
      fill="none"
    >
      {/* Plump taro mochi dome */}
      <path
        className="glyph-fill"
        d="M5 15.2 C5 9.2 9.0 6.2 14 6.2 C19.0 6.2 23 9.2 23 15.2 C23 19.8 19.2 22.0 14 22.0 C8.8 22.0 5 19.8 5 15.2 Z"
      />
      {/* Specular glaze arc */}
      <path
        className="glyph-highlight"
        d="M8.6 11.4 C9.4 9.5 11.3 8.4 13.6 8.3"
        strokeWidth={1.1}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      {/* Rosy cheeks */}
      <ellipse className="glyph-blush" cx="8.4" cy="16.4" rx="1.45" ry="0.8" />
      <ellipse className="glyph-blush" cx="19.6" cy="16.4" rx="1.45" ry="0.8" />
      {/* Eyes + smile */}
      <circle className="glyph-ink-fill" cx="10.8" cy="14.7" r="1.05" />
      <circle className="glyph-ink-fill" cx="17.2" cy="14.7" r="1.05" />
      <path
        className="glyph-detail"
        d="M12.7 16.3 Q14 17.6 15.3 16.3"
        strokeWidth={1.1}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      {/* Outer 1.25px hairline silhouette */}
      <path
        className="glyph-outline"
        d="M5 15.2 C5 9.2 9.0 6.2 14 6.2 C19.0 6.2 23 9.2 23 15.2 C23 19.8 19.2 22.0 14 22.0 C8.8 22.0 5 19.8 5 15.2 Z"
        strokeWidth={1.25}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
