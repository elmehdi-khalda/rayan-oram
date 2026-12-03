export interface MoroccoLayerPlacement {
  name: string;
  resourceName: string;
  worldPosition?: [number, number, number];
  size: [number, number]; // [widthZ, heightY]
  crop: [number, number, number, number]; // [x, y, w, h] normalized 0..1
  flipX?: boolean;
  mistFade?: boolean;
  featherSides?: boolean;
  allowInteriorWhiteHoles?: boolean;
  extraBgSeeds?: Array<[number, number]>;
  isBackground?: boolean;
  atlasTargetWidth: number;
}

export const MOROCCO_LAYERS: Record<string, MoroccoLayerPlacement> = {
  tree_1: {
    name: 'tree_1',
    resourceName: 'morocco/well',
    worldPosition: [-19.35, 0, 26.02],
    size: [10.8, 10.8],
    crop: [0.04, 0.05, 0.92, 0.87],
    allowInteriorWhiteHoles: false,
    extraBgSeeds: [
      [0.45, 0.36],
      [0.57, 0.38],
      [0.49, 0.2],
      [0.53, 0.2],
    ],
    atlasTargetWidth: 1024,
  },
  walker_1: {
    name: 'walker_1',
    resourceName: 'morocco/fireman_standing',
    worldPosition: [-20.8, 0, 31.2],
    size: [2.25, 3.1],
    crop: [0.24, 0.05, 0.52, 0.91],
    allowInteriorWhiteHoles: false,
    extraBgSeeds: [[0.69, 0.61]],
    atlasTargetWidth: 420,
  },
  fireman_1: {
    name: 'fireman_1',
    resourceName: 'morocco/fireman_rescuer',
    worldPosition: [-20.0, 0, 41.2],
    size: [2.45, 2.75],
    crop: [0.12, 0.04, 0.8, 0.89],
    allowInteriorWhiteHoles: false,
    atlasTargetWidth: 460,
  },
  fireman_2: {
    name: 'fireman_2',
    resourceName: 'morocco/fireman_standing',
    worldPosition: [-14.5, 0, 37.5],
    size: [2.15, 3.0],
    crop: [0.24, 0.05, 0.52, 0.91],
    flipX: true,
    allowInteriorWhiteHoles: false,
    extraBgSeeds: [[0.31, 0.61]],
    atlasTargetWidth: 400,
  },
  fireman_3: {
    name: 'fireman_3',
    resourceName: 'morocco/fireman_rescuer',
    worldPosition: [-11.5, 0, 62.0],
    size: [2.45, 2.75],
    crop: [0.12, 0.04, 0.8, 0.89],
    flipX: true,
    allowInteriorWhiteHoles: false,
    atlasTargetWidth: 460,
  },
  fireman_4: {
    name: 'fireman_4',
    resourceName: 'morocco/fireman_standing',
    worldPosition: [-29.0, 0, 88.2],
    size: [2.15, 3.0],
    crop: [0.24, 0.05, 0.52, 0.91],
    allowInteriorWhiteHoles: false,
    extraBgSeeds: [[0.69, 0.61]],
    atlasTargetWidth: 400,
  },
  fireman_5: {
    name: 'fireman_5',
    resourceName: 'morocco/fireman_rescuer',
    worldPosition: [-43.5, 0, 112.5],
    size: [2.35, 2.65],
    crop: [0.12, 0.04, 0.8, 0.89],
    allowInteriorWhiteHoles: false,
    atlasTargetWidth: 440,
  },
  fireman_6: {
    name: 'fireman_6',
    resourceName: 'morocco/fireman_standing',
    worldPosition: [-47.0, 0, 106.5],
    size: [2.1, 2.95],
    crop: [0.24, 0.05, 0.52, 0.91],
    flipX: true,
    allowInteriorWhiteHoles: false,
    extraBgSeeds: [[0.31, 0.61]],
    atlasTargetWidth: 400,
  },
  argan_1: {
    name: 'argan_1',
    resourceName: 'morocco/argan',
    worldPosition: [-21.5, 0, 77.5],
    size: [6.4, 8.0],
    crop: [0.02, 0.08, 0.96, 0.81],
    allowInteriorWhiteHoles: true,
    atlasTargetWidth: 680,
  },
  argan_2: {
    name: 'argan_2',
    resourceName: 'morocco/argan',
    worldPosition: [-34.0, 0, 144.0],
    size: [6.5, 8.1],
    crop: [0.02, 0.08, 0.96, 0.81],
    flipX: true,
    allowInteriorWhiteHoles: true,
    atlasTargetWidth: 680,
  },
  land_back_1: {
    name: 'land_back_1',
    resourceName: 'morocco/houses',
    size: [26.0, 8.6],
    crop: [0.01, 0.22, 0.98, 0.58],
    featherSides: true,
    allowInteriorWhiteHoles: false,
    atlasTargetWidth: 1120,
  },
  land_back_2: {
    name: 'land_back_2',
    resourceName: 'morocco/excavation',
    size: [33.56, 15.5],
    crop: [0.01, 0.02, 0.98, 0.91],
    featherSides: true,
    allowInteriorWhiteHoles: false,
    atlasTargetWidth: 1200,
  },
  land_back_3: {
    name: 'land_back_3',
    resourceName: 'morocco/houses',
    size: [26.56, 8.8],
    crop: [0.01, 0.22, 0.98, 0.58],
    flipX: true,
    featherSides: true,
    allowInteriorWhiteHoles: false,
    atlasTargetWidth: 1120,
  },
  land_front_3: {
    name: 'land_front_3',
    resourceName: 'morocco/argan',
    size: [6.6, 8.2],
    crop: [0.02, 0.08, 0.96, 0.81],
    flipX: true,
    allowInteriorWhiteHoles: true,
    atlasTargetWidth: 680,
  },
  land_back_4: {
    name: 'land_back_4',
    resourceName: 'morocco/excavation',
    size: [29.0, 13.5],
    crop: [0.01, 0.02, 0.98, 0.91],
    flipX: true,
    featherSides: true,
    allowInteriorWhiteHoles: false,
    atlasTargetWidth: 1100,
  },
  land_back_5: {
    name: 'land_back_5',
    resourceName: 'morocco/excavation',
    size: [118.66, 48.0],
    crop: [0.01, 0.02, 0.98, 0.91],
    mistFade: true,
    featherSides: true,
    allowInteriorWhiteHoles: false,
    atlasTargetWidth: 1200,
  },
  land_front_7: {
    name: 'land_front_7',
    resourceName: 'morocco/houses',
    size: [16.5, 5.8],
    crop: [0.01, 0.22, 0.98, 0.58],
    featherSides: true,
    allowInteriorWhiteHoles: false,
    atlasTargetWidth: 960,
  },
  background_2: {
    name: 'background_2',
    resourceName: 'atlas/texture',
    size: [229.63, 64.29],
    crop: [0, 0, 1, 1],
    isBackground: true,
    atlasTargetWidth: 1200,
  },
};

interface PackedItem {
  name: string;
  paintCanvas: HTMLCanvasElement;
  maskCanvas: HTMLCanvasElement;
  solidMask: Uint8Array;
  originW: number;
  originH: number;
  planeW: number;
  planeH: number;
  sdfPadW: number;
  sdfPadH: number;
  sdfCellW: number;
  sdfCellH: number;
  sdfScaleX: number;
  sdfScaleY: number;
}

function getSourceDimensions(img: CanvasImageSource): { w: number; h: number } {
  const anyImg = img as { naturalWidth?: number; naturalHeight?: number; width?: number; height?: number };
  return {
    w: Number(anyImg.naturalWidth || anyImg.width || 1),
    h: Number(anyImg.naturalHeight || anyImg.height || 1),
  };
}

function extractCutout(
  img: CanvasImageSource,
  spec: MoroccoLayerPlacement
): { paintCanvas: HTMLCanvasElement; maskCanvas: HTMLCanvasElement; solidMask: Uint8Array; w: number; h: number } {
  const { w: srcTotalW, h: srcTotalH } = getSourceDimensions(img);
  const sx = Math.round(spec.crop[0] * srcTotalW);
  const sy = Math.round(spec.crop[1] * srcTotalH);
  const sw = Math.max(2, Math.round(spec.crop[2] * srcTotalW));
  const sh = Math.max(2, Math.round(spec.crop[3] * srcTotalH));

  const outW = spec.atlasTargetWidth;
  const outH = Math.max(8, Math.round(outW * (spec.size[1] / spec.size[0])));

  const paintCanvas = document.createElement('canvas');
  paintCanvas.width = outW;
  paintCanvas.height = outH;
  const pCtx = paintCanvas.getContext('2d')!;
  pCtx.save();
  if (spec.flipX) {
    pCtx.translate(outW, 0);
    pCtx.scale(-1, 1);
  }
  pCtx.drawImage(img, sx, sy, sw, sh, 0, 0, outW, outH);
  pCtx.restore();

  const imgData = pCtx.getImageData(0, 0, outW, outH);
  const px = imgData.data;
  const total = outW * outH;
  const bg = new Uint8Array(total);
  const queue = new Int32Array(total);
  let qHead = 0;
  let qTail = 0;

  const isNearWhiteBg = (idx: number, minLum: number, maxChroma: number): boolean => {
    const o = idx * 4;
    const r = px[o];
    const g = px[o + 1];
    const b = px[o + 2];
    const hi = r > g ? (r > b ? r : b) : g > b ? g : b;
    const lo = r < g ? (r < b ? r : b) : g < b ? g : b;
    return lo >= minLum && hi - lo <= maxChroma;
  };

  const enqueue = (idx: number) => {
    if (!bg[idx] && isNearWhiteBg(idx, 236, 16)) {
      bg[idx] = 1;
      queue[qTail++] = idx;
    }
  };

  // Seed outer border perimeter
  for (let x = 0; x < outW; x++) {
    enqueue(x);
    enqueue((outH - 1) * outW + x);
  }
  for (let y = 1; y < outH - 1; y++) {
    enqueue(y * outW);
    enqueue(y * outW + (outW - 1));
  }

  // Optional explicit interior sky-gap seeds (e.g., inside well tripod or rope loops)
  if (spec.extraBgSeeds) {
    for (const [nx, ny] of spec.extraBgSeeds) {
      const gx = Math.max(0, Math.min(outW - 1, Math.round(nx * outW)));
      const gy = Math.max(0, Math.min(outH - 1, Math.round(ny * outH)));
      const radius = 5;
      for (let dy = -radius; dy <= radius; dy++) {
        for (let dx = -radius; dx <= radius; dx++) {
          const xx = gx + dx;
          const yy = gy + dy;
          if (xx >= 0 && xx < outW && yy >= 0 && yy < outH) {
            enqueue(yy * outW + xx);
          }
        }
      }
    }
  }

  // Optional pure paper holes inside canopies (e.g. Argan branches)
  if (spec.allowInteriorWhiteHoles) {
    for (let i = 0; i < total; i++) {
      if (!bg[i] && isNearWhiteBg(i, 246, 8)) {
        bg[i] = 1;
        queue[qTail++] = i;
      }
    }
  }

  // BFS flood fill from white background seeds
  while (qHead < qTail) {
    const idx = queue[qHead++];
    const x = idx % outW;
    const y = (idx - x) / outW;
    if (x > 0) enqueue(idx - 1);
    if (x + 1 < outW) enqueue(idx + 1);
    if (y > 0) enqueue(idx - outW);
    if (y + 1 < outH) enqueue(idx + outW);
  }

  // Compute alpha + anti-aliased 1px edge fringe + optional bottom mist fade
  const alpha = new Uint8Array(total);
  const solidMask = new Uint8Array(total);
  for (let i = 0; i < total; i++) {
    if (bg[i]) {
      alpha[i] = 0;
      continue;
    }
    const o = i * 4;
    const r = px[o];
    const g = px[o + 1];
    const b = px[o + 2];
    const minC = Math.min(r, g, b);
    const maxC = Math.max(r, g, b);
    const x = i % outW;
    const y = (i - x) / outW;
    const touchesBg =
      (x > 0 && bg[i - 1]) ||
      (x + 1 < outW && bg[i + 1]) ||
      (y > 0 && bg[i - outW]) ||
      (y + 1 < outH && bg[i + outW]);

    let a = 255;
    if (touchesBg && minC >= 205 && maxC - minC <= 22) {
      a = Math.max(0, Math.min(255, Math.round(((250 - minC) / 45) * 255)));
    }
    if (spec.mistFade) {
      const ny = y / outH;
      if (ny > 0.72) {
        const t = Math.max(0, Math.min(1, (1 - ny) / 0.28));
        a = Math.round(a * t * t * (3 - 2 * t));
      }
    }
    if (spec.featherSides) {
      const nx = x / outW;
      const edgeWidth = 0.06;
      if (nx < edgeWidth) {
        const t = Math.max(0, Math.min(1, nx / edgeWidth));
        a = Math.round(a * t * t * (3 - 2 * t));
      } else if (nx > 1 - edgeWidth) {
        const t = Math.max(0, Math.min(1, (1 - nx) / edgeWidth));
        a = Math.round(a * t * t * (3 - 2 * t));
      }
    }
    alpha[i] = a;
    if (a >= 128) solidMask[i] = 1;
  }

  // Dilate RGB outward 6 pixels from opaque pixels so bilinear filtering never bleeds white halos
  let currSrc = new Uint8ClampedArray(px);
  let currValid = new Uint8Array(total);
  for (let i = 0; i < total; i++) {
    currValid[i] = alpha[i] >= 128 ? 1 : 0;
  }
  const nextValid = new Uint8Array(total);
  const dirs = [-1, 1, -outW, outW, -outW - 1, -outW + 1, outW - 1, outW + 1];
  for (let pass = 0; pass < 6; pass++) {
    nextValid.set(currValid);
    for (let y = 1; y < outH - 1; y++) {
      const row = y * outW;
      for (let x = 1; x < outW - 1; x++) {
        const i = row + x;
        if (currValid[i]) continue;
        let rs = 0;
        let gs = 0;
        let bs = 0;
        let cnt = 0;
        for (let d = 0; d < 8; d++) {
          const ni = i + dirs[d];
          if (currValid[ni]) {
            const no = ni * 4;
            rs += currSrc[no];
            gs += currSrc[no + 1];
            bs += currSrc[no + 2];
            cnt++;
          }
        }
        if (cnt > 0) {
          const o = i * 4;
          px[o] = Math.round(rs / cnt);
          px[o + 1] = Math.round(gs / cnt);
          px[o + 2] = Math.round(bs / cnt);
          nextValid[i] = 1;
        }
      }
    }
    currSrc = new Uint8ClampedArray(px);
    currValid.set(nextValid);
  }
  for (let i = 0; i < total; i++) {
    px[i * 4 + 3] = 255;
  }
  pCtx.putImageData(imgData, 0, 0);

  const maskCanvas = document.createElement('canvas');
  maskCanvas.width = outW;
  maskCanvas.height = outH;
  const mCtx = maskCanvas.getContext('2d')!;
  const mData = mCtx.createImageData(outW, outH);
  const mp = mData.data;
  for (let i = 0; i < total; i++) {
    const a = alpha[i];
    const o = i * 4;
    mp[o] = a;
    mp[o + 1] = a;
    mp[o + 2] = a;
    mp[o + 3] = 255;
  }
  mCtx.putImageData(mData, 0, 0);

  return { paintCanvas, maskCanvas, solidMask, w: outW, h: outH };
}

// Felzenszwalb & Huttenlocher 1D squared distance transform
function edt1d(f: Float32Array, d: Float32Array, v: Int32Array, z: Float32Array, n: number) {
  let k = 0;
  v[0] = 0;
  z[0] = -1e20;
  z[1] = 1e20;
  for (let q = 1; q < n; q++) {
    let s = ((f[q] + q * q) - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);
    while (s <= z[k]) {
      k--;
      s = ((f[q] + q * q) - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);
    }
    k++;
    v[k] = q;
    z[k] = s;
    z[k + 1] = 1e20;
  }
  k = 0;
  for (let q = 0; q < n; q++) {
    while (z[k + 1] < q) k++;
    const dx = q - v[k];
    d[q] = dx * dx + f[v[k]];
  }
}

function edt2d(grid: Float32Array, width: number, height: number): Float32Array {
  const maxDim = Math.max(width, height);
  const f = new Float32Array(maxDim);
  const d = new Float32Array(maxDim);
  const v = new Int32Array(maxDim);
  const z = new Float32Array(maxDim + 1);
  const out = new Float32Array(width * height);

  // Transform along columns
  for (let x = 0; x < width; x++) {
    for (let y = 0; y < height; y++) {
      f[y] = grid[y * width + x];
    }
    edt1d(f, d, v, z, height);
    for (let y = 0; y < height; y++) {
      out[y * width + x] = d[y];
    }
  }

  // Transform along rows
  for (let y = 0; y < height; y++) {
    const rowOff = y * width;
    for (let x = 0; x < width; x++) {
      f[x] = out[rowOff + x];
    }
    edt1d(f, d, v, z, width);
    for (let x = 0; x < width; x++) {
      out[rowOff + x] = Math.sqrt(d[x]);
    }
  }

  return out;
}

function renderSdfCellToContext(
  ctx: CanvasRenderingContext2D,
  item: PackedItem,
  destX: number,
  destY: number
) {
  const w = item.sdfCellW;
  const h = item.sdfCellH;
  const total = w * h;
  const innerW = w / item.sdfScaleX;
  const innerH = h / item.sdfScaleY;
  const offX = (w - innerW) * 0.5;
  const offY = (h - innerH) * 0.5;

  const INF = 1e10;
  const outsideSeed = new Float32Array(total);
  const insideSeed = new Float32Array(total);

  for (let sy = 0; sy < h; sy++) {
    // Flip Y for getSdfFromAtlas (ground/bottom sits at top of SDF cell)
    const fy = (sy - offY) / innerH;
    const my = Math.floor((1 - fy) * item.originH);
    const inY = my >= 0 && my < item.originH;
    const row = sy * w;
    for (let sx = 0; sx < w; sx++) {
      const fx = (sx - offX) / innerW;
      const mx = Math.floor(fx * item.originW);
      const inside = inY && mx >= 0 && mx < item.originW && item.solidMask[my * item.originW + mx] === 1;
      outsideSeed[row + sx] = inside ? 0 : INF;
      insideSeed[row + sx] = inside ? INF : 0;
    }
  }

  const distOutside = edt2d(outsideSeed, w, h); // >0 outside silhouette
  const distInside = edt2d(insideSeed, w, h); // >0 inside silhouette

  const originPerSdfPixel = item.originW / innerW;
  const HALF = (255 * 255 * 255) / 2;
  const MAX_VAL = 255 * 255 * 255 - 1;
  const SQ_255 = 255 * 255;

  const imgData = ctx.createImageData(w, h);
  const px = imgData.data;

  for (let i = 0; i < total; i++) {
    const signedCellDist = distOutside[i] > 0 ? distOutside[i] - 0.5 : -(distInside[i] - 0.5);
    const signedOriginDist = signedCellDist * originPerSdfPixel;
    let encoded = Math.round(signedOriginDist * 1000 + HALF);
    if (encoded < 0) encoded = 0;
    if (encoded > MAX_VAL) encoded = MAX_VAL;

    const r = Math.floor(encoded / SQ_255);
    const rem = encoded - r * SQ_255;
    const g = Math.floor(rem / 255);
    const b = rem - g * 255;

    const o = i * 4;
    px[o] = r;
    px[o + 1] = g;
    px[o + 2] = b;
    px[o + 3] = 255;
  }

  ctx.putImageData(imgData, destX, destY);
}

interface PackRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

function packBoxes(
  boxes: Array<{ name: string; w: number; h: number }>,
  atlasSize: number,
  margin: number
): Map<string, PackRect> {
  const sorted = [...boxes].sort((a, b) => b.h - a.h);
  const packed = new Map<string, PackRect>();

  const packWithScale = (scale: number): boolean => {
    packed.clear();
    let x = margin;
    let y = margin;
    let rowH = 0;
    for (const box of sorted) {
      const bw = Math.max(4, Math.round(box.w * scale));
      const bh = Math.max(4, Math.round(box.h * scale));
      if (x + bw + margin > atlasSize) {
        x = margin;
        y += rowH + margin;
        rowH = 0;
      }
      if (y + bh + margin > atlasSize || bw + margin * 2 > atlasSize) {
        return false;
      }
      packed.set(box.name, { x, y, w: bw, h: bh });
      x += bw + margin;
      if (bh > rowH) rowH = bh;
    }
    return true;
  };

  let scale = 1.0;
  while (scale > 0.15 && !packWithScale(scale)) {
    scale *= 0.88;
  }
  return packed;
}

export interface MoroccanAtlasResult {
  paintCanvas: HTMLCanvasElement;
  maskCanvas: HTMLCanvasElement;
  sdfCanvas: HTMLCanvasElement;
  paintRemaps: Map<string, { x: number; y: number; z: number; w: number }>;
  sdfEntries: Map<
    string,
    {
      pixelSize: { x: number; y: number };
      scale: { x: number; y: number };
      planeSize: { x: number; y: number };
      originSize: { x: number; y: number };
      atlasRemap: { x: number; y: number; z: number; w: number };
    }
  >;
}

export function buildMoroccanAtlases(
  resources: Map<string, CanvasImageSource>,
  bgOriginalRemap?: { x: number; y: number; z: number; w: number }
): MoroccanAtlasResult {
  const PAINT_SIZE = 4096;
  const SDF_SIZE = 1024;
  const items: PackedItem[] = [];

  for (const spec of Object.values(MOROCCO_LAYERS)) {
    const src = resources.get(spec.resourceName);
    if (!src) continue;

    let paintCanvas: HTMLCanvasElement;
    let maskCanvas: HTMLCanvasElement;
    let solidMask: Uint8Array;
    let originW: number;
    let originH: number;

    if (spec.isBackground) {
      const { w: totalW, h: totalH } = getSourceDimensions(src);
      const rx = bgOriginalRemap ? bgOriginalRemap.x * totalW : 0;
      const ry = bgOriginalRemap ? bgOriginalRemap.y * totalH : 0;
      const rw = bgOriginalRemap ? bgOriginalRemap.z * totalW : totalW;
      const rh = bgOriginalRemap ? bgOriginalRemap.w * totalH : totalH;
      originW = 1280;
      originH = Math.max(64, Math.round(originW * (spec.size[1] / spec.size[0])));

      paintCanvas = document.createElement('canvas');
      paintCanvas.width = originW;
      paintCanvas.height = originH;
      const pCtx = paintCanvas.getContext('2d')!;
      pCtx.drawImage(src, rx, ry, rw, rh, 0, 0, originW, originH);

      maskCanvas = document.createElement('canvas');
      maskCanvas.width = originW;
      maskCanvas.height = originH;
      const mCtx = maskCanvas.getContext('2d')!;
      mCtx.fillStyle = '#ffffff';
      mCtx.fillRect(0, 0, originW, originH);

      solidMask = new Uint8Array(originW * originH);
      solidMask.fill(1);
    } else {
      const cut = extractCutout(src, spec);
      paintCanvas = cut.paintCanvas;
      maskCanvas = cut.maskCanvas;
      solidMask = cut.solidMask;
      originW = cut.w;
      originH = cut.h;
    }

    const planeW = spec.size[0];
    const planeH = spec.size[1];
    const sdfScaleX = Math.min(1.65, (planeW + 0.85) / planeW);
    const sdfScaleY = Math.min(1.55, (planeH + 0.85) / planeH);
    const sdfPadW = Math.round(originW * sdfScaleX);
    const sdfPadH = Math.round(originH * sdfScaleY);

    items.push({
      name: spec.name,
      paintCanvas,
      maskCanvas,
      solidMask,
      originW,
      originH,
      planeW,
      planeH,
      sdfPadW,
      sdfPadH,
      sdfCellW: sdfPadW,
      sdfCellH: sdfPadH,
      sdfScaleX,
      sdfScaleY,
    });
  }

  const paintBoxes = packBoxes(
    items.map((it) => ({ name: it.name, w: it.originW, h: it.originH })),
    PAINT_SIZE,
    16
  );

  const sdfBoxes = packBoxes(
    items.map((it) => ({ name: it.name, w: it.sdfPadW, h: it.sdfPadH })),
    SDF_SIZE,
    6
  );

  const paintAtlas = document.createElement('canvas');
  paintAtlas.width = PAINT_SIZE;
  paintAtlas.height = PAINT_SIZE;
  const pAtlasCtx = paintAtlas.getContext('2d')!;
  pAtlasCtx.fillStyle = '#d4c3b4';
  pAtlasCtx.fillRect(0, 0, PAINT_SIZE, PAINT_SIZE);

  const maskAtlas = document.createElement('canvas');
  maskAtlas.width = PAINT_SIZE;
  maskAtlas.height = PAINT_SIZE;
  const mAtlasCtx = maskAtlas.getContext('2d')!;
  mAtlasCtx.fillStyle = '#000000';
  mAtlasCtx.fillRect(0, 0, PAINT_SIZE, PAINT_SIZE);

  const sdfAtlas = document.createElement('canvas');
  sdfAtlas.width = SDF_SIZE;
  sdfAtlas.height = SDF_SIZE;
  const sAtlasCtx = sdfAtlas.getContext('2d')!;
  sAtlasCtx.fillStyle = 'rgb(255, 255, 255)';
  sAtlasCtx.fillRect(0, 0, SDF_SIZE, SDF_SIZE);

  const paintRemaps = new Map<string, { x: number; y: number; z: number; w: number }>();
  const sdfEntries = new Map<
    string,
    {
      pixelSize: { x: number; y: number };
      scale: { x: number; y: number };
      planeSize: { x: number; y: number };
      originSize: { x: number; y: number };
      atlasRemap: { x: number; y: number; z: number; w: number };
    }
  >();

  for (const item of items) {
    const pRect = paintBoxes.get(item.name)!;
    // Pad 2px edge extrusion around paint cell so bilinear filtering stays safe
    pAtlasCtx.drawImage(item.paintCanvas, pRect.x, pRect.y, pRect.w, pRect.h);
    mAtlasCtx.drawImage(item.maskCanvas, pRect.x, pRect.y, pRect.w, pRect.h);

    paintRemaps.set(item.name, {
      x: pRect.x / PAINT_SIZE,
      y: pRect.y / PAINT_SIZE,
      z: pRect.w / PAINT_SIZE,
      w: pRect.h / PAINT_SIZE,
    });

    const sRect = sdfBoxes.get(item.name)!;
    item.sdfCellW = sRect.w;
    item.sdfCellH = sRect.h;
    renderSdfCellToContext(sAtlasCtx, item, sRect.x, sRect.y);

    sdfEntries.set(item.name, {
      pixelSize: { x: item.sdfPadW, y: item.sdfPadH },
      scale: { x: item.sdfScaleX, y: item.sdfScaleY },
      planeSize: { x: item.planeH, y: item.planeW },
      originSize: { x: item.originW, y: item.originH },
      atlasRemap: {
        x: sRect.x / SDF_SIZE,
        y: sRect.y / SDF_SIZE,
        z: sRect.w / SDF_SIZE,
        w: sRect.h / SDF_SIZE,
      },
    });
  }

  return {
    paintCanvas: paintAtlas,
    maskCanvas: maskAtlas,
    sdfCanvas: sdfAtlas,
    paintRemaps,
    sdfEntries,
  };
}
