export const GENERATED_IMAGES = {
  cinquecento_athens: '/src/assets/images/cinquecento_athens_fresco_1795855295272.jpg',
  leonardo_sfumato: '/src/assets/images/leonardo_sfumato_portrait_1795855295169.jpg',
  venetian_colorito: '/src/assets/images/venetian_colorito_mythology_1795855295885.jpg',
  mannerism_altarpiece: '/src/assets/images/mannerism_serpentinata_altarpiece_1795855296955.jpg',
  flemish_arnolfini: '/src/assets/images/flemish_arnolfini_oil_1795855297532.jpg',
  bramante_architecture: '/src/assets/images/renaissance_bramante_architecture_1795855297147.jpg',
} as const;

const DIRECT_PHOTO_MAP: Record<string, string> = {
  hero_athens: GENERATED_IMAGES.cinquecento_athens,
  timeline_pleno: GENERATED_IMAGES.cinquecento_athens,
  master_rafael: GENERATED_IMAGES.cinquecento_athens,
  era_cinquecento: GENERATED_IMAGES.cinquecento_athens,
  museum_italia: GENERATED_IMAGES.cinquecento_athens,

  concept_sfumato: GENERATED_IMAGES.leonardo_sfumato,
  master_leonardo: GENERATED_IMAGES.leonardo_sfumato,
  pillar_sfumato: GENERATED_IMAGES.leonardo_sfumato,

  master_tiziano: GENERATED_IMAGES.venetian_colorito,
  venetian_giorgione: GENERATED_IMAGES.venetian_colorito,
  pillar_tematica: GENERATED_IMAGES.venetian_colorito,

  concept_serpentinata: GENERATED_IMAGES.mannerism_altarpiece,
  parmigianino_cuello: GENERATED_IMAGES.mannerism_altarpiece,
  manierismo_serpentinata: GENERATED_IMAGES.mannerism_altarpiece,
  timeline_manierismo: GENERATED_IMAGES.mannerism_altarpiece,
  era_manierismo: GENERATED_IMAGES.mannerism_altarpiece,

  concept_veladuras: GENERATED_IMAGES.flemish_arnolfini,
  timeline_flandes: GENERATED_IMAGES.flemish_arnolfini,
  flemish_vaneyck: GENERATED_IMAGES.flemish_arnolfini,
  museum_flandes: GENERATED_IMAGES.flemish_arnolfini,

  pillar_arquitectura: GENERATED_IMAGES.bramante_architecture,
  arch_templete: GENERATED_IMAGES.bramante_architecture,
};

const plateCache = new Map<string, string>();

/**
 * Generates high-resolution, museum-styled raster PNG data URLs for specialized
 * analytical plates, architectural studies, and Flemish/Venetian/Mannerist masters
 * beyond the 6 primary generated artworks so every clickable item has a unique <img>.
 */
export function getArtworkImageSrc(imageKey: string): string {
  if (DIRECT_PHOTO_MAP[imageKey]) {
    return DIRECT_PHOTO_MAP[imageKey];
  }
  if (plateCache.has(imageKey)) {
    return plateCache.get(imageKey)!;
  }

  const dataUrl = renderAnalyticalPlate(imageKey);
  plateCache.set(imageKey, dataUrl);
  return dataUrl;
}

function renderAnalyticalPlate(key: string): string {
  const canvas = document.createElement('canvas');
  canvas.width = 800;
  canvas.height = 540;
  const ctx = canvas.getContext('2d');
  if (!ctx) return GENERATED_IMAGES.cinquecento_athens;

  // Warm archival paper base
  ctx.fillStyle = '#F4EFE6';
  ctx.fillRect(0, 0, 800, 540);

  // Subtle parchment grain
  for (let i = 0; i < 650; i++) {
    const gx = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    const gy = (Math.sin(i * 78.233) * 19341.123) % 1;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(120, 95, 70, 0.035)' : 'rgba(255, 255, 255, 0.05)';
    ctx.fillRect(Math.abs(gx) * 800, Math.abs(gy) * 540, 3, 2);
  }

  // Museum mat inner frame
  ctx.strokeStyle = '#1C1917';
  ctx.lineWidth = 2;
  ctx.strokeRect(26, 26, 748, 488);

  const cx = 400;
  const cy = 265;

  switch (key) {
    case 'pillar_perspectiva': {
      // Linear & aerial perspective architectural vault study
      const grad = ctx.createLinearGradient(0, 40, 0, 490);
      grad.addColorStop(0, '#4E6B8A');
      grad.addColorStop(0.5, '#C8BDA8');
      grad.addColorStop(1, '#DED5C3');
      ctx.fillStyle = grad;
      ctx.fillRect(42, 42, 716, 456);

      // Coffered vault perspective lines
      ctx.strokeStyle = 'rgba(28,25,23,0.45)';
      ctx.lineWidth = 1.5;
      for (let i = 0; i <= 8; i++) {
        const x = 42 + (716 / 8) * i;
        ctx.beginPath();
        ctx.moveTo(x, 42);
        ctx.lineTo(cx, 255);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(x, 498);
        ctx.lineTo(cx, 255);
        ctx.stroke();
      }
      // Classical arches receding
      for (let r = 240; r >= 48; r -= 48) {
        ctx.strokeStyle = '#1C1917';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, 275, r, Math.PI, 0);
        ctx.stroke();
      }
      // Vanishing point highlight
      ctx.fillStyle = '#9A3412';
      ctx.beginPath();
      ctx.arc(cx, 255, 7, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'pillar_anatomia':
    case 'master_miguelangel':
    case 'sixtina_boveda': {
      // Michelangelo Sistine vault fresco compartment & muscular Ignudi study
      ctx.fillStyle = '#2B221B';
      ctx.fillRect(42, 42, 716, 456);
      // Painted architectural ribs
      ctx.fillStyle = '#C9B99F';
      ctx.fillRect(42, 42, 716, 48);
      ctx.fillRect(42, 450, 716, 48);
      ctx.fillRect(180, 90, 440, 360);
      // Sky fresco interior
      const sky = ctx.createLinearGradient(180, 90, 620, 450);
      sky.addColorStop(0, '#6B8299');
      sky.addColorStop(1, '#DFC8A6');
      ctx.fillStyle = sky;
      ctx.fillRect(198, 108, 404, 324);

      // Sculptural figures silhouette reaching (Creation motif)
      ctx.fillStyle = '#B87C58';
      ctx.beginPath();
      ctx.ellipse(290, 305, 62, 28, -0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(248, 258, 22, 0, Math.PI * 2);
      ctx.fill();
      // Extended arm
      ctx.strokeStyle = '#B87C58';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(318, 278);
      ctx.lineTo(392, 248);
      ctx.stroke();

      // Swirling rose/violet liturgical cloak
      ctx.fillStyle = '#7E354D';
      ctx.beginPath();
      ctx.ellipse(505, 222, 78, 52, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#D7A180';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(470, 232);
      ctx.lineTo(408, 246);
      ctx.stroke();

      // Spark gap
      ctx.fillStyle = '#FDE68A';
      ctx.beginPath();
      ctx.arc(400, 247, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'sixtina_juicio': {
      // Mannerist Last Judgment vortex: dark lapis blue sky & dynamic spiral bodies
      const lapis = ctx.createLinearGradient(0, 42, 0, 498);
      lapis.addColorStop(0, '#182A52');
      lapis.addColorStop(0.6, '#233D75');
      lapis.addColorStop(1, '#3D261E');
      ctx.fillStyle = lapis;
      ctx.fillRect(42, 42, 716, 456);

      // Central radiant mandorla around Christ Judge
      const halo = ctx.createRadialGradient(cx, 210, 15, cx, 210, 145);
      halo.addColorStop(0, 'rgba(247, 213, 127, 0.92)');
      halo.addColorStop(0.5, 'rgba(205, 134, 62, 0.35)');
      halo.addColorStop(1, 'rgba(24, 42, 82, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, 210, 145, 0, Math.PI * 2);
      ctx.fill();

      // Dynamic twisting torsion arcs (ascend left, descend right)
      ctx.strokeStyle = 'rgba(235, 190, 148, 0.85)';
      ctx.lineWidth = 18;
      ctx.lineCap = 'round';
      for (let i = 0; i < 7; i++) {
        ctx.beginPath();
        ctx.arc(cx, 250, 110 + i * 24, Math.PI * 0.85, Math.PI * 1.45);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(196, 118, 78, 0.78)';
        ctx.beginPath();
        ctx.arc(cx, 250, 110 + i * 24, -Math.PI * 0.35, Math.PI * 0.25);
        ctx.stroke();
      }
      break;
    }

    case 'pillar_piramidal': {
      // Raphael Madonna del Jilguero pyramidal structure over soft Umbrian landscape
      const sky = ctx.createLinearGradient(0, 42, 0, 498);
      sky.addColorStop(0, '#8FAFC4');
      sky.addColorStop(0.55, '#D7DFD1');
      sky.addColorStop(1, '#848C5E');
      ctx.fillStyle = sky;
      ctx.fillRect(42, 42, 716, 456);

      // Golden Triangle / Pyramid overlay
      ctx.fillStyle = 'rgba(154, 52, 18, 0.16)';
      ctx.strokeStyle = '#9A3412';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx, 92);
      ctx.lineTo(585, 445);
      ctx.lineTo(215, 445);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Virgin crimson robe & ultramarine mantle
      ctx.fillStyle = '#9E2A2B';
      ctx.beginPath();
      ctx.moveTo(cx, 138);
      ctx.lineTo(475, 435);
      ctx.lineTo(325, 435);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#1D3E6E';
      ctx.beginPath();
      ctx.moveTo(cx, 235);
      ctx.lineTo(540, 435);
      ctx.lineTo(260, 435);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#F0D5B8';
      ctx.beginPath();
      ctx.arc(cx, 140, 26, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'concept_disegno':
    case 'school_comparison': {
      // Split panel: Left Florentine Sanguine/Disegno vs Right Venetian Colorito
      ctx.fillStyle = '#F2E8D5';
      ctx.fillRect(42, 42, 355, 456);
      // Sanguine chalk anatomical study lines
      ctx.strokeStyle = '#8C3B2B';
      ctx.lineWidth = 2;
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.ellipse(220, 265, 95 - i * 12, 155 - i * 16, 0.12, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(90, 265);
      ctx.lineTo(350, 265);
      ctx.moveTo(220, 90);
      ctx.lineTo(220, 440);
      ctx.stroke();

      // Right Venetian Colorito impasto
      const ven = ctx.createLinearGradient(403, 42, 758, 498);
      ven.addColorStop(0, '#1D3557');
      ven.addColorStop(0.45, '#B23A27');
      ven.addColorStop(0.8, '#D99B38');
      ven.addColorStop(1, '#3A2318');
      ctx.fillStyle = ven;
      ctx.fillRect(403, 42, 355, 456);

      // Loose painterly brush strokes
      for (let i = 0; i < 35; i++) {
        ctx.fillStyle = i % 3 === 0 ? 'rgba(244, 195, 97, 0.45)' : i % 3 === 1 ? 'rgba(180, 45, 35, 0.45)' : 'rgba(38, 70, 120, 0.45)';
        ctx.beginPath();
        ctx.ellipse(440 + (i * 47) % 280, 80 + (i * 63) % 370, 42, 14, (i % 5) * 0.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#1C1917';
      ctx.fillRect(396, 42, 8, 456);
      break;
    }

    case 'venetian_tintoretto': {
      // Dramatic diagonal perspective (Il Lavatorio)
      ctx.fillStyle = '#191614';
      ctx.fillRect(42, 42, 716, 456);
      // Marble floor diagonals
      ctx.strokeStyle = '#C9B38C';
      ctx.lineWidth = 2;
      for (let i = -3; i <= 6; i++) {
        ctx.beginPath();
        ctx.moveTo(42, 330 + i * 32);
        ctx.lineTo(660, 130);
        ctx.stroke();
      }
      // Dramatic spotlight beams
      const beam = ctx.createLinearGradient(650, 70, 150, 450);
      beam.addColorStop(0, 'rgba(255, 224, 145, 0.85)');
      beam.addColorStop(1, 'rgba(255, 224, 145, 0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(640, 70);
      ctx.lineTo(758, 180);
      ctx.lineTo(280, 498);
      ctx.lineTo(90, 410);
      ctx.closePath();
      ctx.fill();
      break;
    }

    case 'venetian_verones': {
      // Palladian banquet colonnade & silvery blue-gold tones
      const sky = ctx.createLinearGradient(0, 42, 0, 320);
      sky.addColorStop(0, '#5B7FA6');
      sky.addColorStop(1, '#DAE4EB');
      ctx.fillStyle = sky;
      ctx.fillRect(42, 42, 716, 456);

      // Marble colonnade & arches
      ctx.fillStyle = '#EDE8DC';
      for (let x = 90; x <= 670; x += 116) {
        ctx.fillRect(x, 90, 34, 240);
      }
      ctx.fillRect(42, 76, 716, 26);
      // Banquet table cloth
      ctx.fillStyle = '#FAF8F4';
      ctx.fillRect(85, 345, 630, 75);
      // Silvery crimson & gold guests
      const colors = ['#A22C29', '#D4A037', '#2A5C8A', '#4A6B4E'];
      for (let i = 0; i < 8; i++) {
        ctx.fillStyle = colors[i % 4];
        ctx.beginPath();
        ctx.arc(135 + i * 74, 330, 22, Math.PI, 0);
        ctx.fill();
      }
      break;
    }

    case 'era_quattrocento': {
      // Crisp linear Botticelli/Ghirlandaio pastel fresco
      ctx.fillStyle = '#EBF0E8';
      ctx.fillRect(42, 42, 716, 456);
      ctx.strokeStyle = '#3B5249';
      ctx.lineWidth = 2.5;
      // Architectural arcade in strict 1-point grid
      for (let i = 0; i < 4; i++) {
        ctx.strokeRect(90 + i * 155, 110, 155, 290);
        ctx.beginPath();
        ctx.arc(167 + i * 155, 165, 58, Math.PI, 0);
        ctx.stroke();
      }
      // Graceful linear figures
      ctx.strokeStyle = '#9A3412';
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.ellipse(220 + i * 180, 315, 34, 88, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      break;
    }

    case 'manierismo_espacio':
    case 'manierismo_cangianti':
    case 'manierismo_alegoria': {
      // Cangianti acid emerald, lilac, rose & tilted spatial planes
      ctx.fillStyle = '#191D24';
      ctx.fillRect(42, 42, 716, 456);

      // Asymmetrical void & towering column
      ctx.fillStyle = '#D9D2C5';
      ctx.fillRect(585, 65, 58, 410);

      // Cangianti swirling silk ribbons
      const silkColors = ['#B5658E', '#4F9D69', '#8E7CC3', '#E6B89C'];
      for (let i = 0; i < 4; i++) {
        ctx.strokeStyle = silkColors[i];
        ctx.lineWidth = 28;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(150 + i * 45, 450);
        ctx.bezierCurveTo(280, 350 - i * 25, 110, 190, 290 + i * 35, 95);
        ctx.stroke();
      }
      break;
    }

    case 'arch_sanpedro': {
      // Michelangelo St. Peter's ribbed dome + paired drum columns
      const sky = ctx.createLinearGradient(0, 42, 0, 498);
      sky.addColorStop(0, '#7FA2C4');
      sky.addColorStop(1, '#EAE0CF');
      ctx.fillStyle = sky;
      ctx.fillRect(42, 42, 716, 456);

      // Lantern
      ctx.fillStyle = '#DFD6C5';
      ctx.strokeStyle = '#1C1917';
      ctx.lineWidth = 2;
      ctx.fillRect(382, 72, 36, 46);
      ctx.strokeRect(382, 72, 36, 46);

      // Pointed double-shell dome
      ctx.fillStyle = '#C9C0B1';
      ctx.beginPath();
      ctx.moveTo(255, 295);
      ctx.quadraticCurveTo(270, 120, 400, 114);
      ctx.quadraticCurveTo(530, 120, 545, 295);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Ribs
      for (let x = -110; x <= 110; x += 55) {
        ctx.beginPath();
        ctx.moveTo(400, 114);
        ctx.quadraticCurveTo(400 + x * 0.85, 175, 400 + x, 295);
        ctx.stroke();
      }
      // Drum with paired columns
      ctx.fillStyle = '#EFE6D8';
      ctx.fillRect(245, 295, 310, 110);
      ctx.strokeRect(245, 295, 310, 110);
      for (let x = 265; x <= 515; x += 62) {
        ctx.fillStyle = '#D5CBB8';
        ctx.fillRect(x, 300, 10, 100);
        ctx.fillRect(x + 14, 300, 10, 100);
      }
      ctx.fillStyle = '#DFD4C2';
      ctx.fillRect(140, 405, 520, 68);
      ctx.strokeRect(140, 405, 520, 68);
      break;
    }

    case 'arch_laurenciana': {
      // Michelangelo's Laurentian Library triple cascading stairs in pietra serena
      ctx.fillStyle = '#F5F2EB';
      ctx.fillRect(42, 42, 716, 456);
      // Pietra serena recessed columns
      ctx.fillStyle = '#6B7278';
      for (const x of [95, 165, 605, 675]) {
        ctx.fillRect(x, 70, 28, 390);
      }
      // Flowing triple stone steps
      for (let step = 0; step < 11; step++) {
        const y = 215 + step * 24;
        const w = 180 + step * 34;
        ctx.fillStyle = step % 2 === 0 ? '#787E84' : '#8D949B';
        ctx.strokeStyle = '#1C1917';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(cx, y, w * 0.5, 18, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      break;
    }

    case 'arch_rotonda': {
      // Palladio Villa Capra symmetry elevation
      const sky = ctx.createLinearGradient(0, 42, 0, 498);
      sky.addColorStop(0, '#96B8C9');
      sky.addColorStop(0.65, '#E4EBDD');
      sky.addColorStop(1, '#798E62');
      ctx.fillStyle = sky;
      ctx.fillRect(42, 42, 716, 456);

      // Central dome
      ctx.fillStyle = '#C96F4B';
      ctx.strokeStyle = '#1C1917';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, 200, 88, Math.PI, 0);
      ctx.fill();
      ctx.stroke();

      // Cube villa body
      ctx.fillStyle = '#F5F0E6';
      ctx.fillRect(150, 200, 500, 195);
      ctx.strokeRect(150, 200, 500, 195);

      // Hexastyle Ionic pediment
      ctx.fillStyle = '#FAF7F0';
      ctx.beginPath();
      ctx.moveTo(275, 215);
      ctx.lineTo(400, 148);
      ctx.lineTo(525, 215);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      for (let i = 0; i < 6; i++) {
        ctx.fillRect(288 + i * 41, 215, 14, 145);
        ctx.strokeRect(288 + i * 41, 215, 14, 145);
      }
      // Grand staircase
      for (let s = 0; s < 5; s++) {
        ctx.fillRect(265 - s * 12, 360 + s * 12, 270 + s * 24, 12);
        ctx.strokeRect(265 - s * 12, 360 + s * 12, 270 + s * 24, 12);
      }
      break;
    }

    case 'flemish_campin': {
      // Merode Triptych domestic room with golden hearth & window
      ctx.fillStyle = '#3B281B';
      ctx.fillRect(42, 42, 716, 456);
      // 3 Triptych wooden wings
      ctx.fillStyle = '#8C5E3C';
      ctx.fillRect(58, 66, 155, 408);
      ctx.fillRect(587, 66, 155, 408);
      ctx.fillStyle = '#6E3524';
      ctx.fillRect(228, 56, 344, 428);
      // Warm window light & crimson robe
      ctx.fillStyle = '#D9E2EC';
      ctx.fillRect(258, 86, 86, 130);
      ctx.fillStyle = '#9E2A2B';
      ctx.beginPath();
      ctx.ellipse(400, 325, 85, 110, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'flemish_weyden': {
      // Van der Weyden Descent from the Cross: compressed gold box + curved figures
      ctx.fillStyle = '#C99B3B';
      ctx.fillRect(42, 42, 716, 456);
      ctx.strokeStyle = '#5C4315';
      ctx.lineWidth = 4;
      ctx.strokeRect(58, 58, 684, 424);

      // Parallel curved rhythm (Christ + swooning Virgin)
      ctx.strokeStyle = '#EED6C4';
      ctx.lineWidth = 26;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(210, 210);
      ctx.bezierCurveTo(320, 155, 480, 190, 560, 295);
      ctx.stroke();

      // Ultramarine Virgin drapery echoing the curve
      ctx.strokeStyle = '#1E3A8A';
      ctx.lineWidth = 34;
      ctx.beginPath();
      ctx.moveTo(165, 360);
      ctx.bezierCurveTo(280, 280, 440, 310, 520, 415);
      ctx.stroke();
      break;
    }

    case 'flemish_memling': {
      // Three-quarter portrait open to Bruges landscape
      ctx.fillStyle = '#1E1A17';
      ctx.fillRect(42, 42, 716, 456);
      // Open landscape window
      const land = ctx.createLinearGradient(42, 60, 42, 340);
      land.addColorStop(0, '#7FA2B8');
      land.addColorStop(1, '#6C8454');
      ctx.fillStyle = land;
      ctx.fillRect(72, 72, 656, 260);
      // Framed portrait silhouette
      ctx.fillStyle = '#2B2420';
      ctx.beginPath();
      ctx.arc(cx, 385, 145, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#E5C3A6';
      ctx.beginPath();
      ctx.ellipse(cx, 225, 48, 64, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'flemish_bosch': {
      // Garden of Earthly Delights triptych: Eden / Garden / Hell
      // Left Eden
      ctx.fillStyle = '#7AA874';
      ctx.fillRect(42, 42, 185, 456);
      // Center Garden
      ctx.fillStyle = '#9EC290';
      ctx.fillRect(235, 42, 330, 456);
      ctx.fillStyle = '#E8A598';
      ctx.beginPath();
      ctx.arc(400, 175, 58, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#4A7C8C';
      ctx.beginPath();
      ctx.arc(400, 315, 76, 0, Math.PI * 2);
      ctx.fill();
      // Right Hell
      ctx.fillStyle = '#1C1615';
      ctx.fillRect(573, 42, 185, 456);
      const fire = ctx.createRadialGradient(665, 160, 10, 665, 160, 110);
      fire.addColorStop(0, '#F59E0B');
      fire.addColorStop(1, 'rgba(153,27,27,0)');
      ctx.fillStyle = fire;
      ctx.fillRect(573, 42, 185, 250);
      break;
    }

    case 'flemish_patinir': {
      // Patinir 3-tier Chromatic Perspective (Blue distant peaks, Green middle, Brown foreground)
      const sky = ctx.createLinearGradient(0, 42, 0, 210);
      sky.addColorStop(0, '#5A89B8');
      sky.addColorStop(1, '#BFD7EA');
      ctx.fillStyle = sky;
      ctx.fillRect(42, 42, 716, 170);

      // 3. Blue distant mountains
      ctx.fillStyle = '#4F779E';
      ctx.beginPath();
      ctx.moveTo(42, 235);
      ctx.lineTo(160, 130);
      ctx.lineTo(295, 200);
      ctx.lineTo(445, 115);
      ctx.lineTo(615, 185);
      ctx.lineTo(758, 125);
      ctx.lineTo(758, 255);
      ctx.lineTo(42, 255);
      ctx.closePath();
      ctx.fill();

      // 2. Emerald middle landscape & Styx river
      ctx.fillStyle = '#4F7347';
      ctx.fillRect(42, 235, 716, 135);
      ctx.fillStyle = '#2B5B78';
      ctx.beginPath();
      ctx.moveTo(310, 235);
      ctx.quadraticCurveTo(420, 320, 360, 498);
      ctx.lineTo(490, 498);
      ctx.quadraticCurveTo(470, 320, 385, 235);
      ctx.closePath();
      ctx.fill();

      // 1. Warm brown foreground
      ctx.fillStyle = '#6E4C32';
      ctx.beginPath();
      ctx.moveTo(42, 360);
      ctx.lineTo(315, 385);
      ctx.lineTo(290, 498);
      ctx.lineTo(42, 498);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(758, 355);
      ctx.lineTo(505, 395);
      ctx.lineTo(530, 498);
      ctx.lineTo(758, 498);
      ctx.closePath();
      ctx.fill();
      break;
    }

    case 'flemish_bruegel': {
      // Bruegel Tower of Babel / Winter Hunters
      const sky = ctx.createLinearGradient(0, 42, 0, 350);
      sky.addColorStop(0, '#86A3B0');
      sky.addColorStop(1, '#DCE4E0');
      ctx.fillStyle = sky;
      ctx.fillRect(42, 42, 716, 456);

      // Spiral brick Tower of Babel
      ctx.fillStyle = '#A86442';
      ctx.strokeStyle = '#3B2316';
      ctx.lineWidth = 2;
      for (let tier = 0; tier < 6; tier++) {
        const w = 360 - tier * 42;
        const h = 44;
        const y = 410 - tier * 42;
        ctx.fillRect(cx - w / 2, y, w, h);
        ctx.strokeRect(cx - w / 2, y, w, h);
      }
      // White cloud cutting top
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.beginPath();
      ctx.ellipse(470, 175, 110, 32, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'ultima_cena': {
      // Leonardo's Last Supper: architectural refectory walls converging on Christ's head & 3 rear windows
      ctx.fillStyle = '#2B221D';
      ctx.fillRect(42, 42, 716, 456);
      // Coffered ceiling perspective
      ctx.strokeStyle = '#6D5849';
      ctx.lineWidth = 2;
      for (let i = 0; i <= 6; i++) {
        ctx.beginPath();
        ctx.moveTo(42 + i * 119, 42);
        ctx.lineTo(cx, 215);
        ctx.stroke();
      }
      // Three rear landscape windows
      ctx.fillStyle = '#8FAFC4';
      ctx.fillRect(342, 130, 116, 125);
      ctx.fillRect(245, 145, 68, 95);
      ctx.fillRect(487, 145, 68, 95);
      // Long horizontal white tablecloth
      ctx.fillStyle = '#F5F0E6';
      ctx.fillRect(88, 308, 624, 62);
      // Central Christ pyramid (crimson & lapis)
      ctx.fillStyle = '#9E2A2B';
      ctx.beginPath();
      ctx.moveTo(cx, 200);
      ctx.lineTo(cx + 46, 308);
      ctx.lineTo(cx - 46, 308);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#1D3E6E';
      ctx.beginPath();
      ctx.moveTo(cx, 210);
      ctx.lineTo(cx + 48, 308);
      ctx.lineTo(cx + 8, 308);
      ctx.closePath();
      ctx.fill();
      // 4 rhythmic groups of 3 apostles
      const groupXs = [155, 275, 525, 645];
      const robeColors = ['#8C5A3C', '#3B5E4C', '#B88B4A', '#4B5563'];
      groupXs.forEach((gx, gi) => {
        for (let j = -1; j <= 1; j++) {
          ctx.fillStyle = robeColors[(gi + j + 4) % 4];
          ctx.beginPath();
          ctx.ellipse(gx + j * 28, 272, 18, 38, j * 0.15, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#DFC3A6';
          ctx.beginPath();
          ctx.arc(gx + j * 28, 226, 10, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      break;
    }

    case 'virgen_rocas': {
      // Misty basalt cavern chiaroscuro with sfumato figures in triangle
      const cav = ctx.createRadialGradient(cx, 250, 40, cx, 260, 380);
      cav.addColorStop(0, '#4E5D5E');
      cav.addColorStop(0.5, '#2A2622');
      cav.addColorStop(1, '#14110F');
      ctx.fillStyle = cav;
      ctx.fillRect(42, 42, 716, 456);
      // Rocky grotto openings
      ctx.fillStyle = '#7391A6';
      ctx.beginPath();
      ctx.ellipse(225, 130, 55, 65, 0.2, 0, Math.PI * 2);
      ctx.ellipse(575, 140, 52, 62, -0.2, 0, Math.PI * 2);
      ctx.fill();
      // Sfumato pyramidal Madonna & Virgin blue/gold mantle
      ctx.fillStyle = '#1B3A5C';
      ctx.beginPath();
      ctx.moveTo(cx, 138);
      ctx.lineTo(525, 440);
      ctx.lineTo(275, 440);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#B88A44';
      ctx.beginPath();
      ctx.ellipse(cx, 310, 82, 105, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#D9B89C';
      ctx.beginPath();
      ctx.arc(cx, 168, 25, 0, Math.PI * 2);
      ctx.arc(325, 345, 18, 0, Math.PI * 2);
      ctx.arc(465, 355, 18, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'santa_ana': {
      // Virgin, Child & St. Anne descending pyramid against alpine blue mist
      const sky = ctx.createLinearGradient(0, 42, 0, 498);
      sky.addColorStop(0, '#7297B5');
      sky.addColorStop(0.5, '#C4D3DB');
      sky.addColorStop(1, '#4C4337');
      ctx.fillStyle = sky;
      ctx.fillRect(42, 42, 716, 456);
      // Distant alpine spires
      ctx.fillStyle = '#60819D';
      ctx.beginPath();
      ctx.moveTo(42, 230);
      ctx.lineTo(185, 110);
      ctx.lineTo(310, 215);
      ctx.lineTo(585, 105);
      ctx.lineTo(758, 225);
      ctx.lineTo(758, 300);
      ctx.lineTo(42, 300);
      ctx.closePath();
      ctx.fill();
      // Diagonal pyramid of figures
      ctx.fillStyle = '#6E4C4B';
      ctx.beginPath();
      ctx.ellipse(360, 295, 78, 128, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#234469';
      ctx.beginPath();
      ctx.ellipse(415, 345, 76, 108, 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#E0C0A4';
      ctx.beginPath();
      ctx.arc(355, 160, 24, 0, Math.PI * 2);
      ctx.arc(425, 225, 22, 0, Math.PI * 2);
      ctx.arc(485, 355, 18, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'tondo_doni': {
      // Circular tondo frame with vivid sculptural helical Holy Family
      ctx.fillStyle = '#3B2B22';
      ctx.fillRect(42, 42, 716, 456);
      // Gold tondo ring
      ctx.fillStyle = '#C99D44';
      ctx.beginPath();
      ctx.arc(cx, cy, 206, 0, Math.PI * 2);
      ctx.fill();
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, 188, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = '#A8B7A6';
      ctx.fillRect(200, 60, 400, 420);
      // Vivid Mannerist anticipation colors: coral rose, emerald, ultramarine, orange
      ctx.fillStyle = '#D96B78';
      ctx.beginPath();
      ctx.ellipse(cx - 10, cy + 30, 88, 125, -0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#25568E';
      ctx.beginPath();
      ctx.ellipse(cx - 40, cy + 95, 78, 65, 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#D98E32';
      ctx.beginPath();
      ctx.ellipse(cx + 42, cy - 10, 64, 92, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#E5BFA1';
      ctx.beginPath();
      ctx.arc(cx - 22, cy - 58, 24, 0, Math.PI * 2);
      ctx.arc(cx + 32, cy - 88, 22, 0, Math.PI * 2);
      ctx.arc(cx + 10, cy - 122, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      break;
    }

    case 'creacion_adan': {
      // Close-up of the reaching hands across the Sistine sky void
      const fresco = ctx.createLinearGradient(42, 42, 758, 498);
      fresco.addColorStop(0, '#D4CDBF');
      fresco.addColorStop(1, '#E6DEC8');
      ctx.fillStyle = fresco;
      ctx.fillRect(42, 42, 716, 456);
      // Earth slope on left
      ctx.fillStyle = '#4C6458';
      ctx.beginPath();
      ctx.moveTo(42, 498);
      ctx.lineTo(42, 310);
      ctx.quadraticCurveTo(220, 290, 320, 498);
      ctx.closePath();
      ctx.fill();
      // Adam arm extending from left
      ctx.strokeStyle = '#C99372';
      ctx.lineWidth = 28;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(155, 365);
      ctx.quadraticCurveTo(260, 255, 382, 260);
      ctx.stroke();
      // Swirling rose/plum mantle on right
      ctx.fillStyle = '#7E384E';
      ctx.beginPath();
      ctx.ellipse(595, 220, 128, 96, -0.15, 0, Math.PI * 2);
      ctx.fill();
      // Creator arm extending from right
      ctx.strokeStyle = '#D9A787';
      ctx.lineWidth = 26;
      ctx.beginPath();
      ctx.moveTo(575, 232);
      ctx.lineTo(418, 256);
      ctx.stroke();
      // Electric spark between fingertips
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(400, 258, 6, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'esculturas_ma': {
      // Three Carrara marble sculptural studies (Pieta, David, Moses) against dark slate
      ctx.fillStyle = '#252321';
      ctx.fillRect(42, 42, 716, 456);
      // Pedestals
      ctx.fillStyle = '#47423D';
      ctx.fillRect(92, 390, 175, 80);
      ctx.fillRect(312, 390, 175, 80);
      ctx.fillRect(532, 390, 175, 80);
      // 1. Pietà pyramidal marble drapery
      ctx.fillStyle = '#EAE6DF';
      ctx.beginPath();
      ctx.moveTo(180, 165);
      ctx.lineTo(255, 390);
      ctx.lineTo(105, 390);
      ctx.closePath();
      ctx.fill();
      // 2. David tall contrapposto silhouette
      ctx.fillStyle = '#F3F0EA';
      ctx.fillRect(382, 155, 36, 235);
      ctx.beginPath();
      ctx.arc(400, 132, 22, 0, Math.PI * 2);
      ctx.fill();
      // 3. Moses enthroned bearded mass
      ctx.fillStyle = '#E2DDD4';
      ctx.beginPath();
      ctx.roundRect(560, 190, 120, 200, 28);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(620, 164, 24, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'bella_jardinera': {
      // Raphael Florentine pyramidal Madonna in verdant sunlit meadow
      const sky = ctx.createLinearGradient(0, 42, 0, 498);
      sky.addColorStop(0, '#7CA1C2');
      sky.addColorStop(0.55, '#D9E5DC');
      sky.addColorStop(1, '#687C4F');
      ctx.fillStyle = sky;
      ctx.fillRect(42, 42, 716, 456);
      // Crimson & sapphire triangle
      ctx.fillStyle = '#A63434';
      ctx.beginPath();
      ctx.moveTo(cx, 125);
      ctx.lineTo(470, 440);
      ctx.lineTo(330, 440);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#204A7A';
      ctx.beginPath();
      ctx.moveTo(cx, 250);
      ctx.lineTo(540, 440);
      ctx.lineTo(275, 440);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#EFCFB4';
      ctx.beginPath();
      ctx.arc(cx, 132, 24, 0, Math.PI * 2);
      ctx.arc(335, 330, 18, 0, Math.PI * 2);
      ctx.arc(455, 355, 18, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'el_cardenal': {
      // Raphael El Cardenal (Prado): deep olive ground + glowing scarlet silk mozzetta
      ctx.fillStyle = '#242921';
      ctx.fillRect(42, 42, 716, 456);
      // White rochet sleeves
      ctx.fillStyle = '#ECE7DF';
      ctx.beginPath();
      ctx.moveTo(250, 350);
      ctx.lineTo(550, 350);
      ctx.lineTo(575, 480);
      ctx.lineTo(225, 480);
      ctx.closePath();
      ctx.fill();
      // Vivid crimson silk mozzetta pyramid
      ctx.fillStyle = '#B82528';
      ctx.beginPath();
      ctx.moveTo(cx, 200);
      ctx.lineTo(565, 435);
      ctx.lineTo(235, 435);
      ctx.closePath();
      ctx.fill();
      // Face & red biretta
      ctx.fillStyle = '#DFBC9F';
      ctx.beginPath();
      ctx.ellipse(cx, 165, 36, 46, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#A81D22';
      ctx.fillRect(356, 98, 88, 36);
      break;
    }

    case 'el_parnaso': {
      // Arched lunette around window opening with Apollo & Muses on Mount Parnassus
      const sky = ctx.createLinearGradient(0, 42, 0, 498);
      sky.addColorStop(0, '#6B8FB5');
      sky.addColorStop(1, '#C5D0B8');
      ctx.fillStyle = sky;
      ctx.fillRect(42, 42, 716, 456);
      // Laurel grove
      ctx.fillStyle = '#3B5939';
      ctx.beginPath();
      ctx.arc(210, 185, 95, 0, Math.PI * 2);
      ctx.arc(590, 185, 95, 0, Math.PI * 2);
      ctx.fill();
      // Window recess (Vatican Stanza opening)
      ctx.fillStyle = '#2B2520';
      ctx.fillRect(330, 330, 140, 168);
      // Apollo & Muses rhythmic frieze
      const museColors = ['#C88A38', '#9E3330', '#2E5B88', '#D4B46A', '#6D4873'];
      for (let i = 0; i < 7; i++) {
        ctx.fillStyle = museColors[i % museColors.length];
        ctx.beginPath();
        ctx.ellipse(140 + i * 86, 255 + Math.abs(i - 3) * 18, 22, 62, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'castiglione': {
      // Velvet silver-grey & charcoal courtier portrait in warm chiaroscuro
      ctx.fillStyle = '#8F846E';
      ctx.fillRect(42, 42, 716, 456);
      // Dark velvet coat & silvery fur collar
      ctx.fillStyle = '#21201E';
      ctx.beginPath();
      ctx.arc(cx, 430, 185, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#73706B';
      ctx.beginPath();
      ctx.ellipse(cx, 355, 130, 72, 0, 0, Math.PI * 2);
      ctx.fill();
      // White linen shirt front
      ctx.fillStyle = '#ECE6DA';
      ctx.beginPath();
      ctx.moveTo(368, 258);
      ctx.lineTo(432, 258);
      ctx.lineTo(400, 375);
      ctx.closePath();
      ctx.fill();
      // Warm face & velvet beret
      ctx.fillStyle = '#D9B192';
      ctx.beginPath();
      ctx.ellipse(cx, 198, 46, 56, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1C1B19';
      ctx.beginPath();
      ctx.ellipse(cx + 8, 140, 72, 28, -0.18, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'asuncion_tiziano': {
      // Titian's Frari Assumption: golden heavenly apex, crimson Virgin ascending, earthly apostles below
      const gold = ctx.createRadialGradient(cx, 145, 25, cx, 180, 260);
      gold.addColorStop(0, '#F8D46B');
      gold.addColorStop(0.65, '#C97B2B');
      gold.addColorStop(1, '#2D211B');
      ctx.fillStyle = gold;
      ctx.fillRect(42, 42, 716, 456);
      // Crimson Virgin ascending in center
      ctx.fillStyle = '#B82328';
      ctx.beginPath();
      ctx.ellipse(cx, 225, 54, 92, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1B3D6B';
      ctx.beginPath();
      ctx.ellipse(cx + 18, 245, 42, 76, 0.25, 0, Math.PI * 2);
      ctx.fill();
      // Earthly apostles band at bottom
      ctx.fillStyle = '#1E1A17';
      ctx.fillRect(42, 365, 716, 133);
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#9E2A2B' : '#3B5C4A';
        ctx.beginPath();
        ctx.ellipse(150 + i * 98, 435, 34, 65, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'venus_urbino': {
      // Titian Venus of Urbino: deep emerald/crimson curtain, luminous ivory bed sheets
      ctx.fillStyle = '#233229';
      ctx.fillRect(42, 42, 716, 456);
      // Left crimson curtain
      ctx.fillStyle = '#7B1E22';
      ctx.fillRect(42, 42, 370, 290);
      // Open background room
      ctx.fillStyle = '#C9B796';
      ctx.fillRect(425, 65, 300, 245);
      // Warm ivory foreground drapery
      ctx.fillStyle = '#F2EAD9';
      ctx.beginPath();
      ctx.moveTo(42, 320);
      ctx.quadraticCurveTo(380, 285, 758, 360);
      ctx.lineTo(758, 498);
      ctx.lineTo(42, 498);
      ctx.closePath();
      ctx.fill();
      // Reclining warm golden silhouette
      ctx.fillStyle = '#E6BD9E';
      ctx.beginPath();
      ctx.ellipse(355, 340, 175, 42, 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(178, 292, 28, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'carlos_v_muhlberg': {
      // Titian Charles V at Mühlberg: crepuscular crimson-gold sky, silhouetted warhorse & rider
      const dusk = ctx.createLinearGradient(0, 42, 0, 498);
      dusk.addColorStop(0, '#5E3B35');
      dusk.addColorStop(0.55, '#C47B48');
      dusk.addColorStop(1, '#2B201A');
      ctx.fillStyle = dusk;
      ctx.fillRect(42, 42, 716, 456);
      // Dark woodland on left
      ctx.fillStyle = '#1E1A15';
      ctx.fillRect(42, 42, 230, 456);
      // Black charger horse silhouette with crimson plume
      ctx.fillStyle = '#171412';
      ctx.beginPath();
      ctx.ellipse(cx + 10, 325, 130, 72, -0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(305, 345, 22, 120);
      ctx.fillRect(470, 345, 22, 120);
      // Armored Emperor silhouette + crimson sash + diagonal lance
      ctx.fillStyle = '#4B5056';
      ctx.fillRect(cx - 22, 178, 52, 120);
      ctx.fillStyle = '#9E2224';
      ctx.fillRect(cx - 18, 218, 48, 20);
      ctx.strokeStyle = '#C9A875';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(210, 145);
      ctx.lineTo(615, 355);
      ctx.stroke();
      break;
    }

    case 'danae_tiziano': {
      // Titian Danae: luminous shower of gold impasto over warm umber & crimson
      ctx.fillStyle = '#2A1D19';
      ctx.fillRect(42, 42, 716, 456);
      const shower = ctx.createRadialGradient(465, 110, 20, 430, 240, 270);
      shower.addColorStop(0, 'rgba(253, 224, 71, 0.95)');
      shower.addColorStop(0.55, 'rgba(217, 119, 6, 0.45)');
      shower.addColorStop(1, 'rgba(42, 29, 25, 0)');
      ctx.fillStyle = shower;
      ctx.fillRect(42, 42, 716, 456);
      // Gold coin strokes
      ctx.fillStyle = '#FDE047';
      for (let i = 0; i < 24; i++) {
        ctx.beginPath();
        ctx.arc(360 + ((i * 37) % 210), 90 + ((i * 53) % 240), 4, 0, Math.PI * 2);
        ctx.fill();
      }
      // Crimson velvet & reclining warm light figure
      ctx.fillStyle = '#8F2124';
      ctx.fillRect(42, 345, 716, 153);
      ctx.fillStyle = '#E8BE9E';
      ctx.beginPath();
      ctx.ellipse(340, 352, 160, 44, -0.1, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'rapto_sabinas': {
      // Giambologna 3-figure twisting marble helicoidal group
      ctx.fillStyle = '#1E2326';
      ctx.fillRect(42, 42, 716, 456);
      ctx.fillStyle = '#524D46';
      ctx.fillRect(300, 415, 200, 83);
      // Marble S-curve spiral
      ctx.strokeStyle = '#ECE7DE';
      ctx.lineWidth = 42;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(385, 410);
      ctx.bezierCurveTo(280, 315, 515, 215, 395, 95);
      ctx.stroke();
      ctx.strokeStyle = '#D6CFC4';
      ctx.lineWidth = 28;
      ctx.beginPath();
      ctx.moveTo(435, 405);
      ctx.bezierCurveTo(495, 325, 310, 260, 450, 175);
      ctx.stroke();
      break;
    }

    case 'descendimiento_pontormo': {
      // Pontormo's weightless rose, azure, acid-green circular vortex
      ctx.fillStyle = '#2B303A';
      ctx.fillRect(42, 42, 716, 456);
      const vortexColors = ['#EC9EB2', '#64A4D4', '#A8C97F', '#E27D60', '#F0D7B4'];
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        ctx.fillStyle = vortexColors[i % vortexColors.length];
        ctx.beginPath();
        ctx.ellipse(
          cx + Math.cos(ang) * 115,
          cy + Math.sin(ang) * 110,
          44,
          78,
          ang + 0.5,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
      ctx.fillStyle = '#F7EFE6';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 35, 115, 34, 0.2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'triunfo_venus_bronzino': {
      // Bronzino Mannerist Triumph of Venus: luminous ultramarine cloth & cold porcelain figures
      ctx.fillStyle = '#1A3466';
      ctx.fillRect(42, 42, 716, 456);
      // Emerald / rose drapery accents
      ctx.fillStyle = '#B83358';
      ctx.beginPath();
      ctx.ellipse(275, 425, 155, 65, -0.1, 0, Math.PI * 2);
      ctx.fill();
      // Cold alabaster twisting figures
      ctx.strokeStyle = '#F2DFD5';
      ctx.lineWidth = 36;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(310, 415);
      ctx.bezierCurveTo(440, 320, 340, 200, 460, 115);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(495, 425);
      ctx.bezierCurveTo(370, 315, 470, 210, 355, 130);
      ctx.stroke();
      break;
    }

    case 'leonor_toledo': {
      // Bronzino Eleonora of Toledo: deep lapis ground + geometric black & gold Spanish brocade
      ctx.fillStyle = '#1D416E';
      ctx.fillRect(42, 42, 716, 456);
      // Geometric brocade triangular dress
      ctx.fillStyle = '#EAE2D0';
      ctx.beginPath();
      ctx.moveTo(cx - 25, 225);
      ctx.lineTo(585, 498);
      ctx.lineTo(215, 498);
      ctx.closePath();
      ctx.fill();
      // Black arabesque brocade pattern
      ctx.fillStyle = '#1E1B18';
      for (let r = 0; r < 5; r++) {
        for (let c = -r; c <= r; c++) {
          ctx.beginPath();
          ctx.arc(cx + c * 36, 275 + r * 46, 11, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      // Impassive porcelain face & pearls
      ctx.fillStyle = '#F3DFCF';
      ctx.beginPath();
      ctx.ellipse(cx - 10, 160, 40, 52, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'palacio_te': {
      // Giulio Romano Palazzo del Te: Mannerist rusticated arcade with slipped triglyphs
      const sky = ctx.createLinearGradient(0, 42, 0, 250);
      sky.addColorStop(0, '#7898B5');
      sky.addColorStop(1, '#DCE2DC');
      ctx.fillStyle = sky;
      ctx.fillRect(42, 42, 716, 456);
      // Rusticated ochre facade
      ctx.fillStyle = '#D5BC94';
      ctx.fillRect(42, 165, 716, 333);
      // Dropped triglyph cornice detail
      ctx.fillStyle = '#B89D72';
      ctx.fillRect(42, 165, 716, 44);
      ctx.fillStyle = '#6E5A3E';
      for (let x = 85; x <= 685; x += 75) {
        const drop = (x / 75) % 2 === 1 ? 16 : 0;
        ctx.fillRect(x, 174 + drop, 28, 34);
      }
      // Rusticated arches
      ctx.fillStyle = '#2B241E';
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.arc(170 + i * 230, 355, 68, Math.PI, 0);
        ctx.lineTo(238 + i * 230, 498);
        ctx.lineTo(102 + i * 230, 498);
        ctx.closePath();
        ctx.fill();
      }
      break;
    }

    case 'entierro_orgaz': {
      // El Greco Burial of the Count of Orgaz: dark aristocratic frieze below, luminous celestial swirl above
      ctx.fillStyle = '#18181A';
      ctx.fillRect(42, 42, 716, 456);
      // Upper heavenly swirl
      const heaven = ctx.createRadialGradient(cx, 145, 20, cx, 155, 220);
      heaven.addColorStop(0, '#F6E7BE');
      heaven.addColorStop(0.55, '#6C849A');
      heaven.addColorStop(1, '#18181A');
      ctx.fillStyle = heaven;
      ctx.fillRect(42, 42, 716, 250);
      // Lower row of black-dressed Spanish nobles with white ruffs
      for (let i = 0; i < 9; i++) {
        const nx = 95 + i * 76;
        ctx.fillStyle = '#F2EDE4';
        ctx.fillRect(nx - 14, 345, 28, 8);
        ctx.fillStyle = '#DFC4AC';
        ctx.beginPath();
        ctx.arc(nx, 326, 15, 0, Math.PI * 2);
        ctx.fill();
      }
      // Golden liturgical vestments carrying Count in armor
      ctx.fillStyle = '#C99838';
      ctx.beginPath();
      ctx.ellipse(275, 425, 58, 72, 0.15, 0, Math.PI * 2);
      ctx.ellipse(525, 425, 58, 72, -0.15, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'poliptico_gante': {
      // Ghent Altarpiece: multi-wing polyptych + green meadow & radiant Mystic Lamb
      ctx.fillStyle = '#2A2018';
      ctx.fillRect(42, 42, 716, 456);
      // Upper tier panels
      const upperColors = ['#8E2828', '#1F3E6E', '#C99E3C', '#1F3E6E', '#8E2828'];
      upperColors.forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.fillRect(62 + i * 138, 62, 124, 175);
        ctx.strokeStyle = '#D4AF37';
        ctx.lineWidth = 3;
        ctx.strokeRect(62 + i * 138, 62, 124, 175);
      });
      // Lower central Adoration meadow
      ctx.fillStyle = '#4B7844';
      ctx.fillRect(190, 255, 420, 222);
      ctx.strokeStyle = '#D4AF37';
      ctx.strokeRect(190, 255, 420, 222);
      ctx.fillStyle = '#FDE68A';
      ctx.beginPath();
      ctx.arc(cx, 315, 28, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'carro_heno': {
      // Bosch Haywain Triptych: towering golden haywain flanked by Eden and Hell
      ctx.fillStyle = '#6B996E';
      ctx.fillRect(42, 42, 170, 456);
      ctx.fillStyle = '#B8AD8A';
      ctx.fillRect(220, 42, 360, 456);
      ctx.fillStyle = '#241816';
      ctx.fillRect(588, 42, 170, 456);
      // Giant golden haywain in center
      ctx.fillStyle = '#D9A738';
      ctx.beginPath();
      ctx.ellipse(cx, 305, 132, 92, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#5C3B22';
      ctx.beginPath();
      ctx.arc(325, 415, 36, 0, Math.PI * 2);
      ctx.arc(475, 415, 36, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'cazadores_nieve': {
      // Bruegel Hunters in the Snow: crisp snow valley, dark diagonal trees & hunters, alpine peaks
      const sky = ctx.createLinearGradient(0, 42, 0, 230);
      sky.addColorStop(0, '#79999B');
      sky.addColorStop(1, '#CED8D2');
      ctx.fillStyle = sky;
      ctx.fillRect(42, 42, 716, 456);
      // Snow slopes
      ctx.fillStyle = '#EFECE5';
      ctx.beginPath();
      ctx.moveTo(42, 240);
      ctx.lineTo(420, 320);
      ctx.lineTo(758, 210);
      ctx.lineTo(758, 498);
      ctx.lineTo(42, 498);
      ctx.closePath();
      ctx.fill();
      // Frozen pond
      ctx.fillStyle = '#8FA39C';
      ctx.fillRect(360, 325, 290, 95);
      // Dark silhouetted oaks along diagonal
      ctx.strokeStyle = '#1E1A17';
      ctx.lineWidth = 10;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(115 + i * 70, 390);
        ctx.lineTo(135 + i * 70, 95);
        ctx.stroke();
      }
      // Hunters
      ctx.fillStyle = '#2B241E';
      for (let i = 0; i < 3; i++) {
        ctx.fillRect(140 + i * 48, 360 + i * 16, 18, 48);
      }
      break;
    }

    case 'boda_campesina': {
      // Bruegel Peasant Wedding: diagonal wooden banquet table, ochre/vermilion folk dress
      ctx.fillStyle = '#73583D';
      ctx.fillRect(42, 42, 716, 456);
      // Diagonal white banquet table
      ctx.fillStyle = '#EDE6D8';
      ctx.beginPath();
      ctx.moveTo(75, 498);
      ctx.lineTo(540, 225);
      ctx.lineTo(685, 255);
      ctx.lineTo(310, 498);
      ctx.closePath();
      ctx.fill();
      // Guests along table
      const peasantColors = ['#9E2A2B', '#C98A32', '#2E4C6D', '#4A6344'];
      for (let i = 0; i < 7; i++) {
        ctx.fillStyle = peasantColors[i % peasantColors.length];
        ctx.beginPath();
        ctx.ellipse(190 + i * 68, 370 - i * 24, 24, 38, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    default: {
      // Archival classical geometric plate motif
      ctx.fillStyle = '#E5DEC9';
      ctx.fillRect(42, 42, 716, 456);
      ctx.strokeStyle = '#9A3412';
      ctx.lineWidth = 2;
      ctx.strokeRect(90, 80, 620, 380);
      ctx.beginPath();
      ctx.arc(cx, cy, 130, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }
  }

  return canvas.toDataURL('image/png');
}
