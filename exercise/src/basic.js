// console.log("Hellow there!")

import * as THREE from 'three'


//CANVAS
const canvas = document.querySelector('canvas.webgl')
// console.log(canvas)

console.log("JS Working fine")

// need 4 elements to create a scene:
// --> scene
// --> objects
// --> camera
// --> renderer


//SCENE
const scene = new THREE.Scene()

//OBJECT(Mesh -> geometry + material)

//Geometry
const geometry = new THREE.BoxGeometry(1,1,1)
//Material
const material = new THREE.MeshBasicMaterial({color: 0xff0000}) //color:red

//Finally we create a Mesh
const cube = new THREE.Mesh(geometry, material)

//add the mesh to scene
scene.add(cube)



//Sizes
const sizes = {
    width: 800,
    height: 600
}


//CAMERA

//type : perspectiveCamera
//fov: field of view -> vertical(in degree)
//aspect ratio: width/height

const camera = new THREE.PerspectiveCamera(75, sizes.width/sizes.height)

//we can transform using  position, rotation, scale
//initially object and camera both are at the center of the scene, so we can't see the object(our cube) from inside it.
// camera.position(1, 1, 3) //x,y,z
camera.position.z = 3

scene.add(camera)


//RENDERER
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)

//using animation
function Animate(time){
    cube.rotation.x = time / 700;
    cube.rotation.y = time / 800;

    renderer.render(scene, camera);
}
renderer.setAnimationLoop( Animate );

//for normal cube display
// renderer.render(scene, camera)


