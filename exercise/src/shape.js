// console.log("Let's get started with our project!")

import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';

const canvas = document.querySelector('canvas.webgl');


const h = window.innerHeight;
const w = window.innerWidth;

const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    // antialias: true
});
renderer.setSize(w, h);


const camera = new THREE.PerspectiveCamera(50, w/h, 1, 20);
camera.position.z = 3;
camera.lookAt(0,0,0);

const scene = new THREE.Scene();
scene.add(camera);

const controls = new OrbitControls(camera, renderer.domElement)
controls.enableDamping = true;
controls.dampingFactor = 0.01;


const geo = new THREE.IcosahedronGeometry(1, 3);
const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    flatShading: true
});

const mesh = new THREE.Mesh(geo, mat);
scene.add(mesh);

//adding a wireframe to the mesh
const wiremat = new THREE.MeshBasicMaterial({
    color: 0xff0000,
    wireframe: true
});
const wiremesh = new THREE.Mesh(geo, wiremat);
// scene.add(wireMesh);
wiremesh.scale.setScalar(1.001) //now the wiremesh is slightly bigger than the shap so it's visible properly.
mesh.add(wiremesh)

const hemiLight = new THREE.HemisphereLight(
    'blue', 'orange'
);
scene.add(hemiLight);

function Animate(t){
    requestAnimationFrame(Animate);
    mesh.rotation.y = t*0.0005;
    
    // wireMesh.rotation.y = t*0.001;
    //another way to make the wireFrame rotate along with the shape : add wireMesh to the mesh itslef
    
    controls.update();
    renderer.render(scene, camera);
};
Animate();
// renderer.render(scene, camera);