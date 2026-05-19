import './style.css'
// aframe, aframe-extras, ammo.js, and aframe-physics-system are loaded via script tags in index.html
import './components/character'
import './components/obstacle'

document.querySelector('#app').innerHTML = `
    <div id="game-over">You lost!</div>
    <a-scene physics="driver: ammo; debug: false; gravity: -9.8">
        <!-- Camera -->
        <a-entity camera look-controls position="0 2 4"></a-entity>

        <!-- Character -->
        <a-box character position="-2 4.5 -3" color="#4CC3D9"
               ammo-body="type: dynamic; emitCollisionEvents: true;"
               ammo-shape="type: box"></a-box>

        <!-- Obstacles -->
        <a-cylinder obstacle position="0 0.75 -3" radius="0.5" height="1.5" color="#FFC65D"
                    ammo-body="type: dynamic; emitCollisionEvents: true"
                    ammo-shape="type: cylinder"></a-cylinder>
        <a-sphere obstacle="strength: 9999" position="1.5 0.75 -3" radius="0.5" color="#EF2D5E"
                  ammo-body="type: dynamic; emitCollisionEvents: true"
                  ammo-shape="type: sphere"></a-sphere>

        <!-- Floor -->
        <a-plane position="0 0 -4" rotation="-90 0 0" width="7" height="4" color="#7BC8A4"
                 ammo-body="type: static"
                 ammo-shape="type: box"></a-plane>
    </a-scene>
`