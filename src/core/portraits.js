import { hashString, rngFrom } from "./random.js";

const encode = (svg) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
const safeColor = (value, fallback) => /^#[0-9a-f]{6}$/i.test(value || "") ? value : fallback;

export function planetPortrait(planet) {
  const rng = rngFrom(planet.seed, "portrait");
  const colors = (planet.colors || ["#37506f", "#623f78", "#a7f3dc"]).map((color, index) =>
    safeColor(color, ["#37506f", "#623f78", "#a7f3dc"][index])
  );
  const id = `p${hashString(planet.seed).toString(16)}`;
  const spots = Array.from({ length: 9 }, (_, index) => {
    const x = Math.round(62 + rng() * 116);
    const y = Math.round(35 + rng() * 130);
    const radius = Math.round(5 + rng() * 24);
    return `<circle cx="${x}" cy="${y}" r="${radius}" fill="${colors[(index + 1) % 3]}" opacity="${(0.12 + rng() * 0.28).toFixed(2)}"/>`;
  }).join("");
  const bands = Array.from({ length: planet.type === "gas" ? 8 : 4 }, (_, index) => {
    const y = 54 + index * 17 + rng() * 4;
    return `<path d="M45 ${y} Q120 ${y - 13 + rng() * 22} 195 ${y + rng() * 5}" stroke="${colors[index % 3]}" stroke-width="${4 + rng() * 7}" opacity=".22" fill="none"/>`;
  }).join("");
  const ring = planet.rings
    ? `<ellipse cx="120" cy="110" rx="105" ry="29" fill="none" stroke="${colors[2]}" stroke-width="7" opacity=".55" transform="rotate(-12 120 110)"/>
       <ellipse cx="120" cy="110" rx="116" ry="34" fill="none" stroke="${colors[0]}" stroke-width="2" opacity=".45" transform="rotate(-12 120 110)"/>`
    : "";
  return encode(`
    <svg xmlns="http://www.w3.org/2000/svg" width="480" height="360" viewBox="0 0 240 180">
      <defs>
        <radialGradient id="${id}" cx="38%" cy="30%">
          <stop offset="0" stop-color="${colors[2]}"/>
          <stop offset=".48" stop-color="${colors[0]}"/>
          <stop offset="1" stop-color="${colors[1]}"/>
        </radialGradient>
        <filter id="${id}g"><feGaussianBlur stdDeviation="5"/></filter>
        <clipPath id="${id}c"><circle cx="120" cy="92" r="66"/></clipPath>
      </defs>
      <rect width="240" height="180" fill="#050716"/>
      ${Array.from({ length: 22 }, () => `<circle cx="${rng() * 240}" cy="${rng() * 180}" r="${rng() * 1.2}" fill="#fff" opacity="${0.25 + rng() * 0.7}"/>`).join("")}
      <circle cx="120" cy="92" r="73" fill="${planet.atmosphere || colors[2]}" opacity=".28" filter="url(#${id}g)"/>
      ${ring}
      <circle cx="120" cy="92" r="66" fill="url(#${id})"/>
      <g clip-path="url(#${id}c)">${planet.type === "gas" ? bands : spots}</g>
      <circle cx="96" cy="69" r="20" fill="#fff" opacity=".12"/>
    </svg>
  `);
}

export function speciesPortrait(species) {
  const rng = rngFrom(species.seed, "portrait");
  const a = safeColor(species.colorA, "#8fffe1");
  const b = safeColor(species.colorB, "#a996ff");
  const family = species.archetype || species.bodyType || "orb light being";
  const id = `s${hashString(species.seed).toString(16)}`;
  const silhouette = creatureSilhouette(family, a, b, rng);
  return encode(`
    <svg xmlns="http://www.w3.org/2000/svg" width="480" height="360" viewBox="0 0 240 180">
      <defs>
        <radialGradient id="${id}b"><stop stop-color="${b}" stop-opacity=".25"/><stop offset="1" stop-color="#050716" stop-opacity="0"/></radialGradient>
        <filter id="${id}g"><feGaussianBlur stdDeviation="4"/></filter>
      </defs>
      <rect width="240" height="180" fill="#050716"/>
      <circle cx="120" cy="90" r="90" fill="url(#${id}b)"/>
      ${Array.from({ length: 16 }, () => `<circle cx="${rng() * 240}" cy="${rng() * 180}" r="${rng()}" fill="${rng() > .5 ? a : b}" opacity=".45"/>`).join("")}
      <g opacity=".35" filter="url(#${id}g)">${silhouette}</g>
      <g>${silhouette}</g>
      <path d="M35 151 Q120 141 205 151" stroke="${a}" stroke-width="1" opacity=".25" fill="none"/>
    </svg>
  `);
}

export function settlementPortrait(settlement) {
  const rng = rngFrom(settlement.seed, "portrait");
  const colors = (settlement.colors || ["#243758", "#8fffe1", "#a996ff"]).map((color, index) =>
    safeColor(color, ["#243758", "#8fffe1", "#a996ff"][index])
  );
  const atmosphere = safeColor(settlement.atmosphere, colors[2]);
  const id = `c${hashString(settlement.seed).toString(16)}`;
  const buildings = Array.from({ length: 7 }, (_, index) => {
    const x = 36 + index * 28 + rng() * 10;
    const height = 24 + rng() * 46;
    const width = 11 + rng() * 13;
    const shape = index % 3 === 0
      ? `<path d="M${x - width} 142 L${x} ${142 - height - 15} L${x + width} 142Z" fill="${colors[index % 3]}" opacity=".8"/>`
      : `<rect x="${x - width / 2}" y="${142 - height}" width="${width}" height="${height}" rx="${index % 2 ? width / 2 : 2}" fill="${colors[index % 3]}" opacity=".78"/>`;
    return `${shape}<circle cx="${x}" cy="${136 - height}" r="2.2" fill="#fff" opacity=".9"/>`;
  }).join("");
  const figures = Array.from({ length: 4 }, (_, index) => {
    const x = 84 + index * 24 + rng() * 8;
    return `<circle cx="${x}" cy="133" r="3.5" fill="${atmosphere}"/><path d="M${x} 137 L${x} 151 M${x} 141 L${x - 5} 146 M${x} 141 L${x + 5} 146" stroke="${atmosphere}" stroke-width="2" stroke-linecap="round"/>`;
  }).join("");
  return encode(`
    <svg xmlns="http://www.w3.org/2000/svg" width="480" height="360" viewBox="0 0 240 180">
      <defs>
        <linearGradient id="${id}sky" x2="0" y2="1"><stop stop-color="#050716"/><stop offset="1" stop-color="${colors[0]}" stop-opacity=".58"/></linearGradient>
        <radialGradient id="${id}glow"><stop stop-color="${atmosphere}" stop-opacity=".38"/><stop offset="1" stop-color="${atmosphere}" stop-opacity="0"/></radialGradient>
        <filter id="${id}blur"><feGaussianBlur stdDeviation="5"/></filter>
      </defs>
      <rect width="240" height="180" fill="url(#${id}sky)"/>
      ${Array.from({ length: 18 }, () => `<circle cx="${rng() * 240}" cy="${rng() * 110}" r="${rng()}" fill="#fff" opacity=".5"/>`).join("")}
      <circle cx="120" cy="117" r="84" fill="url(#${id}glow)" filter="url(#${id}blur)"/>
      <path d="M0 145 Q55 128 112 144 T240 140 V180 H0Z" fill="${colors[1]}" opacity=".42"/>
      <g opacity=".35" filter="url(#${id}blur)">${buildings}</g>
      ${buildings}
      <ellipse cx="120" cy="121" rx="42" ry="12" fill="none" stroke="${atmosphere}" stroke-width="2" opacity=".55"/>
      ${figures}
    </svg>
  `);
}

function creatureSilhouette(type, a, b, rng) {
  const eye = `<circle cx="120" cy="84" r="4" fill="#fff"/><circle cx="121" cy="84" r="2" fill="${b}"/>`;
  const legs = (count, radius = 31) => Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    const x = 120 + Math.cos(angle) * radius;
    const y = 102 + Math.sin(angle) * radius * .35;
    return `<path d="M${120 + Math.cos(angle) * 20} ${101 + Math.sin(angle) * 8} Q${x} ${y + 10} ${x + Math.cos(angle) * 9} ${y + 26}" stroke="${b}" stroke-width="4" stroke-linecap="round" fill="none"/>`;
  }).join("");
  if (type.includes("jelly") || type.includes("medusa")) {
    return `<path d="M79 92 Q82 45 120 43 Q158 45 161 92 Q143 104 79 92" fill="${a}" opacity=".82"/>${Array.from({ length: 7 }, (_, i) => `<path d="M${88 + i * 11} 91 Q${82 + i * 14} 124 ${91 + i * 10} 145" stroke="${b}" stroke-width="3" fill="none"/>`).join("")}${eye}`;
  }
  if (type.includes("worm") || type.includes("serpent") || type.includes("ribbon") || type.includes("coil")) {
    return `<path d="M42 112 C70 48 96 145 126 79 C153 20 173 146 205 68" stroke="${a}" stroke-width="18" stroke-linecap="round" fill="none"/><circle cx="202" cy="68" r="13" fill="${b}"/>`;
  }
  if (type.includes("wing") || type.includes("manta") || type.includes("kite") || type.includes("ray")) {
    return `<path d="M116 91 Q71 40 39 69 Q68 99 108 112 L120 139 L132 112 Q172 99 201 69 Q169 40 124 91Z" fill="${a}" opacity=".82"/><path d="M120 65 L120 129" stroke="${b}" stroke-width="5"/>${eye}`;
  }
  if (type.includes("plant") || type.includes("fungal") || type.includes("flower") || type.includes("reed")) {
    return `<path d="M113 145 Q105 103 119 73 Q132 106 126 145Z" fill="${a}"/>${Array.from({ length: 7 }, (_, i) => { const angle = i / 7 * Math.PI * 2; return `<ellipse cx="${120 + Math.cos(angle) * 27}" cy="${70 + Math.sin(angle) * 18}" rx="12" ry="25" fill="${i % 2 ? a : b}" transform="rotate(${angle * 57} ${120 + Math.cos(angle) * 27} ${70 + Math.sin(angle) * 18})"/>`; }).join("")}<circle cx="120" cy="70" r="15" fill="${b}"/>`;
  }
  if (type.includes("shell") || type.includes("snail") || type.includes("spiral")) {
    return `<ellipse cx="127" cy="108" rx="66" ry="29" fill="${a}"/><circle cx="112" cy="85" r="42" fill="${b}"/><path d="M112 58 C146 60 147 108 110 109 C81 109 78 73 105 71 C126 70 129 94 111 96" stroke="${a}" stroke-width="6" fill="none"/><circle cx="182" cy="91" r="5" fill="#fff"/>`;
  }
  if (type.includes("orb") || type.includes("light") || type.includes("star")) {
    return `<circle cx="120" cy="90" r="39" fill="${a}"/><ellipse cx="120" cy="90" rx="69" ry="22" fill="none" stroke="${b}" stroke-width="4" transform="rotate(-18 120 90)"/><ellipse cx="120" cy="90" rx="69" ry="22" fill="none" stroke="${b}" stroke-width="2" transform="rotate(57 120 90)"/>${eye}`;
  }
  if (type.includes("colony") || type.includes("mote") || type.includes("swarm")) {
    return Array.from({ length: 15 }, (_, i) => `<circle cx="${72 + rng() * 96}" cy="${48 + rng() * 86}" r="${4 + rng() * 12}" fill="${i % 2 ? a : b}" opacity="${.55 + rng() * .4}"/>`).join("");
  }
  return `<ellipse cx="120" cy="91" rx="42" ry="31" fill="${a}"/><path d="M91 72 L77 43 L108 66 M149 72 L163 43 L132 66" fill="${b}"/>${legs(type.includes("insect") || type.includes("crab") ? 8 : 6)}${eye}`;
}
