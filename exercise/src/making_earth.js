import * as THREE from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import getStarField from './getStarField.js'
import { getFresnelMat } from './getFresnelMat.js'

const h = window.innerHeight;
const w = window.innerWidth;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, w/h, 0.1, 1000);
camera.position.z = 4;
camera.lookAt(0,0,0);
// scene.add(camera);
const canvas = document.querySelector('canvas.webgl');
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
});
renderer.setSize(w,h);

const controls = new OrbitControls(camera, renderer.domElement);

const earthGroup = new THREE.Group();
earthGroup.rotation.z = -23.4 * (Math.PI/180);
scene.add(earthGroup);

const geo = new THREE.IcosahedronGeometry(2, 18);

const loader = new THREE.TextureLoader();
const mat = new THREE.MeshStandardMaterial({
    // color: 'white',
    map: loader.load('/assets/earth_daymap.jpg'),
    // flatShading: true
});
const earth = new THREE.Mesh(geo, mat);
earthGroup.add(earth);

const nightMat = new THREE.MeshBasicMaterial({
    map: loader.load('/assets/earth_map.jpg'),
    blending: THREE.AdditiveBlending
});

const nightMesh = new THREE.Mesh(geo, nightMat);
earthGroup.add(nightMesh);

//to add clouds

// const cloudMat = new THREE.MeshBasicMaterial({
//     map: loader.load('/assets/earth_clouds.jpg'),
//     blending: THREE.AdditiveBlending
// });
// const cloudMesh = new THREE.Mesh(geo, cloudMat);
// cloudMesh.scale.setScalar(1.01);
// earthGroup.add(cloudMesh);

const FresnelMat = getFresnelMat();
const glowMesh = new THREE.Mesh(geo, FresnelMat);
glowMesh.scale.setScalar(1.001);
earthGroup.add(glowMesh);

const stars = new getStarField({numStars: 8000});
scene.add(stars);

// const hemiLight = new THREE.HemisphereLight(
//     // 'blue', 'yellow'
//     0xffffff, 0x444444
//     // 'blue'
// );
// scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xffffff);
sunLight.position.set(-5, -4, 3);
scene.add(sunLight);
// renderer.render(scene, camera);
function animate(t){
    earth.rotation.y = t*0.00004;
    nightMesh.rotation.y = t*0.00004;
    // cloudMesh.rotation.y = t*0.00004;
    glowMesh.rotation.y = t*0.00004;
    // earth.rotation.y = Math.PI;
    controls.update();
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
}
animate();