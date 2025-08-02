import * as THREE from "three";
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { BufferGeometryUtils }  from 'three/addons/utils/BufferGeometryUtils.js';
const scene = new THREE.Scene();
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setClearColor('#eeeeee')
document.body.appendChild(renderer.domElement);
const cameraPole = new THREE.Object3D();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  200
);
camera.position.z = 5;
const controls = new OrbitControls( camera, renderer.domElement );
scene.add(cameraPole);
cameraPole.add(camera);
// BoxGeometryで、3000個の立方体
const geometries = [];
for (let i = 0; i < 3000; i++) {
  const boxGeometry = new THREE.BoxGeometry(0.1, 0.1, 0.1);
  //BufferGeometryオブジェクトに変換する
  const geometry = new THREE.BufferGeometry().fromGeometry(boxGeometry);
  // 各BufferGeometryオブジェクトの位置を設定する
  const x = 20 * (Math.random() - 0.5);
  const y = 20 * (Math.random() - 0.5);
  const z = 20 * (Math.random() - 0.5);
  geometry.translate(x,y,z);
  geometries.push(geometry);
}
// 配列内のBufferGeometryオブジェクトを結合する
const mergedGeometry = BufferGeometryUtils.mergeBufferGeometries(geometries);
// 結合したGeometryオブジェクトを使用してMeshオブジェクトを作成
const material = new THREE.MeshNormalMaterial();
const mesh = new THREE.Mesh(mergedGeometry, material);
scene.add(mesh);

init();
renderer.setAnimationLoop(animate);
window.addEventListener("resize", init);
function animate() {
  cameraPole.rotation.y += 0.005
  renderer.render(scene, camera);
}
function init() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  resizeRendererToDisplaySize(renderer);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
function resizeRendererToDisplaySize(renderer) {
  const canvas = renderer.domElement;
  const pixelRatio = window.devicePixelRatio;
  const width = (canvas.clientWidth * pixelRatio) | 0;
  const height = (canvas.clientHeight * pixelRatio) | 0;
  const needResize = canvas.width !== width || canvas.height !== height;
  if (needResize) {
    renderer.setSize(width, height, false);
  }
  return needResize;
}