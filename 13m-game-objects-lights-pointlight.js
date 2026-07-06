// ========== [game objects > lights] bitmap text light ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('sonic', 'assets/sprites/sonic_havok_sanity.png');
        this.load.image('bg', [ 'assets/textures/gold.png', 'assets/textures/gold-n.png' ]);
        this.load.bitmapFont('ice', [ 'assets/fonts/bitmap/iceicebaby.png', 'assets/fonts/bitmap/iceicebaby_n.png' ], 'assets/fonts/bitmap/iceicebaby.xml');
    }

    create ()
    {
        this.add.sprite(400, 300, 'bg')
        .setLighting(true)
        .setAlpha(0.2);

        this.add.sprite(680, 600, 'sonic').setOrigin(0.5, 1);

        this.add.bitmapText(400, 300, 'ice', 'Bitmap Text\nwith Lights', 110)
        .setCenterAlign()
        .setOrigin(0.5)
        .setLighting(true);

        this.lights.enable();
        this.lights.setAmbientColor(0x808080);

        const spotlight = this.lights.addLight(400, 300, 280).setIntensity(3);

        this.input.on('pointermove', pointer =>
        {

            spotlight.x = pointer.x;
            spotlight.y = pointer.y;

        });

        const colors = [
            0xffffff, 0xff0000, 0x00ff00, 0x00ffff, 0xff00ff, 0xffff00
        ];

        let currentColor = 0;

        this.input.on('pointerdown', pointer =>
        {

            currentColor++;

            if (currentColor === colors.length)
            {
                currentColor = 0;
            }

            spotlight.setColor(colors[currentColor]);

        });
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


// ========== [game objects > lights] blitter light ==========
class Example extends Phaser.Scene
{
    iter = 0;
    numbers = [];
    frame = 'veg01';
    idx = 1;
    gravity = 0.5;
    blitter;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', [ 'assets/textures/gold.png', 'assets/textures/gold-n.png' ]);

        this.load.atlas({
            key: 'atlas',
            textureURL: 'assets/tests/fruit/veg2.png',
            normalMap: 'assets/tests/fruit/veg2-n.png',
            atlasURL: 'assets/tests/fruit/veg2.json'
        });
    }

    create ()
    {
        this.lights.enable();
        this.lights.setAmbientColor(0x808080);

        this.add.sprite(400, 300, 'bg')
        .setLighting(true)
        .setAlpha(0.5);

        this.blitter = this.add.blitter(0, 0, 'atlas').setLighting(true);

        for (let i = 0; i < 32; i++)
        {
            this.launch();
        }

        const light = this.lights.addLight(400, 300, 400);

        this.input.on('pointermove', pointer =>
        {

            light.x = pointer.x;
            light.y = pointer.y;

        });
    }

    update ()
    {
        if (this.input.activePointer.isDown)
        {
            for (let i = 0; i < 8; i++)
            {
                this.launch();
            }
        }

        for (let index = 0, length = this.blitter.children.list.length; index < length; ++index)
        {
            const bob = this.blitter.children.list[index];

            bob.data.vy += this.gravity;

            bob.y += bob.data.vy;
            bob.x += bob.data.vx;

            if (bob.x > 780)
            {
                bob.x = 780;
                bob.data.vx *= -bob.data.bounce;
            }
            else if (bob.x < 0)
            {
                bob.x = 0;
                bob.data.vx *= -bob.data.bounce;
            }

            if (bob.y > 568)
            {
                bob.y = 568;
                bob.data.vy *= -bob.data.bounce;
            }
        }
    }

    launch ()
    {
        //  Max of 1000 lit objects
        if (this.blitter.children.list.length >= 1000)
        {
            return;
        }

        this.idx++;

        if (this.idx === 38)
        {
            this.idx = 1;
        }

        if (this.idx < 10)
        {
            this.frame = `veg0${this.idx.toString()}`;
        }
        else
        {
            this.frame = `veg${this.idx.toString()}`;
        }

        const bob = this.blitter.create(0, 0, this.frame);

        bob.data.vx = Math.random() * 6;
        bob.data.vy = Math.random() * 2;
        bob.data.bounce = 1;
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


// ========== [game objects > lights] change max lights ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brick', [ 'assets/normal-maps/brick.jpg', 'assets/normal-maps/brick_n.png' ]);
    }

    create ()
    {
        this.add.image(400, 300, 'brick').setLighting(true);

        this.lights.enable().setAmbientColor(0x555555);

        const hsv = Phaser.Display.Color.HSVColorWheel();

        const radius = 80;
        const intensity = 6;
        let x = radius;
        let y = 0;

        //  To change the total number of lights see the Game Config object
        const maxLights = 20;

        //  Create a bunch of lights
        for (let i = 0; i < maxLights; i++)
        {
            const color = hsv[i * 10].color;

            const light = this.lights.addLight(x, y, radius, color, intensity);

            this.tweens.add({
                targets: light,
                y: 600,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut',
                duration: 2000,
                delay: i * 100
            });

            x += radius * 2;

            if (x > 800)
            {
                x = radius;
                y += radius;
            }
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    backgroundColor: '#000000',
    maxLights: 20,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > lights] change scene ==========
class SceneA extends Phaser.Scene {

    constructor ()
    {
        super('SceneA');
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/loader-tests/');
        this.load.atlas('megaset', [ 'texture-packer-atlas-with-normals-0.png', 'texture-packer-atlas-with-normals-0_n.png' ], 'texture-packer-atlas-with-normals.json');
    }

    create ()
    {
        this.lights.enable();

        this.lights.addLight(300, 300, 300, 0xff0000, 1);
        this.lights.addLight(400, 300, 300, 0x00ff00, 1);
        this.lights.addLight(600, 500, 300, 0x0000ff, 1);

        this.input.on('pointerup', function (pointer) {

            this.scene.start('SceneB');

        }, this);

        let atlasTexture = this.textures.get('megaset');

        let frames = atlasTexture.getFrameNames();

        Phaser.Utils.Array.Shuffle(frames);

        for (let i = 0; i < frames.length; i++)
        {
            let x = Phaser.Math.Between(100, 700);
            let y = Phaser.Math.Between(100, 500);

            this.add.image(x, y, 'megaset', frames[i]).setLighting(true);
        }

        this.add.image(120, 160, 'megaset', 'contra2');
    }
}

class SceneB extends Phaser.Scene {

    constructor ()
    {
        super('SceneB');
    }

    create ()
    {
        this.lights.enable();

        let atlasTexture = this.textures.get('megaset');

        let frames = atlasTexture.getFrameNames();

        Phaser.Utils.Array.Shuffle(frames);

        for (let i = 0; i < frames.length; i++)
        {
            let x = Phaser.Math.Between(100, 700);
            let y = Phaser.Math.Between(100, 500);

            this.add.image(x, y, 'megaset', frames[i]).setLighting(true);
        }

        this.add.image(120, 160, 'megaset', 'contra2');
    }
}

var config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: [ SceneA, SceneB ]
};

var game = new Phaser.Game(config);


// ========== [game objects > lights] create point light ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        this.add.text(10, 10, 'Wheel: Hue\nA + D: Radius\nW + S: Attenuation\nClick to set Light').setDepth(1);

        let colorIndex = 0;
        const spectrum = Phaser.Display.Color.ColorSpectrum(128);

        let radius = 128;
        let intensity = 1;
        let attenuation = 0.1;

        let light = this.add.pointlight(400, 300, 0, radius, intensity);

        let color = spectrum[colorIndex];

        light.color.setTo(color.r, color.g, color.b);

        colorIndex++;

        this.input.on('pointerdown', pointer => {

            light = this.add.pointlight(pointer.x, pointer.y, 0, radius, intensity);

            light.attenuation = attenuation;
            light.color.setTo(color.r, color.g, color.b);

        });

        this.input.on('pointermove', pointer => {

            light.x = pointer.x;
            light.y = pointer.y;

        });

        this.input.on('wheel', (pointer, over, deltaX, deltaY, deltaZ) => {

            if (deltaY < 0)
            {
                colorIndex--;
            }
            else if (deltaY > 0)
            {
                colorIndex++;
            }

            if (colorIndex === spectrum.length)
            {
                colorIndex = 0;
            }
            else if (colorIndex < 0)
            {
                colorIndex = spectrum.length - 1;
            }

            color = spectrum[colorIndex];

            light.color.setTo(color.r, color.g, color.b);

        });

        this.input.keyboard.on('keydown-A', () => {

            light.radius--;
            radius--;

        });

        this.input.keyboard.on('keydown-D', () => {

            light.radius++;
            radius++;

        });

        this.input.keyboard.on('keydown-W', () => {

            light.attenuation += 0.01;
            attenuation += 0.01;

        });

        this.input.keyboard.on('keydown-S', () => {

            light.attenuation -= 0.01;
            attenuation -= 0.01;

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > lights] draw light ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('sonic', 'assets/sprites/sonic_havok_sanity.png');
        this.load.image('bg', 'assets/textures/gold.png');
    }

    create ()
    {
        this.add.sprite(400, 300, 'bg').setAlpha(0.2);

        const spectrum = Phaser.Display.Color.ColorSpectrum(256);

        console.log(spectrum);

        let light = this.lights.addPointLight(400, 300, 0xffffff, 16, 0.4);

        this.input.on('pointermove', pointer =>
        {

            light.x = pointer.x;
            light.y = pointer.y;

            if (pointer.isDown)
            {
                let color = Phaser.Utils.Array.GetRandom(spectrum).color;

                light = this.lights.addPointLight(pointer.x, pointer.y, color, Phaser.Math.Between(8, 32), 0.4, 0.05);
            }

        });

        this.add.sprite(680, 600, 'sonic').setOrigin(0.5, 1).setDepth(1);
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


// ========== [game objects > lights] graveyard ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('light', 'assets/normal-maps/light.png');

        this.load.setPath('assets/tests/grave/');

        this.load.atlas('candle');
        this.load.image('background');
        this.load.image('clouds');
        this.load.image('fog');
        this.load.image('overlay');
        this.load.image('tombs', [ 'tombs.png', 'tombs_n.png' ]);
        this.load.image('tombsNormalMap', 'tombs_n.png');
    }

    create ()
    {
        this.add.image(512, 384, 'background').setAlpha(0.7);

        const clouds = this.add.image(1024, 32, 'clouds').setOrigin(0);

        this.tweens.add({
            targets: clouds,
            x: -1250,
            ease: 'Linear',
            duration: 400000,
            repeat: -1
        });

        const fog = this.add.image(1024, 200, 'fog').setOrigin(0);

        this.tweens.add({
            targets: fog,
            x: -3000,
            ease: 'Linear',
            duration: 300000,
            repeat: -1
        });

        const pic = this.add.image(512, 384, 'tombs');
        pic.setLighting(true);

        //  The 3 lights
        const dummy = this.add.image(900, 400, 'light').setVisible(false);

        const light1 = this.lights.addLight(280, 400, 200);
        const ellipse1 = new Phaser.Geom.Ellipse(light1.x, light1.y, 70, 100);

        const light2 = this.lights.addLight(650, 386, 200);
        const ellipse2 = new Phaser.Geom.Ellipse(light2.x, light2.y, 30, 40);

        const light3 = this.lights.addLight(900, 400, 200);

        this.time.addEvent({
            delay: 100,
            callback: function ()
            {
                Phaser.Geom.Ellipse.Random(ellipse1, light1);
                Phaser.Geom.Ellipse.Random(ellipse2, light2);
            },
            callbackScope: this,
            repeat: -1
        });

        this.tweens.add({
            targets: [ light3, dummy ],
            y: 150,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1,
            duration: 3000
        });

        // We must enable the light system. By default is disabled
        this.lights.enable();

        //  The 2 candle flames
        this.anims.create({
            key: 'flicker',
            frames: this.anims.generateFrameNames('candle', { prefix: 'candleFl', start: 1, end: 14 }),
            repeat: -1,
            frameRate: 16,
            repeatDelay: function ()
            {
                return Math.random() * 6;
            }
        });

        this.add.sprite(652, 386, 'candle').setScale(0.25).play('flicker');
        this.add.sprite(260, 400, 'candle').setScale(0.5).play('flicker');

        this.add.image(512, 384, 'overlay');
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 1024,
    height: 768,
    parent: 'phaser-example',
    backgroundColor: '#000000',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > lights] light culling ==========
class Example extends Phaser.Scene
{
    cursors;
    text;
    land;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/normal-maps/');

        this.load.image('gem1');
        this.load.image('gem2');
        this.load.image('gem3');
        this.load.image('gem4');
        this.load.image('gem5');
        this.load.image('gem6');
        this.load.image('gem7');
        this.load.image('gem8');
        this.load.image('gem9');

        this.load.image('stones', [ 'stones.png', 'stones_n.png' ]);
    }

    create ()
    {
        this.cameras.main.removeBounds();

        this.land = this.add.tileSprite(400, 300, 800, 600, 'stones');

        this.land.setLighting(true);
        this.land.setScrollFactor(0, 0);
        this.land.tileScaleX = 0.5;
        this.land.tileScaleY = 0.5;

        this.lights.enable();
        this.lights.setAmbientColor(0x555555);

        const spotlight = this.lights.addLight(400, 300, 128).setIntensity(3);

        this.input.on('pointermove', pointer =>
        {

            spotlight.x = pointer.worldX;
            spotlight.y = pointer.worldY;

        });

        this.text = this.add.text(10, 10, '').setDepth(1).setScrollFactor(0, 0);

        this.cursors = this.input.keyboard.createCursorKeys();

        const circ = new Phaser.Geom.Circle(400, 300, 400);
        let points = Phaser.Geom.Circle.GetPoints(circ, 12);

        for (let i = 0; i < points.length; i++)
        {
            const x = points[i].x;
            const y = points[i].y;

            this.add.image(x, y, 'gem2');

            this.lights.addLight(x, y, 128, 0xff22ff, 6);
        }

        circ.setTo(400, 300, 700);
        points = Phaser.Geom.Circle.GetPoints(circ, 20);

        for (let i = 0; i < points.length; i++)
        {
            const x = points[i].x;
            const y = points[i].y;

            this.add.image(x, y, 'gem3');

            this.lights.addLight(x, y, 128, 0x22ffff, 6);
        }

        circ.setTo(400, 300, 1000);
        points = Phaser.Geom.Circle.GetPoints(circ, 26);

        for (let i = 0; i < points.length; i++)
        {
            const x = points[i].x;
            const y = points[i].y;

            this.add.image(x, y, 'gem4');

            this.lights.addLight(x, y, 128, 0xffff22, 6);
        }
    }

    update ()
    {
        this.text.setText([
            'Cursors to move',
            `Visible Lights: ${this.lights.visibleLights}`
        ]);

        const speed = 6;

        if (this.cursors.left.isDown)
        {
            this.cameras.main.scrollX -= speed;
            this.land.tilePositionX -= speed * 2;
        }
        else if (this.cursors.right.isDown)
        {
            this.cameras.main.scrollX += speed;
            this.land.tilePositionX += speed * 2;
        }

        if (this.cursors.up.isDown)
        {
            this.cameras.main.scrollY -= speed;
            this.land.tilePositionY -= speed * 2;
        }
        else if (this.cursors.down.isDown)
        {
            this.cameras.main.scrollY += speed;
            this.land.tilePositionY += speed * 2;
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    backgroundColor: '#000000',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > lights] light follow pointer ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brick', [ 'assets/normal-maps/brick.jpg', 'assets/normal-maps/brick_n.png' ]);
        this.load.image('phaser', 'assets/sprites/phaser2.png');
    }

    create ()
    {
        const brick = this.add.sprite(0, 0, 'brick');
        brick.setOrigin(0, 0);
        brick.setLighting(true);

        this.light = this.lights.addLight(0, 0, 200).setScrollFactor(0).setIntensity(2);

        this.lights.enable().setAmbientColor(0x555555);

        this.input.on('pointermove', pointer =>
        {

            this.light.x = pointer.x;
            this.light.y = pointer.y;

        });

        this.input.on('pointerdown', pointer =>
        {

            if (this.lights.active)
            {
                this.lights.disable();
            }
            else
            {
                this.lights.enable();
            }

        });

        this.add.image(300, 400, 'phaser').setLighting(true);

        this.lights.addLight(0, 100, 100).setColor(0xff0000).setIntensity(3.0);
        this.lights.addLight(0, 200, 100).setColor(0x00ff00).setIntensity(3.0);
        this.lights.addLight(0, 300, 100).setColor(0x0000ff).setIntensity(3.0);
        this.lights.addLight(0, 400, 100).setColor(0xffff00).setIntensity(3.0);

        this.offsets = [ Math.random() + 1 - 2, Math.random() + 1 - 2, Math.random() + 1 - 2, Math.random() + 1 - 2 ];

        this.time = 0;
    }

    update ()
    {
        let index = 0;

        this.lights.lights.forEach(currLight =>
        {
            if (this.light !== currLight)
            {
                currLight.x = 400 + Math.sin(this.offsets[index]) * 1000;
                this.offsets[index] += 0.02;
                index += 1;
            }
        });

        this.cameras.main.scrollX = Math.sin(this.time) * 400;

        this.time += 0.01;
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


// ========== [game objects > lights] particles light ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('sonic', 'assets/sprites/sonic_havok_sanity.png');
        this.load.image('bg', [ 'assets/textures/gold.png', 'assets/textures/gold-n.png' ]);
        this.load.spritesheet('fish', [ 'assets/sprites/fish-136x80.png', 'assets/sprites/fish-136x80_n.png' ], { frameWidth: 136, frameHeight: 80 });
    }

    create ()
    {
        this.add.sprite(400, 300, 'bg').setLighting(true).setAlpha(0.2);

        this.add.particles(0, 0, 'fish', {
            frame: { frames: [ 0, 1, 2 ], cycle: true, quantity: 4 },
            x: -70,
            y: { min: 100, max: 500, steps: 8 },
            lifespan: 5000,
            speedX: { min: 200, max: 400, steps: 8 },
            quantity: 4,
            frequency: 500
        }).setLighting(true);

        this.add.sprite(680, 600, 'sonic').setOrigin(0.5, 1);

        this.lights.enable();
        this.lights.setAmbientColor(0x808080);

        const spotlight = this.lights.addLight(400, 300, 280).setIntensity(3);

        this.input.on('pointermove', pointer =>
        {

            spotlight.x = pointer.x;
            spotlight.y = pointer.y;

        });

        const colors = [
            0xffffff, 0xff0000, 0x00ff00, 0x00ffff, 0xff00ff, 0xffff00
        ];

        let currentColor = 0;

        this.input.on('pointerdown', pointer =>
        {
            currentColor++;

            if (currentColor === colors.length)
            {
                currentColor = 0;
            }

            spotlight.setColor(colors[currentColor]);
        });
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


// ========== [game objects > lights] point lights ==========
// #module

import HueRotate from './assets/rendernodes/FilterHueRotate.js';

export default class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/normal-maps/');

        this.load.image('gem1');
        this.load.image('gem2');
        this.load.image('gem3');
        this.load.image('gem4');
        this.load.image('gem5');
        this.load.image('gem6');
        this.load.image('gem7');
        this.load.image('gem8');
        this.load.image('gem9');

        this.load.image('stones', [ 'stones.png', 'stones_n.png' ]);
    }

    create ()
    {
        this.cameras.main.removeBounds();

        const land = this.add.tileSprite(400, 300, 800, 600, 'stones');

        land.setLighting(true);
        land.setScrollFactor(0, 0);
        land.tileScaleX = 0.5;
        land.tileScaleY = 0.5;

        this.land = land;

        this.lights.enable();
        this.lights.setAmbientColor(0x666666);

        const spotlight = this.lights.addLight(400, 300, 128).setIntensity(3);

        this.input.on('pointermove', pointer => {

            spotlight.x = pointer.worldX;
            spotlight.y = pointer.worldY;

        });

        this.input.on('wheel', (pointer, gameObjects, deltaX, deltaY) => {

            if (deltaY < 0)
            {
                this.cameras.main.zoom += 0.1;
            }
            else if (deltaY > 0)
            {
                this.cameras.main.zoom -= 0.1;
            }

            let w = 800 * (1 / this.cameras.main.zoom);
            let h = 600 * (1 / this.cameras.main.zoom);

            land.setSize(w, h);
            land.dirty = true;

        });

        this.text = this.add.text(10, 10, '').setDepth(1).setScrollFactor(0, 0);

        this.cursors = this.input.keyboard.createCursorKeys();

        const lightsLayer = this.add.layer();
        const gemsLayer = this.add.layer();

        const circ = new Phaser.Geom.Circle(400, 300, 400);

        const rings = [
            {
                radius: 300,
                points: 10,
                color: 0xff22ff,
                frame: 'gem2'
            },
            {
                radius: 500,
                points: 15,
                color: 0x61cd6b,
                frame: 'gem3'
            },
            {
                radius: 700,
                points: 20,
                color: 0xc7860f,
                frame: 'gem4'
            },
            {
                radius: 900,
                points: 25,
                color: 0xeae90a,
                frame: 'gem5'
            },
            {
                radius: 1100,
                points: 30,
                color: 0xd61837,
                frame: 'gem7'
            },
            {
                radius: 1300,
                points: 35,
                color: 0x42b3ee,
                frame: 'gem1'
            },
            {
                radius: 1500,
                points: 40,
                color: 0x9a5baa,
                frame: 'gem6'
            },
            {
                radius: 1700,
                points: 45,
                color: 0x65a0b3,
                frame: 'gem8'
            },
            {
                radius: 1900,
                points: 50,
                color: 0x0771d2,
                frame: 'gem9'
            }
        ];

        for (let i = 0; i < rings.length; i++)
        {
            let ring = rings[i];

            circ.setTo(400, 300, ring.radius);

            let points = Phaser.Geom.Circle.GetPoints(circ, ring.points);

            points.forEach(point => {

                lightsLayer.add(this.add.pointlight(point.x, point.y, ring.color, 128, 0.25, 0.1));

                gemsLayer.add(this.add.image(point.x, point.y, ring.frame));

            });
        }

        this.tweens.add({ targets: lightsLayer.list, radius: 96, yoyo: true, duration: 1500, repeat: -1, ease: 'Sine.inOut' });

        gemsLayer.enableFilters().filters.external.add(new HueRotate.Controller(gemsLayer.filterCamera));
    }

    update ()
    {
        this.text.setText([
            'Cursors to move',
            'Point Lights: 270'
        ]);

        var speed = 6;

        if (this.cursors.left.isDown)
        {
            this.cameras.main.scrollX -= speed;
            this.land.tilePositionX -= speed * 2;
        }
        else if (this.cursors.right.isDown)
        {
            this.cameras.main.scrollX += speed;
            this.land.tilePositionX += speed * 2;
        }

        if (this.cursors.up.isDown)
        {
            this.cameras.main.scrollY -= speed;
            this.land.tilePositionY -= speed * 2;
        }
        else if (this.cursors.down.isDown)
        {
            this.cameras.main.scrollY += speed;
            this.land.tilePositionY += speed * 2;
        }
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example,
    renderNodes: {
        FilterHueRotate: HueRotate.Filter
    }
};

const game = new Phaser.Game(config);


// ========== [game objects > lights] render texture light ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brick', [ 'assets/normal-maps/brick.jpg', 'assets/normal-maps/brick_n.png' ]);
        this.load.image('brush', [ 'assets/tests/lights/skull.png', 'assets/tests/lights/skull-n.png' ]);
    }

    create ()
    {
        const brick = this.add.sprite(0, 0, 'brick');
        brick.setOrigin(0.0);
        brick.setLighting(true);

        const rt = this.add.renderTexture(0, 0, 800, 600).setLighting(true).setOrigin(0, 0);

        const brush = this.textures.getFrame('brush');

        const light = this.lights.addLight(400, 300, 200).setIntensity(2);

        this.lights.enable().setAmbientColor(0x555555);

        this.input.on('pointermove', pointer =>
        {

            light.x = pointer.x;
            light.y = pointer.y;

        });

        this.input.on('pointerdown', pointer =>
        {

            rt.draw(brush, pointer.x - 60, pointer.y - 80).render();

        });

        this.add.text(10, 10, 'Click to paint');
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


// ========== [game objects > lights] rotated sprite ==========
class Example extends Phaser.Scene
{
    point;
    circle;
    light;
    guide;
    spider;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('spider', [ 'assets/normal-maps/spider.png', 'assets/normal-maps/spider_n.png' ]);
        this.load.image('light', 'assets/normal-maps/light.png');
    }

    create ()
    {
        this.spider = this.add.sprite(400, 300, 'spider');
        this.spider.setLighting(true);

        this.light = this.lights.addLight(0, 0, 500).setIntensity(6);

        this.lights.enable().setAmbientColor(0x888888);

        //  So you can see where the light is positioned
        this.circle = new Phaser.Geom.Circle(400, 300, 200);

        this.guide = this.add.image(0, 0, 'light');
    }

    update ()
    {
        this.spider.rotation += 0.005;

        Phaser.Geom.Circle.CircumferencePoint(this.circle, this.spider.rotation - (Math.PI / 2), this.guide);

        this.light.x = this.guide.x;
        this.light.y = this.guide.y;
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


// ========== [game objects > lights] single light ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brick', [ 'assets/normal-maps/brick.jpg', 'assets/normal-maps/brick_n.png' ]);
        this.load.image('logo', 'assets/sprites/atari130xe.png');
    }

    create ()
    {
        this.add.image(400, 300, 'brick').setLighting(true);

        this.add.image(400, 300, 'logo');

        this.lights.enable().setAmbientColor(0x555555);

        const hsv = Phaser.Display.Color.HSVColorWheel();

        const radius = 80;
        const intensity = 6;
        const x = radius;
        const y = 0;

        const color = hsv[10].color;

        const light = this.lights.addLight(400, y, radius, color, intensity);

        this.tweens.add({
            targets: light,
            y: 600,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut',
            duration: 2000
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    backgroundColor: '#000000',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > lights] spotlight ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('robot', [ 'assets/pics/equality-by-ragnarok.png', 'assets/normal-maps/equality-by-ragnarok_n.png' ]);
        this.load.image('atari', 'assets/sprites/atari400.png');
    }

    create ()
    {
        //  Enable lights and set a dark ambient color
        this.lights.enable().setAmbientColor(0x333333);

        //  Add an image and set it to use Lights2D
        const robot = this.add.image(-100, 0, 'robot').setOrigin(0).setScale(0.7);

        robot.setLighting(true);

        //  Our spotlight. 100px radius and white in color.
        const light = this.lights.addLight(180, 80, 200).setColor(0xffffff).setIntensity(2);

        //  Track the pointer
        this.input.on('pointermove', pointer =>
        {

            light.x = pointer.x;
            light.y = pointer.y;

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > lights] sprite sheet light ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', [ 'assets/textures/gold.png', 'assets/textures/gold-n.png' ]);
        this.load.spritesheet('face', [ 'assets/sprites/metalface78x92.png', 'assets/sprites/metalface78x92-n.png' ], { frameWidth: 78, frameHeight: 92 });
    }

    create ()
    {
        this.lights.enable();
        this.lights.setAmbientColor(0x555555);

        this.add.sprite(400, 300, 'bg').setLighting(true).setAlpha(0.5);

        this.anims.create({
            key: 'eyes',
            frames: this.anims.generateFrameNumbers('face', { start: 0, end: 3 }),
            frameRate: 14,
            repeat: -1
        });

        for (let i = 0; i < 6; i++)
        {
            const x = Phaser.Math.Between(100, 700);
            const y = Phaser.Math.Between(100, 500);

            const face = this.physics.add.sprite(x, y, 'face');

            face.setLighting(true);
            face.play('eyes');
            face.setVelocity(Phaser.Math.Between(-100, 100), Phaser.Math.Between(-100, 100));
            face.setBounce(1, 1);
            face.setCollideWorldBounds(true);
        }

        const light = this.lights.addLight(400, 300, 200).setIntensity(2);

        this.input.on('pointermove', pointer =>
        {
            light.x = pointer.x;
            light.y = pointer.y;
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    physics: {
        default: 'arcade'
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > lights] text light ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('sonic', 'assets/sprites/sonic_havok_sanity.png');
        this.load.image('bg', [ 'assets/textures/gold.png', 'assets/textures/gold-n.png' ]);
    }

    create ()
    {
        this.add.sprite(400, 300, 'bg').setLighting(true).setAlpha(0.5);

        const text1 = this.add.text(20, 50, 'Shadow Stroke', { fontFamily: 'Arial Black', fontSize: 74, color: '#00a6ed' });
        text1.setStroke('#2d2d2d', 16);
        text1.setShadow(4, 4, '#000000', 8, true, false);
        text1.setLighting(true);

        const text2 = this.add.text(20, 180, 'Shadow Fill', { fontFamily: 'Arial Black', fontSize: 74, color: '#00a6ed' });
        text2.setStroke('#2d2d2d', 16);
        text2.setShadow(4, 4, '#000000', 2, false, true);
        text2.setLighting(true);

        const text3 = this.add.text(20, 310, 'Shadow Both', { fontFamily: 'Arial Black', fontSize: 74, color: '#00a6ed' });
        text3.setStroke('#2d2d2d', 16);
        text3.setShadow(4, 4, '#000000', 2, true, true);
        text3.setLighting(true);

        const text4 = this.add.text(20, 440, 'Shadow None', { fontFamily: 'Arial Black', fontSize: 74, color: '#00a6ed' });
        text4.setStroke('#2d2d2d', 16);
        text4.setShadow(4, 4, '#000000', 2, false, false);
        text4.setLighting(true);

        this.add.sprite(680, 600, 'sonic').setOrigin(0.5, 1);

        this.lights.enable();
        this.lights.setAmbientColor(0x808080);

        const spotlight = this.lights.addLight(400, 300, 280).setIntensity(3);

        this.input.on('pointermove', pointer =>
        {

            spotlight.x = pointer.x;
            spotlight.y = pointer.y;

        });

        const colors = [
            0xffffff, 0xff0000, 0x00ff00, 0x00ffff, 0xff00ff, 0xffff00
        ];

        let currentColor = 0;

        this.input.on('pointerdown', pointer =>
        {

            currentColor++;

            if (currentColor === colors.length)
            {
                currentColor = 0;
            }

            spotlight.setColor(colors[currentColor]);

        });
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


// ========== [game objects > lights] tilemap layer ==========
class Example extends Phaser.Scene
{
    light;
    offsets = [];
    player;
    layer;

    preload() {
        this.load.image('tiles', [ 'assets/tilemaps/tiles/drawtiles1.png', 'assets/tilemaps/tiles/drawtiles1_n.png' ]);
        this.load.image('car', 'assets/sprites/car90.png');
        this.load.tilemapCSV('map', 'assets/tilemaps/csv/grid.csv');
    }

    create ()
    {
        const map = this.make.tilemap({ key: 'map', tileWidth: 32, tileHeight: 32 });

        const tileset = map.addTilesetImage('tiles', null, 32, 32, 1, 2);

        this.layer = map.createLayer(0, tileset, 0, 0).setLighting(true);

        this.player = this.add.image(32+16, 32+16, 'car');

        this.cursors = this.input.keyboard.createCursorKeys();

        this.lights.enable();
        this.lights.setAmbientColor(0x808080);

        this.light = this.lights.addLight(0, 0, 200);

        this.lights.addLight(0, 100, 140).setColor(0xff0000).setIntensity(3.0);
        this.lights.addLight(0, 250, 140).setColor(0x00ff00).setIntensity(3.0);
        this.lights.addLight(0, 400, 140).setColor(0xff00ff).setIntensity(3.0);
        this.lights.addLight(0, 550, 140).setColor(0xffff00).setIntensity(3.0);

        this.offsets = [ 0.1, 0.3, 0.5, 0.7 ];
    }
    update ()
    {
        if (this.input.keyboard.checkDown(this.cursors.left, 100))
        {
            const tile = this.layer.getTileAtWorldXY(this.player.x - 32, this.player.y, true);

            if (tile.index === 2)
            {
                //  Blocked, we can't move
            }
            else
            {
                this.player.x -= 32;
                this.player.angle = 180;
            }
        }
        else if (this.input.keyboard.checkDown(this.cursors.right, 100))
        {
            const tile = this.layer.getTileAtWorldXY(this.player.x + 32, this.player.y, true);

            if (tile.index === 2)
            {
                //  Blocked, we can't move
            }
            else
            {
                this.player.x += 32;
                this.player.angle = 0;
            }
        }
        else if (this.input.keyboard.checkDown(this.cursors.up, 100))
        {
            const tile = this.layer.getTileAtWorldXY(this.player.x, this.player.y - 32, true);

            if (tile.index === 2)
            {
                //  Blocked, we can't move
            }
            else
            {
                this.player.y -= 32;
                this.player.angle = -90;
            }
        }
        else if (this.input.keyboard.checkDown(this.cursors.down, 100))
        {
            const tile = this.layer.getTileAtWorldXY(this.player.x, this.player.y + 32, true);

            if (tile.index === 2)
            {
                //  Blocked, we can't move
            }
            else
            {
                this.player.y += 32;
                this.player.angle = 90;
            }
        }

        this.light.x = this.player.x;
        this.light.y = this.player.y;

        this.lights.lights.forEach(function (currLight, index)
        {
            if (this.light !== currLight)
            {
                currLight.x = 400 + Math.sin(this.offsets[index]) * 300;
                this.offsets[index] += 0.01;
                index += 1;
            }
        }, this);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    pixelArt: true,
    backgroundColor: '#000000',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > lights] tilesprite light ==========
class Example extends Phaser.Scene
{
    tilesprite;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brick', [ 'assets/normal-maps/brick.jpg', 'assets/normal-maps/brick_n.png' ]);
        this.load.image('sonic', 'assets/sprites/sonic_havok_sanity.png');
    }

    create ()
    {
        this.tilesprite = this.add.tileSprite(400, 300, 800, 600, 'brick').setLighting(true);

        this.add.sprite(680, 600, 'sonic').setOrigin(0.5, 1);

        this.lights.enable();
        this.lights.setAmbientColor(0x808080);

        const spotlight = this.lights.addLight(400, 300, 280).setIntensity(3);

        this.input.on('pointermove', pointer =>
        {

            spotlight.x = pointer.x;
            spotlight.y = pointer.y;

        });

        const colors = [
            0xffffff, 0xff0000, 0x00ff00, 0x00ffff, 0xff00ff, 0xffff00
        ];

        let currentColor = 0;

        this.input.on('pointerdown', pointer =>
        {

            currentColor++;

            if (currentColor === colors.length)
            {
                currentColor = 0;
            }

            spotlight.setColor(colors[currentColor]);

        });
    }

    update ()
    {
        this.tilesprite.tilePositionX += 0.3;
        this.tilesprite.tilePositionY += 0.6;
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


// ========== [game objects > lights] zoom point light ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/textures/gold.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');
        this.add.text(10, 10, 'Wheel: Hue\nW + S: Attenuation');

        let colorIndex = 0;
        const spectrum = Phaser.Display.Color.ColorSpectrum(128);

        this.spotlight = this.add.pointlight(400, 300, 0, 128, 1);

        let color = spectrum[colorIndex];

        this.spotlight.color.setTo(color.r, color.g, color.b);

        colorIndex++;

        this.input.on('pointermove', pointer => {

            this.spotlight.x = pointer.worldX;
            this.spotlight.y = pointer.worldY;

        });

        this.input.on('wheel', (pointer, over, deltaX, deltaY, deltaZ) => {

            if (deltaY < 0)
            {
                colorIndex--;
            }
            else if (deltaY > 0)
            {
                colorIndex++;
            }

            if (colorIndex === spectrum.length)
            {
                colorIndex = 0;
            }
            else if (colorIndex < 0)
            {
                colorIndex = spectrum.length - 1;
            }

            color = spectrum[colorIndex];

            this.spotlight.color.setTo(color.r, color.g, color.b);

        });

        this.input.keyboard.on('keydown-W', () => {

            this.spotlight.attenuation += 0.01;

        });

        this.input.keyboard.on('keydown-S', () => {

            this.spotlight.attenuation -= 0.01;

        });

        const cursors = this.input.keyboard.createCursorKeys();

        const controlConfig = {
            camera: this.cameras.main,
            left: cursors.left,
            right: cursors.right,
            up: cursors.up,
            down: cursors.down,
            zoomIn: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Q),
            zoomOut: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E),
            acceleration: 0.06,
            drag: 0.0005,
            maxSpeed: 1.0
        };

        this.controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);
    }

    update (time, delta)
    {
        this.controls.update(delta);

        //  128 is the size we wish to keep the light at, no matter what the camera zoom level is
        this.spotlight.radius = (1 / this.cameras.main.zoom) * 128;
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > lights] bitmap text light ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('sonic', 'assets/sprites/sonic_havok_sanity.png');
        this.load.image('bg', [ 'assets/textures/gold.png', 'assets/textures/gold-n.png' ]);
        this.load.bitmapFont('ice', [ 'assets/fonts/bitmap/iceicebaby.png', 'assets/fonts/bitmap/iceicebaby_n.png' ], 'assets/fonts/bitmap/iceicebaby.xml');
    }

    create ()
    {
        this.add.sprite(400, 300, 'bg')
        .setLighting(true)
        .setAlpha(0.2);

        this.add.sprite(680, 600, 'sonic').setOrigin(0.5, 1);

        this.add.bitmapText(400, 300, 'ice', 'Bitmap Text\nwith Lights', 110)
        .setCenterAlign()
        .setOrigin(0.5)
        .setLighting(true);

        this.lights.enable();
        this.lights.setAmbientColor(0x808080);

        const spotlight = this.lights.addLight(400, 300, 280).setIntensity(3);

        this.input.on('pointermove', pointer =>
        {

            spotlight.x = pointer.x;
            spotlight.y = pointer.y;

        });

        const colors = [
            0xffffff, 0xff0000, 0x00ff00, 0x00ffff, 0xff00ff, 0xffff00
        ];

        let currentColor = 0;

        this.input.on('pointerdown', pointer =>
        {

            currentColor++;

            if (currentColor === colors.length)
            {
                currentColor = 0;
            }

            spotlight.setColor(colors[currentColor]);

        });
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


// ========== [game objects > lights] blitter light ==========
class Example extends Phaser.Scene
{
    iter = 0;
    numbers = [];
    frame = 'veg01';
    idx = 1;
    gravity = 0.5;
    blitter;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', [ 'assets/textures/gold.png', 'assets/textures/gold-n.png' ]);

        this.load.atlas({
            key: 'atlas',
            textureURL: 'assets/tests/fruit/veg2.png',
            normalMap: 'assets/tests/fruit/veg2-n.png',
            atlasURL: 'assets/tests/fruit/veg2.json'
        });
    }

    create ()
    {
        this.lights.enable();
        this.lights.setAmbientColor(0x808080);

        this.add.sprite(400, 300, 'bg')
        .setLighting(true)
        .setAlpha(0.5);

        this.blitter = this.add.blitter(0, 0, 'atlas').setLighting(true);

        for (let i = 0; i < 32; i++)
        {
            this.launch();
        }

        const light = this.lights.addLight(400, 300, 400);

        this.input.on('pointermove', pointer =>
        {

            light.x = pointer.x;
            light.y = pointer.y;

        });
    }

    update ()
    {
        if (this.input.activePointer.isDown)
        {
            for (let i = 0; i < 8; i++)
            {
                this.launch();
            }
        }

        for (let index = 0, length = this.blitter.children.list.length; index < length; ++index)
        {
            const bob = this.blitter.children.list[index];

            bob.data.vy += this.gravity;

            bob.y += bob.data.vy;
            bob.x += bob.data.vx;

            if (bob.x > 780)
            {
                bob.x = 780;
                bob.data.vx *= -bob.data.bounce;
            }
            else if (bob.x < 0)
            {
                bob.x = 0;
                bob.data.vx *= -bob.data.bounce;
            }

            if (bob.y > 568)
            {
                bob.y = 568;
                bob.data.vy *= -bob.data.bounce;
            }
        }
    }

    launch ()
    {
        //  Max of 1000 lit objects
        if (this.blitter.children.list.length >= 1000)
        {
            return;
        }

        this.idx++;

        if (this.idx === 38)
        {
            this.idx = 1;
        }

        if (this.idx < 10)
        {
            this.frame = `veg0${this.idx.toString()}`;
        }
        else
        {
            this.frame = `veg${this.idx.toString()}`;
        }

        const bob = this.blitter.create(0, 0, this.frame);

        bob.data.vx = Math.random() * 6;
        bob.data.vy = Math.random() * 2;
        bob.data.bounce = 1;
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


// ========== [game objects > lights] change max lights ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brick', [ 'assets/normal-maps/brick.jpg', 'assets/normal-maps/brick_n.png' ]);
    }

    create ()
    {
        this.add.image(400, 300, 'brick').setLighting(true);

        this.lights.enable().setAmbientColor(0x555555);

        const hsv = Phaser.Display.Color.HSVColorWheel();

        const radius = 80;
        const intensity = 6;
        let x = radius;
        let y = 0;

        //  To change the total number of lights see the Game Config object
        const maxLights = 20;

        //  Create a bunch of lights
        for (let i = 0; i < maxLights; i++)
        {
            const color = hsv[i * 10].color;

            const light = this.lights.addLight(x, y, radius, color, intensity);

            this.tweens.add({
                targets: light,
                y: 600,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut',
                duration: 2000,
                delay: i * 100
            });

            x += radius * 2;

            if (x > 800)
            {
                x = radius;
                y += radius;
            }
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    backgroundColor: '#000000',
    maxLights: 20,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > lights] change scene ==========
class SceneA extends Phaser.Scene {

    constructor ()
    {
        super('SceneA');
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/loader-tests/');
        this.load.atlas('megaset', [ 'texture-packer-atlas-with-normals-0.png', 'texture-packer-atlas-with-normals-0_n.png' ], 'texture-packer-atlas-with-normals.json');
    }

    create ()
    {
        this.lights.enable();

        this.lights.addLight(300, 300, 300, 0xff0000, 1);
        this.lights.addLight(400, 300, 300, 0x00ff00, 1);
        this.lights.addLight(600, 500, 300, 0x0000ff, 1);

        this.input.on('pointerup', function (pointer) {

            this.scene.start('SceneB');

        }, this);

        let atlasTexture = this.textures.get('megaset');

        let frames = atlasTexture.getFrameNames();

        Phaser.Utils.Array.Shuffle(frames);

        for (let i = 0; i < frames.length; i++)
        {
            let x = Phaser.Math.Between(100, 700);
            let y = Phaser.Math.Between(100, 500);

            this.add.image(x, y, 'megaset', frames[i]).setLighting(true);
        }

        this.add.image(120, 160, 'megaset', 'contra2');
    }
}

class SceneB extends Phaser.Scene {

    constructor ()
    {
        super('SceneB');
    }

    create ()
    {
        this.lights.enable();

        let atlasTexture = this.textures.get('megaset');

        let frames = atlasTexture.getFrameNames();

        Phaser.Utils.Array.Shuffle(frames);

        for (let i = 0; i < frames.length; i++)
        {
            let x = Phaser.Math.Between(100, 700);
            let y = Phaser.Math.Between(100, 500);

            this.add.image(x, y, 'megaset', frames[i]).setLighting(true);
        }

        this.add.image(120, 160, 'megaset', 'contra2');
    }
}

var config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: [ SceneA, SceneB ]
};

var game = new Phaser.Game(config);


// ========== [game objects > lights] create point light ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        this.add.text(10, 10, 'Wheel: Hue\nA + D: Radius\nW + S: Attenuation\nClick to set Light').setDepth(1);

        let colorIndex = 0;
        const spectrum = Phaser.Display.Color.ColorSpectrum(128);

        let radius = 128;
        let intensity = 1;
        let attenuation = 0.1;

        let light = this.add.pointlight(400, 300, 0, radius, intensity);

        let color = spectrum[colorIndex];

        light.color.setTo(color.r, color.g, color.b);

        colorIndex++;

        this.input.on('pointerdown', pointer => {

            light = this.add.pointlight(pointer.x, pointer.y, 0, radius, intensity);

            light.attenuation = attenuation;
            light.color.setTo(color.r, color.g, color.b);

        });

        this.input.on('pointermove', pointer => {

            light.x = pointer.x;
            light.y = pointer.y;

        });

        this.input.on('wheel', (pointer, over, deltaX, deltaY, deltaZ) => {

            if (deltaY < 0)
            {
                colorIndex--;
            }
            else if (deltaY > 0)
            {
                colorIndex++;
            }

            if (colorIndex === spectrum.length)
            {
                colorIndex = 0;
            }
            else if (colorIndex < 0)
            {
                colorIndex = spectrum.length - 1;
            }

            color = spectrum[colorIndex];

            light.color.setTo(color.r, color.g, color.b);

        });

        this.input.keyboard.on('keydown-A', () => {

            light.radius--;
            radius--;

        });

        this.input.keyboard.on('keydown-D', () => {

            light.radius++;
            radius++;

        });

        this.input.keyboard.on('keydown-W', () => {

            light.attenuation += 0.01;
            attenuation += 0.01;

        });

        this.input.keyboard.on('keydown-S', () => {

            light.attenuation -= 0.01;
            attenuation -= 0.01;

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > lights] draw light ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('sonic', 'assets/sprites/sonic_havok_sanity.png');
        this.load.image('bg', 'assets/textures/gold.png');
    }

    create ()
    {
        this.add.sprite(400, 300, 'bg').setAlpha(0.2);

        const spectrum = Phaser.Display.Color.ColorSpectrum(256);

        console.log(spectrum);

        let light = this.lights.addPointLight(400, 300, 0xffffff, 16, 0.4);

        this.input.on('pointermove', pointer =>
        {

            light.x = pointer.x;
            light.y = pointer.y;

            if (pointer.isDown)
            {
                let color = Phaser.Utils.Array.GetRandom(spectrum).color;

                light = this.lights.addPointLight(pointer.x, pointer.y, color, Phaser.Math.Between(8, 32), 0.4, 0.05);
            }

        });

        this.add.sprite(680, 600, 'sonic').setOrigin(0.5, 1).setDepth(1);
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


// ========== [game objects > lights] graveyard ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('light', 'assets/normal-maps/light.png');

        this.load.setPath('assets/tests/grave/');

        this.load.atlas('candle');
        this.load.image('background');
        this.load.image('clouds');
        this.load.image('fog');
        this.load.image('overlay');
        this.load.image('tombs', [ 'tombs.png', 'tombs_n.png' ]);
        this.load.image('tombsNormalMap', 'tombs_n.png');
    }

    create ()
    {
        this.add.image(512, 384, 'background').setAlpha(0.7);

        const clouds = this.add.image(1024, 32, 'clouds').setOrigin(0);

        this.tweens.add({
            targets: clouds,
            x: -1250,
            ease: 'Linear',
            duration: 400000,
            repeat: -1
        });

        const fog = this.add.image(1024, 200, 'fog').setOrigin(0);

        this.tweens.add({
            targets: fog,
            x: -3000,
            ease: 'Linear',
            duration: 300000,
            repeat: -1
        });

        const pic = this.add.image(512, 384, 'tombs');
        pic.setLighting(true);

        //  The 3 lights
        const dummy = this.add.image(900, 400, 'light').setVisible(false);

        const light1 = this.lights.addLight(280, 400, 200);
        const ellipse1 = new Phaser.Geom.Ellipse(light1.x, light1.y, 70, 100);

        const light2 = this.lights.addLight(650, 386, 200);
        const ellipse2 = new Phaser.Geom.Ellipse(light2.x, light2.y, 30, 40);

        const light3 = this.lights.addLight(900, 400, 200);

        this.time.addEvent({
            delay: 100,
            callback: function ()
            {
                Phaser.Geom.Ellipse.Random(ellipse1, light1);
                Phaser.Geom.Ellipse.Random(ellipse2, light2);
            },
            callbackScope: this,
            repeat: -1
        });

        this.tweens.add({
            targets: [ light3, dummy ],
            y: 150,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1,
            duration: 3000
        });

        // We must enable the light system. By default is disabled
        this.lights.enable();

        //  The 2 candle flames
        this.anims.create({
            key: 'flicker',
            frames: this.anims.generateFrameNames('candle', { prefix: 'candleFl', start: 1, end: 14 }),
            repeat: -1,
            frameRate: 16,
            repeatDelay: function ()
            {
                return Math.random() * 6;
            }
        });

        this.add.sprite(652, 386, 'candle').setScale(0.25).play('flicker');
        this.add.sprite(260, 400, 'candle').setScale(0.5).play('flicker');

        this.add.image(512, 384, 'overlay');
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 1024,
    height: 768,
    parent: 'phaser-example',
    backgroundColor: '#000000',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > lights] light culling ==========
class Example extends Phaser.Scene
{
    cursors;
    text;
    land;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/normal-maps/');

        this.load.image('gem1');
        this.load.image('gem2');
        this.load.image('gem3');
        this.load.image('gem4');
        this.load.image('gem5');
        this.load.image('gem6');
        this.load.image('gem7');
        this.load.image('gem8');
        this.load.image('gem9');

        this.load.image('stones', [ 'stones.png', 'stones_n.png' ]);
    }

    create ()
    {
        this.cameras.main.removeBounds();

        this.land = this.add.tileSprite(400, 300, 800, 600, 'stones');

        this.land.setLighting(true);
        this.land.setScrollFactor(0, 0);
        this.land.tileScaleX = 0.5;
        this.land.tileScaleY = 0.5;

        this.lights.enable();
        this.lights.setAmbientColor(0x555555);

        const spotlight = this.lights.addLight(400, 300, 128).setIntensity(3);

        this.input.on('pointermove', pointer =>
        {

            spotlight.x = pointer.worldX;
            spotlight.y = pointer.worldY;

        });

        this.text = this.add.text(10, 10, '').setDepth(1).setScrollFactor(0, 0);

        this.cursors = this.input.keyboard.createCursorKeys();

        const circ = new Phaser.Geom.Circle(400, 300, 400);
        let points = Phaser.Geom.Circle.GetPoints(circ, 12);

        for (let i = 0; i < points.length; i++)
        {
            const x = points[i].x;
            const y = points[i].y;

            this.add.image(x, y, 'gem2');

            this.lights.addLight(x, y, 128, 0xff22ff, 6);
        }

        circ.setTo(400, 300, 700);
        points = Phaser.Geom.Circle.GetPoints(circ, 20);

        for (let i = 0; i < points.length; i++)
        {
            const x = points[i].x;
            const y = points[i].y;

            this.add.image(x, y, 'gem3');

            this.lights.addLight(x, y, 128, 0x22ffff, 6);
        }

        circ.setTo(400, 300, 1000);
        points = Phaser.Geom.Circle.GetPoints(circ, 26);

        for (let i = 0; i < points.length; i++)
        {
            const x = points[i].x;
            const y = points[i].y;

            this.add.image(x, y, 'gem4');

            this.lights.addLight(x, y, 128, 0xffff22, 6);
        }
    }

    update ()
    {
        this.text.setText([
            'Cursors to move',
            `Visible Lights: ${this.lights.visibleLights}`
        ]);

        const speed = 6;

        if (this.cursors.left.isDown)
        {
            this.cameras.main.scrollX -= speed;
            this.land.tilePositionX -= speed * 2;
        }
        else if (this.cursors.right.isDown)
        {
            this.cameras.main.scrollX += speed;
            this.land.tilePositionX += speed * 2;
        }

        if (this.cursors.up.isDown)
        {
            this.cameras.main.scrollY -= speed;
            this.land.tilePositionY -= speed * 2;
        }
        else if (this.cursors.down.isDown)
        {
            this.cameras.main.scrollY += speed;
            this.land.tilePositionY += speed * 2;
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    backgroundColor: '#000000',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > lights] light follow pointer ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brick', [ 'assets/normal-maps/brick.jpg', 'assets/normal-maps/brick_n.png' ]);
        this.load.image('phaser', 'assets/sprites/phaser2.png');
    }

    create ()
    {
        const brick = this.add.sprite(0, 0, 'brick');
        brick.setOrigin(0, 0);
        brick.setLighting(true);

        this.light = this.lights.addLight(0, 0, 200).setScrollFactor(0).setIntensity(2);

        this.lights.enable().setAmbientColor(0x555555);

        this.input.on('pointermove', pointer =>
        {

            this.light.x = pointer.x;
            this.light.y = pointer.y;

        });

        this.input.on('pointerdown', pointer =>
        {

            if (this.lights.active)
            {
                this.lights.disable();
            }
            else
            {
                this.lights.enable();
            }

        });

        this.add.image(300, 400, 'phaser').setLighting(true);

        this.lights.addLight(0, 100, 100).setColor(0xff0000).setIntensity(3.0);
        this.lights.addLight(0, 200, 100).setColor(0x00ff00).setIntensity(3.0);
        this.lights.addLight(0, 300, 100).setColor(0x0000ff).setIntensity(3.0);
        this.lights.addLight(0, 400, 100).setColor(0xffff00).setIntensity(3.0);

        this.offsets = [ Math.random() + 1 - 2, Math.random() + 1 - 2, Math.random() + 1 - 2, Math.random() + 1 - 2 ];

        this.time = 0;
    }

    update ()
    {
        let index = 0;

        this.lights.lights.forEach(currLight =>
        {
            if (this.light !== currLight)
            {
                currLight.x = 400 + Math.sin(this.offsets[index]) * 1000;
                this.offsets[index] += 0.02;
                index += 1;
            }
        });

        this.cameras.main.scrollX = Math.sin(this.time) * 400;

        this.time += 0.01;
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


// ========== [game objects > lights] particles light ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('sonic', 'assets/sprites/sonic_havok_sanity.png');
        this.load.image('bg', [ 'assets/textures/gold.png', 'assets/textures/gold-n.png' ]);
        this.load.spritesheet('fish', [ 'assets/sprites/fish-136x80.png', 'assets/sprites/fish-136x80_n.png' ], { frameWidth: 136, frameHeight: 80 });
    }

    create ()
    {
        this.add.sprite(400, 300, 'bg').setLighting(true).setAlpha(0.2);

        this.add.particles(0, 0, 'fish', {
            frame: { frames: [ 0, 1, 2 ], cycle: true, quantity: 4 },
            x: -70,
            y: { min: 100, max: 500, steps: 8 },
            lifespan: 5000,
            speedX: { min: 200, max: 400, steps: 8 },
            quantity: 4,
            frequency: 500
        }).setLighting(true);

        this.add.sprite(680, 600, 'sonic').setOrigin(0.5, 1);

        this.lights.enable();
        this.lights.setAmbientColor(0x808080);

        const spotlight = this.lights.addLight(400, 300, 280).setIntensity(3);

        this.input.on('pointermove', pointer =>
        {

            spotlight.x = pointer.x;
            spotlight.y = pointer.y;

        });

        const colors = [
            0xffffff, 0xff0000, 0x00ff00, 0x00ffff, 0xff00ff, 0xffff00
        ];

        let currentColor = 0;

        this.input.on('pointerdown', pointer =>
        {
            currentColor++;

            if (currentColor === colors.length)
            {
                currentColor = 0;
            }

            spotlight.setColor(colors[currentColor]);
        });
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


// ========== [game objects > lights] point lights ==========
// #module

import HueRotate from './assets/rendernodes/FilterHueRotate.js';

export default class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/normal-maps/');

        this.load.image('gem1');
        this.load.image('gem2');
        this.load.image('gem3');
        this.load.image('gem4');
        this.load.image('gem5');
        this.load.image('gem6');
        this.load.image('gem7');
        this.load.image('gem8');
        this.load.image('gem9');

        this.load.image('stones', [ 'stones.png', 'stones_n.png' ]);
    }

    create ()
    {
        this.cameras.main.removeBounds();

        const land = this.add.tileSprite(400, 300, 800, 600, 'stones');

        land.setLighting(true);
        land.setScrollFactor(0, 0);
        land.tileScaleX = 0.5;
        land.tileScaleY = 0.5;

        this.land = land;

        this.lights.enable();
        this.lights.setAmbientColor(0x666666);

        const spotlight = this.lights.addLight(400, 300, 128).setIntensity(3);

        this.input.on('pointermove', pointer => {

            spotlight.x = pointer.worldX;
            spotlight.y = pointer.worldY;

        });

        this.input.on('wheel', (pointer, gameObjects, deltaX, deltaY) => {

            if (deltaY < 0)
            {
                this.cameras.main.zoom += 0.1;
            }
            else if (deltaY > 0)
            {
                this.cameras.main.zoom -= 0.1;
            }

            let w = 800 * (1 / this.cameras.main.zoom);
            let h = 600 * (1 / this.cameras.main.zoom);

            land.setSize(w, h);
            land.dirty = true;

        });

        this.text = this.add.text(10, 10, '').setDepth(1).setScrollFactor(0, 0);

        this.cursors = this.input.keyboard.createCursorKeys();

        const lightsLayer = this.add.layer();
        const gemsLayer = this.add.layer();

        const circ = new Phaser.Geom.Circle(400, 300, 400);

        const rings = [
            {
                radius: 300,
                points: 10,
                color: 0xff22ff,
                frame: 'gem2'
            },
            {
                radius: 500,
                points: 15,
                color: 0x61cd6b,
                frame: 'gem3'
            },
            {
                radius: 700,
                points: 20,
                color: 0xc7860f,
                frame: 'gem4'
            },
            {
                radius: 900,
                points: 25,
                color: 0xeae90a,
                frame: 'gem5'
            },
            {
                radius: 1100,
                points: 30,
                color: 0xd61837,
                frame: 'gem7'
            },
            {
                radius: 1300,
                points: 35,
                color: 0x42b3ee,
                frame: 'gem1'
            },
            {
                radius: 1500,
                points: 40,
                color: 0x9a5baa,
                frame: 'gem6'
            },
            {
                radius: 1700,
                points: 45,
                color: 0x65a0b3,
                frame: 'gem8'
            },
            {
                radius: 1900,
                points: 50,
                color: 0x0771d2,
                frame: 'gem9'
            }
        ];

        for (let i = 0; i < rings.length; i++)
        {
            let ring = rings[i];

            circ.setTo(400, 300, ring.radius);

            let points = Phaser.Geom.Circle.GetPoints(circ, ring.points);

            points.forEach(point => {

                lightsLayer.add(this.add.pointlight(point.x, point.y, ring.color, 128, 0.25, 0.1));

                gemsLayer.add(this.add.image(point.x, point.y, ring.frame));

            });
        }

        this.tweens.add({ targets: lightsLayer.list, radius: 96, yoyo: true, duration: 1500, repeat: -1, ease: 'Sine.inOut' });

        gemsLayer.enableFilters().filters.external.add(new HueRotate.Controller(gemsLayer.filterCamera));
    }

    update ()
    {
        this.text.setText([
            'Cursors to move',
            'Point Lights: 270'
        ]);

        var speed = 6;

        if (this.cursors.left.isDown)
        {
            this.cameras.main.scrollX -= speed;
            this.land.tilePositionX -= speed * 2;
        }
        else if (this.cursors.right.isDown)
        {
            this.cameras.main.scrollX += speed;
            this.land.tilePositionX += speed * 2;
        }

        if (this.cursors.up.isDown)
        {
            this.cameras.main.scrollY -= speed;
            this.land.tilePositionY -= speed * 2;
        }
        else if (this.cursors.down.isDown)
        {
            this.cameras.main.scrollY += speed;
            this.land.tilePositionY += speed * 2;
        }
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example,
    renderNodes: {
        FilterHueRotate: HueRotate.Filter
    }
};

const game = new Phaser.Game(config);


// ========== [game objects > lights] render texture light ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brick', [ 'assets/normal-maps/brick.jpg', 'assets/normal-maps/brick_n.png' ]);
        this.load.image('brush', [ 'assets/tests/lights/skull.png', 'assets/tests/lights/skull-n.png' ]);
    }

    create ()
    {
        const brick = this.add.sprite(0, 0, 'brick');
        brick.setOrigin(0.0);
        brick.setLighting(true);

        const rt = this.add.renderTexture(0, 0, 800, 600).setLighting(true).setOrigin(0, 0);

        const brush = this.textures.getFrame('brush');

        const light = this.lights.addLight(400, 300, 200).setIntensity(2);

        this.lights.enable().setAmbientColor(0x555555);

        this.input.on('pointermove', pointer =>
        {

            light.x = pointer.x;
            light.y = pointer.y;

        });

        this.input.on('pointerdown', pointer =>
        {

            rt.draw(brush, pointer.x - 60, pointer.y - 80).render();

        });

        this.add.text(10, 10, 'Click to paint');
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


// ========== [game objects > lights] rotated sprite ==========
class Example extends Phaser.Scene
{
    point;
    circle;
    light;
    guide;
    spider;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('spider', [ 'assets/normal-maps/spider.png', 'assets/normal-maps/spider_n.png' ]);
        this.load.image('light', 'assets/normal-maps/light.png');
    }

    create ()
    {
        this.spider = this.add.sprite(400, 300, 'spider');
        this.spider.setLighting(true);

        this.light = this.lights.addLight(0, 0, 500).setIntensity(6);

        this.lights.enable().setAmbientColor(0x888888);

        //  So you can see where the light is positioned
        this.circle = new Phaser.Geom.Circle(400, 300, 200);

        this.guide = this.add.image(0, 0, 'light');
    }

    update ()
    {
        this.spider.rotation += 0.005;

        Phaser.Geom.Circle.CircumferencePoint(this.circle, this.spider.rotation - (Math.PI / 2), this.guide);

        this.light.x = this.guide.x;
        this.light.y = this.guide.y;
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


// ========== [game objects > lights] single light ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brick', [ 'assets/normal-maps/brick.jpg', 'assets/normal-maps/brick_n.png' ]);
        this.load.image('logo', 'assets/sprites/atari130xe.png');
    }

    create ()
    {
        this.add.image(400, 300, 'brick').setLighting(true);

        this.add.image(400, 300, 'logo');

        this.lights.enable().setAmbientColor(0x555555);

        const hsv = Phaser.Display.Color.HSVColorWheel();

        const radius = 80;
        const intensity = 6;
        const x = radius;
        const y = 0;

        const color = hsv[10].color;

        const light = this.lights.addLight(400, y, radius, color, intensity);

        this.tweens.add({
            targets: light,
            y: 600,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut',
            duration: 2000
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    backgroundColor: '#000000',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > lights] spotlight ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('robot', [ 'assets/pics/equality-by-ragnarok.png', 'assets/normal-maps/equality-by-ragnarok_n.png' ]);
        this.load.image('atari', 'assets/sprites/atari400.png');
    }

    create ()
    {
        //  Enable lights and set a dark ambient color
        this.lights.enable().setAmbientColor(0x333333);

        //  Add an image and set it to use Lights2D
        const robot = this.add.image(-100, 0, 'robot').setOrigin(0).setScale(0.7);

        robot.setLighting(true);

        //  Our spotlight. 100px radius and white in color.
        const light = this.lights.addLight(180, 80, 200).setColor(0xffffff).setIntensity(2);

        //  Track the pointer
        this.input.on('pointermove', pointer =>
        {

            light.x = pointer.x;
            light.y = pointer.y;

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > lights] sprite sheet light ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', [ 'assets/textures/gold.png', 'assets/textures/gold-n.png' ]);
        this.load.spritesheet('face', [ 'assets/sprites/metalface78x92.png', 'assets/sprites/metalface78x92-n.png' ], { frameWidth: 78, frameHeight: 92 });
    }

    create ()
    {
        this.lights.enable();
        this.lights.setAmbientColor(0x555555);

        this.add.sprite(400, 300, 'bg').setLighting(true).setAlpha(0.5);

        this.anims.create({
            key: 'eyes',
            frames: this.anims.generateFrameNumbers('face', { start: 0, end: 3 }),
            frameRate: 14,
            repeat: -1
        });

        for (let i = 0; i < 6; i++)
        {
            const x = Phaser.Math.Between(100, 700);
            const y = Phaser.Math.Between(100, 500);

            const face = this.physics.add.sprite(x, y, 'face');

            face.setLighting(true);
            face.play('eyes');
            face.setVelocity(Phaser.Math.Between(-100, 100), Phaser.Math.Between(-100, 100));
            face.setBounce(1, 1);
            face.setCollideWorldBounds(true);
        }

        const light = this.lights.addLight(400, 300, 200).setIntensity(2);

        this.input.on('pointermove', pointer =>
        {
            light.x = pointer.x;
            light.y = pointer.y;
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    physics: {
        default: 'arcade'
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > lights] text light ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('sonic', 'assets/sprites/sonic_havok_sanity.png');
        this.load.image('bg', [ 'assets/textures/gold.png', 'assets/textures/gold-n.png' ]);
    }

    create ()
    {
        this.add.sprite(400, 300, 'bg').setLighting(true).setAlpha(0.5);

        const text1 = this.add.text(20, 50, 'Shadow Stroke', { fontFamily: 'Arial Black', fontSize: 74, color: '#00a6ed' });
        text1.setStroke('#2d2d2d', 16);
        text1.setShadow(4, 4, '#000000', 8, true, false);
        text1.setLighting(true);

        const text2 = this.add.text(20, 180, 'Shadow Fill', { fontFamily: 'Arial Black', fontSize: 74, color: '#00a6ed' });
        text2.setStroke('#2d2d2d', 16);
        text2.setShadow(4, 4, '#000000', 2, false, true);
        text2.setLighting(true);

        const text3 = this.add.text(20, 310, 'Shadow Both', { fontFamily: 'Arial Black', fontSize: 74, color: '#00a6ed' });
        text3.setStroke('#2d2d2d', 16);
        text3.setShadow(4, 4, '#000000', 2, true, true);
        text3.setLighting(true);

        const text4 = this.add.text(20, 440, 'Shadow None', { fontFamily: 'Arial Black', fontSize: 74, color: '#00a6ed' });
        text4.setStroke('#2d2d2d', 16);
        text4.setShadow(4, 4, '#000000', 2, false, false);
        text4.setLighting(true);

        this.add.sprite(680, 600, 'sonic').setOrigin(0.5, 1);

        this.lights.enable();
        this.lights.setAmbientColor(0x808080);

        const spotlight = this.lights.addLight(400, 300, 280).setIntensity(3);

        this.input.on('pointermove', pointer =>
        {

            spotlight.x = pointer.x;
            spotlight.y = pointer.y;

        });

        const colors = [
            0xffffff, 0xff0000, 0x00ff00, 0x00ffff, 0xff00ff, 0xffff00
        ];

        let currentColor = 0;

        this.input.on('pointerdown', pointer =>
        {

            currentColor++;

            if (currentColor === colors.length)
            {
                currentColor = 0;
            }

            spotlight.setColor(colors[currentColor]);

        });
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


// ========== [game objects > lights] tilemap layer ==========
class Example extends Phaser.Scene
{
    light;
    offsets = [];
    player;
    layer;

    preload() {
        this.load.image('tiles', [ 'assets/tilemaps/tiles/drawtiles1.png', 'assets/tilemaps/tiles/drawtiles1_n.png' ]);
        this.load.image('car', 'assets/sprites/car90.png');
        this.load.tilemapCSV('map', 'assets/tilemaps/csv/grid.csv');
    }

    create ()
    {
        const map = this.make.tilemap({ key: 'map', tileWidth: 32, tileHeight: 32 });

        const tileset = map.addTilesetImage('tiles', null, 32, 32, 1, 2);

        this.layer = map.createLayer(0, tileset, 0, 0).setLighting(true);

        this.player = this.add.image(32+16, 32+16, 'car');

        this.cursors = this.input.keyboard.createCursorKeys();

        this.lights.enable();
        this.lights.setAmbientColor(0x808080);

        this.light = this.lights.addLight(0, 0, 200);

        this.lights.addLight(0, 100, 140).setColor(0xff0000).setIntensity(3.0);
        this.lights.addLight(0, 250, 140).setColor(0x00ff00).setIntensity(3.0);
        this.lights.addLight(0, 400, 140).setColor(0xff00ff).setIntensity(3.0);
        this.lights.addLight(0, 550, 140).setColor(0xffff00).setIntensity(3.0);

        this.offsets = [ 0.1, 0.3, 0.5, 0.7 ];
    }
    update ()
    {
        if (this.input.keyboard.checkDown(this.cursors.left, 100))
        {
            const tile = this.layer.getTileAtWorldXY(this.player.x - 32, this.player.y, true);

            if (tile.index === 2)
            {
                //  Blocked, we can't move
            }
            else
            {
                this.player.x -= 32;
                this.player.angle = 180;
            }
        }
        else if (this.input.keyboard.checkDown(this.cursors.right, 100))
        {
            const tile = this.layer.getTileAtWorldXY(this.player.x + 32, this.player.y, true);

            if (tile.index === 2)
            {
                //  Blocked, we can't move
            }
            else
            {
                this.player.x += 32;
                this.player.angle = 0;
            }
        }
        else if (this.input.keyboard.checkDown(this.cursors.up, 100))
        {
            const tile = this.layer.getTileAtWorldXY(this.player.x, this.player.y - 32, true);

            if (tile.index === 2)
            {
                //  Blocked, we can't move
            }
            else
            {
                this.player.y -= 32;
                this.player.angle = -90;
            }
        }
        else if (this.input.keyboard.checkDown(this.cursors.down, 100))
        {
            const tile = this.layer.getTileAtWorldXY(this.player.x, this.player.y + 32, true);

            if (tile.index === 2)
            {
                //  Blocked, we can't move
            }
            else
            {
                this.player.y += 32;
                this.player.angle = 90;
            }
        }

        this.light.x = this.player.x;
        this.light.y = this.player.y;

        this.lights.lights.forEach(function (currLight, index)
        {
            if (this.light !== currLight)
            {
                currLight.x = 400 + Math.sin(this.offsets[index]) * 300;
                this.offsets[index] += 0.01;
                index += 1;
            }
        }, this);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    pixelArt: true,
    backgroundColor: '#000000',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > lights] tilesprite light ==========
class Example extends Phaser.Scene
{
    tilesprite;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brick', [ 'assets/normal-maps/brick.jpg', 'assets/normal-maps/brick_n.png' ]);
        this.load.image('sonic', 'assets/sprites/sonic_havok_sanity.png');
    }

    create ()
    {
        this.tilesprite = this.add.tileSprite(400, 300, 800, 600, 'brick').setLighting(true);

        this.add.sprite(680, 600, 'sonic').setOrigin(0.5, 1);

        this.lights.enable();
        this.lights.setAmbientColor(0x808080);

        const spotlight = this.lights.addLight(400, 300, 280).setIntensity(3);

        this.input.on('pointermove', pointer =>
        {

            spotlight.x = pointer.x;
            spotlight.y = pointer.y;

        });

        const colors = [
            0xffffff, 0xff0000, 0x00ff00, 0x00ffff, 0xff00ff, 0xffff00
        ];

        let currentColor = 0;

        this.input.on('pointerdown', pointer =>
        {

            currentColor++;

            if (currentColor === colors.length)
            {
                currentColor = 0;
            }

            spotlight.setColor(colors[currentColor]);

        });
    }

    update ()
    {
        this.tilesprite.tilePositionX += 0.3;
        this.tilesprite.tilePositionY += 0.6;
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


// ========== [game objects > lights] zoom point light ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/textures/gold.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');
        this.add.text(10, 10, 'Wheel: Hue\nW + S: Attenuation');

        let colorIndex = 0;
        const spectrum = Phaser.Display.Color.ColorSpectrum(128);

        this.spotlight = this.add.pointlight(400, 300, 0, 128, 1);

        let color = spectrum[colorIndex];

        this.spotlight.color.setTo(color.r, color.g, color.b);

        colorIndex++;

        this.input.on('pointermove', pointer => {

            this.spotlight.x = pointer.worldX;
            this.spotlight.y = pointer.worldY;

        });

        this.input.on('wheel', (pointer, over, deltaX, deltaY, deltaZ) => {

            if (deltaY < 0)
            {
                colorIndex--;
            }
            else if (deltaY > 0)
            {
                colorIndex++;
            }

            if (colorIndex === spectrum.length)
            {
                colorIndex = 0;
            }
            else if (colorIndex < 0)
            {
                colorIndex = spectrum.length - 1;
            }

            color = spectrum[colorIndex];

            this.spotlight.color.setTo(color.r, color.g, color.b);

        });

        this.input.keyboard.on('keydown-W', () => {

            this.spotlight.attenuation += 0.01;

        });

        this.input.keyboard.on('keydown-S', () => {

            this.spotlight.attenuation -= 0.01;

        });

        const cursors = this.input.keyboard.createCursorKeys();

        const controlConfig = {
            camera: this.cameras.main,
            left: cursors.left,
            right: cursors.right,
            up: cursors.up,
            down: cursors.down,
            zoomIn: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Q),
            zoomOut: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E),
            acceleration: 0.06,
            drag: 0.0005,
            maxSpeed: 1.0
        };

        this.controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);
    }

    update (time, delta)
    {
        this.controls.update(delta);

        //  128 is the size we wish to keep the light at, no matter what the camera zoom level is
        this.spotlight.radius = (1 / this.cameras.main.zoom) * 128;
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


