AFRAME.registerComponent('character', {
    init() {
        console.log('Hello, you cube!');

        this.health = 100;
        this.collisionEls = [];

        document.addEventListener('keydown', event => {
            const pos = this.el.getAttribute('position')

            if (event.key === 'ArrowLeft') {
                // 1st approach: directly change position without animation
                // jump the character to another position without animation (immediately)
                this.el.setAttribute('position', {x: pos.x - 1, y: pos.y, z: pos.z})
                this.el.components['ammo-body'].syncToPhysics();

            } else if (event.key === 'ArrowRight') {
                // 3rd approach: applying physics force
                // apply an impulse in the physics system to move the character
                const body = this.el.body;
                const impulse = new Ammo.btVector3(5, 0, 0);
                const relPos = new Ammo.btVector3(0, 0, 0);
                body.applyImpulse(impulse, relPos);
                Ammo.destroy(impulse);
                Ammo.destroy(relPos);
            }
        })

        this.el.addEventListener('collidestart', event => {
            const otherEntity = event.detail.targetEl;

            // consider only collisions with obstacles (entities having obstacle component)
            if (!otherEntity?.hasAttribute('obstacle')) {
                return;
            }

            // do not collide repeatedly with the same entity
            if (this.collisionEls.includes(otherEntity)) {
                return;
            }

            // add the entity, which we collided with, to the array, so we can avoid another collision with the same entity
            this.collisionEls.push(otherEntity);

            // if there is a delay of at least 500ms between the collisions, enable collision with the same entity
            // in other words: remove the collided entity from the array after 500ms if no other collisions happen in the meantime
            clearTimeout(this.collisionTimeout);
            this.collisionTimeout = setTimeout(
                () => this.collisionEls.splice(this.collisionEls.indexOf(otherEntity)),
                500
            );

            // the collision affects the character's health
            this.health -= 40;
            console.log('Health', this.health)

            // if there is no health remaining, the game is over
            if (this.health < 0) {
                document.getElementById('game-over').style.display = 'block';
            }

            // tell the other entity that the collision happened, so it can destroy itself
            otherEntity?.emit('collide-with-character')
        })
    }
});
