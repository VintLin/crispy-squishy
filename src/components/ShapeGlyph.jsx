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

  if (id === "tomato") {
    return (
      <svg
        viewBox="0 0 28 28"
        aria-hidden="true"
        className="shape-thumbnail shape-glyph-tomato"
        fill="none"
      >
        <path
          className="glyph-fill glyph-outline"
          d="M14 7.1 C9.1 5.6 5.3 8.9 5.4 14.3 C5.5 19.8 9.1 23.1 14 23.1 C18.9 23.1 22.5 19.8 22.6 14.3 C22.7 8.9 18.9 5.6 14 7.1 Z"
          strokeWidth={1.25}
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          className="glyph-accent"
          d="M14 7.2 C12.1 7.0 10.7 8.0 9.6 9.0 C11.2 9.2 12.3 9.8 14 10.2 C15.7 9.8 16.8 9.2 18.4 9.0 C17.3 8.0 15.9 7.0 14 7.2 Z"
        />
        <path
          className="glyph-highlight"
          d="M9.2 13.0 C9.0 15.8 10.2 18.1 12.0 19.0"
          strokeWidth={1.1}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          className="glyph-detail"
          d="M14 7.5 L14 4.7 M14 5.3 L11.7 4.3 M14 5.3 L16.3 4.3"
          strokeWidth={1}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    );
  }

  if (id === "shrimp") {
    return (
      <svg
        viewBox="0 0 28 28"
        aria-hidden="true"
        className="shape-thumbnail shape-glyph-shrimp"
        fill="none"
      >
        <path
          className="glyph-fill glyph-outline"
          d="M5.0 15.8 C6.2 9.0 12.1 6.1 17.6 8.1 C21.9 9.6 23.0 13.2 21.2 16.8 C19.6 20.0 15.4 21.7 11.7 20.2 C9.7 19.4 8.5 17.8 7.7 16.5 L5.0 18.8 L5.9 14.8 Z"
          strokeWidth={1.25}
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          className="glyph-accent"
          d="M8.0 15.8 C10.3 10.7 15.4 9.4 19.5 11.3 C20.7 11.9 21.4 12.8 21.5 13.7 C18.6 12.5 15.6 12.3 13.0 13.6 C11.2 14.5 10.0 15.6 8.0 15.8 Z"
        />
        <path
          className="glyph-detail"
          d="M11.0 11.0 L11.6 18.7 M14.1 9.5 L14.5 19.4 M17.2 9.8 L17.3 18.5"
          strokeWidth={0.8}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          className="glyph-highlight"
          d="M10.0 13.0 C12.1 10.8 14.7 10.1 16.8 10.5"
          strokeWidth={1.1}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <circle className="glyph-ink-fill" cx="19.2" cy="10.6" r="0.75" />
      </svg>
    );
  }

  if (id === "fried-egg") {
    return (
      <svg
        viewBox="0 0 28 28"
        aria-hidden="true"
        className="shape-thumbnail shape-glyph-egg"
        fill="none"
      >
        <path
          className="glyph-fill glyph-outline"
          d="M5.0 15.8 C4.1 12.6 6.4 10.2 9.4 9.7 C10.0 6.6 13.3 5.1 16.0 6.2 C18.2 5.6 21.7 7.4 21.2 10.4 C24.1 11.7 24.0 15.7 21.6 17.4 C21.0 20.5 17.8 22.4 14.8 21.5 C11.9 23.0 8.7 21.4 8.0 19.3 C6.2 19.0 5.2 17.7 5.0 15.8 Z"
          strokeWidth={1.25}
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <circle className="glyph-yolk" cx="14.6" cy="14.3" r="3.55" />
        <path
          className="glyph-highlight"
          d="M12.8 12.6 C13.5 11.8 14.5 11.6 15.4 11.9"
          strokeWidth={1}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          className="glyph-detail"
          d="M7.0 14.0 C7.4 12.5 8.3 11.7 9.5 11.4"
          strokeWidth={0.95}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    );
  }

  if (id === "strawberry-mochi") {
    return (
      <svg
        viewBox="0 0 28 28"
        aria-hidden="true"
        className="shape-thumbnail shape-glyph-mochi"
        fill="none"
      >
        {/* Plump snow-white mochi base */}
        <path
          className="glyph-fill"
          d="M5.2 17.6 C5.2 13.4 8.0 11.4 14 11.4 C20.0 11.4 22.8 13.4 22.8 17.6 C22.8 21.4 19.3 23.0 14 23.0 C8.7 23.0 5.2 21.4 5.2 17.6 Z"
        />
        {/* Peeking juicy red strawberry dome on top */}
        <path
          className="glyph-accent"
          d="M8.8 12.6 C9.2 8.2 11.4 5.4 14 5.2 C16.6 5.4 18.8 8.2 19.2 12.6 C17.5 13.6 10.5 13.6 8.8 12.6 Z"
        />
        {/* Soft collar curve separating mochi & berry */}
        <path
          className="glyph-detail"
          d="M8.6 12.6 Q14 14.5 19.4 12.6"
          strokeWidth={1.0}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        {/* Tiny strawberry seeds */}
        <circle className="glyph-highlight-fill" cx="12.2" cy="8.9" r="0.65" />
        <circle className="glyph-highlight-fill" cx="15.8" cy="8.9" r="0.65" />
        <circle className="glyph-highlight-fill" cx="14.0" cy="10.8" r="0.65" />
        {/* Petite green leaves tucked at the rim */}
        <path
          className="glyph-detail"
          d="M17.4 12.1 C19.2 10.6 21.0 10.8 21.8 11.9 M18.3 12.6 C19.9 12.0 21.1 12.6 21.6 13.7"
          strokeWidth={1.0}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        {/* Specular highlight on plump mochi */}
        <path
          className="glyph-highlight"
          d="M8.1 16.5 C8.2 18.5 9.3 20.1 11.1 20.8"
          strokeWidth={1.1}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        {/* Outer silhouette */}
        <path
          className="glyph-outline"
          d="M8.8 12.2 C9.2 8.0 11.4 5.4 14 5.2 C16.6 5.4 18.8 8.0 19.2 12.2 C21.5 13.1 22.8 14.9 22.8 17.6 C22.8 21.4 19.3 23.0 14 23.0 C8.7 23.0 5.2 21.4 5.2 17.6 C5.2 14.9 6.5 13.1 8.8 12.2 Z"
          strokeWidth={1.25}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    );
  }

  if (id === "croissant") {
    return (
      <svg
        viewBox="0 0 28 28"
        aria-hidden="true"
        className="shape-thumbnail shape-glyph-croissant"
        fill="none"
      >
        {/* Classic French crescent body: plump center arching down to tapered horns */}
        <path
          className="glyph-fill"
          d="M4.2 19.4 C4.4 12.6 8.4 7.6 14 7.6 C19.6 7.6 23.6 12.6 23.8 19.4 C23.8 21.0 21.8 21.6 20.4 20.4 C19.0 19.1 17.4 17.2 14 17.2 C10.6 17.2 9.0 19.1 7.6 20.4 C6.2 21.6 4.2 21.0 4.2 19.4 Z"
        />
        {/* Golden toasted central roll shading */}
        <path
          className="glyph-accent"
          d="M10.4 8.6 C11.6 7.9 12.8 7.6 14 7.6 C15.2 7.6 16.4 7.9 17.6 8.6 C17.1 12.0 16.4 15.2 15.8 17.3 C14.6 17.1 13.4 17.1 12.2 17.3 C11.6 15.2 10.9 12.0 10.4 8.6 Z"
        />
        {/* Layered spiral pastry fold creases */}
        <path
          className="glyph-detail"
          d="M10.4 8.8 C11.1 11.8 11.7 14.8 12.1 17.2 M17.6 8.8 C16.9 11.8 16.3 14.8 15.9 17.2 M6.9 12.4 C8.2 14.3 9.2 16.4 9.5 18.6 M21.1 12.4 C19.8 14.3 18.8 16.4 18.5 18.6"
          strokeWidth={1.0}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        {/* Baked egg-wash highlight on center crown */}
        <path
          className="glyph-highlight"
          d="M11.6 10.2 Q14 9.2 16.4 10.2"
          strokeWidth={1.1}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        {/* Outer 1.25px hairline silhouette */}
        <path
          className="glyph-outline"
          d="M4.2 19.4 C4.4 12.6 8.4 7.6 14 7.6 C19.6 7.6 23.6 12.6 23.8 19.4 C23.8 21.0 21.8 21.6 20.4 20.4 C19.0 19.1 17.4 17.2 14 17.2 C10.6 17.2 9.0 19.1 7.6 20.4 C6.2 21.6 4.2 21.0 4.2 19.4 Z"
          strokeWidth={1.25}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    );
  }

  if (id === "macaron") {
    return (
      <svg
        viewBox="0 0 28 28"
        aria-hidden="true"
        className="shape-thumbnail shape-glyph-macaron"
        fill="none"
      >
        {/* Top smooth arched pink meringue shell */}
        <path
          className="glyph-fill"
          d="M5.2 12.2 C5.4 8.0 9.1 6.2 14 6.2 C18.9 6.2 22.6 8.0 22.8 12.2 Z"
        />
        {/* Bottom smooth cloud-blue shell */}
        <path
          className="glyph-accent"
          d="M5.2 16.8 L22.8 16.8 C22.5 20.5 18.8 22.0 14 22.0 C9.2 22.0 5.5 20.5 5.2 16.8 Z"
        />
        {/* Plump cream filling band */}
        <path
          className="glyph-highlight-fill"
          d="M6.0 12.8 L22.0 12.8 C22.6 13.8 22.6 15.2 22.0 16.2 L6.0 16.2 C5.4 15.2 5.4 13.8 6.0 12.8 Z"
        />
        {/* Signature ruffled lace pied (skirt) lines */}
        <path
          className="glyph-detail"
          d="M5.4 12.4 Q7.2 13.3 9.0 12.4 Q10.8 13.3 12.6 12.4 Q14.4 13.3 16.2 12.4 Q18.0 13.3 19.8 12.4 Q21.3 13.2 22.6 12.4"
          strokeWidth={0.95}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          className="glyph-detail"
          d="M5.4 16.6 Q7.2 15.7 9.0 16.6 Q10.8 15.7 12.6 16.6 Q14.4 15.7 16.2 16.6 Q18.0 15.7 19.8 16.6 Q21.3 15.8 22.6 16.6"
          strokeWidth={0.95}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        {/* Glossy highlight on smooth top dome */}
        <path
          className="glyph-highlight"
          d="M9.4 9.0 Q14 7.7 18.6 9.0"
          strokeWidth={1.1}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        {/* Outer 1.25px hairline silhouette */}
        <path
          className="glyph-outline"
          d="M5.2 12.2 C5.4 8.0 9.1 6.2 14 6.2 C18.9 6.2 22.6 8.0 22.8 12.2 C23.3 13.6 23.3 15.4 22.8 16.8 C22.5 20.5 18.8 22.0 14 22.0 C9.2 22.0 5.5 20.5 5.2 16.8 C4.7 15.4 4.7 13.6 5.2 12.2 Z"
          strokeWidth={1.25}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    );
  }

  if (id === "chestnut") {
    return (
      <svg
        viewBox="0 0 28 28"
        aria-hidden="true"
        className="shape-thumbnail shape-glyph-chestnut"
        fill="none"
      >
        {/* Onion/teardrop roasted chestnut body */}
        <path
          className="glyph-fill"
          d="M14 4.8 C15.2 7.6 22.2 10.4 22.2 16.8 C22.2 20.8 18.9 22.8 14 22.8 C9.1 22.8 5.8 20.8 5.8 16.8 C5.8 10.4 12.8 7.6 14 4.8 Z"
        />
        {/* Matte pale oatmeal hilum base */}
        <path
          className="glyph-accent"
          d="M6.8 19.4 Q14 17.4 21.2 19.4 C20.0 21.7 17.4 22.8 14 22.8 C10.6 22.8 8.0 21.7 6.8 19.4 Z"
        />
        {/* Smiling golden roasted split across front belly */}
        <path
          className="glyph-yolk"
          d="M9.4 14.5 Q14 16.7 18.6 14.5 Q14 15.2 9.4 14.5 Z"
        />
        <path
          className="glyph-detail"
          d="M9.0 14.4 Q14 16.6 19.0 14.4 M7.1 19.2 Q14 17.4 20.9 19.2"
          strokeWidth={0.95}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        {/* Glossy shell highlight */}
        <path
          className="glyph-highlight"
          d="M9.6 11.4 C8.8 12.8 8.5 14.2 8.7 15.6"
          strokeWidth={1.1}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        {/* Outer 1.25px hairline silhouette */}
        <path
          className="glyph-outline"
          d="M14 4.8 C15.2 7.6 22.2 10.4 22.2 16.8 C22.2 20.8 18.9 22.8 14 22.8 C9.1 22.8 5.8 20.8 5.8 16.8 C5.8 10.4 12.8 7.6 14 4.8 Z"
          strokeWidth={1.25}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    );
  }

  if (id === "jelly-bear") {
    return (
      <svg
        viewBox="0 0 28 28"
        aria-hidden="true"
        className="shape-thumbnail shape-glyph-mint"
        fill="none"
      >
        {/* Distinct teddy bear silhouette: round ears, head, neck waist, arms, belly, seated feet */}
        <path
          className="glyph-fill"
          d="M7.6 8.2 C6.6 6.2 9.2 4.6 11.0 6.4 C12.0 6.0 16.0 6.0 17.0 6.4 C18.8 4.6 21.4 6.2 20.4 8.2 C21.2 9.8 20.8 12.0 19.2 13.0 C21.6 13.8 22.4 16.4 20.6 17.9 C21.4 19.8 20.5 22.4 17.8 22.8 C16.3 23.0 15.3 22.2 14 22.2 C12.7 22.2 11.7 23.0 10.2 22.8 C7.5 22.4 6.6 19.8 7.4 17.9 C5.6 16.4 6.4 13.8 8.8 13.0 C7.2 12.0 6.8 9.8 7.6 8.2 Z"
        />
        {/* Soft cream-mint tummy & muzzle pads */}
        <ellipse className="glyph-accent" cx="14" cy="17.8" rx="3.2" ry="2.6" />
        <ellipse className="glyph-accent" cx="14" cy="11.3" rx="2.1" ry="1.45" />
        {/* Cute bear eyes & nose */}
        <circle className="glyph-ink-fill" cx="11.5" cy="9.9" r="0.85" />
        <circle className="glyph-ink-fill" cx="16.5" cy="9.9" r="0.85" />
        <ellipse className="glyph-ink-fill" cx="14" cy="11.0" rx="1.0" ry="0.65" />
        {/* Glossy gummy sheen */}
        <path
          className="glyph-highlight"
          d="M9.4 8.4 C10.4 7.4 12.0 7.1 13.6 7.2"
          strokeWidth={1.0}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        {/* Outer 1.25px hairline silhouette */}
        <path
          className="glyph-outline"
          d="M7.6 8.2 C6.6 6.2 9.2 4.6 11.0 6.4 C12.0 6.0 16.0 6.0 17.0 6.4 C18.8 4.6 21.4 6.2 20.4 8.2 C21.2 9.8 20.8 12.0 19.2 13.0 C21.6 13.8 22.4 16.4 20.6 17.9 C21.4 19.8 20.5 22.4 17.8 22.8 C16.3 23.0 15.3 22.2 14 22.2 C12.7 22.2 11.7 23.0 10.2 22.8 C7.5 22.4 6.6 19.8 7.4 17.9 C5.6 16.4 6.4 13.8 8.8 13.0 C7.2 12.0 6.8 9.8 7.6 8.2 Z"
          strokeWidth={1.25}
          strokeLinecap="round"
          strokeLinejoin="round"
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
