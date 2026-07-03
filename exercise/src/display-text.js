import * as THREE from 'three'
//needed for displaying text
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js'
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js'

const canvas = document.querySelector('canvas.webgl')
// console.log(canvas)

console.log("JS Working fine")

const scene = new THREE.Scene()

// const geometry = new THREE.BoxGeometry(1,1,1)

// const material = new THREE.MeshBasicMaterial({color: 0xff0000}) //color:red

// const cube = new THREE.Mesh(geometry, material)
// // mesh.position.x = 1
// // mesh.position.y = 1

// scene.add(cube)

//Displaying a 3d text that says "Hellow World!"

const fontLoader = new FontLoader()

// let textMesh

fontLoader.load(
    'fonts/helvetiker_regular.typeface.json',

    (font) =>
    {
        const textGeometry = new TextGeometry(
            'Hellow !!',
            {
                font: font,
                size: 1,
                depth: 0.1,
                curveSegments: 12,
                bevelEnabled: true,
                bevelThickness: 0.03,
                bevelSize: 0.02,
                bevelOffset: 0,
                bevelSegments: 5
            }
        )

        // Center the text
        textGeometry.center()

        const textMaterial = new THREE.MeshNormalMaterial({color: 'green'})

        const textMesh = new THREE.Mesh(textGeometry,textMaterial)

        scene.add(textMesh)
    }
)

// const textMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00 })
// const textMesh = new THREE.Mesh(textGeometry, textMaterial)
// scene.add(textMesh)


const sizes = {
    width: 800,
    height: 600
}

const camera = new THREE.PerspectiveCamera(75, sizes.width/sizes.height)

camera.position.z = 3
// camera.position.x = 2

scene.add(camera)

const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)

// renderer.render(scene, camera)

//using animation
// function Animate(time){
//     cube.rotation.x = time / 700;
//     cube.rotation.y = time / 800;

//     renderer.render(scene, camera);
// }
// renderer.setAnimationLoop( Animate );

//for moving text with the cursor
// const cursor = {
//     x: 0,
//     y: 0
// }

// window.addEventListener('mousemove', (event) =>
// {
//     cursor.x = event.clientX / sizes.width - 0.5
//     cursor.y = -(event.clientY / sizes.height - 0.5)
// })

//using requestAnimationFrame
// const tick = () =>
// {
//     if(textMesh)
//     {
//         textMesh.rotation.y = cursor.x * Math.PI
//         textMesh.rotation.x = cursor.y * Math.PI
//     }

//     renderer.render(scene, camera)
//     requestAnimationFrame(tick)
// }

const tick = () =>
{
    renderer.render(scene, camera)
    requestAnimationFrame(tick)
}
tick()