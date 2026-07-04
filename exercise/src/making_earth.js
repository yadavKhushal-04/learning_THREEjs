import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import getStarField from './getStarField.js'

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

const geo = new THREE.IcosahedronGeometry(2, 15);

const loader = new THREE.TextureLoader();
const mat = new THREE.MeshStandardMaterial({
    // color: 'white',
    map: loader.load('/assets/earth_map.jpg'),
    // flatShading: true
});
const earth = new THREE.Mesh(geo, mat);
earthGroup.add(earth);

const stars = new getStarField({numStars: 2000});
scene.add(stars);

const hemiLight = new THREE.HemisphereLight(
    'blue', 'yellow'
    // 'blue'
);
scene.add(hemiLight);

// renderer.render(scene, camera);
function animate(t){
    earth.rotation.y = t*0.0001;
    // earth.rotation.y = Math.PI;
    controls.update();
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
}
animate();