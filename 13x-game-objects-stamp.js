// ========== [game objects > stamp] stamp across multiple cameras ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('cave', 'assets/sprites/cave.png');
        this.load.image('nebula', 'assets/skies/nebula.jpg');
    }

    create ()
    {
        this.image = this.add.image(200, 150, 'nebula');

        this.cameras.main.setSize(400, 300);

        this.camera1 = this.cameras.add(400, 0, 400, 300);
        this.camera2 = this.cameras.add(0, 300, 400, 300);
        this.camera3 = this.cameras.add(400, 300, 400, 300).setAlpha(0.5);

        // Create Stamp in the middle of the screen.
        this.stamp = this.add.stamp(400, 300, 'cave');

        // Remove Stamp from a camera.
        this.cameras.main.ignore(this.stamp);
    }

    update ()
    {
        this.image.rotation += 0.01;
        this.stamp.rotation -= 0.007;
        this.camera1.scrollX = Math.sin(this.image.rotation) * 200;
        this.camera2.rotation = Math.cos(this.image.rotation);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > stamp] stamp hud ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('space3', 'assets/skies/space3.png');
        this.load.atlas('hud', 'assets/ui/dark-ui.png', 'assets/ui/dark-ui.json');
        this.load.atlas('atlas', 'assets/atlas/megaset-1.png', 'assets/atlas/megaset-1.json');
    }

    create ()
    {
        const halfWidth = this.scale.width / 2;
        const halfHeight = this.scale.height / 2;

        // Create a background image that won't move with the camera,
        // but will still rotate with perspective.
        this.add.image(halfWidth, halfHeight, 'space3').setScale(2).setScrollFactor(0.05);

        const total = 10;
        for (let i = 0; i < total; i++)
        {
            const depth = 1 / (total - i);
            this.add.image(Phaser.Math.Between(0, this.scale.width), Phaser.Math.Between(0, this.scale.height), 'atlas', 'titan-mech')
            .setScale(depth)
            .setScrollFactor(depth);
        }
      
        // Add a HUD using Stamps which don't react to Camera transforms at all.
        const barHeight = this.scale.height - 32;
        this.add.stamp(halfWidth, barHeight, 'hud', 'track-empty');
        this.bar = this.add.stamp(halfWidth, barHeight, 'hud', 'track-red');
    }

    update (time, delta)
    {
        this.bar.scaleX = Math.sin(time / 200);

        this.cameras.main
        .setScroll(Math.cos(time / 1000) * 400, Math.sin(time / 1000) * 200)
        .setRotation(Math.sin(time / 500) * 0.1)
        .setZoom(1 + Math.sin(time / 2000) * 0.1);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > stamp] stamp with lighting ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('cavern2', 'assets/skies/cavern2.png');
        this.load.image('parsec', [ 'assets/sprites/parsec.png', 'assets/normal-maps/parsec_n.png' ]);
        this.load.image('palm-tree-left', 'assets/sprites/palm-tree-left.png');
        this.load.image('orb', 'assets/particles/orb.png');
    }

    create ()
    {
        const halfWidth = this.scale.width / 2;
        const halfHeight = this.scale.height / 2;

        // Create scrolling background.

        this.add.image(halfWidth, halfHeight, 'cavern2')
        .setScrollFactor(0)
        .setScale(1280 / 800);

        this.palms = this.add.tileSprite(halfWidth, this.scale.height * 0.65, this.scale.width, 168, 'palm-tree-left')
        .setScrollFactor(0)
        .setTint(0x888888, 0x888888, 0x444488, 0x444488);

        // Add a Stamp with lighting.
        // This will not move with the camera, but will still receive lighting.
        this.add.stamp(halfWidth, this.scale.height * 0.75, 'parsec')
        .setLighting(true);

        // Add a caption displaying camera offset.
        this.text = this.add.text(16, 16, 'Camera Offset: 0', { fontSize: '16px', fill: '#ffffff' })
        .setScrollFactor(0);

        this.textUpdateTimer = this.time.addEvent({
            delay: 100,
            repeat: -1,
            callback: () => {
                this.text.setText('Camera Offset: ' + Math.round(this.cameras.main.scrollX));
            }
        });

        // Add scene lighting.
        this.lights.enable();
        this.lights.setAmbientColor(0x222244);
        this.streetLights = [];
        this.streetLightFlares = [];
        const streetLightCount = 6;
        this.streetLightLeftMargin = -512;
        this.streetLightRightMargin = this.scale.width + 512;
        const streetLightSpacing = (this.streetLightRightMargin - this.streetLightLeftMargin) / streetLightCount;
        for (let i = 0; i < streetLightCount; i++)
        {
            const x = this.streetLightLeftMargin + i * streetLightSpacing;
            const y = 256;
            const light = this.lights.addLight(x, y, 512, 0xddffaa, 2);
            light.setZNormal(i % 2 === 0 ? 0.25 : -0.5);
            this.streetLights.push(light);
            const flare = this.add.image(x, y, 'orb');
            flare.setBlendMode(Phaser.BlendModes.ADD);
            flare.setScale(0.5);
            this.streetLightFlares.push(flare);
        }
    }

    update (time, delta)
    {
        const cam = this.cameras.main;
        cam.scrollX -= delta;

        this.palms.tilePositionX = cam.scrollX * 0.5;

        for (let i = 0; i < this.streetLights.length; i++)
        {
            const light = this.streetLights[i];
            const flare = this.streetLightFlares[i];
            if (light.x > this.streetLightRightMargin + cam.scrollX)
            {
                light.x -= (this.streetLightRightMargin - this.streetLightLeftMargin);
            }
            flare.x = light.x;
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example,
    width: 1280,
    height: 720
};

const game = new Phaser.Game(config);


// ========== [game objects > stamp] stamp across multiple cameras ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('cave', 'assets/sprites/cave.png');
        this.load.image('nebula', 'assets/skies/nebula.jpg');
    }

    create ()
    {
        this.image = this.add.image(200, 150, 'nebula');

        this.cameras.main.setSize(400, 300);

        this.camera1 = this.cameras.add(400, 0, 400, 300);
        this.camera2 = this.cameras.add(0, 300, 400, 300);
        this.camera3 = this.cameras.add(400, 300, 400, 300).setAlpha(0.5);

        // Create Stamp in the middle of the screen.
        this.stamp = this.add.stamp(400, 300, 'cave');

        // Remove Stamp from a camera.
        this.cameras.main.ignore(this.stamp);
    }

    update ()
    {
        this.image.rotation += 0.01;
        this.stamp.rotation -= 0.007;
        this.camera1.scrollX = Math.sin(this.image.rotation) * 200;
        this.camera2.rotation = Math.cos(this.image.rotation);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > stamp] stamp hud ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('space3', 'assets/skies/space3.png');
        this.load.atlas('hud', 'assets/ui/dark-ui.png', 'assets/ui/dark-ui.json');
        this.load.atlas('atlas', 'assets/atlas/megaset-1.png', 'assets/atlas/megaset-1.json');
    }

    create ()
    {
        const halfWidth = this.scale.width / 2;
        const halfHeight = this.scale.height / 2;

        // Create a background image that won't move with the camera,
        // but will still rotate with perspective.
        this.add.image(halfWidth, halfHeight, 'space3').setScale(2).setScrollFactor(0.05);

        const total = 10;
        for (let i = 0; i < total; i++)
        {
            const depth = 1 / (total - i);
            this.add.image(Phaser.Math.Between(0, this.scale.width), Phaser.Math.Between(0, this.scale.height), 'atlas', 'titan-mech')
            .setScale(depth)
            .setScrollFactor(depth);
        }
      
        // Add a HUD using Stamps which don't react to Camera transforms at all.
        const barHeight = this.scale.height - 32;
        this.add.stamp(halfWidth, barHeight, 'hud', 'track-empty');
        this.bar = this.add.stamp(halfWidth, barHeight, 'hud', 'track-red');
    }

    update (time, delta)
    {
        this.bar.scaleX = Math.sin(time / 200);

        this.cameras.main
        .setScroll(Math.cos(time / 1000) * 400, Math.sin(time / 1000) * 200)
        .setRotation(Math.sin(time / 500) * 0.1)
        .setZoom(1 + Math.sin(time / 2000) * 0.1);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > stamp] stamp with lighting ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('cavern2', 'assets/skies/cavern2.png');
        this.load.image('parsec', [ 'assets/sprites/parsec.png', 'assets/normal-maps/parsec_n.png' ]);
        this.load.image('palm-tree-left', 'assets/sprites/palm-tree-left.png');
        this.load.image('orb', 'assets/particles/orb.png');
    }

    create ()
    {
        const halfWidth = this.scale.width / 2;
        const halfHeight = this.scale.height / 2;

        // Create scrolling background.

        this.add.image(halfWidth, halfHeight, 'cavern2')
        .setScrollFactor(0)
        .setScale(1280 / 800);

        this.palms = this.add.tileSprite(halfWidth, this.scale.height * 0.65, this.scale.width, 168, 'palm-tree-left')
        .setScrollFactor(0)
        .setTint(0x888888, 0x888888, 0x444488, 0x444488);

        // Add a Stamp with lighting.
        // This will not move with the camera, but will still receive lighting.
        this.add.stamp(halfWidth, this.scale.height * 0.75, 'parsec')
        .setLighting(true);

        // Add a caption displaying camera offset.
        this.text = this.add.text(16, 16, 'Camera Offset: 0', { fontSize: '16px', fill: '#ffffff' })
        .setScrollFactor(0);

        this.textUpdateTimer = this.time.addEvent({
            delay: 100,
            repeat: -1,
            callback: () => {
                this.text.setText('Camera Offset: ' + Math.round(this.cameras.main.scrollX));
            }
        });

        // Add scene lighting.
        this.lights.enable();
        this.lights.setAmbientColor(0x222244);
        this.streetLights = [];
        this.streetLightFlares = [];
        const streetLightCount = 6;
        this.streetLightLeftMargin = -512;
        this.streetLightRightMargin = this.scale.width + 512;
        const streetLightSpacing = (this.streetLightRightMargin - this.streetLightLeftMargin) / streetLightCount;
        for (let i = 0; i < streetLightCount; i++)
        {
            const x = this.streetLightLeftMargin + i * streetLightSpacing;
            const y = 256;
            const light = this.lights.addLight(x, y, 512, 0xddffaa, 2);
            light.setZNormal(i % 2 === 0 ? 0.25 : -0.5);
            this.streetLights.push(light);
            const flare = this.add.image(x, y, 'orb');
            flare.setBlendMode(Phaser.BlendModes.ADD);
            flare.setScale(0.5);
            this.streetLightFlares.push(flare);
        }
    }

    update (time, delta)
    {
        const cam = this.cameras.main;
        cam.scrollX -= delta;

        this.palms.tilePositionX = cam.scrollX * 0.5;

        for (let i = 0; i < this.streetLights.length; i++)
        {
            const light = this.streetLights[i];
            const flare = this.streetLightFlares[i];
            if (light.x > this.streetLightRightMargin + cam.scrollX)
            {
                light.x -= (this.streetLightRightMargin - this.streetLightLeftMargin);
            }
            flare.x = light.x;
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example,
    width: 1280,
    height: 720
};

const game = new Phaser.Game(config);


