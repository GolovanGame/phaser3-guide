// ========== [game objects > render texture] atlas frame to render texture ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('megaset', 'assets/atlas/megaset-0.png', 'assets/atlas/megaset-0.json');
        this.load.image('uv', 'assets/pics/uv-grid-diag.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(400, 300, 800, 600);

        const atlasTexture = this.textures.get('megaset');

        const frames = atlasTexture.getFrameNames();

        for (let i = 0; i < frames.length; i++)
        {
            const x = Phaser.Math.Between(0, 800);
            const y = Phaser.Math.Between(0, 600);

            rt.stamp('megaset', frames[i], x, y);
        }
        rt.render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] batch draw frame ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('megaset', 'assets/atlas/megaset-0.png', 'assets/atlas/megaset-0.json');
    }

    create ()
    {
        const rt = this.add.renderTexture(400, 300, 800, 600);

        const atlasTexture = this.textures.get('megaset');

        const frames = atlasTexture.getFrameNames();

        for (let i = 0; i < frames.length; i++)
        {
            const x = Phaser.Math.Between(0, 800);
            const y = Phaser.Math.Between(0, 600);

            rt.stamp('megaset', frames[i], x, y);
        }

        rt.render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] batch draw sprite ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brush', 'assets/sprites/apple.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(400, 300, 800, 600);

        const brush = this.add.image(0, 0, 'brush');

        for (let i = 0; i < 512; i++)
        {
            const x = Phaser.Math.Between(0, 800);
            const y = Phaser.Math.Between(0, 600);

            rt.draw(brush, x, y);
        }

        rt.render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] blitter to render texture ==========
class Example extends Phaser.Scene
{
    blitter;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('duck', 'assets/sprites/darkwing_crazy.png');
    }

    create ()
    {
        this.blitter = this.add.blitter(0, 0, 'duck').setVisible(false);

        for (let i = 0; i < 512; i++)
        {
            const x = Phaser.Math.Between(0, 800);
            const y = Phaser.Math.Between(0, 600);

            this.blitter.create(x, y);
        }

        this.rt = this.add.renderTexture(400, 300, 800, 600);
    }

    update ()
    {
        const rt = this.rt;

        rt.camera.rotation -= 0.01;

        rt.clear()
        .draw(this.blitter, 0, 0)
        .render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] brute force ==========
class Example extends Phaser.Scene
{
    t;
    rnd;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.baseURL = 'https://cdn.rawgit.com/samid737/samid737.github.io/eca38c92/409/';
        this.load.crossOrigin = 'anonymous';
        this.load.spritesheet('matrix', '/assets/sprites/font.png', { frameWidth: 110, frameHeight: 125, endFrame: 23 });
    }

    create ()
    {
        this.rt = this.make.renderTexture({ x: 400, y: 300, width: 800, height: 600 });

        this.rnd = Math.random;
    }

    update ()
    {
        for (let i = 0; i < 20; i++)
        {
            this.draw();
        }

        this.t = this.time.now / 100000;

        this.cameras.main.shake(500, this.t / 100);
        this.cameras.main.setZoom(1 + this.t);
    }

    draw ()
    {
        const alpha = this.rnd();
        const tint = (0x00ffff * (this.rnd() * 0.1 + 0.8));
        const frame = ~~(this.rnd() * 22);

        this.rt.stamp('matrix', frame, this.rnd() * 800, this.rnd() * 600, { alpha, tint })
        .render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example,
    width: 800,
    height: 600
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] capture game object in world ==========
// Capture a game object in the world to a render texture.
class Example extends Phaser.Scene
{
    shinyball;
    container;

    preload()
    {
        this.load.image('bush1', 'assets/sets/objects/bush1.png');
        this.load.image('bush2', 'assets/sets/objects/bush2.png');
        this.load.image('bush3', 'assets/sets/objects/bush3.png');
        this.load.image('bush4', 'assets/sets/objects/bush4.png');
        this.load.image('tree1', 'assets/sets/objects/tree1.png');
        this.load.image('tree2', 'assets/sets/objects/tree2.png');

        this.load.image('shinyball', 'assets/sprites/shinyball.png');
    }

    create ()
    {
        const width = this.renderer.width;
        const height = this.renderer.height;

        this.shinyball = this.add.image(0, 0, 'shinyball');
        this.container = this.add.container(width / 2, height * 0.85, [ this.shinyball ]);

        for (let i = 0; i < 16; i++)
        {
            this.add.image(
                Phaser.Math.Between(0, width), height,
                'tree' + Phaser.Math.Between(1, 2)
            )
                .setOrigin(0.5, 1)
                .setScale(0.5 + Math.random());
        }

        for (let i = 0; i < 32; i++)
        {
            this.add.image(Phaser.Math.Between(0, width), height, 'bush' + Phaser.Math.Between(1, 4)).setOrigin(0.5, 1);
        }

        const rt = this.add.renderTexture(width / 2, 0, width, height);
        rt
            .clear()
            .capture(this.shinyball, { transform: 'world' })
            .preserve(true)
            .setRenderMode('all');

    }

    update (time, delta)
    {
        // Update the container.
        this.container.x = Math.sin(time / 1000) * 400 + this.renderer.width / 2;
        this.container.y = Math.cos(time / 987) * 50 + this.renderer.height * 0.85;
        this.container.rotation = Math.sin(time / 876) * 0.5;

        // Update the shinyball.
        this.shinyball.x = Math.sin(time / 123) * 32;
        this.shinyball.y = Math.cos(time / 99) * 32;
        this.shinyball.rotation += 0.01;
        this.shinyball.setScale(1 + Math.sin(time / 567) * 0.1);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    backgroundColor: '#2d2d2d',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] change frame ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('atlas', 'assets/atlas/megaset-1.png', 'assets/atlas/megaset-1.json');
    }

    create ()
    {
        const rt = this.make.renderTexture({ x: 0, y: 0, width: 800, height: 600 }).setOrigin(0, 0);

        const atari = this.add.image(200, 500, 'atlas', 'atari800').setInteractive();
        const mushroom = this.add.image(400, 100, 'atlas', 'mushroom2').setInteractive();
        const car = this.add.image(650, 500, 'atlas', 'supercars-parsec').setInteractive();

        let selected = atari;

        atari.on('pointerdown', function ()
        {
            selected = this;
        });

        mushroom.on('pointerdown', function ()
        {
            selected = this;
        });

        car.on('pointerdown', function ()
        {
            selected = this;
        });

        this.input.on('pointermove', pointer =>
        {
            rt.draw(selected, pointer.x, pointer.y)
            .render();
        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example,
    width: 800,
    height: 600
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] container to render texture ==========
class Example extends Phaser.Scene
{
    container;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('lemming', 'assets/sprites/lemming.png');
    }

    create ()
    {
        this.container = this.add.container(400, 300).setVisible(false);

        //  Add some sprites - positions are relative to the Container x/y
        const sprite0 = this.add.sprite(0, 0, 'lemming');
        const sprite1 = this.add.sprite(-100, -100, 'lemming');
        const sprite2 = this.add.sprite(100, -100, 'lemming');
        const sprite3 = this.add.sprite(100, 100, 'lemming');
        const sprite4 = this.add.sprite(-100, 100, 'lemming');

        this.container.add([ sprite0, sprite1, sprite2, sprite3, sprite4 ]);

        this.rt = this.add.renderTexture(400, 300, 800, 600);

        this.rt.draw(this.container).render();
    }

    update ()
    {
        this.rt.camera.rotation -= 0.01;

        this.rt.clear()
        .draw(this.container)
        .render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] destroy game with render texture ==========
class Example extends Phaser.Scene
{
    bubbles = [];
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('dude', 'assets/sprites/phaser-dude.png');
    }

    create ()
    {
        this.rt = this.add.renderTexture(40, 40, 80, 80);

        const circle = this.add.circle(0, 0, 40, 0x6666ff).setAlpha(0.5).setVisible(false);

        this.rt.draw(circle, 40, 40);
        this.rt.draw('dude', 40, 40);
        this.rt.render();

        this.rt.saveTexture('bubbleboy');

        for (let i = 0; i < 50; i++)
        {
            const b = this.add.image(Phaser.Math.Between(100, 700), Phaser.Math.Between(100, 500), 'bubbleboy');

            this.bubbles.push(b);
        }

        this.input.on('pointerup', () =>
        {
            game.destroy(true);
        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] destroy render texture ==========
class Example extends Phaser.Scene
{
    bubbles = [];
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bubble', 'assets/particles/bubble.png');
        this.load.image('dude', 'assets/sprites/phaser-dude.png');
    }

    create ()
    {
        this.rt = this.make.renderTexture({ width: 100, height: 100 }, false);

        this.rt.draw('bubble', 50, 50);
        this.rt.draw('dude', 50, 50);
        this.rt.render();

        const t = this.rt.saveTexture('bubbleboy');

        for (let i = 0; i < 100; i++)
        {
            const b = this.add.image(Phaser.Math.Between(100, 700), Phaser.Math.Between(100, 500), 'bubbleboy');

            this.bubbles.push(b);
        }

        this.input.on('pointerup', () =>
        {
            //  It is YOUR responsibility to remove or change the texture being used by
            //  any Game Objects that are using the Render Texture *before* you destroy it

            this.bubbles.forEach(image =>
            {
                image.destroy();
            });

            this.rt.destroy();

        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] draw game objects to render texture ==========
class Example extends Phaser.Scene
{
    iter = 0;
    blitter;
    tilesprite;
    quad;
    graphics;
    bitmaptext;
    particles;
    bunny;
    text;
    bob;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bunny', 'assets/sprites/bunny.png');
        this.load.image('pic', 'assets/pics/baal-loader.png');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
        this.load.image('image', 'assets/pics/sure-shot-by-made.png');
        this.load.image('mushroom', 'assets/sprites/mushroom2.png');
        this.load.image('atari', 'assets/sprites/atari130xe.png');
    }

    create ()
    {
        this.bunny = this.textures.getFrame('bunny');
        this.text = this.add.text(0, 0, 'phaser 3?').setVisible(false);
        this.bob = this.add.image(0, 0, 'bunny').setName('bob').setVisible(false);
        this.particles = this.add.particles(200, 300, 'flares', {
            frame: 'blue',
            lifespan: 2000,
            speed: { min: 400, max: 600 },
            angle: 330,
            gravityY: 300,
            scale: { start: 0.4, end: 0 },
            quantity: 2,
            blendMode: 'ADD'
        }).setVisible(false);
        this.bitmaptext = this.add.bitmapText(0, 0, 'desyrel', 'PHASER 3\nRender Texture').setVisible(false);

        this.graphics = this.add.graphics().setVisible(false);

        this.graphics.fillStyle(0xffff00, 1);

        this.graphics.slice(400, 300, 200, Phaser.Math.DegToRad(340), Phaser.Math.DegToRad(20), true);

        this.graphics.fillPath();

        this.tilesprite = this.add.tileSprite(400, 300, 250, 250, 'mushroom').setVisible(false);

        this.blitter = this.add.blitter(0, 0, 'atari').setVisible(false);

        this.blitter.create(0, 0);

        this.rt = this.add.renderTexture(400, 300, 800, 600);
    }

    update ()
    {
        this.rt.camera.rotation -= 0.01;

        this.rt.clear();

        this.rt
        .draw(this.graphics, 0, 0)
        .draw(this.bob, 200, 200)
        .draw(this.tilesprite, 200, 200)
        .draw(this.blitter, 0, 0)
        .draw(this.text, 100, 100)
        .draw(this.bob, 300, 300)
        .draw(this.bob, 400, 400)
        .draw(this.text, 300, 200)
        .draw(this.particles, 300, 0)
        .draw(this.bitmaptext, 200, 100);

        this.rt.render();

        this.tilesprite.tilePositionX = Math.cos(-this.iter) * 400;
        this.tilesprite.tilePositionY = Math.sin(-this.iter) * 400;

        this.iter += 0.01;
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] draw on texture ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brush', 'assets/sprites/brush3.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(64, 64, 128, 128).setInteractive().setDepth(1001);

        this.add.graphics().fillStyle(0x000000).lineStyle(1, 0xffffff).fillRect(0, 0, 128, 128).strokeRect(0, 0, 128, 128).setDepth(1000);

        this.add.text(136, 8, '<- draw in here\n   press SPACE to clear');

        const hsv = Phaser.Display.Color.HSVColorWheel();

        let i = 0;

        this.input.keyboard.on('keydown_SPACE', () =>
        {

            rt.clear().render();

        });

        rt.on('pointerdown', function (pointer)
        {

            this.draw('brush', pointer.x - 8, pointer.y - 8, 1, hsv[i].color).render();

        });

        rt.on('pointermove', function (pointer)
        {

            if (pointer.isDown)
            {
                this.draw('brush', pointer.x - 8, pointer.y - 8, 1, hsv[i].color).render();

                i = Phaser.Math.Wrap(i + 1, 0, 360);
            }

        });

        const tt = rt.saveTexture('doodle');

        const blocks = this.add.group({ key: 'doodle', repeat: 48, setScale: { x: 0.2, y: 0.1 } });

        Phaser.Actions.GridAlign(blocks.getChildren(), {
            width: 8,
            height: 6,
            cellWidth: 128,
            cellHeight: 128
        });

        blocks.children.forEach(function (child)
        {
            this.tweens.add({
                targets: child,
                scaleX: 1,
                scaleY: 1,
                ease: 'Sine.easeInOut',
                duration: 400,
                delay: i * 50,
                repeat: -1,
                yoyo: true
            });

            i++;

            if (i % 14 === 0)
            {
                i = 0;
            }

        }, this);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1024,
    height: 768,
    backgroundColor: '#2d2d88',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] dynamic bitmap text to render texture ==========
class Example extends Phaser.Scene
{
    bitmaptext;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
    }

    create ()
    {
        this.bitmaptext = this.add.dynamicBitmapText(0, 0, 'desyrel', 'PHASER 3\nRender Texture', 64);

        this.bitmaptext.setDisplayCallback(this.textCallback);

        this.bitmaptext.setVisible(false);

        this.rt = this.add.renderTexture(400, 300, 800, 600);
    }

    update ()
    {
        this.rt.camera.rotation -= 0.01;

        this.rt.clear();

        this.rt.draw(this.bitmaptext, 300, 400);

        this.rt.render();
    }

    textCallback (data)
    {
        data.x = Phaser.Math.Between(data.x - 2, data.x + 2);
        data.y = Phaser.Math.Between(data.y - 4, data.y + 4);

        return data;
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] dynamic tilemap to render texture ==========
class Example extends Phaser.Scene
{
    layer;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('tiles', 'assets/tilemaps/tiles/tmw_desert_spacing.png');
        this.load.tilemapTiledJSON('map', 'assets/tilemaps/maps/desert.json');
    }

    create ()
    {
        const map = this.make.tilemap({ key: 'map' });

        const tiles = map.addTilesetImage('Desert', 'tiles');

        this.layer = map.createLayer('Ground', tiles, 0, 0).setVisible(false);

        this.rt = this.add.renderTexture(400, 300, 800, 600);
    }

    update ()
    {
        this.rt.camera.rotation -= 0.01;

        this.rt.clear();

        this.rt.draw(this.layer);

        this.rt.render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] erase part of render texture canvas ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brush', 'assets/particles/sparkle1.png');
        this.load.image('tiles', 'assets/textures/grass.png');
        this.load.image('bg', 'assets/pics/turkey-1985086.jpg');
    }

    create ()
    {
        this.add.image(0, 0, 'bg').setOrigin(0);

        const rt = this.add.renderTexture(400, 300, 800, 600);

        for (let y = 0; y < 2; y++)
        {
            for (let x = 0; x < 2; x++)
            {
                rt.draw('tiles', x * 512 + 256, y * 512 + 256);
            }
        }

        rt.render();

        const brush = this.make.image({ key: 'brush' }, false).setScale(1);

        this.input.on('pointermove', pointer =>
        {

            if (pointer.isDown)
            {
                rt.erase(brush, pointer.x - 16, pointer.y - 16).render();
            }

        }, this);

        this.input.on('pointerdown', pointer =>
        {

            rt.erase(brush, pointer.x - 16, pointer.y - 16).render();

        }, this);
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] erase part of render texture ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brush', 'assets/particles/sparkle1.png');
        this.load.image('tiles', 'assets/textures/grass.png');
        this.load.image('bg', 'assets/pics/turkey-1985086.jpg');
    }

    create ()
    {
        this.add.image(0, 0, 'bg').setOrigin(0);

        const rt = this.add.renderTexture(400, 300, 800, 600);

        for (let y = 0; y < 2; y++)
        {
            for (let x = 0; x < 2; x++)
            {
                rt.draw('tiles', x * 512 + 256, y * 512 + 256);
            }
        }

        rt.render();

        const brush = this.make.image({ key: 'brush' }, false).setScale(0.5);

        this.input.on('pointermove', pointer =>
        {
            if (pointer.isDown)
            {
                rt.erase(brush, pointer.x - 16, pointer.y - 16).render();
            }

        });

        this.input.on('pointerdown', pointer =>
        {
            rt.erase(brush, pointer.x - 16, pointer.y - 16).render();
        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] frame fill ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('beer', 'assets/sprites/beer.png');
        this.load.image('crate', 'assets/sprites/crate.png');
        this.load.image('raster', 'assets/demoscene/large-raster32.png');
    }

    create ()
    {
        const rt1 = this.add.renderTexture(0, 0, 400, 600).setOrigin(0, 0);
        const rt2 = this.add.renderTexture(400, 0, 400, 600).setOrigin(0, 0);

        rt1.repeat('crate', null, 0, 0).render();
        rt2.repeat('raster', null, 0, 0).render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] graphics to render texture ==========
class Example extends Phaser.Scene
{
    graphics;
    rt;

    create ()
    {
        this.graphics = this.add.graphics();
        this.graphics.setVisible(false);

        this.drawStar(this.graphics, 200, 200, 5, 200, 100, 0xffff00);

        this.rt = this.add.renderTexture(400, 300, 400, 400).setOrigin(0.5);
    }

    update ()
    {
        this.rt.camera.rotation -= 0.01;

        this.rt.clear();

        this.rt.draw(this.graphics);

        this.rt.render();
    }

    drawStar (graphics, cx, cy, spikes, outerRadius, innerRadius, color)
    {
        let rot = Math.PI / 2 * 3;
        let x = cx;
        let y = cy;
        const step = Math.PI / spikes;

        graphics.fillStyle(color, 1.0);
        graphics.beginPath();
        graphics.moveTo(cx, cy - outerRadius);

        for (let i = 0; i < spikes; i++)
        {
            x = cx + Math.cos(rot) * outerRadius;
            y = cy + Math.sin(rot) * outerRadius;
            graphics.lineTo(x, y);
            rot += step;

            x = cx + Math.cos(rot) * innerRadius;
            y = cy + Math.sin(rot) * innerRadius;
            graphics.lineTo(x, y);
            rot += step;
        }

        graphics.lineTo(cx, cy - outerRadius);
        graphics.closePath();
        graphics.fillPath();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] group to render texture ==========
class Example extends Phaser.Scene
{
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('invader1', 'assets/tests/invaders/invader1.png', { frameWidth: 32, frameHeight: 32 });
        this.load.spritesheet('invader2', 'assets/tests/invaders/invader2.png', { frameWidth: 44, frameHeight: 32 });
        this.load.spritesheet('invader3', 'assets/tests/invaders/invader3.png', { frameWidth: 48, frameHeight: 32 });
    }

    create ()
    {
        const invader1 = this.add.group({ key: 'invader1', frame: 0, repeat: 13, setXY: { x: 32, y: 100, stepX: 40 } });

        const invader2 = this.add.group([
            { key: 'invader2', frame: 0, repeat: 10, setXY: { x: 32, y: 148, stepX: 52 } },
            { key: 'invader2', frame: 0, repeat: 10, setXY: { x: 32, y: 148 + 48, stepX: 52 } }
        ]);

        const invader3 = this.add.group([
            { key: 'invader3', frame: 0, repeat: 9, setXY: { x: 32, y: 148 + 96, stepX: 58 } },
            { key: 'invader3', frame: 0, repeat: 9, setXY: { x: 32, y: 148 + 96 + 48, stepX: 58 } }
        ]);

        Phaser.Actions.IncX(invader1.getChildren(), 100);
        Phaser.Actions.IncX(invader2.getChildren(), 100);
        Phaser.Actions.IncX(invader3.getChildren(), 100);

        Phaser.Actions.SetTint(invader1.getChildren(), 0xff0000);
        Phaser.Actions.SetTint(invader2.getChildren(), 0x00ff00);
        Phaser.Actions.SetTint(invader3.getChildren(), 0x00ffff);

        this.rt = this.add.renderTexture(400, 300, 800, 600);

        this.rt.draw(invader1);
        this.rt.draw(invader2);
        this.rt.draw(invader3);

        this.rt.render();

        //  Now we're drawn them to the Render Texture, we can hide them:

        invader1.toggleVisible();
        invader2.toggleVisible();
        invader3.toggleVisible();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] paint interpolated shadow ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brush', 'assets/sprites/brush2.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(400, 300, 800, 600);

        const brush = this.textures.getFrame('brush');

        const hsv = Phaser.Display.Color.HSVColorWheel();
        let i = 0;

        this.input.on('pointermove', pointer =>
        {

            if (pointer.isDown)
            {
                const points = pointer.getInterpolatedPosition(30);
                let first = false;
                let color;

                points.forEach(p =>
                {

                    if (!first)
                    {
                        color = 0x000000;
                        first = true;
                    }
                    else
                    {
                        color = hsv[i].color;
                    }

                    rt.draw(brush, p.x - 16, p.y - 16, 1, color);

                });

                rt.render();

                i++;

                if (i === 360)
                {
                    i = 0;
                }
            }

        }, this);

        this.input.on('pointerdown', pointer =>
        {

            rt.draw(brush, pointer.x - 16, pointer.y - 16, 1, hsv[i].color).render();

            i++;

            if (i === 360)
            {
                i = 0;
            }

        }, this);

    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#cc9999',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] paint interpolated ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brush', 'assets/sprites/brush2.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(400, 300, 800, 600);

        const brush = this.textures.getFrame('brush');

        const hsv = Phaser.Display.Color.HSVColorWheel();
        let i = 0;

        this.input.on('pointermove', pointer =>
        {

            if (pointer.isDown)
            {
                const points = pointer.getInterpolatedPosition(30);

                points.forEach(p =>
                {

                    rt.draw(brush, p.x - 16, p.y - 16, 1, hsv[i].color);

                });

                rt.render();

                i++;

                if (i === 360)
                {
                    i = 0;
                }
            }

        }, this);

        this.input.on('pointerdown', pointer =>
        {

            rt.draw(brush, pointer.x - 16, pointer.y - 16, 1, hsv[i].color);

            rt.render();

            i++;

            if (i === 360)
            {
                i = 0;
            }

        }, this);

    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] paint tinted ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brush', 'assets/sprites/brush1.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(400, 300, 800, 600);

        const brush = this.textures.getFrame('brush');
        const hsv = Phaser.Display.Color.HSVColorWheel();
        let i = 0;

        this.input.on('pointermove', pointer =>
        {

            if (pointer.isDown)
            {
                rt.draw(brush, pointer.x - 32, pointer.y - 32, 1, hsv[i].color).render();

                i++;

                if (i === 360)
                {
                    i = 0;
                }
            }

        }, this);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] paint ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brush', 'assets/sprites/brush1.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(400, 300, 800, 600);

        this.input.on('pointermove', pointer =>
        {

            if (pointer.isDown)
            {
                rt.draw('brush', pointer.x - 32, pointer.y - 32).render();
            }

        }, this);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] particle emitter to render texture ==========
class Example extends Phaser.Scene
{
    particles;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        this.particles = this.add.particles(0, 0, 'flares', {
            frame: 'blue',
            x: 400,
            y: 300,
            lifespan: 2000,
            speed: { min: 400, max: 600 },
            angle: 0,
            gravityY: 300,
            scale: { start: 0.4, end: 0 },
            quantity: 2,
            blendMode: 'ADD'
        });

        this.particles.setVisible(false);

        this.rt = this.add.renderTexture(400, 300, 800, 600);
    }

    update ()
    {
        this.rt.camera.rotation -= 0.01;

        this.rt.clear();

        this.rt.draw(this.particles, 0, 0);

        this.rt.render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] pixel art test ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('mushroom', 'assets/sprites/mushroom16x16.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(0, 0, 800, 600).setOrigin(0);

        const mushroom = this.add.image(200, 300, 'mushroom').setScale(16);

        rt.draw(mushroom, 400, 0).render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] render scene to texture ==========
// Render a scene to a DynamicTexture.
class Example extends Phaser.Scene
{
    displayTexture;
    container;

    preload()
    {
        this.load.image('monitor', 'assets/pics/monitor.png');
    }

    create ()
    {
        const sceneRenderTexture = this.add.renderTexture(640, 360, 1280, 720);

        // Texture to copy the scene render, preventing feedback loops.
        const displayTexture = this.add.renderTexture(0, 0, 1280, 720)
            .setScale(0.7)
            .setTint(0xf0f8ff);
        this.displayTexture = displayTexture;

        const monitor = this.add.image(0, 0, 'monitor');

        const container = this.add.container(
            640, 360,
            [ displayTexture, monitor ]
        );
        this.container = container;

        sceneRenderTexture
            .draw(container)
            .preserve(true)
            .setRenderMode('redraw')
            .saveTexture('sceneTexture');

        displayTexture
            .draw('sceneTexture', sceneRenderTexture.x, sceneRenderTexture.y)
            .preserve(true)
            .setRenderMode('all');
    }

    update (time, delta)
    {
        this.displayTexture
            .setRotation(Math.sin(time / 1000) * 0.1)
            .setPosition(Math.sin(time / 1111) * 10, Math.cos(time / 987) * 10)
            .setScale(0.7 + Math.sin(time / 1234) * 0.1);

        this.container
            .setRotation(Math.sin(time / 1010) * 0.1);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    backgroundColor: '#2d2d2d',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] render texture as a mask ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brush', 'assets/sprites/brush1.png');
        this.load.image('pic', 'assets/pics/brilliance-jim-sachs.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(400, 300, 800, 600);

        const pic = this.add.image(400, 300, 'pic');

        pic.enableFilters().filters.external.addMask(rt);

        this.input.on('pointermove', pointer =>
        {
            if (pointer.isDown)
            {
                rt.draw('brush', pointer.x, pointer.y).render();
            }

        }, this);

        this.input.keyboard.on('keydown-SPACE', event =>
        {
            // this.game.scale.resize(800, 600);
            rt.resize(800, 600);
        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] render texture as better camera ==========
class Example extends Phaser.Scene
{
    image;
    screen1;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('einstein', 'assets/pics/ra-einstein.png');
    }

    create ()
    {
        this.image = this.add.image(400, 300, 'einstein');

        // Create render textures to capture key elements of the scene.
        this.screen1 = this.add.renderTexture(100, 150, 200, 300);
        this.screen2 = this.add.renderTexture(300, 450, 200, 300);
        this.screen3 = this.add.renderTexture(500, 150, 200, 300);
        this.screen4 = this.add.renderTexture(700, 450, 200, 300);

        // Change the view of the render texture cameras.
        // This is half the resolution of the target image.
        this.screen1.camera.setScroll(320, 257);
        this.screen2.camera.setScroll(320, 257);
        this.screen3.camera.setScroll(320, 257);
        this.screen4.camera.setScroll(320, 257);

        // Do things that regular cameras can't do.
        this.screen1.setTint(0xff7f00);
        this.screen2.setRotation(0.1);
        this.screen4.enableFilters();
        const blur = this.screen4.filters.internal.addBlur();
        blur.setPaddingOverride(null);
    }

    update ()
    {
        this.image.rotation += 0.01;

        this.screen3.camera.rotation -= 0.005;

        this.screen1.draw(this.image).render();
        this.screen2.draw(this.image).render();
        this.screen3.draw(this.image).render();
        this.screen4.draw(this.image).render();
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] render texture larger than camera ==========
class Example extends Phaser.Scene
{
    controls;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('ayu', 'assets/pics/ayu.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(700, 600, 1400, 1200);

        rt.fill(0x2d2d2d);

        for (let y = 0; y < 4; y++)
        {
            for (let x = 0; x < 4; x++)
            {
                rt.draw('ayu', x * 404, y * 371);
            }
        }

        rt.render();

        const cursors = this.input.keyboard.createCursorKeys();

        const controlConfig = {
            camera: this.cameras.main,
            left: cursors.left,
            right: cursors.right,
            up: cursors.up,
            down: cursors.down,
            acceleration: 0.06,
            drag: 0.0005,
            maxSpeed: 1.0
        };

        this.controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);

        this.add.text(10, 10, 'Cursors to move', { font: '16px Courier', fill: '#ffffff' }).setScrollFactor(0);
    }

    update (time, delta)
    {
        this.controls.update(delta);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] render texture to render texture ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bunny', 'assets/sprites/bunny.png');
    }

    create ()
    {
        const rt1 = this.add.renderTexture(0, 0, 400, 600).setOrigin(0, 0);

        for (let i = 0; i < 16; i++)
        {
            const x = Phaser.Math.Between(-200, 400);
            const y = Phaser.Math.Between(-100, 600);

            rt1.draw('bunny', x, y);
        }

        rt1.render();

        const rt2 = this.add.renderTexture(400, 0, 400, 600).setOrigin(0, 0);

        rt2.draw(rt1, 0, 0).render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] resize render texture ==========
class Example extends Phaser.Scene
{
    bubbles = [];
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bubble', 'assets/particles/bubble.png');
        this.load.image('dude', 'assets/sprites/phaser-dude.png');
    }

    create ()
    {
        this.rt = this.make.renderTexture({ width: 100, height: 100 }, false);

        this.rt.draw('bubble', 32, 32);
        this.rt.draw('dude', 34, 34);

        const t = this.rt.saveTexture('bubbleboy');

        for (let i = 0; i < 100; i++)
        {
            const b = this.add.image(Phaser.Math.Between(100, 700), Phaser.Math.Between(100, 500), 'bubbleboy');

            this.bubbles.push(b);
        }

        this.input.on('pointerup', () =>
        {

            this.rt.setSize(50, 50);

            this.rt.draw('bubble', 32, 32);
            this.rt.draw('dude', 34, 34);

            this.rt.render();

        }, this);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] resize rendertexture ==========
class Example extends Phaser.Scene
{
    blitter;
    tilesprite;
    quad;
    graphics;
    bitmaptext;
    particles;
    bunny;
    text;
    bob;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bunny', 'assets/sprites/bunny.png');
        this.load.image('pic', 'assets/pics/baal-loader.png');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
        this.load.image('image', 'assets/pics/sure-shot-by-made.png');
        this.load.image('mushroom', 'assets/sprites/mushroom2.png');
        this.load.image('atari', 'assets/sprites/atari130xe.png');
    }

    create ()
    {
        this.bunny = this.textures.getFrame('bunny');
        this.text = this.add.text(0, 0, 'phaser 3?').setVisible(false);
        this.bob = this.add.image(0, 0, 'bunny').setName('bob').setVisible(false);

        this.particles = this.add.particles(200, 300, 'flares', {
            frame: 'blue',
            lifespan: 2000,
            speed: { min: 400, max: 600 },
            angle: 330,
            gravityY: 300,
            scale: { start: 0.4, end: 0 },
            quantity: 2,
            blendMode: 'ADD',
            advance: 1000
        }).setVisible(false);

        this.bitmaptext = this.add.bitmapText(0, 0, 'desyrel', 'PHASER 3\nRender Texture').setVisible(false);

        this.graphics = this.add.graphics().setVisible(false);

        this.graphics.fillStyle(0xffff00, 1);

        this.graphics.slice(400, 300, 200, Phaser.Math.DegToRad(340), Phaser.Math.DegToRad(20), true);

        this.graphics.fillPath();

        this.tilesprite = this.add.tileSprite(400, 300, 250, 250, 'mushroom').setVisible(false);

        this.blitter = this.add.blitter(0, 0, 'atari').setVisible(false);

        this.blitter.create(0, 0);

        this.rt = this.add.renderTexture(400, 300, 800, 600);

        this.rt.draw(this.graphics, 0, 0);
        this.rt.draw(this.bob, 200, 200);
        this.rt.draw(this.tilesprite, 200, 200);
        this.rt.draw(this.blitter, 0, 0);
        this.rt.draw(this.text, 100, 100);
        this.rt.draw(this.bob, 300, 300);
        this.rt.draw(this.bob, 400, 400);
        this.rt.draw(this.text, 300, 200);
        this.rt.draw(this.particles, 300, 100);
        this.rt.draw(this.bitmaptext, 200, 100);

        this.rt.render();

        this.input.on('pointerdown', () =>
        {
            this.rt.resize(400, 300);

            this.rt.draw(this.graphics, 0, 0);
            this.rt.draw(this.bob, 200, 200);
            this.rt.draw(this.tilesprite, 200, 200);
            this.rt.draw(this.blitter, 0, 0);
            this.rt.draw(this.text, 100, 100);
            this.rt.draw(this.bob, 300, 300);
            this.rt.draw(this.bob, 400, 400);
            this.rt.draw(this.text, 300, 200);
            this.rt.draw(this.particles, 300, 100);
            this.rt.draw(this.bitmaptext, 200, 100);

            this.rt.render();

        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] save texture ==========
class Example extends Phaser.Scene
{
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bubble', 'assets/particles/bubble.png');
        this.load.image('dude', 'assets/sprites/phaser-dude.png');
    }

    create ()
    {
        this.rt = this.make.renderTexture({ width: 100, height: 100 }, false);

        this.rt.draw('bubble', 50, 50);
        this.rt.draw('dude', 50, 50);
        this.rt.render();

        const t = this.rt.saveTexture('bubbleboy');

        for (let i = 0; i < 100; i++)
        {
            this.add.image(Phaser.Math.Between(100, 700), Phaser.Math.Between(100, 500), 'bubbleboy');
        }
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] scene to render texture with crop ==========
class GameScene extends Phaser.Scene
{
    constructor ()
    {
        super({ key: 'gameScene', active: true });

        this.player = null;
        this.cursors = null;
        this.score = 0;
        this.scoreText = null;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('sky', 'src/games/firstgame/assets/sky.png');
        this.load.image('ground', 'src/games/firstgame/assets/platform.png');
        this.load.image('star', 'src/games/firstgame/assets/star.png');
        this.load.image('bomb', 'src/games/firstgame/assets/bomb.png');
        this.load.spritesheet('dude', 'src/games/firstgame/assets/dude.png', { frameWidth: 32, frameHeight: 48 });
    }

    create ()
    {
        this.add.image(400, 300, 'sky');

        const platforms = this.physics.add.staticGroup();

        platforms.create(400, 568, 'ground').setScale(2).refreshBody();

        platforms.create(600, 400, 'ground');
        platforms.create(50, 250, 'ground');
        platforms.create(750, 220, 'ground');

        const player = this.physics.add.sprite(100, 450, 'dude');

        player.setBounce(0.2);
        player.setCollideWorldBounds(true);

        this.anims.create({
            key: 'left',
            frames: this.anims.generateFrameNumbers('dude', { start: 0, end: 3 }),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: 'turn',
            frames: [ { key: 'dude', frame: 4 } ],
            frameRate: 20
        });

        this.anims.create({
            key: 'right',
            frames: this.anims.generateFrameNumbers('dude', { start: 5, end: 8 }),
            frameRate: 10,
            repeat: -1
        });

        this.cursors = this.input.keyboard.createCursorKeys();

        const stars = this.physics.add.group({
            key: 'star',
            repeat: 11,
            setXY: { x: 12, y: 0, stepX: 70 }
        });

        stars.children.forEach(child =>
        {

            child.setBounceY(Phaser.Math.FloatBetween(0.4, 0.8));

        });

        this.scoreText = this.add.text(16, 16, 'score: 0', { fontSize: '32px', fill: '#000' });

        this.physics.add.collider(player, platforms);
        this.physics.add.collider(stars, platforms);

        this.physics.add.overlap(player, stars, this.collectStar, null, this);

        this.player = player;

        //  Start the RT Scene
        this.scene.launch('renderScene');
    }

    update ()
    {
        const cursors = this.cursors;
        const player = this.player;

        if (cursors.left.isDown)
        {
            player.setVelocityX(-160);

            player.anims.play('left', true);
        }
        else if (cursors.right.isDown)
        {
            player.setVelocityX(160);

            player.anims.play('right', true);
        }
        else
        {
            player.setVelocityX(0);

            player.anims.play('turn');
        }

        if (cursors.up.isDown && player.body.touching.down)
        {
            player.setVelocityY(-330);
        }
    }

    collectStar (player, star)
    {
        star.disableBody(true, true);

        this.score += 10;
        this.scoreText.setText(`Score: ${this.score}`);
    }
}

class RenderScene extends Phaser.Scene
{
    constructor ()
    {
        super({ key: 'renderScene', active: false });

        this.rt;
        this.graphics;
        this.offset;
    }

    create ()
    {
        //  Hide the Game Scene so it doesn't render (as we don't need it rendering twice)
        this.scene.setVisible(false, 'gameScene');

        this.rt = this.add.renderTexture(400, 300, 800, 600);

        //  Tint the whole render texture
        this.rt.setTint(0xff00ff, 0xffff00, 0x0000ff, 0xff0000);

        this.graphics = this.add.graphics();

        const cropWidth = 290;
        const cropHeight = 120;

        this.rt.setCrop(200, 200, cropWidth, cropHeight);

        this.offset = this.rt.getTopLeft();

        this.input.on('pointermove', function (pointer)
        {

            this.rt.setCrop(
                (pointer.x - this.offset.x) - cropWidth / 2,
                (pointer.y - this.offset.y) - cropHeight / 2,
                cropWidth,
                cropHeight
            );

        }, this);
    }

    update (time, delta)
    {
        const gameScene = this.scene.get('gameScene');

        this.rt.clear();

        this.rt.draw(gameScene.children, 0, 0);

        this.rt.render();

        const rt = this.rt;
        const offset = this.offset;

        this.graphics.clear();
        this.graphics.lineStyle(1, 0x00ff00);
        this.graphics.strokeRect(offset.x + rt._crop.x, offset.y + rt._crop.y, rt._crop.width, rt._crop.height);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 300 },
            debug: false
        }
    },
    scene: [ GameScene, RenderScene ]
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] scene to render texture ==========
class GameScene extends Phaser.Scene
{
    constructor ()
    {
        super({ key: 'gameScene', active: true });

        this.player = null;
        this.cursors = null;
        this.score = 0;
        this.scoreText = null;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('sky', 'src/games/firstgame/assets/sky.png');
        this.load.image('ground', 'src/games/firstgame/assets/platform.png');
        this.load.image('star', 'src/games/firstgame/assets/star.png');
        this.load.image('bomb', 'src/games/firstgame/assets/bomb.png');
        this.load.spritesheet('dude', 'src/games/firstgame/assets/dude.png', { frameWidth: 32, frameHeight: 48 });
    }

    create ()
    {
        this.add.image(400, 300, 'sky');

        const platforms = this.physics.add.staticGroup();

        platforms.create(400, 568, 'ground').setScale(2).refreshBody();

        platforms.create(600, 400, 'ground');
        platforms.create(50, 250, 'ground');
        platforms.create(750, 220, 'ground');

        const player = this.physics.add.sprite(100, 450, 'dude');

        player.setBounce(0.2);
        player.setCollideWorldBounds(true);

        this.anims.create({
            key: 'left',
            frames: this.anims.generateFrameNumbers('dude', { start: 0, end: 3 }),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: 'turn',
            frames: [ { key: 'dude', frame: 4 } ],
            frameRate: 20
        });

        this.anims.create({
            key: 'right',
            frames: this.anims.generateFrameNumbers('dude', { start: 5, end: 8 }),
            frameRate: 10,
            repeat: -1
        });

        this.cursors = this.input.keyboard.createCursorKeys();

        const stars = this.physics.add.group({
            key: 'star',
            repeat: 11,
            setXY: { x: 12, y: 0, stepX: 70 }
        });

        stars.children.forEach(child =>
        {

            child.setBounceY(Phaser.Math.FloatBetween(0.4, 0.8));

        });

        this.scoreText = this.add.text(16, 16, 'score: 0', { fontSize: '32px', fill: '#000' });

        this.physics.add.collider(player, platforms);
        this.physics.add.collider(stars, platforms);

        this.physics.add.overlap(player, stars, this.collectStar, null, this);

        this.player = player;

        //  Start the RT Scene
        this.scene.launch('renderScene');
    }

    update ()
    {
        const cursors = this.cursors;
        const player = this.player;

        if (cursors.left.isDown)
        {
            player.setVelocityX(-160);

            player.anims.play('left', true);
        }
        else if (cursors.right.isDown)
        {
            player.setVelocityX(160);

            player.anims.play('right', true);
        }
        else
        {
            player.setVelocityX(0);

            player.anims.play('turn');
        }

        if (cursors.up.isDown && player.body.touching.down)
        {
            player.setVelocityY(-330);
        }
    }

    collectStar (player, star)
    {
        star.disableBody(true, true);

        this.score += 10;
        this.scoreText.setText(`Score: ${this.score}`);
    }
}

class RenderScene extends Phaser.Scene
{
    constructor ()
    {
        super({ key: 'renderScene', active: false });

        this.rt;
    }

    create ()
    {
        //  Hide the Game Scene so it doesn't render (as we don't need it rendering twice)
        this.scene.setVisible(false, 'gameScene');

        this.rt = this.add.renderTexture(400, 300, 800, 600);

        //  Tint the whole render texture
        this.rt.setTint(0xff00ff, 0xffff00, 0x0000ff, 0xff0000);
    }

    update (time, delta)
    {
        const gameScene = this.scene.get('gameScene');

        this.rt.clear();

        this.rt.draw(gameScene.children, 0, 0);

        this.rt.render();
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 300 },
            debug: false
        }
    },
    scene: [ GameScene, RenderScene ]
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] scratch ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('logo', 'assets/sprites/phaser1.png');
        this.load.image('bunny', 'assets/sprites/bunny.png');
        this.load.image('bg', 'assets/pics/platformer-backdrop.png');
        this.load.image('checker', 'assets/pics/checker.png');
    }

    create ()
    {
        const bg = this.add.sprite(400, 300, 'bg').setOrigin(0.5).setScale(2.5);

        const logo = this.make.sprite({key:'logo', add: false}).setScale(0.2);
        const rt = this.make.renderTexture({x: 0, y: 0, width: 800, height: 600, add: false}).setOrigin(0.0);

        const bunny1 = this.add.sprite(400, 300, 'bunny').setTint(0x000000);
        const checker = this.add.sprite(400, 300, 'checker');
        const bunny0 = this.add.sprite(400, 300, 'bunny')

        const bunnyMask = bunny0.enableFilters().filters.external.addMask(rt);
        bunnyMask.invertAlpha = true;
        checker.enableFilters().filters.external.addMask(bunny1);

        this.input.on('pointermove', function (event) {
            if (event.isDown)
            {
                rt.draw(logo, event.x, event.y).render();
            }
        }, this);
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


// ========== [game objects > render texture] shape to render texture ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const rt = this.add.renderTexture(400, 300, 800, 600);

        const circle = this.add.circle(0, 0, 120, 0x6666ff).setVisible(false);
        const rect = this.add.rectangle(0, 0, 300, 64, 0xff0000).setVisible(false);

        rt.draw(circle, 300, 300);
        rt.draw(rect, 500, 300);
        rt.render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] sprite to render texture ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bubble', 'assets/particles/bubble.png');
        this.load.image('dude', 'assets/sprites/phaser-dude.png');
    }

    create ()
    {
        const bubble = this.add.image(0, 0, 'bubble');
        const dude = this.add.image(0, 0, 'dude');

        const rt = this.add.renderTexture(400, 300, 64, 64);

        rt.draw(bubble, 32, 32);
        rt.draw(dude, 32, 32);
        rt.render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] static bitmap text to render texture ==========
class Example extends Phaser.Scene
{
    bitmaptext;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
    }

    create ()
    {
        this.bitmaptext = this.add.bitmapText(0, 0, 'desyrel', 'PHASER 3\nRender Texture', 64);

        this.bitmaptext.setVisible(false);

        this.rt = this.add.renderTexture(400, 300, 800, 600);
    }

    update ()
    {
        this.rt.camera.rotation -= 0.01;

        this.rt.clear();

        this.rt.draw(this.bitmaptext, 300, 400);

        this.rt.render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] static tilemap to render texture ==========
class Example extends Phaser.Scene
{
    layer;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('mario-tiles', 'assets/tilemaps/tiles/super-mario.png');
    }

    create ()
    {
        //  Load a map from a 2D array of tile indices
        const level = [
            [ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0 ],
            [ 0, 1, 2, 3, 0, 0, 0, 1, 2, 3, 0 ],
            [ 0, 5, 6, 7, 0, 0, 0, 5, 6, 7, 0 ],
            [ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0 ],
            [ 0, 0, 0, 14, 13, 14, 0, 0, 0, 0, 0 ],
            [ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0 ],
            [ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0 ],
            [ 0, 0, 14, 14, 14, 14, 14, 0, 0, 0, 15 ],
            [ 0, 0, 0, 0, 0, 0, 0, 0, 0, 15, 15 ],
            [ 35, 36, 37, 0, 0, 0, 0, 0, 15, 15, 15 ],
            [ 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39 ]
        ];

        //  When loading from an array, make sure to specify the tileWidth and tileHeight
        const map = this.make.tilemap({ data: level, tileWidth: 16, tileHeight: 16 });

        const tiles = map.addTilesetImage('mario-tiles');

        this.layer = map.createLayer(0, tiles, 0, 0).setVisible(false);

        this.rt = this.add.renderTexture(400, 300, 800, 600);
    }

    update ()
    {
        this.rt.camera.rotation -= 0.01;

        this.rt.clear();

        this.rt.draw(this.layer, 0, 0);
        this.rt.draw(this.layer, 200, 0);
        this.rt.draw(this.layer, 400, 0);
        this.rt.draw(this.layer, 0, 200);
        this.rt.draw(this.layer, 200, 200);
        this.rt.draw(this.layer, 400, 200);

        this.rt.render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] text to render texture ==========
class Example extends Phaser.Scene
{
    text;
    rt;

    create ()
    {
        this.text = this.add.text(0, 0, 'Hello from a\nRender Texture').setFontSize(48);

        this.text.setVisible(false);

        this.rt = this.add.renderTexture(400, 300, 800, 600);
    }

    update ()
    {
        this.rt.camera.rotation -= 0.01;

        this.rt.clear();

        this.rt.draw(this.text, 400, 300);

        this.rt.render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] texture key to render texture ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bubble', 'assets/particles/bubble.png');
        this.load.image('dude', 'assets/sprites/phaser-dude.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(400, 300, 64, 64);

        rt.draw('bubble', 32, 32);
        rt.draw('dude', 32, 32);
        rt.render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] trail ==========
class Example extends Phaser.Scene
{
    rt;
    trail;
    player;
    tween;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bubble', 'assets/particles/bubble.png');
    }

    create ()
    {
        this.rt = this.add.renderTexture(0, 0, 800, 600).setOrigin(0, 0);

        this.trail = this.add.image(400, 300, 'bubble').setVisible(false);

        this.player = this.add.image(400, 300, 'bubble');

        this.tween = this.tweens.add({
            targets: this.trail,
            x: this.player.x,
            y: this.player.y,
            ease: 'Sine.easeInOut',
            duration: 50000,
            repeat: -1
        });
    }

    update ()
    {
        this.player.x = this.input.x;
        this.player.y = this.input.y;

        const dist = Phaser.Math.Distance.Between(this.trail.x, this.trail.y, this.player.x, this.player.y);

        this.tween.timeScale = dist / 100;

        this.tween.updateTo('x', this.player.x, true);
        this.tween.updateTo('y', this.player.y, true);

        this.trail.setAlpha(100 / (dist + 0.001));
        this.trail.setTint(dist | 0xff0000);

        this.rt.draw(this.trail).render();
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


// ========== [game objects > render texture] trail2 ==========
class Example extends Phaser.Scene
{
    rt;
    player;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('dude', 'assets/sprites/phaser-dude.png');
    }

    create ()
    {
        this.rt = this.add.renderTexture(0, 0, 800, 600).setOrigin(0, 0);

        this.player = this.add.image(256, 256, 'dude');
        this.player.setOrigin(0.5, 0.5);
    }

    update ()
    {
        this.player.setPosition(this.input.x, this.input.y);

        this.rt.draw(this.player).render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example,
    width: 800,
    height: 600
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] transform draw ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bunny', 'assets/sprites/bunny.png');
    }

    create ()
    {
        //  Create a Render Texture at 0x0 which is 800x600 in size
        const rt = this.add.renderTexture(400, 300, 800, 600);

        rt.camera.setAngle(20);
        rt.camera.setZoom(2);
        rt.camera.setPosition(450, 350);

        rt.stamp('bunny', null, 0, 0, { originX: 0, originY: 0 }).render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture > _wip] explosion ==========
class Example extends Phaser.Scene
{
    nukeFX;
    blast;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('fire', 'assets/particles/muzzleflash3.png');
        this.load.image('smoke', 'assets/particles/smoke-puff.png');
    }

    create ()
    {
        this.rt = this.make.renderTexture({ x: 0, y: 0, width: 800, height: 600 });

        this.blast = this.add.follower(null, 50, 350, 'smoke');

        const curve = new Phaser.Curves.Spline([ 200, 500, 600, 500, 625, 475, 200, 500, 400, 500, 400, 250 ]);

        this.blast.setPath(curve);

        this.nukeFX = this.tweens.add({
            targets: this.blast,
            scaleX: 8,
            scaleY: 8,
            alpha: 0,
            duration: 1500,
            ease: 'Bounce.easeInOut',
            complete: function ()
            {
                console.log('Complete');
                this.rt.clear().render(); this.blast.alpha = 0;
            },
            paused: true
        });
        this.nukeFX.pause();
        this.nukeFX.setCallback('update', this.draw, [], this);

        this.input.on('pointerdown', pointer =>
        {
            this.detonate(pointer.x, pointer.y);
        }, this);
    }

    detonate (x, y)
    {
        this.blast.setPosition(x, y).setScale(1).setAlpha(1);

        this.blast.startFollow(200);
        this.nukeFX.restart();
    }

    draw ()
    {
        this.blast.setRotation(Math.random() * 4 - 2);

        this.blast.setTexture(Math.random() < 0.8 ? 'fire' : 'smoke');

        this.rt.draw(this.blast).render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example,
    width: 800,
    height: 600
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture > _wip] fireball ==========
class Example extends Phaser.Scene
{
    player;
    fireFX;
    fireball;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('dude', 'assets/sprites/phaser-dude.png');
        this.load.image('fire', 'assets/particles/muzzleflash3.png');
    }

    create ()
    {
        this.rt = this.make.renderTexture({ x: 0, y: 0, width: 800, height: 600 });

        this.player = this.add.image(100, 300, 'dude');

        this.fireball = this.add.follower(null, 50, 350, 'fire');

        this.fireFX = this.tweens.add({
            targets: this.fireball,
            scaleX: 3,
            scaleY: 3,
            alpha: 0,
            duration: 300,
            ease: 'Cubic.easeOut',
            onComplete: function () { this.rt.clear().render(); this.fireball.alpha = 0; },
            paused: true
        });

        this.fireFX.setCallback('onUpdate', this.draw, [], this);

        this.input.on('pointerdown', pointer =>
        {
            this.generate(pointer.x, pointer.y);
        }, this);
    }

    generate (x, y)
    {
        this.fireball.setPosition(this.player.x, this.player.y).setScale(0.5).setAlpha(1);

        const curve = new Phaser.Curves.Line(new Phaser.Math.Vector2(this.player.x, this.player.y), new Phaser.Math.Vector2(x, y));

        this.fireball.setPath(curve);
        this.fireball.startFollow(300);

        this.fireFX.restart();
    }

    draw ()
    {
        this.rt.draw(this.fireball).render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example,
    width: 800,
    height: 600
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture > _wip] nine slice frame ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/tests/9slice');
        this.load.image('topLeft', 'topLeft.png');
        this.load.image('top', 'top.png');
        this.load.image('topRight', 'topRight.png');
        this.load.image('botLeft', 'botLeft.png');
        this.load.image('bot', 'bot.png');
        this.load.image('botRight', 'botRight.png');
        this.load.image('left', 'left.png');
        this.load.image('right', 'right.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(50, 50, 512, 256);

        rt.nineSlice({
            topLeft: 'topLeft',
            topBackground: 'top',
            topRight: 'topRight',
            botLeft: 'botLeft',
            botBackground: 'bot',
            botRight: 'botRight',
            left: 'left',
            right: 'right'
        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: 0x0567f9,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture > _wip] sparks ==========
class Example extends Phaser.Scene
{
    player;
    rnd;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('dude', 'assets/sprites/phaser-dude.png');
    }

    create ()
    {
        this.rt = this.make.renderTexture({ x: 0, y: 0, width: 800, height: 600 });

        this.player = this.add.sprite(256, 256, 'dude').setOrigin(0.5, 0.5);

        this.rnd = Math.random;
    }

    update ()
    {
        this.player.setPosition(this.input.x, this.input.y);

        this.draw();
    }

    draw ()
    {
        this.rt.clear().render();

        this.rt.alpha = this.rnd();
        this.rt.tint = (0xFFFFFF << this.rnd() * 8092);

        for (let i = 0; i < 5; i++)
        {
            const rot = Math.floor((this.rnd() * Math.PI * 2) + 1);
            const dist = 75 + Math.floor((this.rnd() * 50) + 1);
            const x = this.player.x + dist * Math.cos(rot);
            const y = this.player.y + dist * Math.sin(rot);

            this.rt.draw('dude', x, y).render();
        }
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example,
    width: 800,
    height: 600
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] atlas frame to render texture ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('megaset', 'assets/atlas/megaset-0.png', 'assets/atlas/megaset-0.json');
        this.load.image('uv', 'assets/pics/uv-grid-diag.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(400, 300, 800, 600);

        const atlasTexture = this.textures.get('megaset');

        const frames = atlasTexture.getFrameNames();

        for (let i = 0; i < frames.length; i++)
        {
            const x = Phaser.Math.Between(0, 800);
            const y = Phaser.Math.Between(0, 600);

            rt.stamp('megaset', frames[i], x, y);
        }
        rt.render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] batch draw frame ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('megaset', 'assets/atlas/megaset-0.png', 'assets/atlas/megaset-0.json');
    }

    create ()
    {
        const rt = this.add.renderTexture(400, 300, 800, 600);

        const atlasTexture = this.textures.get('megaset');

        const frames = atlasTexture.getFrameNames();

        for (let i = 0; i < frames.length; i++)
        {
            const x = Phaser.Math.Between(0, 800);
            const y = Phaser.Math.Between(0, 600);

            rt.stamp('megaset', frames[i], x, y);
        }

        rt.render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] batch draw sprite ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brush', 'assets/sprites/apple.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(400, 300, 800, 600);

        const brush = this.add.image(0, 0, 'brush');

        for (let i = 0; i < 512; i++)
        {
            const x = Phaser.Math.Between(0, 800);
            const y = Phaser.Math.Between(0, 600);

            rt.draw(brush, x, y);
        }

        rt.render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] blitter to render texture ==========
class Example extends Phaser.Scene
{
    blitter;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('duck', 'assets/sprites/darkwing_crazy.png');
    }

    create ()
    {
        this.blitter = this.add.blitter(0, 0, 'duck').setVisible(false);

        for (let i = 0; i < 512; i++)
        {
            const x = Phaser.Math.Between(0, 800);
            const y = Phaser.Math.Between(0, 600);

            this.blitter.create(x, y);
        }

        this.rt = this.add.renderTexture(400, 300, 800, 600);
    }

    update ()
    {
        const rt = this.rt;

        rt.camera.rotation -= 0.01;

        rt.clear()
        .draw(this.blitter, 0, 0)
        .render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] brute force ==========
class Example extends Phaser.Scene
{
    t;
    rnd;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.baseURL = 'https://cdn.rawgit.com/samid737/samid737.github.io/eca38c92/409/';
        this.load.crossOrigin = 'anonymous';
        this.load.spritesheet('matrix', '/assets/sprites/font.png', { frameWidth: 110, frameHeight: 125, endFrame: 23 });
    }

    create ()
    {
        this.rt = this.make.renderTexture({ x: 400, y: 300, width: 800, height: 600 });

        this.rnd = Math.random;
    }

    update ()
    {
        for (let i = 0; i < 20; i++)
        {
            this.draw();
        }

        this.t = this.time.now / 100000;

        this.cameras.main.shake(500, this.t / 100);
        this.cameras.main.setZoom(1 + this.t);
    }

    draw ()
    {
        const alpha = this.rnd();
        const tint = (0x00ffff * (this.rnd() * 0.1 + 0.8));
        const frame = ~~(this.rnd() * 22);

        this.rt.stamp('matrix', frame, this.rnd() * 800, this.rnd() * 600, { alpha, tint })
        .render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example,
    width: 800,
    height: 600
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] capture game object in world ==========
// Capture a game object in the world to a render texture.
class Example extends Phaser.Scene
{
    shinyball;
    container;

    preload()
    {
        this.load.image('bush1', 'assets/sets/objects/bush1.png');
        this.load.image('bush2', 'assets/sets/objects/bush2.png');
        this.load.image('bush3', 'assets/sets/objects/bush3.png');
        this.load.image('bush4', 'assets/sets/objects/bush4.png');
        this.load.image('tree1', 'assets/sets/objects/tree1.png');
        this.load.image('tree2', 'assets/sets/objects/tree2.png');

        this.load.image('shinyball', 'assets/sprites/shinyball.png');
    }

    create ()
    {
        const width = this.renderer.width;
        const height = this.renderer.height;

        this.shinyball = this.add.image(0, 0, 'shinyball');
        this.container = this.add.container(width / 2, height * 0.85, [ this.shinyball ]);

        for (let i = 0; i < 16; i++)
        {
            this.add.image(
                Phaser.Math.Between(0, width), height,
                'tree' + Phaser.Math.Between(1, 2)
            )
                .setOrigin(0.5, 1)
                .setScale(0.5 + Math.random());
        }

        for (let i = 0; i < 32; i++)
        {
            this.add.image(Phaser.Math.Between(0, width), height, 'bush' + Phaser.Math.Between(1, 4)).setOrigin(0.5, 1);
        }

        const rt = this.add.renderTexture(width / 2, 0, width, height);
        rt
            .clear()
            .capture(this.shinyball, { transform: 'world' })
            .preserve(true)
            .setRenderMode('all');

    }

    update (time, delta)
    {
        // Update the container.
        this.container.x = Math.sin(time / 1000) * 400 + this.renderer.width / 2;
        this.container.y = Math.cos(time / 987) * 50 + this.renderer.height * 0.85;
        this.container.rotation = Math.sin(time / 876) * 0.5;

        // Update the shinyball.
        this.shinyball.x = Math.sin(time / 123) * 32;
        this.shinyball.y = Math.cos(time / 99) * 32;
        this.shinyball.rotation += 0.01;
        this.shinyball.setScale(1 + Math.sin(time / 567) * 0.1);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    backgroundColor: '#2d2d2d',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] change frame ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('atlas', 'assets/atlas/megaset-1.png', 'assets/atlas/megaset-1.json');
    }

    create ()
    {
        const rt = this.make.renderTexture({ x: 0, y: 0, width: 800, height: 600 }).setOrigin(0, 0);

        const atari = this.add.image(200, 500, 'atlas', 'atari800').setInteractive();
        const mushroom = this.add.image(400, 100, 'atlas', 'mushroom2').setInteractive();
        const car = this.add.image(650, 500, 'atlas', 'supercars-parsec').setInteractive();

        let selected = atari;

        atari.on('pointerdown', function ()
        {
            selected = this;
        });

        mushroom.on('pointerdown', function ()
        {
            selected = this;
        });

        car.on('pointerdown', function ()
        {
            selected = this;
        });

        this.input.on('pointermove', pointer =>
        {
            rt.draw(selected, pointer.x, pointer.y)
            .render();
        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example,
    width: 800,
    height: 600
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] container to render texture ==========
class Example extends Phaser.Scene
{
    container;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('lemming', 'assets/sprites/lemming.png');
    }

    create ()
    {
        this.container = this.add.container(400, 300).setVisible(false);

        //  Add some sprites - positions are relative to the Container x/y
        const sprite0 = this.add.sprite(0, 0, 'lemming');
        const sprite1 = this.add.sprite(-100, -100, 'lemming');
        const sprite2 = this.add.sprite(100, -100, 'lemming');
        const sprite3 = this.add.sprite(100, 100, 'lemming');
        const sprite4 = this.add.sprite(-100, 100, 'lemming');

        this.container.add([ sprite0, sprite1, sprite2, sprite3, sprite4 ]);

        this.rt = this.add.renderTexture(400, 300, 800, 600);

        this.rt.draw(this.container).render();
    }

    update ()
    {
        this.rt.camera.rotation -= 0.01;

        this.rt.clear()
        .draw(this.container)
        .render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] destroy game with render texture ==========
class Example extends Phaser.Scene
{
    bubbles = [];
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('dude', 'assets/sprites/phaser-dude.png');
    }

    create ()
    {
        this.rt = this.add.renderTexture(40, 40, 80, 80);

        const circle = this.add.circle(0, 0, 40, 0x6666ff).setAlpha(0.5).setVisible(false);

        this.rt.draw(circle, 40, 40);
        this.rt.draw('dude', 40, 40);
        this.rt.render();

        this.rt.saveTexture('bubbleboy');

        for (let i = 0; i < 50; i++)
        {
            const b = this.add.image(Phaser.Math.Between(100, 700), Phaser.Math.Between(100, 500), 'bubbleboy');

            this.bubbles.push(b);
        }

        this.input.on('pointerup', () =>
        {
            game.destroy(true);
        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] destroy render texture ==========
class Example extends Phaser.Scene
{
    bubbles = [];
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bubble', 'assets/particles/bubble.png');
        this.load.image('dude', 'assets/sprites/phaser-dude.png');
    }

    create ()
    {
        this.rt = this.make.renderTexture({ width: 100, height: 100 }, false);

        this.rt.draw('bubble', 50, 50);
        this.rt.draw('dude', 50, 50);
        this.rt.render();

        const t = this.rt.saveTexture('bubbleboy');

        for (let i = 0; i < 100; i++)
        {
            const b = this.add.image(Phaser.Math.Between(100, 700), Phaser.Math.Between(100, 500), 'bubbleboy');

            this.bubbles.push(b);
        }

        this.input.on('pointerup', () =>
        {
            //  It is YOUR responsibility to remove or change the texture being used by
            //  any Game Objects that are using the Render Texture *before* you destroy it

            this.bubbles.forEach(image =>
            {
                image.destroy();
            });

            this.rt.destroy();

        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] draw game objects to render texture ==========
class Example extends Phaser.Scene
{
    iter = 0;
    blitter;
    tilesprite;
    quad;
    graphics;
    bitmaptext;
    particles;
    bunny;
    text;
    bob;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bunny', 'assets/sprites/bunny.png');
        this.load.image('pic', 'assets/pics/baal-loader.png');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
        this.load.image('image', 'assets/pics/sure-shot-by-made.png');
        this.load.image('mushroom', 'assets/sprites/mushroom2.png');
        this.load.image('atari', 'assets/sprites/atari130xe.png');
    }

    create ()
    {
        this.bunny = this.textures.getFrame('bunny');
        this.text = this.add.text(0, 0, 'phaser 3?').setVisible(false);
        this.bob = this.add.image(0, 0, 'bunny').setName('bob').setVisible(false);
        this.particles = this.add.particles(200, 300, 'flares', {
            frame: 'blue',
            lifespan: 2000,
            speed: { min: 400, max: 600 },
            angle: 330,
            gravityY: 300,
            scale: { start: 0.4, end: 0 },
            quantity: 2,
            blendMode: 'ADD'
        }).setVisible(false);
        this.bitmaptext = this.add.bitmapText(0, 0, 'desyrel', 'PHASER 3\nRender Texture').setVisible(false);

        this.graphics = this.add.graphics().setVisible(false);

        this.graphics.fillStyle(0xffff00, 1);

        this.graphics.slice(400, 300, 200, Phaser.Math.DegToRad(340), Phaser.Math.DegToRad(20), true);

        this.graphics.fillPath();

        this.tilesprite = this.add.tileSprite(400, 300, 250, 250, 'mushroom').setVisible(false);

        this.blitter = this.add.blitter(0, 0, 'atari').setVisible(false);

        this.blitter.create(0, 0);

        this.rt = this.add.renderTexture(400, 300, 800, 600);
    }

    update ()
    {
        this.rt.camera.rotation -= 0.01;

        this.rt.clear();

        this.rt
        .draw(this.graphics, 0, 0)
        .draw(this.bob, 200, 200)
        .draw(this.tilesprite, 200, 200)
        .draw(this.blitter, 0, 0)
        .draw(this.text, 100, 100)
        .draw(this.bob, 300, 300)
        .draw(this.bob, 400, 400)
        .draw(this.text, 300, 200)
        .draw(this.particles, 300, 0)
        .draw(this.bitmaptext, 200, 100);

        this.rt.render();

        this.tilesprite.tilePositionX = Math.cos(-this.iter) * 400;
        this.tilesprite.tilePositionY = Math.sin(-this.iter) * 400;

        this.iter += 0.01;
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] draw on texture ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brush', 'assets/sprites/brush3.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(64, 64, 128, 128).setInteractive().setDepth(1001);

        this.add.graphics().fillStyle(0x000000).lineStyle(1, 0xffffff).fillRect(0, 0, 128, 128).strokeRect(0, 0, 128, 128).setDepth(1000);

        this.add.text(136, 8, '<- draw in here\n   press SPACE to clear');

        const hsv = Phaser.Display.Color.HSVColorWheel();

        let i = 0;

        this.input.keyboard.on('keydown_SPACE', () =>
        {

            rt.clear().render();

        });

        rt.on('pointerdown', function (pointer)
        {

            this.draw('brush', pointer.x - 8, pointer.y - 8, 1, hsv[i].color).render();

        });

        rt.on('pointermove', function (pointer)
        {

            if (pointer.isDown)
            {
                this.draw('brush', pointer.x - 8, pointer.y - 8, 1, hsv[i].color).render();

                i = Phaser.Math.Wrap(i + 1, 0, 360);
            }

        });

        const tt = rt.saveTexture('doodle');

        const blocks = this.add.group({ key: 'doodle', repeat: 48, setScale: { x: 0.2, y: 0.1 } });

        Phaser.Actions.GridAlign(blocks.getChildren(), {
            width: 8,
            height: 6,
            cellWidth: 128,
            cellHeight: 128
        });

        blocks.children.forEach(function (child)
        {
            this.tweens.add({
                targets: child,
                scaleX: 1,
                scaleY: 1,
                ease: 'Sine.easeInOut',
                duration: 400,
                delay: i * 50,
                repeat: -1,
                yoyo: true
            });

            i++;

            if (i % 14 === 0)
            {
                i = 0;
            }

        }, this);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1024,
    height: 768,
    backgroundColor: '#2d2d88',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] dynamic bitmap text to render texture ==========
class Example extends Phaser.Scene
{
    bitmaptext;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
    }

    create ()
    {
        this.bitmaptext = this.add.dynamicBitmapText(0, 0, 'desyrel', 'PHASER 3\nRender Texture', 64);

        this.bitmaptext.setDisplayCallback(this.textCallback);

        this.bitmaptext.setVisible(false);

        this.rt = this.add.renderTexture(400, 300, 800, 600);
    }

    update ()
    {
        this.rt.camera.rotation -= 0.01;

        this.rt.clear();

        this.rt.draw(this.bitmaptext, 300, 400);

        this.rt.render();
    }

    textCallback (data)
    {
        data.x = Phaser.Math.Between(data.x - 2, data.x + 2);
        data.y = Phaser.Math.Between(data.y - 4, data.y + 4);

        return data;
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] dynamic tilemap to render texture ==========
class Example extends Phaser.Scene
{
    layer;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('tiles', 'assets/tilemaps/tiles/tmw_desert_spacing.png');
        this.load.tilemapTiledJSON('map', 'assets/tilemaps/maps/desert.json');
    }

    create ()
    {
        const map = this.make.tilemap({ key: 'map' });

        const tiles = map.addTilesetImage('Desert', 'tiles');

        this.layer = map.createLayer('Ground', tiles, 0, 0).setVisible(false);

        this.rt = this.add.renderTexture(400, 300, 800, 600);
    }

    update ()
    {
        this.rt.camera.rotation -= 0.01;

        this.rt.clear();

        this.rt.draw(this.layer);

        this.rt.render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] erase part of render texture canvas ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brush', 'assets/particles/sparkle1.png');
        this.load.image('tiles', 'assets/textures/grass.png');
        this.load.image('bg', 'assets/pics/turkey-1985086.jpg');
    }

    create ()
    {
        this.add.image(0, 0, 'bg').setOrigin(0);

        const rt = this.add.renderTexture(400, 300, 800, 600);

        for (let y = 0; y < 2; y++)
        {
            for (let x = 0; x < 2; x++)
            {
                rt.draw('tiles', x * 512 + 256, y * 512 + 256);
            }
        }

        rt.render();

        const brush = this.make.image({ key: 'brush' }, false).setScale(1);

        this.input.on('pointermove', pointer =>
        {

            if (pointer.isDown)
            {
                rt.erase(brush, pointer.x - 16, pointer.y - 16).render();
            }

        }, this);

        this.input.on('pointerdown', pointer =>
        {

            rt.erase(brush, pointer.x - 16, pointer.y - 16).render();

        }, this);
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] erase part of render texture ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brush', 'assets/particles/sparkle1.png');
        this.load.image('tiles', 'assets/textures/grass.png');
        this.load.image('bg', 'assets/pics/turkey-1985086.jpg');
    }

    create ()
    {
        this.add.image(0, 0, 'bg').setOrigin(0);

        const rt = this.add.renderTexture(400, 300, 800, 600);

        for (let y = 0; y < 2; y++)
        {
            for (let x = 0; x < 2; x++)
            {
                rt.draw('tiles', x * 512 + 256, y * 512 + 256);
            }
        }

        rt.render();

        const brush = this.make.image({ key: 'brush' }, false).setScale(0.5);

        this.input.on('pointermove', pointer =>
        {
            if (pointer.isDown)
            {
                rt.erase(brush, pointer.x - 16, pointer.y - 16).render();
            }

        });

        this.input.on('pointerdown', pointer =>
        {
            rt.erase(brush, pointer.x - 16, pointer.y - 16).render();
        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] frame fill ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('beer', 'assets/sprites/beer.png');
        this.load.image('crate', 'assets/sprites/crate.png');
        this.load.image('raster', 'assets/demoscene/large-raster32.png');
    }

    create ()
    {
        const rt1 = this.add.renderTexture(0, 0, 400, 600).setOrigin(0, 0);
        const rt2 = this.add.renderTexture(400, 0, 400, 600).setOrigin(0, 0);

        rt1.repeat('crate', null, 0, 0).render();
        rt2.repeat('raster', null, 0, 0).render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] graphics to render texture ==========
class Example extends Phaser.Scene
{
    graphics;
    rt;

    create ()
    {
        this.graphics = this.add.graphics();
        this.graphics.setVisible(false);

        this.drawStar(this.graphics, 200, 200, 5, 200, 100, 0xffff00);

        this.rt = this.add.renderTexture(400, 300, 400, 400).setOrigin(0.5);
    }

    update ()
    {
        this.rt.camera.rotation -= 0.01;

        this.rt.clear();

        this.rt.draw(this.graphics);

        this.rt.render();
    }

    drawStar (graphics, cx, cy, spikes, outerRadius, innerRadius, color)
    {
        let rot = Math.PI / 2 * 3;
        let x = cx;
        let y = cy;
        const step = Math.PI / spikes;

        graphics.fillStyle(color, 1.0);
        graphics.beginPath();
        graphics.moveTo(cx, cy - outerRadius);

        for (let i = 0; i < spikes; i++)
        {
            x = cx + Math.cos(rot) * outerRadius;
            y = cy + Math.sin(rot) * outerRadius;
            graphics.lineTo(x, y);
            rot += step;

            x = cx + Math.cos(rot) * innerRadius;
            y = cy + Math.sin(rot) * innerRadius;
            graphics.lineTo(x, y);
            rot += step;
        }

        graphics.lineTo(cx, cy - outerRadius);
        graphics.closePath();
        graphics.fillPath();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] group to render texture ==========
class Example extends Phaser.Scene
{
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('invader1', 'assets/tests/invaders/invader1.png', { frameWidth: 32, frameHeight: 32 });
        this.load.spritesheet('invader2', 'assets/tests/invaders/invader2.png', { frameWidth: 44, frameHeight: 32 });
        this.load.spritesheet('invader3', 'assets/tests/invaders/invader3.png', { frameWidth: 48, frameHeight: 32 });
    }

    create ()
    {
        const invader1 = this.add.group({ key: 'invader1', frame: 0, repeat: 13, setXY: { x: 32, y: 100, stepX: 40 } });

        const invader2 = this.add.group([
            { key: 'invader2', frame: 0, repeat: 10, setXY: { x: 32, y: 148, stepX: 52 } },
            { key: 'invader2', frame: 0, repeat: 10, setXY: { x: 32, y: 148 + 48, stepX: 52 } }
        ]);

        const invader3 = this.add.group([
            { key: 'invader3', frame: 0, repeat: 9, setXY: { x: 32, y: 148 + 96, stepX: 58 } },
            { key: 'invader3', frame: 0, repeat: 9, setXY: { x: 32, y: 148 + 96 + 48, stepX: 58 } }
        ]);

        Phaser.Actions.IncX(invader1.getChildren(), 100);
        Phaser.Actions.IncX(invader2.getChildren(), 100);
        Phaser.Actions.IncX(invader3.getChildren(), 100);

        Phaser.Actions.SetTint(invader1.getChildren(), 0xff0000);
        Phaser.Actions.SetTint(invader2.getChildren(), 0x00ff00);
        Phaser.Actions.SetTint(invader3.getChildren(), 0x00ffff);

        this.rt = this.add.renderTexture(400, 300, 800, 600);

        this.rt.draw(invader1);
        this.rt.draw(invader2);
        this.rt.draw(invader3);

        this.rt.render();

        //  Now we're drawn them to the Render Texture, we can hide them:

        invader1.toggleVisible();
        invader2.toggleVisible();
        invader3.toggleVisible();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] paint interpolated shadow ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brush', 'assets/sprites/brush2.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(400, 300, 800, 600);

        const brush = this.textures.getFrame('brush');

        const hsv = Phaser.Display.Color.HSVColorWheel();
        let i = 0;

        this.input.on('pointermove', pointer =>
        {

            if (pointer.isDown)
            {
                const points = pointer.getInterpolatedPosition(30);
                let first = false;
                let color;

                points.forEach(p =>
                {

                    if (!first)
                    {
                        color = 0x000000;
                        first = true;
                    }
                    else
                    {
                        color = hsv[i].color;
                    }

                    rt.draw(brush, p.x - 16, p.y - 16, 1, color);

                });

                rt.render();

                i++;

                if (i === 360)
                {
                    i = 0;
                }
            }

        }, this);

        this.input.on('pointerdown', pointer =>
        {

            rt.draw(brush, pointer.x - 16, pointer.y - 16, 1, hsv[i].color).render();

            i++;

            if (i === 360)
            {
                i = 0;
            }

        }, this);

    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#cc9999',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] paint interpolated ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brush', 'assets/sprites/brush2.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(400, 300, 800, 600);

        const brush = this.textures.getFrame('brush');

        const hsv = Phaser.Display.Color.HSVColorWheel();
        let i = 0;

        this.input.on('pointermove', pointer =>
        {

            if (pointer.isDown)
            {
                const points = pointer.getInterpolatedPosition(30);

                points.forEach(p =>
                {

                    rt.draw(brush, p.x - 16, p.y - 16, 1, hsv[i].color);

                });

                rt.render();

                i++;

                if (i === 360)
                {
                    i = 0;
                }
            }

        }, this);

        this.input.on('pointerdown', pointer =>
        {

            rt.draw(brush, pointer.x - 16, pointer.y - 16, 1, hsv[i].color);

            rt.render();

            i++;

            if (i === 360)
            {
                i = 0;
            }

        }, this);

    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] paint tinted ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brush', 'assets/sprites/brush1.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(400, 300, 800, 600);

        const brush = this.textures.getFrame('brush');
        const hsv = Phaser.Display.Color.HSVColorWheel();
        let i = 0;

        this.input.on('pointermove', pointer =>
        {

            if (pointer.isDown)
            {
                rt.draw(brush, pointer.x - 32, pointer.y - 32, 1, hsv[i].color).render();

                i++;

                if (i === 360)
                {
                    i = 0;
                }
            }

        }, this);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] paint ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brush', 'assets/sprites/brush1.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(400, 300, 800, 600);

        this.input.on('pointermove', pointer =>
        {

            if (pointer.isDown)
            {
                rt.draw('brush', pointer.x - 32, pointer.y - 32).render();
            }

        }, this);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] particle emitter to render texture ==========
class Example extends Phaser.Scene
{
    particles;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        this.particles = this.add.particles(0, 0, 'flares', {
            frame: 'blue',
            x: 400,
            y: 300,
            lifespan: 2000,
            speed: { min: 400, max: 600 },
            angle: 0,
            gravityY: 300,
            scale: { start: 0.4, end: 0 },
            quantity: 2,
            blendMode: 'ADD'
        });

        this.particles.setVisible(false);

        this.rt = this.add.renderTexture(400, 300, 800, 600);
    }

    update ()
    {
        this.rt.camera.rotation -= 0.01;

        this.rt.clear();

        this.rt.draw(this.particles, 0, 0);

        this.rt.render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] pixel art test ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('mushroom', 'assets/sprites/mushroom16x16.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(0, 0, 800, 600).setOrigin(0);

        const mushroom = this.add.image(200, 300, 'mushroom').setScale(16);

        rt.draw(mushroom, 400, 0).render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] render scene to texture ==========
// Render a scene to a DynamicTexture.
class Example extends Phaser.Scene
{
    displayTexture;
    container;

    preload()
    {
        this.load.image('monitor', 'assets/pics/monitor.png');
    }

    create ()
    {
        const sceneRenderTexture = this.add.renderTexture(640, 360, 1280, 720);

        // Texture to copy the scene render, preventing feedback loops.
        const displayTexture = this.add.renderTexture(0, 0, 1280, 720)
            .setScale(0.7)
            .setTint(0xf0f8ff);
        this.displayTexture = displayTexture;

        const monitor = this.add.image(0, 0, 'monitor');

        const container = this.add.container(
            640, 360,
            [ displayTexture, monitor ]
        );
        this.container = container;

        sceneRenderTexture
            .draw(container)
            .preserve(true)
            .setRenderMode('redraw')
            .saveTexture('sceneTexture');

        displayTexture
            .draw('sceneTexture', sceneRenderTexture.x, sceneRenderTexture.y)
            .preserve(true)
            .setRenderMode('all');
    }

    update (time, delta)
    {
        this.displayTexture
            .setRotation(Math.sin(time / 1000) * 0.1)
            .setPosition(Math.sin(time / 1111) * 10, Math.cos(time / 987) * 10)
            .setScale(0.7 + Math.sin(time / 1234) * 0.1);

        this.container
            .setRotation(Math.sin(time / 1010) * 0.1);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    backgroundColor: '#2d2d2d',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] render texture as a mask ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brush', 'assets/sprites/brush1.png');
        this.load.image('pic', 'assets/pics/brilliance-jim-sachs.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(400, 300, 800, 600);

        const pic = this.add.image(400, 300, 'pic');

        pic.enableFilters().filters.external.addMask(rt);

        this.input.on('pointermove', pointer =>
        {
            if (pointer.isDown)
            {
                rt.draw('brush', pointer.x, pointer.y).render();
            }

        }, this);

        this.input.keyboard.on('keydown-SPACE', event =>
        {
            // this.game.scale.resize(800, 600);
            rt.resize(800, 600);
        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] render texture as better camera ==========
class Example extends Phaser.Scene
{
    image;
    screen1;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('einstein', 'assets/pics/ra-einstein.png');
    }

    create ()
    {
        this.image = this.add.image(400, 300, 'einstein');

        // Create render textures to capture key elements of the scene.
        this.screen1 = this.add.renderTexture(100, 150, 200, 300);
        this.screen2 = this.add.renderTexture(300, 450, 200, 300);
        this.screen3 = this.add.renderTexture(500, 150, 200, 300);
        this.screen4 = this.add.renderTexture(700, 450, 200, 300);

        // Change the view of the render texture cameras.
        // This is half the resolution of the target image.
        this.screen1.camera.setScroll(320, 257);
        this.screen2.camera.setScroll(320, 257);
        this.screen3.camera.setScroll(320, 257);
        this.screen4.camera.setScroll(320, 257);

        // Do things that regular cameras can't do.
        this.screen1.setTint(0xff7f00);
        this.screen2.setRotation(0.1);
        this.screen4.enableFilters();
        const blur = this.screen4.filters.internal.addBlur();
        blur.setPaddingOverride(null);
    }

    update ()
    {
        this.image.rotation += 0.01;

        this.screen3.camera.rotation -= 0.005;

        this.screen1.draw(this.image).render();
        this.screen2.draw(this.image).render();
        this.screen3.draw(this.image).render();
        this.screen4.draw(this.image).render();
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] render texture larger than camera ==========
class Example extends Phaser.Scene
{
    controls;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('ayu', 'assets/pics/ayu.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(700, 600, 1400, 1200);

        rt.fill(0x2d2d2d);

        for (let y = 0; y < 4; y++)
        {
            for (let x = 0; x < 4; x++)
            {
                rt.draw('ayu', x * 404, y * 371);
            }
        }

        rt.render();

        const cursors = this.input.keyboard.createCursorKeys();

        const controlConfig = {
            camera: this.cameras.main,
            left: cursors.left,
            right: cursors.right,
            up: cursors.up,
            down: cursors.down,
            acceleration: 0.06,
            drag: 0.0005,
            maxSpeed: 1.0
        };

        this.controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);

        this.add.text(10, 10, 'Cursors to move', { font: '16px Courier', fill: '#ffffff' }).setScrollFactor(0);
    }

    update (time, delta)
    {
        this.controls.update(delta);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] render texture to render texture ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bunny', 'assets/sprites/bunny.png');
    }

    create ()
    {
        const rt1 = this.add.renderTexture(0, 0, 400, 600).setOrigin(0, 0);

        for (let i = 0; i < 16; i++)
        {
            const x = Phaser.Math.Between(-200, 400);
            const y = Phaser.Math.Between(-100, 600);

            rt1.draw('bunny', x, y);
        }

        rt1.render();

        const rt2 = this.add.renderTexture(400, 0, 400, 600).setOrigin(0, 0);

        rt2.draw(rt1, 0, 0).render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] resize render texture ==========
class Example extends Phaser.Scene
{
    bubbles = [];
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bubble', 'assets/particles/bubble.png');
        this.load.image('dude', 'assets/sprites/phaser-dude.png');
    }

    create ()
    {
        this.rt = this.make.renderTexture({ width: 100, height: 100 }, false);

        this.rt.draw('bubble', 32, 32);
        this.rt.draw('dude', 34, 34);

        const t = this.rt.saveTexture('bubbleboy');

        for (let i = 0; i < 100; i++)
        {
            const b = this.add.image(Phaser.Math.Between(100, 700), Phaser.Math.Between(100, 500), 'bubbleboy');

            this.bubbles.push(b);
        }

        this.input.on('pointerup', () =>
        {

            this.rt.setSize(50, 50);

            this.rt.draw('bubble', 32, 32);
            this.rt.draw('dude', 34, 34);

            this.rt.render();

        }, this);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] resize rendertexture ==========
class Example extends Phaser.Scene
{
    blitter;
    tilesprite;
    quad;
    graphics;
    bitmaptext;
    particles;
    bunny;
    text;
    bob;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bunny', 'assets/sprites/bunny.png');
        this.load.image('pic', 'assets/pics/baal-loader.png');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
        this.load.image('image', 'assets/pics/sure-shot-by-made.png');
        this.load.image('mushroom', 'assets/sprites/mushroom2.png');
        this.load.image('atari', 'assets/sprites/atari130xe.png');
    }

    create ()
    {
        this.bunny = this.textures.getFrame('bunny');
        this.text = this.add.text(0, 0, 'phaser 3?').setVisible(false);
        this.bob = this.add.image(0, 0, 'bunny').setName('bob').setVisible(false);

        this.particles = this.add.particles(200, 300, 'flares', {
            frame: 'blue',
            lifespan: 2000,
            speed: { min: 400, max: 600 },
            angle: 330,
            gravityY: 300,
            scale: { start: 0.4, end: 0 },
            quantity: 2,
            blendMode: 'ADD',
            advance: 1000
        }).setVisible(false);

        this.bitmaptext = this.add.bitmapText(0, 0, 'desyrel', 'PHASER 3\nRender Texture').setVisible(false);

        this.graphics = this.add.graphics().setVisible(false);

        this.graphics.fillStyle(0xffff00, 1);

        this.graphics.slice(400, 300, 200, Phaser.Math.DegToRad(340), Phaser.Math.DegToRad(20), true);

        this.graphics.fillPath();

        this.tilesprite = this.add.tileSprite(400, 300, 250, 250, 'mushroom').setVisible(false);

        this.blitter = this.add.blitter(0, 0, 'atari').setVisible(false);

        this.blitter.create(0, 0);

        this.rt = this.add.renderTexture(400, 300, 800, 600);

        this.rt.draw(this.graphics, 0, 0);
        this.rt.draw(this.bob, 200, 200);
        this.rt.draw(this.tilesprite, 200, 200);
        this.rt.draw(this.blitter, 0, 0);
        this.rt.draw(this.text, 100, 100);
        this.rt.draw(this.bob, 300, 300);
        this.rt.draw(this.bob, 400, 400);
        this.rt.draw(this.text, 300, 200);
        this.rt.draw(this.particles, 300, 100);
        this.rt.draw(this.bitmaptext, 200, 100);

        this.rt.render();

        this.input.on('pointerdown', () =>
        {
            this.rt.resize(400, 300);

            this.rt.draw(this.graphics, 0, 0);
            this.rt.draw(this.bob, 200, 200);
            this.rt.draw(this.tilesprite, 200, 200);
            this.rt.draw(this.blitter, 0, 0);
            this.rt.draw(this.text, 100, 100);
            this.rt.draw(this.bob, 300, 300);
            this.rt.draw(this.bob, 400, 400);
            this.rt.draw(this.text, 300, 200);
            this.rt.draw(this.particles, 300, 100);
            this.rt.draw(this.bitmaptext, 200, 100);

            this.rt.render();

        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] save texture ==========
class Example extends Phaser.Scene
{
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bubble', 'assets/particles/bubble.png');
        this.load.image('dude', 'assets/sprites/phaser-dude.png');
    }

    create ()
    {
        this.rt = this.make.renderTexture({ width: 100, height: 100 }, false);

        this.rt.draw('bubble', 50, 50);
        this.rt.draw('dude', 50, 50);
        this.rt.render();

        const t = this.rt.saveTexture('bubbleboy');

        for (let i = 0; i < 100; i++)
        {
            this.add.image(Phaser.Math.Between(100, 700), Phaser.Math.Between(100, 500), 'bubbleboy');
        }
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] scene to render texture with crop ==========
class GameScene extends Phaser.Scene
{
    constructor ()
    {
        super({ key: 'gameScene', active: true });

        this.player = null;
        this.cursors = null;
        this.score = 0;
        this.scoreText = null;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('sky', 'src/games/firstgame/assets/sky.png');
        this.load.image('ground', 'src/games/firstgame/assets/platform.png');
        this.load.image('star', 'src/games/firstgame/assets/star.png');
        this.load.image('bomb', 'src/games/firstgame/assets/bomb.png');
        this.load.spritesheet('dude', 'src/games/firstgame/assets/dude.png', { frameWidth: 32, frameHeight: 48 });
    }

    create ()
    {
        this.add.image(400, 300, 'sky');

        const platforms = this.physics.add.staticGroup();

        platforms.create(400, 568, 'ground').setScale(2).refreshBody();

        platforms.create(600, 400, 'ground');
        platforms.create(50, 250, 'ground');
        platforms.create(750, 220, 'ground');

        const player = this.physics.add.sprite(100, 450, 'dude');

        player.setBounce(0.2);
        player.setCollideWorldBounds(true);

        this.anims.create({
            key: 'left',
            frames: this.anims.generateFrameNumbers('dude', { start: 0, end: 3 }),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: 'turn',
            frames: [ { key: 'dude', frame: 4 } ],
            frameRate: 20
        });

        this.anims.create({
            key: 'right',
            frames: this.anims.generateFrameNumbers('dude', { start: 5, end: 8 }),
            frameRate: 10,
            repeat: -1
        });

        this.cursors = this.input.keyboard.createCursorKeys();

        const stars = this.physics.add.group({
            key: 'star',
            repeat: 11,
            setXY: { x: 12, y: 0, stepX: 70 }
        });

        stars.children.forEach(child =>
        {

            child.setBounceY(Phaser.Math.FloatBetween(0.4, 0.8));

        });

        this.scoreText = this.add.text(16, 16, 'score: 0', { fontSize: '32px', fill: '#000' });

        this.physics.add.collider(player, platforms);
        this.physics.add.collider(stars, platforms);

        this.physics.add.overlap(player, stars, this.collectStar, null, this);

        this.player = player;

        //  Start the RT Scene
        this.scene.launch('renderScene');
    }

    update ()
    {
        const cursors = this.cursors;
        const player = this.player;

        if (cursors.left.isDown)
        {
            player.setVelocityX(-160);

            player.anims.play('left', true);
        }
        else if (cursors.right.isDown)
        {
            player.setVelocityX(160);

            player.anims.play('right', true);
        }
        else
        {
            player.setVelocityX(0);

            player.anims.play('turn');
        }

        if (cursors.up.isDown && player.body.touching.down)
        {
            player.setVelocityY(-330);
        }
    }

    collectStar (player, star)
    {
        star.disableBody(true, true);

        this.score += 10;
        this.scoreText.setText(`Score: ${this.score}`);
    }
}

class RenderScene extends Phaser.Scene
{
    constructor ()
    {
        super({ key: 'renderScene', active: false });

        this.rt;
        this.graphics;
        this.offset;
    }

    create ()
    {
        //  Hide the Game Scene so it doesn't render (as we don't need it rendering twice)
        this.scene.setVisible(false, 'gameScene');

        this.rt = this.add.renderTexture(400, 300, 800, 600);

        //  Tint the whole render texture
        this.rt.setTint(0xff00ff, 0xffff00, 0x0000ff, 0xff0000);

        this.graphics = this.add.graphics();

        const cropWidth = 290;
        const cropHeight = 120;

        this.rt.setCrop(200, 200, cropWidth, cropHeight);

        this.offset = this.rt.getTopLeft();

        this.input.on('pointermove', function (pointer)
        {

            this.rt.setCrop(
                (pointer.x - this.offset.x) - cropWidth / 2,
                (pointer.y - this.offset.y) - cropHeight / 2,
                cropWidth,
                cropHeight
            );

        }, this);
    }

    update (time, delta)
    {
        const gameScene = this.scene.get('gameScene');

        this.rt.clear();

        this.rt.draw(gameScene.children, 0, 0);

        this.rt.render();

        const rt = this.rt;
        const offset = this.offset;

        this.graphics.clear();
        this.graphics.lineStyle(1, 0x00ff00);
        this.graphics.strokeRect(offset.x + rt._crop.x, offset.y + rt._crop.y, rt._crop.width, rt._crop.height);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 300 },
            debug: false
        }
    },
    scene: [ GameScene, RenderScene ]
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] scene to render texture ==========
class GameScene extends Phaser.Scene
{
    constructor ()
    {
        super({ key: 'gameScene', active: true });

        this.player = null;
        this.cursors = null;
        this.score = 0;
        this.scoreText = null;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('sky', 'src/games/firstgame/assets/sky.png');
        this.load.image('ground', 'src/games/firstgame/assets/platform.png');
        this.load.image('star', 'src/games/firstgame/assets/star.png');
        this.load.image('bomb', 'src/games/firstgame/assets/bomb.png');
        this.load.spritesheet('dude', 'src/games/firstgame/assets/dude.png', { frameWidth: 32, frameHeight: 48 });
    }

    create ()
    {
        this.add.image(400, 300, 'sky');

        const platforms = this.physics.add.staticGroup();

        platforms.create(400, 568, 'ground').setScale(2).refreshBody();

        platforms.create(600, 400, 'ground');
        platforms.create(50, 250, 'ground');
        platforms.create(750, 220, 'ground');

        const player = this.physics.add.sprite(100, 450, 'dude');

        player.setBounce(0.2);
        player.setCollideWorldBounds(true);

        this.anims.create({
            key: 'left',
            frames: this.anims.generateFrameNumbers('dude', { start: 0, end: 3 }),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: 'turn',
            frames: [ { key: 'dude', frame: 4 } ],
            frameRate: 20
        });

        this.anims.create({
            key: 'right',
            frames: this.anims.generateFrameNumbers('dude', { start: 5, end: 8 }),
            frameRate: 10,
            repeat: -1
        });

        this.cursors = this.input.keyboard.createCursorKeys();

        const stars = this.physics.add.group({
            key: 'star',
            repeat: 11,
            setXY: { x: 12, y: 0, stepX: 70 }
        });

        stars.children.forEach(child =>
        {

            child.setBounceY(Phaser.Math.FloatBetween(0.4, 0.8));

        });

        this.scoreText = this.add.text(16, 16, 'score: 0', { fontSize: '32px', fill: '#000' });

        this.physics.add.collider(player, platforms);
        this.physics.add.collider(stars, platforms);

        this.physics.add.overlap(player, stars, this.collectStar, null, this);

        this.player = player;

        //  Start the RT Scene
        this.scene.launch('renderScene');
    }

    update ()
    {
        const cursors = this.cursors;
        const player = this.player;

        if (cursors.left.isDown)
        {
            player.setVelocityX(-160);

            player.anims.play('left', true);
        }
        else if (cursors.right.isDown)
        {
            player.setVelocityX(160);

            player.anims.play('right', true);
        }
        else
        {
            player.setVelocityX(0);

            player.anims.play('turn');
        }

        if (cursors.up.isDown && player.body.touching.down)
        {
            player.setVelocityY(-330);
        }
    }

    collectStar (player, star)
    {
        star.disableBody(true, true);

        this.score += 10;
        this.scoreText.setText(`Score: ${this.score}`);
    }
}

class RenderScene extends Phaser.Scene
{
    constructor ()
    {
        super({ key: 'renderScene', active: false });

        this.rt;
    }

    create ()
    {
        //  Hide the Game Scene so it doesn't render (as we don't need it rendering twice)
        this.scene.setVisible(false, 'gameScene');

        this.rt = this.add.renderTexture(400, 300, 800, 600);

        //  Tint the whole render texture
        this.rt.setTint(0xff00ff, 0xffff00, 0x0000ff, 0xff0000);
    }

    update (time, delta)
    {
        const gameScene = this.scene.get('gameScene');

        this.rt.clear();

        this.rt.draw(gameScene.children, 0, 0);

        this.rt.render();
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 300 },
            debug: false
        }
    },
    scene: [ GameScene, RenderScene ]
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] scratch ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('logo', 'assets/sprites/phaser1.png');
        this.load.image('bunny', 'assets/sprites/bunny.png');
        this.load.image('bg', 'assets/pics/platformer-backdrop.png');
        this.load.image('checker', 'assets/pics/checker.png');
    }

    create ()
    {
        const bg = this.add.sprite(400, 300, 'bg').setOrigin(0.5).setScale(2.5);

        const logo = this.make.sprite({key:'logo', add: false}).setScale(0.2);
        const rt = this.make.renderTexture({x: 0, y: 0, width: 800, height: 600, add: false}).setOrigin(0.0);

        const bunny1 = this.add.sprite(400, 300, 'bunny').setTint(0x000000);
        const checker = this.add.sprite(400, 300, 'checker');
        const bunny0 = this.add.sprite(400, 300, 'bunny')

        const bunnyMask = bunny0.enableFilters().filters.external.addMask(rt);
        bunnyMask.invertAlpha = true;
        checker.enableFilters().filters.external.addMask(bunny1);

        this.input.on('pointermove', function (event) {
            if (event.isDown)
            {
                rt.draw(logo, event.x, event.y).render();
            }
        }, this);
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


// ========== [game objects > render texture] shape to render texture ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const rt = this.add.renderTexture(400, 300, 800, 600);

        const circle = this.add.circle(0, 0, 120, 0x6666ff).setVisible(false);
        const rect = this.add.rectangle(0, 0, 300, 64, 0xff0000).setVisible(false);

        rt.draw(circle, 300, 300);
        rt.draw(rect, 500, 300);
        rt.render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] sprite to render texture ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bubble', 'assets/particles/bubble.png');
        this.load.image('dude', 'assets/sprites/phaser-dude.png');
    }

    create ()
    {
        const bubble = this.add.image(0, 0, 'bubble');
        const dude = this.add.image(0, 0, 'dude');

        const rt = this.add.renderTexture(400, 300, 64, 64);

        rt.draw(bubble, 32, 32);
        rt.draw(dude, 32, 32);
        rt.render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] static bitmap text to render texture ==========
class Example extends Phaser.Scene
{
    bitmaptext;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
    }

    create ()
    {
        this.bitmaptext = this.add.bitmapText(0, 0, 'desyrel', 'PHASER 3\nRender Texture', 64);

        this.bitmaptext.setVisible(false);

        this.rt = this.add.renderTexture(400, 300, 800, 600);
    }

    update ()
    {
        this.rt.camera.rotation -= 0.01;

        this.rt.clear();

        this.rt.draw(this.bitmaptext, 300, 400);

        this.rt.render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] static tilemap to render texture ==========
class Example extends Phaser.Scene
{
    layer;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('mario-tiles', 'assets/tilemaps/tiles/super-mario.png');
    }

    create ()
    {
        //  Load a map from a 2D array of tile indices
        const level = [
            [ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0 ],
            [ 0, 1, 2, 3, 0, 0, 0, 1, 2, 3, 0 ],
            [ 0, 5, 6, 7, 0, 0, 0, 5, 6, 7, 0 ],
            [ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0 ],
            [ 0, 0, 0, 14, 13, 14, 0, 0, 0, 0, 0 ],
            [ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0 ],
            [ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0 ],
            [ 0, 0, 14, 14, 14, 14, 14, 0, 0, 0, 15 ],
            [ 0, 0, 0, 0, 0, 0, 0, 0, 0, 15, 15 ],
            [ 35, 36, 37, 0, 0, 0, 0, 0, 15, 15, 15 ],
            [ 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39 ]
        ];

        //  When loading from an array, make sure to specify the tileWidth and tileHeight
        const map = this.make.tilemap({ data: level, tileWidth: 16, tileHeight: 16 });

        const tiles = map.addTilesetImage('mario-tiles');

        this.layer = map.createLayer(0, tiles, 0, 0).setVisible(false);

        this.rt = this.add.renderTexture(400, 300, 800, 600);
    }

    update ()
    {
        this.rt.camera.rotation -= 0.01;

        this.rt.clear();

        this.rt.draw(this.layer, 0, 0);
        this.rt.draw(this.layer, 200, 0);
        this.rt.draw(this.layer, 400, 0);
        this.rt.draw(this.layer, 0, 200);
        this.rt.draw(this.layer, 200, 200);
        this.rt.draw(this.layer, 400, 200);

        this.rt.render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] text to render texture ==========
class Example extends Phaser.Scene
{
    text;
    rt;

    create ()
    {
        this.text = this.add.text(0, 0, 'Hello from a\nRender Texture').setFontSize(48);

        this.text.setVisible(false);

        this.rt = this.add.renderTexture(400, 300, 800, 600);
    }

    update ()
    {
        this.rt.camera.rotation -= 0.01;

        this.rt.clear();

        this.rt.draw(this.text, 400, 300);

        this.rt.render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] texture key to render texture ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bubble', 'assets/particles/bubble.png');
        this.load.image('dude', 'assets/sprites/phaser-dude.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(400, 300, 64, 64);

        rt.draw('bubble', 32, 32);
        rt.draw('dude', 32, 32);
        rt.render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] trail ==========
class Example extends Phaser.Scene
{
    rt;
    trail;
    player;
    tween;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bubble', 'assets/particles/bubble.png');
    }

    create ()
    {
        this.rt = this.add.renderTexture(0, 0, 800, 600).setOrigin(0, 0);

        this.trail = this.add.image(400, 300, 'bubble').setVisible(false);

        this.player = this.add.image(400, 300, 'bubble');

        this.tween = this.tweens.add({
            targets: this.trail,
            x: this.player.x,
            y: this.player.y,
            ease: 'Sine.easeInOut',
            duration: 50000,
            repeat: -1
        });
    }

    update ()
    {
        this.player.x = this.input.x;
        this.player.y = this.input.y;

        const dist = Phaser.Math.Distance.Between(this.trail.x, this.trail.y, this.player.x, this.player.y);

        this.tween.timeScale = dist / 100;

        this.tween.updateTo('x', this.player.x, true);
        this.tween.updateTo('y', this.player.y, true);

        this.trail.setAlpha(100 / (dist + 0.001));
        this.trail.setTint(dist | 0xff0000);

        this.rt.draw(this.trail).render();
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


// ========== [game objects > render texture] trail2 ==========
class Example extends Phaser.Scene
{
    rt;
    player;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('dude', 'assets/sprites/phaser-dude.png');
    }

    create ()
    {
        this.rt = this.add.renderTexture(0, 0, 800, 600).setOrigin(0, 0);

        this.player = this.add.image(256, 256, 'dude');
        this.player.setOrigin(0.5, 0.5);
    }

    update ()
    {
        this.player.setPosition(this.input.x, this.input.y);

        this.rt.draw(this.player).render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example,
    width: 800,
    height: 600
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture] transform draw ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bunny', 'assets/sprites/bunny.png');
    }

    create ()
    {
        //  Create a Render Texture at 0x0 which is 800x600 in size
        const rt = this.add.renderTexture(400, 300, 800, 600);

        rt.camera.setAngle(20);
        rt.camera.setZoom(2);
        rt.camera.setPosition(450, 350);

        rt.stamp('bunny', null, 0, 0, { originX: 0, originY: 0 }).render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture > _wip] explosion ==========
class Example extends Phaser.Scene
{
    nukeFX;
    blast;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('fire', 'assets/particles/muzzleflash3.png');
        this.load.image('smoke', 'assets/particles/smoke-puff.png');
    }

    create ()
    {
        this.rt = this.make.renderTexture({ x: 0, y: 0, width: 800, height: 600 });

        this.blast = this.add.follower(null, 50, 350, 'smoke');

        const curve = new Phaser.Curves.Spline([ 200, 500, 600, 500, 625, 475, 200, 500, 400, 500, 400, 250 ]);

        this.blast.setPath(curve);

        this.nukeFX = this.tweens.add({
            targets: this.blast,
            scaleX: 8,
            scaleY: 8,
            alpha: 0,
            duration: 1500,
            ease: 'Bounce.easeInOut',
            complete: function ()
            {
                console.log('Complete');
                this.rt.clear().render(); this.blast.alpha = 0;
            },
            paused: true
        });
        this.nukeFX.pause();
        this.nukeFX.setCallback('update', this.draw, [], this);

        this.input.on('pointerdown', pointer =>
        {
            this.detonate(pointer.x, pointer.y);
        }, this);
    }

    detonate (x, y)
    {
        this.blast.setPosition(x, y).setScale(1).setAlpha(1);

        this.blast.startFollow(200);
        this.nukeFX.restart();
    }

    draw ()
    {
        this.blast.setRotation(Math.random() * 4 - 2);

        this.blast.setTexture(Math.random() < 0.8 ? 'fire' : 'smoke');

        this.rt.draw(this.blast).render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example,
    width: 800,
    height: 600
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture > _wip] fireball ==========
class Example extends Phaser.Scene
{
    player;
    fireFX;
    fireball;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('dude', 'assets/sprites/phaser-dude.png');
        this.load.image('fire', 'assets/particles/muzzleflash3.png');
    }

    create ()
    {
        this.rt = this.make.renderTexture({ x: 0, y: 0, width: 800, height: 600 });

        this.player = this.add.image(100, 300, 'dude');

        this.fireball = this.add.follower(null, 50, 350, 'fire');

        this.fireFX = this.tweens.add({
            targets: this.fireball,
            scaleX: 3,
            scaleY: 3,
            alpha: 0,
            duration: 300,
            ease: 'Cubic.easeOut',
            onComplete: function () { this.rt.clear().render(); this.fireball.alpha = 0; },
            paused: true
        });

        this.fireFX.setCallback('onUpdate', this.draw, [], this);

        this.input.on('pointerdown', pointer =>
        {
            this.generate(pointer.x, pointer.y);
        }, this);
    }

    generate (x, y)
    {
        this.fireball.setPosition(this.player.x, this.player.y).setScale(0.5).setAlpha(1);

        const curve = new Phaser.Curves.Line(new Phaser.Math.Vector2(this.player.x, this.player.y), new Phaser.Math.Vector2(x, y));

        this.fireball.setPath(curve);
        this.fireball.startFollow(300);

        this.fireFX.restart();
    }

    draw ()
    {
        this.rt.draw(this.fireball).render();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example,
    width: 800,
    height: 600
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture > _wip] nine slice frame ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/tests/9slice');
        this.load.image('topLeft', 'topLeft.png');
        this.load.image('top', 'top.png');
        this.load.image('topRight', 'topRight.png');
        this.load.image('botLeft', 'botLeft.png');
        this.load.image('bot', 'bot.png');
        this.load.image('botRight', 'botRight.png');
        this.load.image('left', 'left.png');
        this.load.image('right', 'right.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(50, 50, 512, 256);

        rt.nineSlice({
            topLeft: 'topLeft',
            topBackground: 'top',
            topRight: 'topRight',
            botLeft: 'botLeft',
            botBackground: 'bot',
            botRight: 'botRight',
            left: 'left',
            right: 'right'
        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: 0x0567f9,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > render texture > _wip] sparks ==========
class Example extends Phaser.Scene
{
    player;
    rnd;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('dude', 'assets/sprites/phaser-dude.png');
    }

    create ()
    {
        this.rt = this.make.renderTexture({ x: 0, y: 0, width: 800, height: 600 });

        this.player = this.add.sprite(256, 256, 'dude').setOrigin(0.5, 0.5);

        this.rnd = Math.random;
    }

    update ()
    {
        this.player.setPosition(this.input.x, this.input.y);

        this.draw();
    }

    draw ()
    {
        this.rt.clear().render();

        this.rt.alpha = this.rnd();
        this.rt.tint = (0xFFFFFF << this.rnd() * 8092);

        for (let i = 0; i < 5; i++)
        {
            const rot = Math.floor((this.rnd() * Math.PI * 2) + 1);
            const dist = 75 + Math.floor((this.rnd() * 50) + 1);
            const x = this.player.x + dist * Math.cos(rot);
            const y = this.player.y + dist * Math.sin(rot);

            this.rt.draw('dude', x, y).render();
        }
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example,
    width: 800,
    height: 600
};

const game = new Phaser.Game(config);


