// ========================================
// ETAPA 1: CREAR LA ESCENA
// ========================================
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a0a);

// ========================================
// ETAPA 2: CREAR LA CÁMARA
// ========================================
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(3, 2, 5);
camera.lookAt(0, 0, 0);

// ========================================
// ETAPA 3: CREAR EL RENDERER
// ========================================
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// ========================================
// ETAPA 4: CREAR EL CILINDRO
// ========================================

// CylinderGeometry(radioTop, radioBottom, altura, segmentosRadiales, segmentosAltura)
const geometry = new THREE.CylinderGeometry(1, 1, 3, 32, 20);

// Material con color naranja
const material = new THREE.MeshStandardMaterial({
  color: 0xff6b35,
  metalness: 0.5,
  roughness: 0.3,
  wireframe: false,
});

const cylinder = new THREE.Mesh(geometry, material);
scene.add(cylinder);

// Wireframe para ver la estructura
const wireframeGeometry = new THREE.CylinderGeometry(1.02, 1.02, 3.05, 16, 10);
const wireframeMaterial = new THREE.MeshBasicMaterial({
  color: 0xffffff,
  wireframe: true,
  transparent: true,
  opacity: 0.5,
});
const wireframeCylinder = new THREE.Mesh(wireframeGeometry, wireframeMaterial);
scene.add(wireframeCylinder);

// Puntos de referencia en los bordes
const pointsGeometry = new THREE.CylinderGeometry(1.03, 1.03, 3.06, 8, 5);
const pointsMaterial = new THREE.PointsMaterial({
  color: 0x00ffff,
  size: 0.08,
  sizeAttenuation: true,
});
const points = new THREE.Points(pointsGeometry, pointsMaterial);
scene.add(points);

// Ejes de referencia para ver mejor la rotación
const axesHelper = new THREE.AxesHelper(2.5);
scene.add(axesHelper);

// ========================================
// ETAPA 5: ILUMINACIÓN
// ========================================

const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);

const mainLight = new THREE.DirectionalLight(0xffffff, 0.8);
mainLight.position.set(5, 5, 5);
scene.add(mainLight);

const backLight = new THREE.DirectionalLight(0x4444ff, 0.3);
backLight.position.set(-5, -3, -5);
scene.add(backLight);

const sideLight = new THREE.DirectionalLight(0xff4444, 0.2);
sideLight.position.set(0, 5, -5);
scene.add(sideLight);

// ========================================
// ETAPA 6: LOOP DE ANIMACIÓN
// ========================================
let rotationSpeed = { x: 0.01, y: 0.015, z: 0.008 };

function animate() {
  requestAnimationFrame(animate);

  // Rotación en los 3 ejes
  cylinder.rotation.x += rotationSpeed.x;
  cylinder.rotation.y += rotationSpeed.y;
  cylinder.rotation.z += rotationSpeed.z;

  wireframeCylinder.rotation.x += rotationSpeed.x;
  wireframeCylinder.rotation.y += rotationSpeed.y;
  wireframeCylinder.rotation.z += rotationSpeed.z;

  points.rotation.x += rotationSpeed.x;
  points.rotation.y += rotationSpeed.y;
  points.rotation.z += rotationSpeed.z;

  renderer.render(scene, camera);
}

animate();

// ========================================
// CONTROLES INTERACTIVOS
// ========================================
let wireframeVisible = true;
function toggleWireframe() {
  wireframeVisible = !wireframeVisible;
  wireframeCylinder.visible = wireframeVisible;
  points.visible = wireframeVisible;
  axesHelper.visible = wireframeVisible;
}

let speedLevel = 1;
function changeSpeed() {
  speedLevel = (speedLevel % 3) + 1;
  const multiplier = speedLevel === 1 ? 1 : speedLevel === 2 ? 2.5 : 0.4;
  rotationSpeed.x = 0.01 * multiplier;
  rotationSpeed.y = 0.015 * multiplier;
  rotationSpeed.z = 0.008 * multiplier;
}

// ========================================
// ETAPA 7: RESPONSIVE
// ========================================
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
