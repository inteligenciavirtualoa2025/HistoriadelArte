import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, Sun, Moon, Maximize2, RotateCcw } from 'lucide-react';
import { ARTWORK_PLATES, Room3DId } from '../data/artHistoryData';
import { GENERATED_IMAGES, getArtworkImageSrc } from '../utils/artworkPlates';

interface Museum3DViewportProps {
  initialRoom: Room3DId;
  onInspectImage: (imageKey: string) => void;
}

// Pre-allocated scratch math helpers at module scope (zero GC in render loop)
const _v3A = new THREE.Vector3();
const _v3B = new THREE.Vector3();
const _mat4 = new THREE.Matrix4();
const _dummyObj = new THREE.Object3D();

interface RoomConfig {
  id: Room3DId;
  label: string;
  title: string;
  subtitle: string;
  defaultImageKey: string;
}

const ROOM_CONFIGS: RoomConfig[] = [
  {
    id: 'cinquecento',
    label: 'I. Cinquecento',
    title: 'Templete de Bramante y Pirámide Clásica',
    subtitle: 'Planta centralizada, orden toscano y perspectiva lineal',
    defaultImageKey: 'arch_templete',
  },
  {
    id: 'venecia',
    label: 'II. Tríada y Venecia',
    title: 'Atelier del Sfumato y Colorito',
    subtitle: 'Dibujo escultórico frente a mancha cromática al óleo',
    defaultImageKey: 'master_tiziano',
  },
  {
    id: 'manierismo',
    label: 'III. Manierismo',
    title: 'Línea Serpentinata y Escalinata Laurenciana',
    subtitle: 'Torsión helicoidal, espacio ambiguo y tensión formal',
    defaultImageKey: 'parmigianino_cuello',
  },
  {
    id: 'flandes',
    label: 'IV. Flandes',
    title: 'Cámara del Espejo Convexo y Veladuras',
    subtitle: 'Óleo sobre roble, luz nórdica y realismo óptico',
    defaultImageKey: 'flemish_vaneyck',
  },
];

type CameraPreset = 'general' | 'detalle' | 'cenital';

const CAMERA_PRESETS: Record<CameraPreset, { pos: [number, number, number]; target: [number, number, number] }> = {
  general: { pos: [5.4, 3.3, 6.2], target: [0, 1.35, 0] },
  detalle: { pos: [2.4, 2.0, 3.2], target: [0, 1.55, 0] },
  cenital: { pos: [0.2, 7.6, 2.6], target: [0, 1.0, 0] },
};

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createProceduralMarbleTexture(baseHex: string, veinHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = veinHex;
  ctx.globalAlpha = 0.22;
  for (let i = 0; i < 18; i++) {
    ctx.lineWidth = 1 + (i % 3);
    ctx.beginPath();
    let x = (i * 37) % 512;
    let y = 0;
    ctx.moveTo(x, y);
    for (let step = 1; step <= 8; step++) {
      x += Math.sin(step * 1.4 + i) * 36;
      y = step * 64;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createProceduralOakTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#6E4C30';
  ctx.fillRect(0, 0, 512, 512);

  for (let p = 0; p < 8; p++) {
    const y = p * 64;
    ctx.fillStyle = p % 2 === 0 ? '#654429' : '#745134';
    ctx.fillRect(0, y, 512, 62);
    ctx.fillStyle = '#3C2716';
    ctx.fillRect(0, y + 62, 512, 2);

    ctx.strokeStyle = 'rgba(42, 26, 12, 0.28)';
    ctx.lineWidth = 1.2;
    for (let g = 0; g < 6; g++) {
      ctx.beginPath();
      ctx.moveTo(0, y + 8 + g * 9);
      ctx.bezierCurveTo(170, y + 4 + g * 9, 340, y + 14 + g * 9, 512, y + 7 + g * 9);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 16, 128, 128, 124);
  grad.addColorStop(0, 'rgba(28, 25, 23, 0.65)');
  grad.addColorStop(0.55, 'rgba(28, 25, 23, 0.22)');
  grad.addColorStop(1, 'rgba(28, 25, 23, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(canvas);
}

function assignExhibitKey(obj: THREE.Object3D, exhibitKey: string) {
  obj.traverse((child) => {
    child.userData.exhibitKey = exhibitKey;
    child.layers.enable(1);
  });
}

export const Museum3DViewport: React.FC<Museum3DViewportProps> = ({
  initialRoom,
  onInspectImage,
}) => {
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const [activeRoom, setActiveRoom] = useState<Room3DId>(initialRoom);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('general');
  const [exploded, setExploded] = useState<number>(0);
  const [lightingMode, setLightingMode] = useState<'day' | 'chiaroscuro'>('day');
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);
  const [selectedExhibitKey, setSelectedExhibitKey] = useState<string>(
    ROOM_CONFIGS.find((r) => r.id === initialRoom)?.defaultImageKey ?? 'arch_templete'
  );
  const [contextLost, setContextLost] = useState<boolean>(false);

  // Refs for syncing React controls with Three.js loop without re-creating canvas
  const activeRoomRef = useRef<Room3DId>(initialRoom);
  const explodedRef = useRef<number>(0);
  const lightingModeRef = useRef<'day' | 'chiaroscuro'>('day');
  const cameraGoalRef = useRef<{ pos: THREE.Vector3; target: THREE.Vector3 } | null>(null);
  const requestRenderRef = useRef<(() => void) | null>(null);
  const onSelectExhibitRef = useRef<(key: string) => void>(() => {});

  onSelectExhibitRef.current = (key: string) => {
    setSelectedExhibitKey(key);
  };

  useEffect(() => {
    activeRoomRef.current = activeRoom;
    const roomMeta = ROOM_CONFIGS.find((r) => r.id === activeRoom);
    if (roomMeta) setSelectedExhibitKey(roomMeta.defaultImageKey);
    requestRenderRef.current?.();
  }, [activeRoom]);

  useEffect(() => {
    explodedRef.current = exploded;
    requestRenderRef.current?.();
  }, [exploded]);

  useEffect(() => {
    lightingModeRef.current = lightingMode;
    requestRenderRef.current?.();
  }, [lightingMode]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'h' && document.activeElement?.tagName !== 'INPUT') {
        setDockCollapsed((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const triggerPreset = (preset: CameraPreset) => {
    setCameraPreset(preset);
    const p = CAMERA_PRESETS[preset];
    cameraGoalRef.current = {
      pos: new THREE.Vector3(...p.pos),
      target: new THREE.Vector3(...p.target),
    };
    requestRenderRef.current?.();
  };

  useEffect(() => {
    const container = canvasMountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const disposables: Array<{ dispose: () => void }> = [];

    const scene = new THREE.Scene();
    const dayBgColor = new THREE.Color(0xede7dc);
    const nightBgColor = new THREE.Color(0x1f1b18);
    scene.background = dayBgColor.clone();
    scene.fog = new THREE.FogExp2(0xede7dc, 0.028);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(...CAMERA_PRESETS.general.pos);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    // Mandatory studio environment map
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();
    disposables.push(envTarget);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.general.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.minDistance = 2.1;
    controls.maxDistance = 12;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.update();

    controls.addEventListener('start', () => {
      cameraGoalRef.current = null;
    });

    // Studio 3-point lighting + cool Hemisphere fill
    const hemiLight = new THREE.HemisphereLight(0xd9e6f5, 0x8b7b69, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff0da, 2.2);
    keyLight.position.set(6, 9, 5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 25;
    const d = 5.5;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc4d8f2, 0.9);
    rimLight.position.set(-5, 4, -6);
    scene.add(rimLight);

    // Museum floor + soft radial contact shadow
    const floorGeo = new THREE.CircleGeometry(28, 64);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0xe6dfd3,
      roughness: 0.9,
      metalness: 0.04,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    floor.receiveShadow = true;
    scene.add(floor);
    disposables.push(floorGeo, floorMat);

    const shadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(6.8, 6.8);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.45,
    });
    const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = 0.002;
    scene.add(contactShadow);
    disposables.push(shadowTex, shadowGeo, shadowMat);

    // Shared procedural PBR textures & materials
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const travertineTex = createProceduralMarbleTexture('#E7DFCE', '#B4A791');
    travertineTex.anisotropy = maxAniso;
    const greenMarbleTex = createProceduralMarbleTexture('#4C5A52', '#C5CFC7');
    greenMarbleTex.anisotropy = maxAniso;
    const oakTex = createProceduralOakTexture();
    oakTex.anisotropy = maxAniso;
    disposables.push(travertineTex, greenMarbleTex, oakTex);

    const travertineMat = new THREE.MeshStandardMaterial({
      map: travertineTex,
      roughness: 0.62,
      metalness: 0.05,
    });
    const darkStoneMat = new THREE.MeshStandardMaterial({
      map: greenMarbleTex,
      roughness: 0.48,
      metalness: 0.12,
    });
    const giltBronzeMat = new THREE.MeshPhysicalMaterial({
      color: 0xd4a44a,
      roughness: 0.22,
      metalness: 0.9,
      anisotropy: 0.6,
    });
    const patinaBronzeMat = new THREE.MeshStandardMaterial({
      color: 0x3b483d,
      roughness: 0.42,
      metalness: 0.72,
    });
    const oakMat = new THREE.MeshStandardMaterial({
      map: oakTex,
      roughness: 0.58,
      metalness: 0.05,
    });
    const terracottaMat = new THREE.MeshStandardMaterial({
      color: 0x9a3412,
      roughness: 0.72,
      metalness: 0.04,
    });
    disposables.push(travertineMat, darkStoneMat, giltBronzeMat, patinaBronzeMat, oakMat, terracottaMat);

    // Helper to load artwork images onto framed museum canvases inside the 3D scene
    const textureLoader = new THREE.TextureLoader();
    const createFramedCanvas = (
      imgUrl: string,
      w: number,
      h: number,
      exhibitKey: string
    ): THREE.Group => {
      const frameGroup = new THREE.Group();
      const outerGeo = new THREE.BoxGeometry(w + 0.16, h + 0.16, 0.08);
      const outerMesh = new THREE.Mesh(outerGeo, giltBronzeMat);
      outerMesh.castShadow = true;
      outerMesh.receiveShadow = true;
      frameGroup.add(outerMesh);

      const canvasGeo = new THREE.PlaneGeometry(w, h);
      const canvasMat = new THREE.MeshStandardMaterial({
        color: 0xf4efe6,
        roughness: 0.45,
        metalness: 0.02,
      });
      textureLoader.load(imgUrl, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = maxAniso;
        canvasMat.map = tex;
        canvasMat.color.setHex(0xffffff);
        canvasMat.needsUpdate = true;
        disposables.push(tex);
        requestRender();
      });
      const artMesh = new THREE.Mesh(canvasGeo, canvasMat);
      artMesh.position.z = 0.043;
      frameGroup.add(artMesh);
      disposables.push(outerGeo, canvasGeo, canvasMat);

      assignExhibitKey(frameGroup, exhibitKey);
      return frameGroup;
    };

    // =========================================================================
    // ROOM 1: CINQUECENTO — Templete de Bramante & Pirámide Clásica
    // =========================================================================
    const roomCinquecento = new THREE.Group();
    const cExplodables: Array<{ obj: THREE.Object3D; baseY: number; offsetY: number }> = [];

    // 1. Stepped Crepidoma (3 concentric stone steps grounded at y = 0)
    const crepidomaGroup = new THREE.Group();
    [2.1, 1.88, 1.66].forEach((r, idx) => {
      const stepGeo = new THREE.CylinderGeometry(r, r + 0.04, 0.16, 48);
      const stepMesh = new THREE.Mesh(stepGeo, travertineMat);
      stepMesh.position.y = 0.08 + idx * 0.16;
      stepMesh.castShadow = true;
      stepMesh.receiveShadow = true;
      crepidomaGroup.add(stepMesh);
      disposables.push(stepGeo);
    });
    assignExhibitKey(crepidomaGroup, 'arch_templete');
    roomCinquecento.add(crepidomaGroup);
    cExplodables.push({ obj: crepidomaGroup, baseY: 0, offsetY: 0 });

    // 2. 12 Tuscan Columns via InstancedMesh
    const colonnadeGroup = new THREE.Group();
    const colShaftGeo = new THREE.CylinderGeometry(0.085, 0.1, 1.35, 20);
    const colShaftInst = new THREE.InstancedMesh(colShaftGeo, travertineMat, 12);
    colShaftInst.castShadow = true;
    colShaftInst.receiveShadow = true;

    const colCapGeo = new THREE.CylinderGeometry(0.14, 0.09, 0.12, 20);
    const colCapInst = new THREE.InstancedMesh(colCapGeo, darkStoneMat, 12);
    colCapInst.castShadow = true;

    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      const rx = Math.cos(ang) * 1.42;
      const rz = Math.sin(ang) * 1.42;
      _dummyObj.position.set(rx, 1.155, rz);
      _dummyObj.rotation.set(0, -ang, 0);
      _dummyObj.scale.set(1, 1, 1);
      _dummyObj.updateMatrix();
      colShaftInst.setMatrixAt(i, _dummyObj.matrix);

      _dummyObj.position.set(rx, 1.88, rz);
      _dummyObj.updateMatrix();
      colCapInst.setMatrixAt(i, _dummyObj.matrix);
    }
    colShaftInst.instanceMatrix.needsUpdate = true;
    colCapInst.instanceMatrix.needsUpdate = true;
    colShaftInst.computeBoundingSphere();
    colCapInst.computeBoundingSphere();
    colonnadeGroup.add(colShaftInst, colCapInst);
    disposables.push(colShaftGeo, colCapGeo);

    // Central cella cylinder
    const cellaGeo = new THREE.CylinderGeometry(0.92, 0.92, 1.65, 36);
    const cellaMesh = new THREE.Mesh(cellaGeo, travertineMat);
    cellaMesh.position.y = 1.3;
    cellaMesh.castShadow = true;
    cellaMesh.receiveShadow = true;
    colonnadeGroup.add(cellaMesh);
    disposables.push(cellaGeo);
    assignExhibitKey(colonnadeGroup, 'arch_templete');
    roomCinquecento.add(colonnadeGroup);
    cExplodables.push({ obj: colonnadeGroup, baseY: 0, offsetY: 0.55 });

    // 3. Entablature, Balustrade & Drum
    const drumGroup = new THREE.Group();
    const entablatureGeo = new THREE.CylinderGeometry(1.56, 1.54, 0.22, 48);
    const entablatureMesh = new THREE.Mesh(entablatureGeo, travertineMat);
    entablatureMesh.position.y = 2.05;
    entablatureMesh.castShadow = true;
    drumGroup.add(entablatureMesh);

    const drumGeo = new THREE.CylinderGeometry(0.95, 0.95, 0.58, 36);
    const drumMesh = new THREE.Mesh(drumGeo, travertineMat);
    drumMesh.position.y = 2.45;
    drumMesh.castShadow = true;
    drumGroup.add(drumMesh);
    disposables.push(entablatureGeo, drumGeo);
    assignExhibitKey(drumGroup, 'arch_sanpedro');
    roomCinquecento.add(drumGroup);
    cExplodables.push({ obj: drumGroup, baseY: 0, offsetY: 1.15 });

    // 4. Hemispherical Dome + Ribs + Lantern + Finial
    const domeGroup = new THREE.Group();
    const domeGeo = new THREE.SphereGeometry(0.96, 36, 20, 0, Math.PI * 2, 0, Math.PI * 0.5);
    const domeMesh = new THREE.Mesh(domeGeo, darkStoneMat);
    domeMesh.position.y = 2.74;
    domeMesh.castShadow = true;
    domeGroup.add(domeMesh);

    for (let r = 0; r < 8; r++) {
      const theta = (r / 8) * Math.PI * 2;
      const ribPts = [
        new THREE.Vector3(Math.cos(theta) * 0.97, 2.74, Math.sin(theta) * 0.97),
        new THREE.Vector3(Math.cos(theta) * 0.72, 3.42, Math.sin(theta) * 0.72),
        new THREE.Vector3(Math.cos(theta) * 0.2, 3.69, Math.sin(theta) * 0.2),
      ];
      const ribCurve = new THREE.CatmullRomCurve3(ribPts);
      const ribGeo = new THREE.TubeGeometry(ribCurve, 14, 0.025, 8, false);
      const ribMesh = new THREE.Mesh(ribGeo, travertineMat);
      domeGroup.add(ribMesh);
      disposables.push(ribGeo);
    }

    const lanternGeo = new THREE.CylinderGeometry(0.18, 0.2, 0.38, 16);
    const lanternMesh = new THREE.Mesh(lanternGeo, travertineMat);
    lanternMesh.position.y = 3.85;
    domeGroup.add(lanternMesh);

    const orbGeo = new THREE.SphereGeometry(0.08, 16, 16);
    const orbMesh = new THREE.Mesh(orbGeo, giltBronzeMat);
    orbMesh.position.y = 4.12;
    domeGroup.add(orbMesh);
    disposables.push(domeGeo, lanternGeo, orbGeo);
    assignExhibitKey(domeGroup, 'arch_sanpedro');
    roomCinquecento.add(domeGroup);
    cExplodables.push({ obj: domeGroup, baseY: 0, offsetY: 1.8 });

    // 5. Framed School of Athens Fresco + Golden Pyramid Sightline Overlay
    const athensFrame = createFramedCanvas(GENERATED_IMAGES.cinquecento_athens, 1.9, 1.07, 'hero_athens');
    athensFrame.position.set(2.35, 1.28, 1.15);
    athensFrame.rotation.y = -0.58;
    roomCinquecento.add(athensFrame);

    const pyrPts = [
      new THREE.Vector3(0, 1.85, 0),
      new THREE.Vector3(-0.75, 0.56, 0.65),
      new THREE.Vector3(0.75, 0.56, 0.65),
      new THREE.Vector3(0, 1.85, 0),
      new THREE.Vector3(0, 0.56, -0.75),
      new THREE.Vector3(-0.75, 0.56, 0.65),
    ];
    const pyrGeo = new THREE.BufferGeometry().setFromPoints(pyrPts);
    const pyrMat = new THREE.LineBasicMaterial({ color: 0x9a3412 });
    const pyrLine = new THREE.Line(pyrGeo, pyrMat);
    pyrLine.position.set(-2.15, 0, 1.25);
    roomCinquecento.add(pyrLine);
    disposables.push(pyrGeo, pyrMat);

    // =========================================================================
    // ROOM 2: TRÍADA Y VENECIA — Atelier del Sfumato y Colorito
    // =========================================================================
    const roomVenecia = new THREE.Group();
    const vExplodables: Array<{ obj: THREE.Object3D; baseY: number; offsetY: number }> = [];

    // Museum Display Plinth
    const vPlinthGeo = new THREE.BoxGeometry(4.6, 0.24, 3.0);
    const vPlinth = new THREE.Mesh(vPlinthGeo, travertineMat);
    vPlinth.position.y = 0.12;
    vPlinth.receiveShadow = true;
    vPlinth.castShadow = true;
    roomVenecia.add(vPlinth);
    disposables.push(vPlinthGeo);

    // Composite 5-part Wooden Renaissance Easel + Venetian Painting
    const easelGroup = new THREE.Group();
    const legGeo = new THREE.BoxGeometry(0.08, 2.3, 0.08);
    const legL = new THREE.Mesh(legGeo, oakMat);
    legL.position.set(-0.52, 1.25, 0.12);
    legL.rotation.z = -0.1;
    legL.rotation.x = 0.08;
    const legR = new THREE.Mesh(legGeo, oakMat);
    legR.position.set(0.52, 1.25, 0.12);
    legR.rotation.z = 0.1;
    legR.rotation.x = 0.08;
    const legBack = new THREE.Mesh(legGeo, oakMat);
    legBack.position.set(0, 1.2, -0.45);
    legBack.rotation.x = -0.26;
    const trayGeo = new THREE.BoxGeometry(1.45, 0.09, 0.16);
    const tray = new THREE.Mesh(trayGeo, oakMat);
    tray.position.set(0, 1.05, 0.22);
    easelGroup.add(legL, legR, legBack, tray);
    disposables.push(legGeo, trayGeo);

    const venetianFrame = createFramedCanvas(
      GENERATED_IMAGES.venetian_colorito,
      1.68,
      1.26,
      'master_tiziano'
    );
    venetianFrame.position.set(0, 1.72, 0.16);
    venetianFrame.rotation.x = -0.07;
    easelGroup.add(venetianFrame);
    easelGroup.position.set(-0.85, 0.24, 0.15);
    easelGroup.rotation.y = 0.22;
    roomVenecia.add(easelGroup);
    vExplodables.push({ obj: venetianFrame, baseY: 1.72, offsetY: 0.7 });

    // Leonardo Sfumato Panel on right stand
    const leonardoStand = new THREE.Group();
    const standBaseGeo = new THREE.CylinderGeometry(0.32, 0.38, 0.9, 24);
    const standBase = new THREE.Mesh(standBaseGeo, darkStoneMat);
    standBase.position.y = 0.45;
    standBase.castShadow = true;
    leonardoStand.add(standBase);
    disposables.push(standBaseGeo);

    const leonardoFrame = createFramedCanvas(
      GENERATED_IMAGES.leonardo_sfumato,
      1.05,
      1.4,
      'master_leonardo'
    );
    leonardoFrame.position.set(0, 1.62, 0);
    leonardoStand.add(leonardoFrame);
    leonardoStand.position.set(1.25, 0.24, -0.2);
    leonardoStand.rotation.y = -0.35;
    roomVenecia.add(leonardoStand);
    vExplodables.push({ obj: leonardoFrame, baseY: 1.62, offsetY: 0.65 });

    // Sculpted Bust on Lathe Pedestal (Michelangelo Disegno)
    const bustGroup = new THREE.Group();
    const pedPts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.28, 0),
      new THREE.Vector2(0.26, 0.12),
      new THREE.Vector2(0.16, 0.2),
      new THREE.Vector2(0.15, 0.85),
      new THREE.Vector2(0.25, 0.95),
      new THREE.Vector2(0, 0.95),
    ];
    const pedGeo = new THREE.LatheGeometry(pedPts, 28);
    const pedMesh = new THREE.Mesh(pedGeo, darkStoneMat);
    pedMesh.castShadow = true;
    const chestGeo = new THREE.CylinderGeometry(0.18, 0.24, 0.34, 24);
    const chestMesh = new THREE.Mesh(chestGeo, travertineMat);
    chestMesh.position.y = 1.12;
    const headGeo = new THREE.SphereGeometry(0.15, 24, 20);
    const headMesh = new THREE.Mesh(headGeo, travertineMat);
    headMesh.scale.set(0.88, 1.15, 0.95);
    headMesh.position.y = 1.44;
    bustGroup.add(pedMesh, chestMesh, headMesh);
    bustGroup.position.set(0.35, 0.24, 0.85);
    assignExhibitKey(bustGroup, 'master_miguelangel');
    roomVenecia.add(bustGroup);
    disposables.push(pedGeo, chestGeo, headGeo);

    // Pigment & Glaze Demonstration Tray (Matte Tempera vs Clearcoated Oil)
    const pigmentGroup = new THREE.Group();
    const trayPlateGeo = new THREE.BoxGeometry(1.1, 0.06, 0.56);
    const trayPlate = new THREE.Mesh(trayPlateGeo, oakMat);
    pigmentGroup.add(trayPlate);
    const matteSphereGeo = new THREE.SphereGeometry(0.14, 24, 24);
    const matteMat = new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.92, metalness: 0.0 });
    const matteSphere = new THREE.Mesh(matteSphereGeo, matteMat);
    matteSphere.position.set(-0.28, 0.17, 0);
    const glazeMat = new THREE.MeshPhysicalMaterial({
      color: 0x9a3412,
      roughness: 0.08,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });
    const glazeSphere = new THREE.Mesh(matteSphereGeo, glazeMat);
    glazeSphere.position.set(0.28, 0.17, 0);
    pigmentGroup.add(matteSphere, glazeSphere);
    pigmentGroup.position.set(1.3, 0.27, 0.85);
    assignExhibitKey(pigmentGroup, 'school_comparison');
    roomVenecia.add(pigmentGroup);
    disposables.push(trayPlateGeo, matteSphereGeo, matteMat, glazeMat);

    // =========================================================================
    // ROOM 3: MANIERISMO — Línea Serpentinata & Escalinata Laurenciana
    // =========================================================================
    const roomManierismo = new THREE.Group();
    const mExplodables: Array<{ obj: THREE.Object3D; baseY: number; offsetY: number }> = [];

    const mPlinthGeo = new THREE.BoxGeometry(4.4, 0.26, 3.4);
    const mPlinth = new THREE.Mesh(mPlinthGeo, darkStoneMat);
    mPlinth.position.y = 0.13;
    mPlinth.receiveShadow = true;
    roomManierismo.add(mPlinth);
    disposables.push(mPlinthGeo);

    // Laurentian Triple-Flight Curved Staircase (ExtrudeGeometry)
    const stairGroup = new THREE.Group();
    for (let s = 0; s < 6; s++) {
      const w = 1.75 - s * 0.16;
      const dStep = 0.34;
      const shape = new THREE.Shape();
      shape.moveTo(-w / 2, 0);
      shape.lineTo(w / 2, 0);
      shape.quadraticCurveTo(w / 2, dStep, 0, dStep * 1.15);
      shape.quadraticCurveTo(-w / 2, dStep, -w / 2, 0);
      const stepGeo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.12,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.02,
        bevelSegments: 2,
      });
      stepGeo.rotateX(Math.PI / 2);
      const stepMesh = new THREE.Mesh(stepGeo, travertineMat);
      stepMesh.position.set(0, 0.38 + s * 0.12, 0.95 - s * 0.22);
      stepMesh.castShadow = true;
      stepMesh.receiveShadow = true;
      stairGroup.add(stepMesh);
      disposables.push(stepGeo);
    }
    assignExhibitKey(stairGroup, 'arch_laurenciana');
    roomManierismo.add(stairGroup);
    mExplodables.push({ obj: stairGroup, baseY: 0, offsetY: 0.35 });

    // Helical Línea Serpentinata Bronze Sculpture
    const serpentGroup = new THREE.Group();
    const sPedGeo = new THREE.CylinderGeometry(0.42, 0.5, 0.45, 24);
    const sPed = new THREE.Mesh(sPedGeo, darkStoneMat);
    sPed.position.y = 0.225;
    serpentGroup.add(sPed);

    const helixPtsA: THREE.Vector3[] = [];
    const helixPtsB: THREE.Vector3[] = [];
    for (let i = 0; i <= 36; i++) {
      const t = i / 36;
      const angle = t * Math.PI * 3.0;
      const radius = 0.28 * (1 - t * 0.45);
      helixPtsA.push(new THREE.Vector3(Math.cos(angle) * radius, 0.45 + t * 1.85, Math.sin(angle) * radius));
      helixPtsB.push(new THREE.Vector3(Math.cos(angle + Math.PI) * radius, 0.45 + t * 1.85, Math.sin(angle + Math.PI) * radius));
    }
    const tubeGeoA = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(helixPtsA), 60, 0.065, 12, false);
    const tubeGeoB = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(helixPtsB), 60, 0.055, 12, false);
    const tubeA = new THREE.Mesh(tubeGeoA, giltBronzeMat);
    const tubeB = new THREE.Mesh(tubeGeoB, patinaBronzeMat);
    tubeA.castShadow = true;
    tubeB.castShadow = true;
    const crownOrbGeo = new THREE.SphereGeometry(0.14, 24, 24);
    const crownOrb = new THREE.Mesh(crownOrbGeo, giltBronzeMat);
    crownOrb.position.y = 2.42;
    serpentGroup.add(tubeA, tubeB, crownOrb);
    serpentGroup.position.set(-1.15, 0.26, -0.3);
    assignExhibitKey(serpentGroup, 'manierismo_serpentinata');
    roomManierismo.add(serpentGroup);
    disposables.push(sPedGeo, tubeGeoA, tubeGeoB, crownOrbGeo);
    mExplodables.push({ obj: serpentGroup, baseY: 0.26, offsetY: 0.85 });

    // Mannerist Altarpiece Frame + Unfinished Tall Column
    const manierismoFrame = createFramedCanvas(
      GENERATED_IMAGES.mannerism_altarpiece,
      1.35,
      1.8,
      'parmigianino_cuello'
    );
    manierismoFrame.position.set(1.1, 1.95, -0.75);
    manierismoFrame.rotation.y = -0.25;
    roomManierismo.add(manierismoFrame);
    mExplodables.push({ obj: manierismoFrame, baseY: 1.95, offsetY: 0.65 });

    const brokenColGeo = new THREE.CylinderGeometry(0.18, 0.22, 2.35, 24);
    const brokenCol = new THREE.Mesh(brokenColGeo, travertineMat);
    brokenCol.position.set(1.75, 1.43, 0.45);
    brokenCol.castShadow = true;
    assignExhibitKey(brokenCol, 'manierismo_espacio');
    roomManierismo.add(brokenCol);
    disposables.push(brokenColGeo);

    // =========================================================================
    // ROOM 4: ESCUELA FLAMENCA — Cámara del Espejo Convexo y Veladuras
    // =========================================================================
    const roomFlandes = new THREE.Group();
    const fExplodables: Array<{ obj: THREE.Object3D; baseY: number; offsetY: number }> = [];

    const fFloorGeo = new THREE.BoxGeometry(4.4, 0.22, 3.2);
    const fFloor = new THREE.Mesh(fFloorGeo, oakMat);
    fFloor.position.y = 0.11;
    fFloor.receiveShadow = true;
    roomFlandes.add(fFloor);
    disposables.push(fFloorGeo);

    // Framed Arnolfini Panel
    const flemishFrame = createFramedCanvas(
      GENERATED_IMAGES.flemish_arnolfini,
      1.32,
      1.76,
      'flemish_vaneyck'
    );
    flemishFrame.position.set(-1.15, 1.48, -0.35);
    flemishFrame.rotation.y = 0.28;
    roomFlandes.add(flemishFrame);
    fExplodables.push({ obj: flemishFrame, baseY: 1.48, offsetY: 0.5 });

    // Convex Mirror Assembly (Scalloped Lathe Frame + Mirror Dome)
    const mirrorGroup = new THREE.Group();
    const mFramePts = [
      new THREE.Vector2(0.46, 0),
      new THREE.Vector2(0.62, 0.04),
      new THREE.Vector2(0.68, 0.12),
      new THREE.Vector2(0.54, 0.15),
      new THREE.Vector2(0.44, 0.06),
    ];
    const mFrameGeo = new THREE.LatheGeometry(mFramePts, 32);
    mFrameGeo.rotateX(Math.PI / 2);
    const mFrame = new THREE.Mesh(mFrameGeo, giltBronzeMat);
    mFrame.castShadow = true;

    const convexGeo = new THREE.SphereGeometry(0.46, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.38);
    convexGeo.rotateX(Math.PI / 2);
    const mirrorMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.98,
      roughness: 0.04,
      clearcoat: 1.0,
    });
    const convexGlass = new THREE.Mesh(convexGeo, mirrorMat);
    convexGlass.position.z = -0.15;
    mirrorGroup.add(mFrame, convexGlass);
    mirrorGroup.position.set(0.35, 1.55, -0.75);
    assignExhibitKey(mirrorGroup, 'concept_veladuras');
    roomFlandes.add(mirrorGroup);
    disposables.push(mFrameGeo, convexGeo, mirrorMat);
    fExplodables.push({ obj: mirrorGroup, baseY: 1.55, offsetY: 0.75 });

    // Ornate 8-part Brass Flemish Chandelier
    const chandGroup = new THREE.Group();
    const stemPts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.14, 0.05),
      new THREE.Vector2(0.05, 0.25),
      new THREE.Vector2(0.1, 0.48),
      new THREE.Vector2(0.03, 0.85),
    ];
    const stemGeo = new THREE.LatheGeometry(stemPts, 20);
    const stemMesh = new THREE.Mesh(stemGeo, giltBronzeMat);
    chandGroup.add(stemMesh);
    for (let a = 0; a < 6; a++) {
      const ang = (a / 6) * Math.PI * 2;
      const armCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.28, 0),
        new THREE.Vector3(Math.cos(ang) * 0.28, 0.14, Math.sin(ang) * 0.28),
        new THREE.Vector3(Math.cos(ang) * 0.52, 0.34, Math.sin(ang) * 0.52),
      ]);
      const armGeo = new THREE.TubeGeometry(armCurve, 16, 0.018, 8, false);
      const armMesh = new THREE.Mesh(armGeo, giltBronzeMat);
      chandGroup.add(armMesh);
      disposables.push(armGeo);
    }
    chandGroup.position.set(0.35, 2.38, -0.15);
    assignExhibitKey(chandGroup, 'flemish_vaneyck');
    roomFlandes.add(chandGroup);
    disposables.push(stemGeo);
    fExplodables.push({ obj: chandGroup, baseY: 2.38, offsetY: 0.9 });

    // 3 Spaced Oil-Glaze Layer Plates (Gesso -> Mineral Pigment -> Translucent Oil Glaze)
    const glazeStack = new THREE.Group();
    const layerConfigs = [
      { color: 0xf6f3ea, opacity: 1.0, z: 0 },
      { color: 0x166534, opacity: 0.78, z: 0.16 },
      { color: 0xd97706, opacity: 0.42, z: 0.32 },
    ];
    const glazeLayerMeshes: THREE.Mesh[] = [];
    const plaqueGeo = new THREE.BoxGeometry(0.92, 1.15, 0.035);
    layerConfigs.forEach((cfg) => {
      const mat = new THREE.MeshPhysicalMaterial({
        color: cfg.color,
        roughness: 0.14,
        metalness: 0.02,
        transparent: cfg.opacity < 1,
        opacity: cfg.opacity,
        clearcoat: 0.9,
      });
      const mesh = new THREE.Mesh(plaqueGeo, mat);
      mesh.position.z = cfg.z;
      glazeStack.add(mesh);
      glazeLayerMeshes.push(mesh);
      disposables.push(mat);
    });
    glazeStack.position.set(1.45, 1.15, 0.25);
    glazeStack.rotation.y = -0.35;
    assignExhibitKey(glazeStack, 'museum_flandes');
    roomFlandes.add(glazeStack);
    disposables.push(plaqueGeo);

    scene.add(roomCinquecento, roomVenecia, roomManierismo, roomFlandes);

    const roomGroups: Record<Room3DId, THREE.Group> = {
      cinquecento: roomCinquecento,
      venecia: roomVenecia,
      manierismo: roomManierismo,
      flandes: roomFlandes,
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycaster for click-to-image inside 3D
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (Math.hypot(dx, dy) > 6) return; // Dragging OrbitControls

      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const activeGroup = roomGroups[activeRoomRef.current];
      const hits = raycaster.intersectObjects(activeGroup.children, true);
      if (hits.length > 0) {
        const key = hits[0].object.userData.exhibitKey as string | undefined;
        if (key && ARTWORK_PLATES[key]) {
          onSelectExhibitRef.current(key);
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // Coalesced On-Demand Render Loop + Software WebGL afterDraw pacing
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let currentExplodeVal = 0;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const poll = () => {
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        renderDirty = false;
        const dt = Math.min((now - lastTime) / 1000, 0.1);
        lastTime = now;

        // Toggle visible room
        (Object.keys(roomGroups) as Room3DId[]).forEach((id) => {
          roomGroups[id].visible = id === activeRoomRef.current;
        });

        // Smooth lighting transition
        const isDay = lightingModeRef.current === 'day';
        const targetBg = isDay ? dayBgColor : nightBgColor;
        (scene.background as THREE.Color).lerp(targetBg, isSoftwareGl ? 1 : Math.min(1, dt * 6));
        if (scene.fog instanceof THREE.FogExp2) {
          scene.fog.color.copy(scene.background as THREE.Color);
        }
        keyLight.intensity = THREE.MathUtils.damp(keyLight.intensity, isDay ? 2.2 : 2.9, 6, dt);
        hemiLight.intensity = THREE.MathUtils.damp(hemiLight.intensity, isDay ? 0.75 : 0.25, 6, dt);
        floorMat.color.lerp(
          isDay ? _v3A.set(0.902, 0.875, 0.827) as unknown as THREE.Color : _v3B.set(0.14, 0.12, 0.11) as unknown as THREE.Color,
          0
        );
        floorMat.color.setHex(isDay ? 0xe6dfd3 : 0x26211d);

        // Smooth exploded-view layer separation
        const targetExplode = explodedRef.current;
        currentExplodeVal = isSoftwareGl
          ? targetExplode
          : THREE.MathUtils.damp(currentExplodeVal, targetExplode, 7, dt);

        cExplodables.forEach((item) => {
          item.obj.position.y = item.baseY + item.offsetY * currentExplodeVal;
        });
        vExplodables.forEach((item) => {
          item.obj.position.y = item.baseY + item.offsetY * currentExplodeVal;
        });
        mExplodables.forEach((item) => {
          item.obj.position.y = item.baseY + item.offsetY * currentExplodeVal;
        });
        fExplodables.forEach((item) => {
          item.obj.position.y = item.baseY + item.offsetY * currentExplodeVal;
        });
        glazeLayerMeshes.forEach((mesh, idx) => {
          mesh.position.z = idx * (0.16 + 0.45 * currentExplodeVal);
        });

        // Smooth damped camera preset transitions
        let animating = Math.abs(currentExplodeVal - targetExplode) > 0.005;
        if (cameraGoalRef.current) {
          const goal = cameraGoalRef.current;
          if (isSoftwareGl) {
            camera.position.copy(goal.pos);
            controls.target.copy(goal.target);
            cameraGoalRef.current = null;
          } else {
            camera.position.x = THREE.MathUtils.damp(camera.position.x, goal.pos.x, 6, dt);
            camera.position.y = THREE.MathUtils.damp(camera.position.y, goal.pos.y, 6, dt);
            camera.position.z = THREE.MathUtils.damp(camera.position.z, goal.pos.z, 6, dt);
            controls.target.x = THREE.MathUtils.damp(controls.target.x, goal.target.x, 6, dt);
            controls.target.y = THREE.MathUtils.damp(controls.target.y, goal.target.y, 6, dt);
            controls.target.z = THREE.MathUtils.damp(controls.target.z, goal.target.z, 6, dt);
            if (camera.position.distanceTo(goal.pos) < 0.03) {
              cameraGoalRef.current = null;
            } else {
              animating = true;
            }
          }
        }

        const controlsChanged = controls.update();
        if (controlsChanged && !isSoftwareGl) {
          animating = true;
        }

        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || animating) {
            requestRender();
          }
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    requestRenderRef.current = requestRender;
    controls.addEventListener('change', requestRender);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    window.addEventListener('resize', onResize);

    // Initial render
    requestRender();

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      controls.removeEventListener('change', requestRender);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      controls.dispose();
      disposables.forEach((dItem) => dItem.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const currentRoomMeta = ROOM_CONFIGS.find((r) => r.id === activeRoom) ?? ROOM_CONFIGS[0];
  const selectedMeta = ARTWORK_PLATES[selectedExhibitKey] ?? ARTWORK_PLATES[currentRoomMeta.defaultImageKey];
  const selectedImgSrc = getArtworkImageSrc(selectedMeta.key);

  return (
    <div className="relative w-full h-[calc(100vh-58px)] overflow-hidden bg-[#EDE7DC]">
      {/* Dedicated empty ref container for WebGL canvas */}
      <div ref={canvasMountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {contextLost && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#FBF9F5] p-6 text-center">
          <div className="max-w-md space-y-3 border border-[#1C1917] p-6 bg-[#F4EFE6]">
            <h3 className="font-serif-display text-2xl font-bold">Contexto gráfico pausado</h3>
            <p className="text-sm text-[#57534E]">
              El navegador liberó temporalmente el contexto WebGL. Recarga la vista para restaurar el museo tridimensional.
            </p>
          </div>
        </div>
      )}

      {/* Top-left minimal exhibition title badge (non-intrusive) */}
      <div className="pointer-events-none absolute top-4 left-4 z-10 max-w-sm bg-[#FBF9F5]/95 border border-[#1C1917] px-4 py-3">
        <p className="text-[11px] uppercase tracking-widest text-[#9A3412] font-semibold">
          {currentRoomMeta.label}
        </p>
        <h2 className="font-serif-display text-xl font-bold text-[#1C1917] leading-tight mt-0.5">
          {currentRoomMeta.title}
        </h2>
        <p className="text-xs text-[#57534E] mt-1">{currentRoomMeta.subtitle}</p>
      </div>

      {/* Selected 3D Exhibit Image Card (Click anywhere on a 3D piece to update this artwork!) */}
      <button
        type="button"
        onClick={() => onInspectImage(selectedMeta.key)}
        className="absolute top-4 right-4 z-10 w-64 sm:w-72 text-left bg-[#FBF9F5]/95 border border-[#1C1917] hover:border-[#9A3412] transition-colors cursor-pointer group"
        aria-label={`Inspeccionar obra seleccionada: ${selectedMeta.title}`}
      >
        <div className="aspect-[16/10] w-full bg-[#EBE4D8] overflow-hidden border-b border-[#D6CEBE]">
          <img
            src={selectedImgSrc}
            alt={selectedMeta.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
        </div>
        <div className="p-3 space-y-1">
          <div className="flex items-center justify-between gap-2 text-[11px] text-[#9A3412] font-semibold uppercase tracking-wider">
            <span>Obra seleccionada en 3D</span>
            <Maximize2 className="w-3 h-3" />
          </div>
          <p className="font-serif-display text-base font-bold text-[#1C1917] leading-snug line-clamp-1">
            {selectedMeta.title}
          </p>
          <p className="text-[11px] text-[#57534E] truncate">
            {selectedMeta.artist} · {selectedMeta.year}
          </p>
        </div>
      </button>

      {/* Collapsible Unified Bottom Control Dock (Zero backdrop-filter over WebGL) */}
      <div
        className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-20 w-[min(920px,94vw)] transition-transform duration-300 ${
          dockCollapsed ? 'translate-y-[calc(100%-34px)]' : 'translate-y-0'
        }`}
      >
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setDockCollapsed((v) => !v)}
            className="px-4 py-1.5 bg-[#1C1917] text-[#FBF9F5] text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer border border-[#1C1917] whitespace-nowrap"
          >
            {dockCollapsed ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                <span>Mostrar controles</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                <span>Ocultar controles</span>
              </>
            )}
          </button>
        </div>

        <div className="bg-[#FBF9F5]/95 border border-[#1C1917] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Room switcher */}
          <div className="flex flex-wrap items-center gap-1.5">
            {ROOM_CONFIGS.map((room) => (
              <button
                key={room.id}
                type="button"
                onClick={() => setActiveRoom(room.id)}
                className={`px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  activeRoom === room.id
                    ? 'bg-[#1C1917] text-[#FBF9F5] border-[#1C1917]'
                    : 'bg-[#F4EFE6] text-[#1C1917] border-[#D6CEBE] hover:border-[#1C1917]'
                }`}
              >
                {room.label}
              </button>
            ))}
          </div>

          {/* Exploded analysis slider */}
          <div className="flex items-center gap-2.5 min-w-[160px]">
            <label htmlFor="explode-3d" className="text-xs font-semibold text-[#57534E] whitespace-nowrap">
              Despiece
            </label>
            <input
              id="explode-3d"
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={exploded}
              onChange={(e) => setExploded(parseFloat(e.target.value))}
              className="museum-slider w-24"
            />
          </div>

          {/* Camera presets & lighting */}
          <div className="flex items-center gap-1.5">
            {(['general', 'detalle', 'cenital'] as CameraPreset[]).map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => triggerPreset(preset)}
                className={`px-2.5 py-1.5 text-xs font-medium border capitalize transition-colors cursor-pointer whitespace-nowrap ${
                  cameraPreset === preset
                    ? 'bg-[#9A3412] text-[#FBF9F5] border-[#9A3412]'
                    : 'bg-[#F4EFE6] text-[#1C1917] border-[#D6CEBE] hover:border-[#1C1917]'
                }`}
              >
                {preset}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setLightingMode((m) => (m === 'day' ? 'chiaroscuro' : 'day'))}
              aria-label="Cambiar iluminación"
              className="px-2.5 py-1.5 text-xs font-medium border border-[#D6CEBE] bg-[#F4EFE6] hover:border-[#1C1917] text-[#1C1917] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              {lightingMode === 'day' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#9A3412]" />
                  <span>Luz Natural</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#1E3A8A]" />
                  <span>Claroscuro</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setExploded(0);
                triggerPreset('general');
              }}
              aria-label="Restablecer vista"
              className="p-1.5 border border-[#D6CEBE] bg-[#F4EFE6] hover:border-[#1C1917] text-[#1C1917] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
