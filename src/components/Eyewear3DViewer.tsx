import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCw, Compass } from 'lucide-react';
import { LensColor, PackageTier } from '../data/storeConfig';

interface Eyewear3DViewerProps {
  lensColor: LensColor;
  packageTier: PackageTier;
  stageHintText: string;
  autoRotateOnText: string;
  autoRotateOffText: string;
  resetViewText: string;
}

// Helper to create the authentic Wayfarer lens contour path (for both rim cutout and lens mesh)
function createWayfarerLensShape(isLeft: boolean): THREE.Shape {
  const s = isLeft ? -1 : 1;
  const shape = new THREE.Shape();

  // Coordinates relative to center bridge (0,0)
  // Inner top corner near bridge
  const xInnerTop = s * 0.22;
  const yInnerTop = 0.34;

  // Outer top corner near temple lug
  const xOuterTop = s * 1.18;
  const yOuterTop = 0.37;

  // Outer bottom cheek curve
  const xOuterBot = s * 1.08;
  const yOuterBot = -0.34;

  // Inner bottom nasal curve
  const xInnerBot = s * 0.30;
  const yInnerBot = -0.32;

  shape.moveTo(xInnerTop, yInnerTop);
  // Top browline of lens (gentle upward arch)
  shape.bezierCurveTo(
    s * 0.52,
    0.41,
    s * 0.88,
    0.41,
    xOuterTop,
    yOuterTop
  );
  // Outer top corner rounding down outer edge
  shape.bezierCurveTo(
    s * 1.27,
    0.34,
    s * 1.26,
    0.02,
    xOuterBot,
    yOuterBot
  );
  // Bottom rim contour
  shape.bezierCurveTo(
    s * 0.92,
    -0.52,
    s * 0.46,
    -0.50,
    xInnerBot,
    yInnerBot
  );
  // Inner nasal contour back up to inner top
  shape.bezierCurveTo(
    s * 0.16,
    -0.14,
    s * 0.14,
    0.20,
    xInnerTop,
    yInnerTop
  );

  return shape;
}

// Create the complete front Wayfarer acetate frame silhouette with both lens holes cut out
function createWayfarerFrontFrameShape(): THREE.Shape {
  const frame = new THREE.Shape();

  // Start at top-center of bridge
  frame.moveTo(0, 0.43);

  // Right browline out to right wing lug (endpiece)
  frame.bezierCurveTo(0.35, 0.45, 0.92, 0.51, 1.38, 0.45);
  // Right outer wing lug top-right corner & step down
  frame.lineTo(1.44, 0.42);
  frame.lineTo(1.43, 0.22);
  // Step inward from wing lug to outer rim wall
  frame.bezierCurveTo(1.34, 0.18, 1.32, -0.08, 1.19, -0.38);
  // Right bottom rim curve
  frame.bezierCurveTo(1.02, -0.62, 0.44, -0.60, 0.23, -0.36);
  // Keyhole bridge underside arch
  frame.bezierCurveTo(0.14, -0.14, 0.11, 0.16, 0, 0.18);
  frame.bezierCurveTo(-0.11, 0.16, -0.14, -0.14, -0.23, -0.36);
  // Left bottom rim curve
  frame.bezierCurveTo(-0.44, -0.60, -1.02, -0.62, -1.19, -0.38);
  // Left outer rim wall up to left wing lug
  frame.bezierCurveTo(-1.32, -0.08, -1.34, 0.18, -1.43, 0.22);
  frame.lineTo(-1.44, 0.42);
  frame.lineTo(-1.38, 0.45);
  // Left browline back to top-center bridge
  frame.bezierCurveTo(-0.92, 0.51, -0.35, 0.45, 0, 0.43);

  // Punch out left & right lens apertures
  const leftHole = createWayfarerLensShape(true);
  const rightHole = createWayfarerLensShape(false);
  frame.holes.push(leftHole, rightHole);

  return frame;
}

// Create the side profile shape of a tapered Wayfarer temple arm with rear ear drop
function createTempleArmSideShape(): THREE.Shape {
  const arm = new THREE.Shape();
  // z goes from 0 (at hinge) to 2.25 (back ear tip)
  arm.moveTo(0, 0.095);
  arm.lineTo(1.45, 0.075);
  // Gentle upward crest before ear bend
  arm.bezierCurveTo(1.75, 0.07, 1.98, -0.04, 2.22, -0.34);
  // Rounded ear tip
  arm.bezierCurveTo(2.27, -0.41, 2.20, -0.48, 2.12, -0.43);
  // Underside of ear hook coming forward
  arm.bezierCurveTo(1.90, -0.18, 1.68, -0.05, 1.38, -0.055);
  // Underside taper near hinge
  arm.lineTo(0.35, -0.095);
  arm.lineTo(0, -0.085);
  arm.closePath();
  return arm;
}

export const Eyewear3DViewer: React.FC<Eyewear3DViewerProps> = ({
  lensColor,
  packageTier,
  stageHintText,
  autoRotateOnText,
  autoRotateOffText,
  resetViewText,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [isCursorGuiding, setIsCursorGuiding] = useState<boolean>(false);

  // Refs to access mutable state inside animation loop
  const autoRotateRef = useRef<boolean>(true);
  const targetRotationRef = useRef<{ x: number; y: number }>({ x: 0.1, y: -0.35 });
  const isHoveringRef = useRef<boolean>(false);
  const isDraggingRef = useRef<boolean>(false);
  const prevPointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const lensMaterialRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const pointLightRef = useRef<THREE.PointLight | null>(null);
  const kitGroupRef = useRef<THREE.Group | null>(null);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  // Update lens tint & glow dynamically when lensColor changes
  useEffect(() => {
    if (lensMaterialRef.current) {
      const targetHex = lensColor === 'red' ? 0xe81c24 : 0xff7a00;
      const emissiveHex = lensColor === 'red' ? 0x6b0509 : 0x6b3000;
      lensMaterialRef.current.color.setHex(targetHex);
      lensMaterialRef.current.attenuationColor.setHex(targetHex);
      lensMaterialRef.current.emissive.setHex(emissiveHex);
      lensMaterialRef.current.needsUpdate = true;
    }
    if (pointLightRef.current) {
      pointLightRef.current.color.setHex(lensColor === 'red' ? 0xe81c24 : 0xff7a00);
    }
  }, [lensColor]);

  // Show/hide sleek 3D protective case plinth when switching Solo vs Kit
  useEffect(() => {
    if (kitGroupRef.current) {
      kitGroupRef.current.visible = packageTier === 'kit';
    }
  }, [packageTier]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 310;

    const scene = new THREE.Scene();

    // Compact camera framing so the glasses look sleek and well-proportioned (never oversized)
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    camera.position.set(0, 0.22, 6.15);
    camera.lookAt(0, -0.05, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Studio Lighting Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(3.5, 4.5, 5.0);
    scene.add(keyLight);

    const rimLightLeft = new THREE.DirectionalLight(0xd4d4d8, 1.4);
    rimLightLeft.position.set(-4.5, 2.0, -3.5);
    scene.add(rimLightLeft);

    const bottomFill = new THREE.DirectionalLight(0x52525b, 0.8);
    bottomFill.position.set(0, -4, 2);
    scene.add(bottomFill);

    const accentLight = new THREE.PointLight(
      lensColor === 'red' ? 0xe81c24 : 0xff7a00,
      2.4,
      8
    );
    accentLight.position.set(0, 0.2, 1.8);
    pointLightRef.current = accentLight;
    scene.add(accentLight);

    // Master Eyewear Group (Scaled down to compact 0.76 scale as requested)
    const glassesRoot = new THREE.Group();
    glassesRoot.scale.set(0.76, 0.76, 0.76);
    glassesRoot.rotation.y = -0.35;
    glassesRoot.rotation.x = 0.08;
    scene.add(glassesRoot);

    // Materials
    const frameMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x111114,
      roughness: 0.26,
      metalness: 0.08,
      clearcoat: 0.55,
      clearcoatRoughness: 0.22,
    });

    const metalMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4d4d8,
      roughness: 0.2,
      metalness: 0.92,
    });

    const initialHex = lensColor === 'red' ? 0xe81c24 : 0xff7a00;
    const initialEmissive = lensColor === 'red' ? 0x6b0509 : 0x6b3000;

    const lensMaterial = new THREE.MeshPhysicalMaterial({
      color: initialHex,
      emissive: initialEmissive,
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.86,
      transmission: 0.68,
      thickness: 0.18,
      attenuationColor: new THREE.Color(initialHex),
      attenuationDistance: 0.4,
      roughness: 0.06,
      metalness: 0.05,
      ior: 1.52,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      side: THREE.DoubleSide,
    });
    lensMaterialRef.current = lensMaterial;

    // 1. Build Sculpted Front Wayfarer Frame
    const frontShape = createWayfarerFrontFrameShape();
    const frontExtrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.11,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: 0.028,
      bevelThickness: 0.034,
    };
    const frontGeo = new THREE.ExtrudeGeometry(frontShape, frontExtrudeSettings);
    // Center front frame around z = 0.72
    frontGeo.translate(0, 0, 0.65);
    const frontMesh = new THREE.Mesh(frontGeo, frameMaterial);
    glassesRoot.add(frontMesh);

    // 2. Build Left & Right Optical Lenses
    const lensExtrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.036,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.008,
      bevelThickness: 0.01,
    };

    const leftLensGeo = new THREE.ExtrudeGeometry(
      createWayfarerLensShape(true),
      lensExtrudeSettings
    );
    leftLensGeo.translate(0, 0, 0.69);
    const leftLensMesh = new THREE.Mesh(leftLensGeo, lensMaterial);
    glassesRoot.add(leftLensMesh);

    const rightLensGeo = new THREE.ExtrudeGeometry(
      createWayfarerLensShape(false),
      lensExtrudeSettings
    );
    rightLensGeo.translate(0, 0, 0.69);
    const rightLensMesh = new THREE.Mesh(rightLensGeo, lensMaterial);
    glassesRoot.add(rightLensMesh);

    // 3. Classic Wayfarer Corner Silver Pin Accents (on front wing lugs)
    const pinGeo = new THREE.BoxGeometry(0.09, 0.026, 0.02);
    const leftPin = new THREE.Mesh(pinGeo, metalMaterial);
    leftPin.position.set(-1.31, 0.33, 0.79);
    leftPin.rotation.z = 0.08;
    glassesRoot.add(leftPin);

    const rightPin = new THREE.Mesh(pinGeo, metalMaterial);
    rightPin.position.set(1.31, 0.33, 0.79);
    rightPin.rotation.z = -0.08;
    glassesRoot.add(rightPin);

    // 4. Sculpted Nose Pads on inner bridge
    const padGeo = new THREE.CapsuleGeometry(0.035, 0.12, 8, 12);
    const leftPad = new THREE.Mesh(padGeo, frameMaterial);
    leftPad.position.set(-0.19, -0.02, 0.62);
    leftPad.rotation.z = -0.25;
    leftPad.rotation.x = 0.2;
    glassesRoot.add(leftPad);

    const rightPad = new THREE.Mesh(padGeo, frameMaterial);
    rightPad.position.set(0.19, -0.02, 0.62);
    rightPad.rotation.z = 0.25;
    rightPad.rotation.x = 0.2;
    glassesRoot.add(rightPad);

    // 5. Metallic 5-Barrel Hinges & Tapered Temple Arms (Left & Right)
    const armSideShape = createTempleArmSideShape();
    const armExtrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.055,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.012,
      bevelThickness: 0.014,
    };
    const armBaseGeo = new THREE.ExtrudeGeometry(armSideShape, armExtrudeSettings);
    // Rotate so X of shape goes along -Z (backward from front frame)
    armBaseGeo.rotateY(Math.PI / 2);

    // Left Temple Arm
    const leftArmMesh = new THREE.Mesh(armBaseGeo, frameMaterial);
    leftArmMesh.position.set(-1.40, 0.31, 0.66);
    // Slight inward anatomical convergence toward back of head
    leftArmMesh.rotation.y = -0.045;
    glassesRoot.add(leftArmMesh);

    // Right Temple Arm
    const rightArmMesh = new THREE.Mesh(armBaseGeo.clone(), frameMaterial);
    rightArmMesh.position.set(1.345, 0.31, 0.66);
    rightArmMesh.rotation.y = 0.045;
    glassesRoot.add(rightArmMesh);

    // Metal Hinge Cylinders
    const hingeGeo = new THREE.CylinderGeometry(0.038, 0.038, 0.14, 14);
    const leftHinge = new THREE.Mesh(hingeGeo, metalMaterial);
    leftHinge.position.set(-1.35, 0.31, 0.64);
    glassesRoot.add(leftHinge);

    const rightHinge = new THREE.Mesh(hingeGeo, metalMaterial);
    rightHinge.position.set(1.35, 0.31, 0.64);
    glassesRoot.add(rightHinge);

    // 6. Optional Sleek Matte Black Protective Case Plinth (Visible when 'kit' is selected)
    const kitGroup = new THREE.Group();
    kitGroup.visible = packageTier === 'kit';
    kitGroupRef.current = kitGroup;

    const caseMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x0b0b0e,
      roughness: 0.45,
      metalness: 0.1,
      clearcoat: 0.2,
    });
    const caseGeo = new THREE.BoxGeometry(2.85, 0.22, 1.35);
    const caseMesh = new THREE.Mesh(caseGeo, caseMaterial);
    caseMesh.position.set(0, -0.82, -0.15);
    kitGroup.add(caseMesh);

    // Snap button on leatherette case
    const snapGeo = new THREE.CylinderGeometry(0.07, 0.07, 0.04, 20);
    const snapMesh = new THREE.Mesh(snapGeo, metalMaterial);
    snapMesh.rotation.x = Math.PI / 2;
    snapMesh.position.set(0, -0.80, 0.53);
    kitGroup.add(snapMesh);

    glassesRoot.add(kitGroup);

    // Pointer / Cursor-Guided Interaction Handlers
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;

      if (isDraggingRef.current) {
        const deltaX = e.clientX - prevPointerRef.current.x;
        const deltaY = e.clientY - prevPointerRef.current.y;
        targetRotationRef.current.y += deltaX * 0.011;
        targetRotationRef.current.x = Math.max(
          -0.65,
          Math.min(0.65, targetRotationRef.current.x + deltaY * 0.009)
        );
        prevPointerRef.current = { x: e.clientX, y: e.clientY };
      } else if (isHoveringRef.current) {
        // Cursor guides the 3D glasses smoothly where the user points!
        targetRotationRef.current.y = normX * 1.15;
        targetRotationRef.current.x = normY * 0.48;
      }
    };

    const handlePointerEnter = () => {
      isHoveringRef.current = true;
      setIsCursorGuiding(true);
    };

    const handlePointerLeave = () => {
      isHoveringRef.current = false;
      isDraggingRef.current = false;
      setIsCursorGuiding(false);
    };

    const handlePointerDown = (e: PointerEvent) => {
      isDraggingRef.current = true;
      prevPointerRef.current = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = () => {
      isDraggingRef.current = false;
    };

    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerenter', handlePointerEnter);
    container.addEventListener('pointerleave', handlePointerLeave);
    container.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);

    // Resize Observer
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth || 440;
      const newH = container.clientHeight || 310;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let frameId = 0;
    let clock = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      clock += 0.02;

      // Subtle floating oscillation
      glassesRoot.position.y = Math.sin(clock * 1.2) * 0.045;

      if (isDraggingRef.current || isHoveringRef.current) {
        // Smoothly interpolate toward cursor-guided rotation
        glassesRoot.rotation.y +=
          (targetRotationRef.current.y - glassesRoot.rotation.y) * 0.09;
        glassesRoot.rotation.x +=
          (targetRotationRef.current.x - glassesRoot.rotation.x) * 0.09;
      } else if (autoRotateRef.current) {
        // Continuous default turntable spin
        glassesRoot.rotation.y += 0.0085;
        glassesRoot.rotation.x += (0.08 - glassesRoot.rotation.x) * 0.05;
        targetRotationRef.current.y = glassesRoot.rotation.y;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerenter', handlePointerEnter);
      container.removeEventListener('pointerleave', handlePointerLeave);
      container.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, []);

  const handleQuickAngle = (rotY: number, rotX: number = 0.08) => {
    setAutoRotate(false);
    targetRotationRef.current = { x: rotX, y: rotY };
    isHoveringRef.current = true;
    setTimeout(() => {
      isHoveringRef.current = false;
    }, 500);
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Compact 3D Stage Container */}
      <div className="vizen-3d-stage group">
        {/* Top Overlay Pill: Live Wavelength + Cursor Status */}
        <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#060606]/85 border border-[#1F1F24] backdrop-blur-md">
            <span
              className="w-2 h-2 rounded-full"
              style={{
                backgroundColor: lensColor === 'red' ? '#E81C24' : '#FF7A00',
                boxShadow:
                  lensColor === 'red'
                    ? '0 0 10px #E81C24'
                    : '0 0 10px #FF7A00',
              }}
            />
            <span className="vizen-mono text-[11px] text-[#F8F8FA] font-medium">
              {lensColor === 'red' ? 'VIZEN RED • 550nm' : 'VIZEN AMBER • 450nm'}
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#060606]/85 border border-[#1F1F24] text-[10.5px] text-[#8E8E93] vizen-mono">
            <Compass className="w-3 h-3 text-[#E81C24]" />
            <span>{isCursorGuiding ? 'CURSOR ACTIVO' : '360° LIVE 3D'}</span>
          </div>
        </div>

        {/* Three.js Canvas Mount */}
        <div ref={mountRef} className="w-full h-full" />

        {/* Bottom Controls Bar inside 3D Stage */}
        <div className="absolute bottom-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] text-[#8E8E93] bg-[#060606]/85 px-2.5 py-1 rounded-md border border-[#1F1F24]/80 pointer-events-none">
            {stageHintText}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleQuickAngle(0, 0.05)}
              className="px-2 py-1 rounded text-[10.5px] vizen-mono bg-[#121215]/90 hover:bg-[#1F1F24] text-[#F8F8FA] border border-[#27272E] transition"
            >
              {resetViewText}
            </button>
            <button
              type="button"
              onClick={() => handleQuickAngle(-1.35, 0.08)}
              className="px-2 py-1 rounded text-[10.5px] vizen-mono bg-[#121215]/90 hover:bg-[#1F1F24] text-[#F8F8FA] border border-[#27272E] transition"
            >
              Side
            </button>
            <button
              type="button"
              onClick={() => {
                targetRotationRef.current = { x: 0.08, y: -0.35 };
                setAutoRotate((prev) => !prev);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-[10.5px] vizen-mono bg-[#121215]/90 hover:bg-[#1F1F24] text-[#F8F8FA] border border-[#27272E] transition"
            >
              <RotateCw className={`w-3 h-3 ${autoRotate ? 'animate-spin' : ''}`} />
              <span>{autoRotate ? autoRotateOnText : autoRotateOffText}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mini Spec Strip under compact 3D viewer */}
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="py-2 px-2 rounded-lg bg-[#0E0E10] border border-[#1F1F24]">
          <div className="vizen-mono text-[10px] text-[#8E8E93] uppercase">MODELO 3D</div>
          <div className="text-xs font-semibold text-[#F8F8FA] mt-0.5">Wayfarer Matte</div>
        </div>
        <div className="py-2 px-2 rounded-lg bg-[#0E0E10] border border-[#1F1F24]">
          <div className="vizen-mono text-[10px] text-[#8E8E93] uppercase">FILTRADO</div>
          <div
            className="text-xs font-semibold mt-0.5"
            style={{ color: lensColor === 'red' ? '#E81C24' : '#FF7A00' }}
          >
            {lensColor === 'red' ? '99.8% (550nm)' : '94.0% (450nm)'}
          </div>
        </div>
        <div className="py-2 px-2 rounded-lg bg-[#0E0E10] border border-[#1F1F24]">
          <div className="vizen-mono text-[10px] text-[#8E8E93] uppercase">PAQUETE</div>
          <div className="text-xs font-semibold text-[#F8F8FA] mt-0.5">
            {packageTier === 'kit' ? 'Lentes + Kit 4 Pzs' : 'Lentes Solos'}
          </div>
        </div>
      </div>
    </div>
  );
};
