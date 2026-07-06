// ========== [game objects > noise] basic noise colors ==========
class Example extends Phaser.Scene
{
    noise2;

    create()
    {
        const { width, height } = this.scale;

        this.bg = this.add.noisesimplex2d({
            noiseColorStart: 0x88aaff,
            noiseColorEnd: 0xaaffff,
        }, width / 2, height / 2, width, height);

        // Set colors.
        this.add.noise({
            noiseColorStart: 0x88aaff,
            noiseColorEnd: 0xaaffff
        }, width * 1 / 8, height / 2, width / 4, height);

        // Color to transparent.
        this.noise2 = this.add.noise({
            noiseColorStart: [ 1, 12 / 16, 10 / 16 ],
            noiseColorEnd: [ 0, 0, 0, 0 ], // Use channel notation to include alpha.
            noisePower: 4
        }, width * 3 / 8, height / 2, width / 4, height);

        // Randomize color channels.
        this.add.noise({
            noiseRandomChannels: true
        }, width * 5 / 8, height / 2, width / 4, height);

        // Randomize color channels on specific colors.
        this.add.noise({
            noiseColorStart: 0xff0000,
            noiseColorEnd: 0x00ff00,
            noiseRandomChannels: true
        }, width * 7 / 8, height / 2, width / 4, height);
    }

    update (time)
    {
        this.bg.noiseFlow = time / 2000;

        this.noise2.noisePower = Math.sin(time / 1000) + 1;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] basic noise normal ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('grad', 'assets/skies/fire.png');
    }

    create()
    {
        const { width, height } = this.scale;

        this.add.noise({
            noiseRandomNormal: true
        }, 0, 0, width / 16 / 3, height / 16)
        .setRenderToTexture('noise');

        // The texture we'll distort.
        const base = this.add.image(width  * 1 / 6, height / 2, 'grad');
        Phaser.Actions.FitToRegion(base, 0, { x: 0, y: 0, width: width / 3, height: height });

        // Visualize the normal noise.
        // Rendering to texture turns off rendering directly to the canvas.
        const noise = this.add.image(width / 2, height / 2, 'noise');
        Phaser.Actions.FitToRegion(noise, 0, { x: width / 3, y: 0, width: width / 3, height: height });

        // Apply normal noise to the texture.
        const image = this.add.image(width * 5 / 6, height / 2, 'grad');
        Phaser.Actions.FitToRegion(image, 0, { x: width * 2 / 3, y: 0, width: width / 3, height: height });
        image.enableFilters().filters.internal.addDisplacement('noise', 0.1, 0.1);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] basic noise power ==========
class Example extends Phaser.Scene
{
    create()
    {
        const { width, height } = this.scale;

        this.add.noise({}, width * 1 / 8, height / 2, width / 4, height);
        this.add.noise({ noisePower: 0.1 }, width * 3 / 8, height / 2, width / 4, height);
        this.add.noise({ noisePower: 2 }, width * 5 / 8, height / 2, width / 4, height);
        this.add.noise({ noisePower: 32 }, width * 7 / 8, height / 2, width / 4, height);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] basic noise scroll ==========
class Example extends Phaser.Scene
{
    noise1;
    noise2;
    noise3;
    tileSprite;
    acc = 0;

    create()
    {
        const { width, height } = this.scale;

        this.noise1 = this.add.noise({}, width / 2, height / 5, width, height / 4);

        this.noise2 = this.add.noise({}, width / 2, height / 2, width, height / 4);

        this.noise3 = this.add.noise({}, width / 2, height * 4 / 5, width, height / 4);

        this.noise3.setRenderToTexture('noise3');

        this.tileSprite = this.add.tileSprite(width / 2, height * 4 / 5, width, height / 4, 'noise3');
    }

    update (time)
    {
        // Unaligned offset creates random noise, even when extremely small.
        const t = time / 1000000;
        this.noise1.noiseOffset = [t, 0];

        this.acc++;

        // Offset that matches noise resolution is more stable, but can flicker.
        this.noise2.noiseOffset = [this.acc / this.scale.width, 0];

        // Using noise as a texture in a TileSprite is smooth.
        // Note that `noise3` re-renders the same image every frame; this could be optimized.
        this.tileSprite.setTilePosition(this.acc, 0);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] basic noise ==========
class Example extends Phaser.Scene
{
    noise;

    create()
    {
        const { width, height } = this.scale;

        this.noise = this.add.noise({}, width / 2, height / 2, width, height);

        this.time.addEvent(
            {
                delay: 1000,
                loop: true,
                callback: () => this.noise.noiseOffset = [
                    Math.random(),
                    Math.random()
                ]
            }
        );
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] cellular noise cells ==========
class Example extends Phaser.Scene
{
    noise1;
    noise2;
    noise3;

    create()
    {
        const { width, height } = this.scale;

        const config = {
            noiseCells: [ 5, 9 ],
            noiseColorStart: 0xffffff,
            noiseColorEnd: [ 0, 0, 0, 0 ]
        };

        // Create cell patterns at different cell grid sizes and aspect ratios.
        // Note that there is no performance difference.

        this.noise1 = this.add.noisecell2d(config, width * 1 / 6, height / 2, width / 3, height);
        this.noise2 = this.add.noisecell2d({
            ...config,
            noiseCells: [ 5, 90 ]
        }, width * 3 / 6, height / 2, width / 3, height);
        this.noise3 = this.add.noisecell2d({
            ...config,
            noiseCells: [ 50, 90 ]
        }, width * 5 / 6, height / 2, width / 3, height);

        this.add.text(10, 10, '5x9 cells', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 3 + 10, 10, '5x90 cells', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width * 2 / 3 + 10, 10, '50x90 cells', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }

    update (time)
    {
        const t = time / 10000;
        const c = Math.cos(t);
        const s = Math.sin(t);

        this.noise1.noiseOffset[0] = c;
        this.noise1.noiseOffset[1] = s;
        this.noise2.noiseOffset[0] = c;
        this.noise2.noiseOffset[1] = s;
        this.noise3.noiseOffset[0] = c;
        this.noise3.noiseOffset[1] = s;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] cellular noise indexed ==========
class Example extends Phaser.Scene
{
    red = new Phaser.Display.Color(255, 0, 0);
    blue = new Phaser.Display.Color(0, 0, 255);
    color1 = new Phaser.Display.Color();
    color2 = new Phaser.Display.Color();
    color3 = new Phaser.Display.Color();
    color4 = new Phaser.Display.Color();
    color5 = new Phaser.Display.Color();

    create()
    {
        const { width, height } = this.scale;

        const noise = this.add.noisecell3d({
            noiseCells: [ 16, 9, 4 ],
            noiseMode: 1 // Render cells as random flat values.
        }, width / 2, height / 2, width, height);

        // Use a black-and-white input to drive a complex color output.
        Phaser.Display.Color.IntegerToColor(0x446688, this.color1);
        Phaser.Display.Color.IntegerToColor(0x000044, this.color2);
        Phaser.Display.Color.IntegerToColor(0x662288, this.color3);
        Phaser.Display.Color.IntegerToColor(0x66aa66, this.color4);
        Phaser.Display.Color.IntegerToColor(0xff8866, this.color5);
        noise.enableFilters().filters.internal.addGradientMap({
            ramp: [
                {
                    colorStart: this.color1,
                    colorEnd: this.color2,
                    colorSpace: 1,
                    size: 0.3
                },
                {
                    colorStart: this.color2,
                    colorEnd: this.color3,
                    colorSpace: 1,
                    size: 0.2,
                },
                {
                    colorStart: this.color3,
                    colorEnd: this.color4,
                    colorSpace: 1,
                    size: 0.2,
                },
                {
                    colorStart: this.color4,
                    colorEnd: this.color5,
                    colorSpace: 1,
                    size: 0.3,
                }
            ]
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] cellular noise iterations ==========
class Example extends Phaser.Scene
{
    noise1;
    noise2;
    noise3;

    create()
    {
        const { width, height } = this.scale;

        const config = {
            noiseCells: [ 5, 9, 4, 4 ],
            noiseColorStart: 0xffffff,
            noiseColorEnd: [ 0, 0, 0, 0 ]
        };

        this.noise1 = this.add.noisecell4d(config, width * 1 / 6, height / 2, width / 3, height);
        this.noise2 = this.add.noisecell4d({
            ...config,
            noiseIterations: 2
        }, width * 3 / 6, height / 2, width / 3, height);
        this.noise3 = this.add.noisecell4d({
            ...config,
            noiseIterations: 5
        }, width * 5 / 6, height / 2, width / 3, height);

        this.add.text(10, 10, '1 iteration', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 3 + 10, 10, '2 iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width * 2 / 3 + 10, 10, '5 iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }

    update (time)
    {
        const t = time / 10000;
        const c = Math.cos(t);
        const s = Math.sin(t);

        this.noise1.noiseOffset[0] = c;
        this.noise1.noiseOffset[1] = s;
        this.noise1.noiseOffset[2] = c / 4;
        this.noise1.noiseOffset[3] = s / 4;

        this.noise2.noiseOffset[0] = c;
        this.noise2.noiseOffset[1] = s;
        this.noise2.noiseOffset[2] = c / 4;
        this.noise2.noiseOffset[3] = s / 4;

        this.noise3.noiseOffset[0] = c;
        this.noise3.noiseOffset[1] = s;
        this.noise3.noiseOffset[2] = c / 4;
        this.noise3.noiseOffset[3] = s / 4;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] cellular noise normal map ==========
class Example extends Phaser.Scene
{
    bg;
    trees;
    noise;

    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('walker', 'assets/animations/walker.png', 'assets/animations/walker.json');
        this.load.image('sky', 'assets/skies/ms3-sky.png');
        this.load.image('trees', 'assets/skies/ms3-trees.png');
    }

    create ()
    {
        this.bg = this.add.tileSprite(0, 38, 800, 296, 'sky').setOrigin(0, 0);
        this.trees = this.add.tileSprite(0, 280, 800, 320, 'trees').setOrigin(0, 0);

        const animConfig = {
            key: 'walk',
            frames: 'walker',
            frameRate: 60,
            repeat: -1
        };

        this.anims.create(animConfig);

        const sprite = this.add.sprite(400, 484, 'walker', 'frame_0000');

        sprite.play('walk');

        // Move the scene up to make room for a reflection.
        this.bg.y -= 200;
        this.trees.y -= 200;
        sprite.y -= 200;

        // Capture the current frame.
        this.cameras.main.forceComposite = true;
        this.add.captureFrame('capture');

        // Create animated normal map for ripples.
        this.noise = this.add.noisecell4d({
            noiseCells: [ 4, 32, 4, 4 ],
            noiseIterations: 4,
            noiseNormalMap: true,
            noiseNormalScale: 1
        }, 0, 0, this.scale.width, this.scale.height)
        .setRenderToTexture('noise-normal');

        // Show reflection.
        this.add.image(400, 500, 'capture')
        .setFlipY(true)
        .setTint(0xaabbcc)
        .enableFilters().filters.external.addDisplacement('noise-normal', 1, 1);
    }

    update ()
    {
        this.bg.tilePositionX -= 2;
        this.trees.tilePositionX -= 6;
        this.noise.noiseOffset = [
            this.noise.noiseOffset[0] - 6 / 800, // Match background scroll.
            0,
            Math.cos(this.noise.noiseOffset[0] / 10), // Evolve noise field.
            Math.sin(this.noise.noiseOffset[0] / 10),
        ];
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#301828',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] cellular noise scroll loop ==========
class Example extends Phaser.Scene
{
    noise;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/sprites/blur-bg.png');
    }

    create()
    {
        const { width, height } = this.scale;

        this.add.image(width / 2, height / 2, 'bg');

        // This technique requires 4D noise.
        this.noise = this.add.noisecell4d({
            noiseCells: [ 16, 9, 16, 16 ],
            noiseColorStart: [ 0, 0, 0, 0 ],
            noiseColorEnd: [ 1, 1, 13 / 16, 0.5 ]
        }, width / 2, height / 2, width, height)
        .setBlendMode(Phaser.BlendModes.ADD);
    }

    update (time)
    {
        const t = time / 16000;

        // Rotate in ZW.
        // THe pattern repeats, but never loses precision.
        this.noise.noiseOffset[2] = Math.cos(t);
        this.noise.noiseOffset[3] = Math.sin(t);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] cellular noise scroll z ==========
class Example extends Phaser.Scene
{
    noise2;
    noise3;

    create()
    {
        const { width, height } = this.scale;

        this.add.noisecell2d({ noiseCells: [ 5, 9] }, width * 1 / 6, height / 2, width / 3, height);
        this.noise2 = this.add.noisecell3d({ noiseCells: [ 5, 9, 1 ] }, width * 3 / 6, height / 2, width / 3, height);
        this.noise3 = this.add.noisecell4d({ noiseCells: [ 5, 9, 1, 1 ] }, width * 5 / 6, height / 2, width / 3, height);

        this.add.text(10, 10, '2D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 3 + 10, 10, '3D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width * 2 / 3 + 10, 10, '4D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }

    update (time)
    {
        // Scroll the Z axis.
        // Note that this will lose precision once it reaches high values.

        const t = time / 5000;

        // 2D noise has no extra dimension to offset.

        this.noise2.noiseOffset[2] = t;
        this.noise3.noiseOffset[2] = t;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] cellular noise scroll ==========
class Example extends Phaser.Scene
{
    noise1;
    noise2;
    noise3;

    create()
    {
        const { width, height } = this.scale;

        this.noise1 = this.add.noisecell2d({ noiseCells: [ 5, 9] }, width * 1 / 6, height / 2, width / 3, height);
        this.noise2 = this.add.noisecell3d({ noiseCells: [ 5, 9, 1 ] }, width * 3 / 6, height / 2, width / 3, height);
        this.noise3 = this.add.noisecell4d({ noiseCells: [ 5, 9, 1, 1 ] }, width * 5 / 6, height / 2, width / 3, height);

        this.add.text(10, 10, '2D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 3 + 10, 10, '3D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width * 2 / 3 + 10, 10, '4D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }

    update (time)
    {
        const t = time / 1000;

        // Circular offset.
        this.noise1.noiseOffset[0] = Math.cos(t);
        this.noise1.noiseOffset[1] = Math.sin(t);

        // Linear offset.
        // Note that precision will eventually decay - you should loop the input.
        this.noise2.noiseOffset[0] = t;

        // Multi-dimensional offset.
        this.noise3.noiseOffset[0] = t
        this.noise3.noiseOffset[1] = Math.sin(t);
        this.noise3.noiseOffset[2] = t
        this.noise3.noiseOffset[3] = Math.sin(t);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] cellular noise smooth ==========
class Example extends Phaser.Scene
{
    create()
    {
        const { width, height } = this.scale;

        this.add.noisecell2d({
            noiseCells: [ 8, 9 ],
            noiseColorStart: 0xffcc66,
            noiseColorEnd: 0x442288
        }, width / 4, height / 2, width / 2, height);

        this.add.noisecell2d({
            noiseCells: [ 8, 9 ],
            noiseColorStart: 0xccff66,
            noiseColorEnd: 0x662266,
            noiseSmoothing: 2,
            noiseMode: 2 // Render cells with smooth intersections.
        }, width * 3 / 4, height / 2, width / 2, height);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] cellular noise variation ==========
class Example extends Phaser.Scene
{
    noise2D;
    noise3D;
    noise4D;

    create()
    {
        const { width, height } = this.scale;

        this.noise2D = this.add.noisecell2d({ noiseCells: [ 5, 9] }, width * 1 / 6, height / 2, width / 3, height);
        this.noise3D = this.add.noisecell3d({ noiseCells: [ 5, 9, 4 ] }, width * 3 / 6, height / 2, width / 3, height);
        this.noise4D = this.add.noisecell4d({ noiseCells: [ 5, 9, 4, 4 ] }, width * 5 / 6, height / 2, width / 3, height);

        this.add.text(10, 10, '2D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 3 + 10, 10, '3D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width * 2 / 3 + 10, 10, '4D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }

    update (time)
    {
        const v = Math.cos(time / 1000) * 0.5 + 0.5;

        this.noise2D.noiseVariation = [ v, v ];
        this.noise3D.noiseVariation = [ v, v, v ];
        this.noise4D.noiseVariation = [ v, v, v, v ];
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] cellular noise wrap ==========
class Example extends Phaser.Scene
{
    noise;

    create()
    {
        const { width, height } = this.scale;

        // Render a noise texture with internal repetition.
        this.noise = this.add.noisecell2d({
            noiseCells: [ 8, 4 ],
            noiseWrap: [ 2, 2 ] // Wrap every 2 cells in X and Y, relative to noiseCells.
        }, 0, 0, 512, 256).setRenderToTexture('noise');

        // Render several images to show the texture tiles.
        // This happens with any integer cells:wrap ratio.
        this.add.image(width / 2 - 256, height / 2 - 128, 'noise');
        this.add.image(width / 2 + 256, height / 2 - 128, 'noise').setTint(0xff8844);
        this.add.image(width / 2 - 256, height / 2 + 128, 'noise').setTint(0x44ff88);
        this.add.image(width / 2, height / 2 + 256, 'noise').setTint(0x8844ff).setOrigin(0,1).setRotation(0.1);
    }

    update (time)
    {
        const t = time / 5000;
        this.noise.noiseOffset[0] = Math.cos(t);
        this.noise.noiseOffset[1] = Math.sin(t);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] cellular noise ==========
class Example extends Phaser.Scene
{
    create()
    {
        const { width, height } = this.scale;

        this.add.noisecell2d({ noiseCells: [ 5, 9] }, width * 1 / 6, height / 2, width / 3, height);
        this.add.noisecell3d({ noiseCells: [ 5, 9, 1 ] }, width * 3 / 6, height / 2, width / 3, height);
        this.add.noisecell4d({ noiseCells: [ 5, 9, 1, 1 ] }, width * 5 / 6, height / 2, width / 3, height);

        this.add.text(10, 10, '2D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 3 + 10, 10, '3D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width * 2 / 3 + 10, 10, '4D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] clouds with simplex noise ==========
class Example extends Phaser.Scene
{
    cloudLayers = [];

    create()
    {
        const { width, height } = this.scale;

        this.add.gradient({
            bands: [
                {
                    colorStart: 0xaa4422,
                    colorEnd: 0xffaa88,
                    colorSpace: 1
                }
            ],
            start: { x: 0, y: 1 },
            shape: { x: 0, y: -1 }
        }, width / 2, height / 2, width, height);

        const addCloudLayer = (k) => {
            const c = 1 - k * k * 0.5;
            const noise = this.add.noisesimplex3d({
                noiseOffset: [ 0, 0, k / 4 ], // Depth evolution
                noiseCells: [ 4, 4, 4 ],
                noiseIterations: 4, // Nice level of detail.
                noiseColorStart: [ 1, 1, c, 0 ], // Tint bright layers gold.
                noiseColorEnd: [ 1, c, c, 0.2 ], // Tint shadows red.
                noiseValueAdd: 0.1, // Increase open areas.
                noiseWarpAmount: 0.1,
                noiseWarpIterations: 3
            }, width / 2, height / 2 + k * 64, width / 4, width / 4)
            .setScale(5 - k / 1.7, (5 - k) / 1.7); // Simulate parallax.

            this.cloudLayers.push(noise);
        };

        // Add several layers of clouds.
        // Adjust the Z offset for every layer, so the clouds change with height.
        // This causes a lot of overdraw; you'd probably want to pre-render it in production.
        for (let i = 0; i <= 1; i += 0.05)
        {
            addCloudLayer(i);
        }
    }

    update (time)
    {
        for (const cloudLayer of this.cloudLayers)
        {
            cloudLayer.noiseOffset[0] = -time / 5000;
            cloudLayer.noiseOffset[1] = -time / 15000;
            cloudLayer.noiseFlow = time / 4000;
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] fire with simplex noise ==========
class Example extends Phaser.Scene
{
    fireNoise;
    fireWarp;
    fireRope;

    create()
    {
        const { width, height } = this.scale;

        this.add.gradient({
            bands: {
                colorStart: 0xffffff,
                colorEnd: 0x000000,
                // interpolation: 4, // Enable this for thicker fire, but with more obvious edges.
            },
            shapeMode: 2,
            start: { x: 0.5, y: 0.5 },
            shape: { x: 0.5, y: 0 }
        }, 0, 0, 256, 256).setRenderToTexture('fire-mask');

        this.fireNoise = this.add.noisesimplex2d({
            noiseCells: [ 4, 4 ],
            noiseIterations: 3,
            noiseValueAdd: 0.2
        }, 0, 0, 256, 256).setRenderToTexture('fire-noise');

        this.fireWarp = this.add.noisesimplex2d({
            noiseCells: [ 2, 2 ],
            noiseSeed: [ 11, 12 ],
            noiseIterations: 3,
            noiseNormalMap: true,
            noiseNormalScale: 2
        }, 0, 0, 256, 256).setRenderToTexture('fire-warp');

        this.add.image(128, 128, 'fire-noise');
        this.add.image(128, 128 + 256, 'fire-mask');
        this.add.image(128, 128 + 256 * 2, 'fire-warp');

        const fire = this.add.image(0, 0, 'fire-noise')
        .setOrigin(0)
        .setVisible(false)
        .enableFilters();

        fire.filters.internal.addBlend('fire-mask', Phaser.BlendModes.MULTIPLY);
        fire.filters.internal.addDisplacement('fire-warp', 1, 1);
        fire.filters.internal.addGradientMap({
            ramp: [
                {
                    colorStart: [ 0, 0, 0, 0 ], // Transparent
                    colorEnd: [ 0.5, 0.1, 0.1 ],
                    size: 0.1
                },
                {
                    colorStart: [ 0.5, 0.1, 0.1 ],
                    colorEnd: [ 1, 1, 0.3 ],
                    size: 0.3
                },
                {
                    colorStart: [ 1, 1, 0.3 ],
                    colorEnd: [ 1, 1, 1 ],
                    size: 0.7
                },
            ]
        });

        const fireTexture = this.add.renderTexture(128 + 256, 128, 256, 256)
        .setRenderMode('all', true)
        .clear()
        .draw(fire);

        fireTexture.saveTexture('fire');


        // This is one way you might stylize fire.
        const fireSprite = this.add.image(128 + 256, 128 + 256, 'fire')
        .enableFilters();

        fireSprite.filters.internal.addQuantize({
            mode: 1,
            steps: [ 16, 2, 2, 1 ],
            // dither: true
        });
        fireSprite.filters.internal.addBlocky();


        // This is a way to sculpt fire to your needs.
        this.fireRope = this.add.rope(width * 3 / 4 - 256, height * 5 / 7, 'fire', null, 16, false);
        this.fireRope.setScale(0.5);
        this.add.pointlight(this.fireRope.x, this.fireRope.y, 0xffcc88, 128, 0.2);


        // This is a surprisingly effective way to use several fire particles together.
        // They don't actually move!
        // They seem to accelerate and disperse as they rise by increasing sprite scale with height.
        // They seem to swirl by varying sprite rotation.
        const compScale = 0.75;
        const compCount = 16;
        for (let i = 0; i < compCount; i++)
        {
            const x = Math.random() * 128 * compScale;
            const y = (i * i / compCount + Math.random()) * 32 * compScale;
            const fire = this.add.image(1000 + x, 500 - y, 'fire')
            .setBlendMode(Phaser.BlendModes.ADD)
            .setRotation(Math.random() - 0.5)
            .setAlpha(1 - i * i / compCount / compCount)
            .setScale((Math.random() * 0.5 + 0.25 + i / compCount) * compScale);
        }
    }

    update (time)
    {
        const t = time / 1000;

        this.fireNoise.noiseOffset[1] = -t * 6;
        this.fireNoise.noiseFlow = t * 2;

        this.fireWarp.noiseOffset[1] = -t * 2;
        this.fireWarp.noiseFlow = t * 2;

        // Animate fireRope.
        const pointCount = this.fireRope.points.length;
        const fireRopePoints = [];
        for (let i = 0; i < pointCount; i++)
        {
            const flail = 1 - (i + 1) / pointCount;
            fireRopePoints.push({
                x: Math.sin(t * 8 + i / 4) * flail * 128 + flail * 256,
            y: -768 * flail + Math.sin(t * 7 + i / 5) * 128 * flail
            });
        }
        this.fireRope.setPoints(fireRopePoints);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] heat haze with simplex noise ==========
class Example extends Phaser.Scene
{
    noise;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/pics/space-wreck.jpg');
        this.load.image('chillno', 'assets/pics/touhou1.png');
    }

    create()
    {
        const { width, height } = this.scale;

        this.noise = this.add.noisesimplex2d({
            noiseCells: [ 9, 9 ],
            noiseIterations: 2,
            noiseNormalMap: true,
        }, 0, 0, width / 8, height / 8).setRenderToTexture('noise');

        const bg = this.add.image(width / 2, height / 2 + 128, 'bg').setScale(1.7);

        bg.enableFilters().filters.internal.addDisplacement('noise', 0.1);

        this.add.image(400, height, 'chillno').setOrigin(0, 1);
    }

    update (time)
    {
        const t = time / 1000;

        this.noise.noiseFlow = t % (Math.PI * 2);
        this.noise.noiseOffset = [ -t, -t ];
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] reflections with simplex noise ==========
class Example extends Phaser.Scene
{
    noise;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/spookysky.jpg');
    }

    create()
    {
        const { width, height } = this.scale;

        this.noise = this.add.noisesimplex2d({
            noiseCells: [ 4, 32 ],
            noiseNormalMap: true,
            noiseNormalScale: 0.3,
            noiseWarpAmount: 1
        }, 0, 0, width, height).setRenderToTexture('noise-normal');

        // Create a blank texture.
        this.textures.addFlatColor('blank', width, height, 0xffffff, 1);

        const bg = this.add.image(width / 2, height / 2, 'blank').setFlipY(true);

        bg.enableFilters().filters.internal.addImageLight({
            environmentMap: 'bg',
            normalMap: 'noise-normal',
            bulge: 1
        });
    }

    update (time)
    {
        const t = time / 800;

        this.noise.noiseFlow = t % (Math.PI * 2);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise flow ==========
class Example extends Phaser.Scene
{
    noise2d;
    noise3d;

    create()
    {
        const { width, height } = this.scale;

        this.noise2d = this.add.noisesimplex2d({
            noiseCells: [ 8, 9 ],
            noiseIterations: 3,
            noiseColorStart: 0xffaa88,
            noiseColorEnd: 0x442266
        }, width / 4, height / 2, width / 2, height);

        this.noise3d = this.add.noisesimplex3d({
            noiseCells: [ 8, 9, 4 ],
            noiseIterations: 3,
            noiseColorStart: 0x22dd22,
            noiseColorEnd: 0x662244
        }, width * 3 / 4, height / 2, width / 2, height);

        this.add.text(10, 10, '2D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 2 + 10, 10, '3D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }

    update (time)
    {
        // Prevent long-term precision loss.
        // Flow is cyclic, every 2PI radians.
        const t = (time / 1000) % (Math.PI * 2);

        this.noise2d.noiseFlow = t;
        this.noise3d.noiseFlow = t;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise iteration sculpting ==========
class Example extends Phaser.Scene
{
    noise1;
    noise2;
    noise3;
    noise4;

    create()
    {
        const { width, height } = this.scale;

        // Four variants, differing only in noise adjustments.

        this.noise1 = this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseIterations: 2
        }, width * 1 / 8, height / 2, width / 4, height);

        this.noise2 = this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseIterations: 2,
            noiseDetailPower: 4 // Increase detail quickly.
        }, width * 3 / 8, height / 2, width / 4, height);

        this.noise3 = this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseIterations: 2,
            noiseContributionPower: 1 // Subsequent octaves decay slower.
        }, width * 5 / 8, height / 2, width / 4, height);

        this.noise4 = this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseIterations: 2,
            noiseFlowPower: 8 // Subsequent octaves flow faster
        }, width * 7 / 8, height / 2, width / 4, height);

        this.add.text(10, 10, 'Default iteration', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 4 + 10, 10, 'Detail +', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 2 + 10, 10, 'Contribution decay -', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width * 3 / 4 + 10, 10, 'Flow +', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }

    update (time)
    {
        const t = (time / 1000) % (Math.PI * 2);

        this.noise1.noiseFlow = t;
        this.noise2.noiseFlow = t;
        this.noise3.noiseFlow = t;
        this.noise4.noiseFlow = t;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise iterations 2d ==========
class Example extends Phaser.Scene
{
    create()
    {
        const { width, height } = this.scale;

        this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ]
        }, width * 1 / 8, height / 2, width / 4, height);
        this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseIterations: 2
        }, width * 3 / 8, height / 2, width / 4, height);
        this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseIterations: 3
        }, width * 5 / 8, height / 2, width / 4, height);
        this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseIterations: 4
        }, width * 7 / 8, height / 2, width / 4, height);

        this.add.text(10, 10, '1 iteration', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 4 + 10, 10, '2 iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 2 + 10, 10, '3 iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width * 3 / 4 + 10, 10, '4 iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise iterations 3d ==========
class Example extends Phaser.Scene
{
    create()
    {
        const { width, height } = this.scale;

        this.add.noisesimplex3d({
            noiseCells: [ 4, 9, 4 ]
        }, width * 1 / 8, height / 2, width / 4, height);
        this.add.noisesimplex3d({
            noiseCells: [ 4, 9, 4 ],
            noiseIterations: 2
        }, width * 3 / 8, height / 2, width / 4, height);
        this.add.noisesimplex3d({
            noiseCells: [ 4, 9, 4 ],
            noiseIterations: 3
        }, width * 5 / 8, height / 2, width / 4, height);
        this.add.noisesimplex3d({
            noiseCells: [ 4, 9, 4 ],
            noiseIterations: 4
        }, width * 7 / 8, height / 2, width / 4, height);

        this.add.text(10, 10, '1 iteration', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 4 + 10, 10, '2 iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 2 + 10, 10, '3 iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width * 3 / 4 + 10, 10, '4 iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise normal map ==========
class Example extends Phaser.Scene
{
    create()
    {
        const { width, height } = this.scale;

        this.noise1 = this.add.noisesimplex2d({
            noiseCells: [ 3, 4 ],
            noiseIterations: 4,
            noiseValueFactor: 0.4 // Eliminates some regions where octaves add > 1.
        }, width * 1 / 4, height / 2, width / 2, height);

        this.noise2 = this.add.noisesimplex2d({
            noiseCells: [ 3, 4 ],
            noiseIterations: 4,
            noiseValueFactor: 0.4,
            noiseNormalMap: true,
            noiseNormalScale: 8
        }, width * 3 / 4, height / 2, width / 2, height);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise offset ==========
class Example extends Phaser.Scene
{
    cloudLayers = [];

    create()
    {
        const { width, height } = this.scale;

        this.add.gradient({
            bands: [
                {
                    colorStart: 0x2244aa,
                    colorEnd: 0x88aaff
                }
            ],
            start: { x: 0, y: 1 },
            shape: { x: 0, y: -1 }
        }, width / 2, height / 2, width, height);

        const addCloudLayer = (k) => {
            const c = 1 - k * k * 0.3;
            const noise = this.add.noisesimplex3d({
                noiseOffset: [ 0, 0, k / 4 ], // Depth evolution
                noiseCells: [ 4, 4, 4 ],
                noiseIterations: 4, // Nice level of detail.
                noiseColorStart: [ c, c, c, 0 ],
                noiseColorEnd: [ c, c, 1, 0.2 ], // Tint shadows blue.
                noiseValueAdd: 0.1 // Increase open areas.
            }, width / 2, height / 2 + k * 64, width / 4, width / 4)
            .setScale(5 - k / 1.7, (5 - k) / 1.7); // Simulate parallax.

            this.cloudLayers.push(noise);
        };

        // Add several layers of clouds.
        // Adjust the Z offset for every layer, so the clouds change with height.
        // This causes a lot of overdraw; you'd probably want to pre-render it in production.
        for (let i = 0; i <= 1; i += 0.05)
        {
            addCloudLayer(i);
        }
    }

    update (time)
    {
        for (const cloudLayer of this.cloudLayers)
        {
            cloudLayer.noiseOffset[0] = -time / 5000;
            cloudLayer.noiseOffset[1] = -time / 15000;
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise period ==========
class Example extends Phaser.Scene
{
    create()
    {
        const { width, height } = this.scale;

        this.add.noisesimplex2d({
            noiseCells: [ 8, 9 ],
            noisePeriod: [ 4, 3 ],
            noiseIterations: 2
        }, width / 4, height / 2, width / 2, height);

        this.add.noisesimplex3d({
            noiseCells: [ 8, 9, 8 ],
            noisePeriod: [ 4, 3, 4 ],
            noiseIterations: 2
        }, width * 3 / 4, height / 2, width / 2, height);

        this.add.text(10, 10, '2D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 2 + 10, 10, '3D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise warp iteration sculpting ==========
class Example extends Phaser.Scene
{
    noise1;
    noise2;
    noise3;
    noise4;

    create()
    {
        const { width, height } = this.scale;

        // Four variants, differing only in noise warp adjustments.

        this.noise1 = this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseWarpAmount: 0.5,
            noiseWarpIterations: 2
        }, width * 1 / 8, height / 2, width / 4, height);

        this.noise2 = this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseWarpAmount: 0.5,
            noiseWarpIterations: 2,
            noiseWarpDetailPower: 4 // Increase detail quickly.
        }, width * 3 / 8, height / 2, width / 4, height);

        this.noise3 = this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseWarpAmount: 0.5,
            noiseWarpIterations: 2,
            noiseWarpContributionPower: 1 // Subsequent octaves decay slower.
        }, width * 5 / 8, height / 2, width / 4, height);

        this.noise4 = this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseWarpAmount: 0.5,
            noiseWarpIterations: 2,
            noiseWarpFlowPower: 8 // Subsequent octaves flow faster
        }, width * 7 / 8, height / 2, width / 4, height);

        this.add.text(10, 10, 'Default warp', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 4 + 10, 10, 'Detail +', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 2 + 10, 10, 'Contribution decay -', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width * 3 / 4 + 10, 10, 'Flow +', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }

    update (time)
    {
        const t = (time / 1000) % (Math.PI * 2);

        this.noise1.noiseFlow = t;
        this.noise2.noiseFlow = t;
        this.noise3.noiseFlow = t;
        this.noise4.noiseFlow = t;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise warp iterations 2d ==========
class Example extends Phaser.Scene
{
    create()
    {
        const { width, height } = this.scale;

        this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseWarpAmount: 0.5
        }, width * 1 / 8, height / 2, width / 4, height);
        this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseWarpAmount: 0.5,
            noiseWarpIterations: 2
        }, width * 3 / 8, height / 2, width / 4, height);
        this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseWarpAmount: 0.5,
            noiseWarpIterations: 3
        }, width * 5 / 8, height / 2, width / 4, height);
        this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseWarpAmount: 0.5,
            noiseWarpIterations: 4
        }, width * 7 / 8, height / 2, width / 4, height);

        this.add.text(10, 10, '1 warp iteration', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 4 + 10, 10, '2 warp iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 2 + 10, 10, '3 warp iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width * 3 / 4 + 10, 10, '4 warp iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise warp iterations 3d ==========
class Example extends Phaser.Scene
{
    create()
    {
        const { width, height } = this.scale;

        this.add.noisesimplex3d({
            noiseCells: [ 4, 9, 4 ],
            noiseWarpAmount: 0.5
        }, width * 1 / 8, height / 2, width / 4, height);
        this.add.noisesimplex3d({
            noiseCells: [ 4, 9, 4 ],
            noiseWarpAmount: 0.5,
            noiseWarpIterations: 2
        }, width * 3 / 8, height / 2, width / 4, height);
        this.add.noisesimplex3d({
            noiseCells: [ 4, 9, 4 ],
            noiseWarpAmount: 0.5,
            noiseWarpIterations: 3
        }, width * 5 / 8, height / 2, width / 4, height);
        this.add.noisesimplex3d({
            noiseCells: [ 4, 9, 4 ],
            noiseWarpAmount: 0.5,
            noiseWarpIterations: 4
        }, width * 7 / 8, height / 2, width / 4, height);

        this.add.text(10, 10, '1 warp iteration', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 4 + 10, 10, '2 warp iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 2 + 10, 10, '3 warp iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width * 3 / 4 + 10, 10, '4 warp iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise warp ==========
class Example extends Phaser.Scene
{
    noise2d;
    noise3d;

    create()
    {
        const { width, height } = this.scale;

        this.noise2d = this.add.noisesimplex2d({
            noiseCells: [ 8, 9 ],
            noiseIterations: 3,
            noiseColorEnd: 0x88ff88
        }, width / 4, height / 2, width / 2, height);

        this.noise3d = this.add.noisesimplex3d({
            noiseCells: [ 8, 9, 4 ],
            noiseIterations: 3,
            noiseColorEnd: 0x8888ff
        }, width * 3 / 4, height / 2, width / 2, height);

        this.add.text(10, 10, '2D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 2 + 10, 10, '3D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }

    update (time)
    {
        const t = time / 1000;

        this.noise2d.noiseWarpAmount = Math.sin(t) * 0.5 + 0.5;
        this.noise3d.noiseWarpAmount = Math.sin(t) * 0.5 + 0.5;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise wrap toggle ==========
class Example extends Phaser.Scene
{
    noise;
    toggle = false;

    create()
    {
        const { width, height } = this.scale;

        this.noise = this.add.noisesimplex2d({
            noiseCells: [ 8, 4 ],
            noiseSeed: [ 3, 2 ], // Eliminates some distracting details
            noiseIterations: 4,
            noiseColorStart: 0x446688,
            noiseColorEnd: 0xbbffaa,
        }, width / 4, height / 2, width / 2, height / 2)
        .setRenderToTexture('noise');

        this.add.image(0, 0, 'noise').setOrigin(0);
        this.add.image(0, height / 2, 'noise').setOrigin(0);
        this.add.image(width / 2, 0, 'noise').setOrigin(0);
        this.add.image(width / 2, height / 2, 'noise').setOrigin(0);

        this.add.text(10, 10, 'Click to toggle wrap', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);

        this.input.on('pointerdown', () => {
            this.toggle = !this.toggle;
            if (this.toggle)
            {
                this.noise.noisePeriod = [ 0, 0 ];
            }
            else
            {
                this.noise.noisePeriod = [ 8, 4 ];
            }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise ==========
class Example extends Phaser.Scene
{
    create()
    {
        const { width, height } = this.scale;

        this.add.noisesimplex2d({
            noiseCells: [ 8, 9 ],
        }, width / 4, height / 2, width / 2, height);

        this.add.noisesimplex3d({
            noiseCells: [ 8, 9, 8 ],
        }, width * 3 / 4, height / 2, width / 2, height);

        this.add.text(10, 10, '2D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 2 + 10, 10, '3D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] basic noise colors ==========
class Example extends Phaser.Scene
{
    noise2;

    create()
    {
        const { width, height } = this.scale;

        this.bg = this.add.noisesimplex2d({
            noiseColorStart: 0x88aaff,
            noiseColorEnd: 0xaaffff,
        }, width / 2, height / 2, width, height);

        // Set colors.
        this.add.noise({
            noiseColorStart: 0x88aaff,
            noiseColorEnd: 0xaaffff
        }, width * 1 / 8, height / 2, width / 4, height);

        // Color to transparent.
        this.noise2 = this.add.noise({
            noiseColorStart: [ 1, 12 / 16, 10 / 16 ],
            noiseColorEnd: [ 0, 0, 0, 0 ], // Use channel notation to include alpha.
            noisePower: 4
        }, width * 3 / 8, height / 2, width / 4, height);

        // Randomize color channels.
        this.add.noise({
            noiseRandomChannels: true
        }, width * 5 / 8, height / 2, width / 4, height);

        // Randomize color channels on specific colors.
        this.add.noise({
            noiseColorStart: 0xff0000,
            noiseColorEnd: 0x00ff00,
            noiseRandomChannels: true
        }, width * 7 / 8, height / 2, width / 4, height);
    }

    update (time)
    {
        this.bg.noiseFlow = time / 2000;

        this.noise2.noisePower = Math.sin(time / 1000) + 1;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] basic noise normal ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('grad', 'assets/skies/fire.png');
    }

    create()
    {
        const { width, height } = this.scale;

        this.add.noise({
            noiseRandomNormal: true
        }, 0, 0, width / 16 / 3, height / 16)
        .setRenderToTexture('noise');

        // The texture we'll distort.
        const base = this.add.image(width  * 1 / 6, height / 2, 'grad');
        Phaser.Actions.FitToRegion(base, 0, { x: 0, y: 0, width: width / 3, height: height });

        // Visualize the normal noise.
        // Rendering to texture turns off rendering directly to the canvas.
        const noise = this.add.image(width / 2, height / 2, 'noise');
        Phaser.Actions.FitToRegion(noise, 0, { x: width / 3, y: 0, width: width / 3, height: height });

        // Apply normal noise to the texture.
        const image = this.add.image(width * 5 / 6, height / 2, 'grad');
        Phaser.Actions.FitToRegion(image, 0, { x: width * 2 / 3, y: 0, width: width / 3, height: height });
        image.enableFilters().filters.internal.addDisplacement('noise', 0.1, 0.1);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] basic noise power ==========
class Example extends Phaser.Scene
{
    create()
    {
        const { width, height } = this.scale;

        this.add.noise({}, width * 1 / 8, height / 2, width / 4, height);
        this.add.noise({ noisePower: 0.1 }, width * 3 / 8, height / 2, width / 4, height);
        this.add.noise({ noisePower: 2 }, width * 5 / 8, height / 2, width / 4, height);
        this.add.noise({ noisePower: 32 }, width * 7 / 8, height / 2, width / 4, height);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] basic noise scroll ==========
class Example extends Phaser.Scene
{
    noise1;
    noise2;
    noise3;
    tileSprite;
    acc = 0;

    create()
    {
        const { width, height } = this.scale;

        this.noise1 = this.add.noise({}, width / 2, height / 5, width, height / 4);

        this.noise2 = this.add.noise({}, width / 2, height / 2, width, height / 4);

        this.noise3 = this.add.noise({}, width / 2, height * 4 / 5, width, height / 4);

        this.noise3.setRenderToTexture('noise3');

        this.tileSprite = this.add.tileSprite(width / 2, height * 4 / 5, width, height / 4, 'noise3');
    }

    update (time)
    {
        // Unaligned offset creates random noise, even when extremely small.
        const t = time / 1000000;
        this.noise1.noiseOffset = [t, 0];

        this.acc++;

        // Offset that matches noise resolution is more stable, but can flicker.
        this.noise2.noiseOffset = [this.acc / this.scale.width, 0];

        // Using noise as a texture in a TileSprite is smooth.
        // Note that `noise3` re-renders the same image every frame; this could be optimized.
        this.tileSprite.setTilePosition(this.acc, 0);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] basic noise ==========
class Example extends Phaser.Scene
{
    noise;

    create()
    {
        const { width, height } = this.scale;

        this.noise = this.add.noise({}, width / 2, height / 2, width, height);

        this.time.addEvent(
            {
                delay: 1000,
                loop: true,
                callback: () => this.noise.noiseOffset = [
                    Math.random(),
                    Math.random()
                ]
            }
        );
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] cellular noise cells ==========
class Example extends Phaser.Scene
{
    noise1;
    noise2;
    noise3;

    create()
    {
        const { width, height } = this.scale;

        const config = {
            noiseCells: [ 5, 9 ],
            noiseColorStart: 0xffffff,
            noiseColorEnd: [ 0, 0, 0, 0 ]
        };

        // Create cell patterns at different cell grid sizes and aspect ratios.
        // Note that there is no performance difference.

        this.noise1 = this.add.noisecell2d(config, width * 1 / 6, height / 2, width / 3, height);
        this.noise2 = this.add.noisecell2d({
            ...config,
            noiseCells: [ 5, 90 ]
        }, width * 3 / 6, height / 2, width / 3, height);
        this.noise3 = this.add.noisecell2d({
            ...config,
            noiseCells: [ 50, 90 ]
        }, width * 5 / 6, height / 2, width / 3, height);

        this.add.text(10, 10, '5x9 cells', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 3 + 10, 10, '5x90 cells', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width * 2 / 3 + 10, 10, '50x90 cells', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }

    update (time)
    {
        const t = time / 10000;
        const c = Math.cos(t);
        const s = Math.sin(t);

        this.noise1.noiseOffset[0] = c;
        this.noise1.noiseOffset[1] = s;
        this.noise2.noiseOffset[0] = c;
        this.noise2.noiseOffset[1] = s;
        this.noise3.noiseOffset[0] = c;
        this.noise3.noiseOffset[1] = s;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] cellular noise indexed ==========
class Example extends Phaser.Scene
{
    red = new Phaser.Display.Color(255, 0, 0);
    blue = new Phaser.Display.Color(0, 0, 255);
    color1 = new Phaser.Display.Color();
    color2 = new Phaser.Display.Color();
    color3 = new Phaser.Display.Color();
    color4 = new Phaser.Display.Color();
    color5 = new Phaser.Display.Color();

    create()
    {
        const { width, height } = this.scale;

        const noise = this.add.noisecell3d({
            noiseCells: [ 16, 9, 4 ],
            noiseMode: 1 // Render cells as random flat values.
        }, width / 2, height / 2, width, height);

        // Use a black-and-white input to drive a complex color output.
        Phaser.Display.Color.IntegerToColor(0x446688, this.color1);
        Phaser.Display.Color.IntegerToColor(0x000044, this.color2);
        Phaser.Display.Color.IntegerToColor(0x662288, this.color3);
        Phaser.Display.Color.IntegerToColor(0x66aa66, this.color4);
        Phaser.Display.Color.IntegerToColor(0xff8866, this.color5);
        noise.enableFilters().filters.internal.addGradientMap({
            ramp: [
                {
                    colorStart: this.color1,
                    colorEnd: this.color2,
                    colorSpace: 1,
                    size: 0.3
                },
                {
                    colorStart: this.color2,
                    colorEnd: this.color3,
                    colorSpace: 1,
                    size: 0.2,
                },
                {
                    colorStart: this.color3,
                    colorEnd: this.color4,
                    colorSpace: 1,
                    size: 0.2,
                },
                {
                    colorStart: this.color4,
                    colorEnd: this.color5,
                    colorSpace: 1,
                    size: 0.3,
                }
            ]
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] cellular noise iterations ==========
class Example extends Phaser.Scene
{
    noise1;
    noise2;
    noise3;

    create()
    {
        const { width, height } = this.scale;

        const config = {
            noiseCells: [ 5, 9, 4, 4 ],
            noiseColorStart: 0xffffff,
            noiseColorEnd: [ 0, 0, 0, 0 ]
        };

        this.noise1 = this.add.noisecell4d(config, width * 1 / 6, height / 2, width / 3, height);
        this.noise2 = this.add.noisecell4d({
            ...config,
            noiseIterations: 2
        }, width * 3 / 6, height / 2, width / 3, height);
        this.noise3 = this.add.noisecell4d({
            ...config,
            noiseIterations: 5
        }, width * 5 / 6, height / 2, width / 3, height);

        this.add.text(10, 10, '1 iteration', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 3 + 10, 10, '2 iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width * 2 / 3 + 10, 10, '5 iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }

    update (time)
    {
        const t = time / 10000;
        const c = Math.cos(t);
        const s = Math.sin(t);

        this.noise1.noiseOffset[0] = c;
        this.noise1.noiseOffset[1] = s;
        this.noise1.noiseOffset[2] = c / 4;
        this.noise1.noiseOffset[3] = s / 4;

        this.noise2.noiseOffset[0] = c;
        this.noise2.noiseOffset[1] = s;
        this.noise2.noiseOffset[2] = c / 4;
        this.noise2.noiseOffset[3] = s / 4;

        this.noise3.noiseOffset[0] = c;
        this.noise3.noiseOffset[1] = s;
        this.noise3.noiseOffset[2] = c / 4;
        this.noise3.noiseOffset[3] = s / 4;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] cellular noise normal map ==========
class Example extends Phaser.Scene
{
    bg;
    trees;
    noise;

    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('walker', 'assets/animations/walker.png', 'assets/animations/walker.json');
        this.load.image('sky', 'assets/skies/ms3-sky.png');
        this.load.image('trees', 'assets/skies/ms3-trees.png');
    }

    create ()
    {
        this.bg = this.add.tileSprite(0, 38, 800, 296, 'sky').setOrigin(0, 0);
        this.trees = this.add.tileSprite(0, 280, 800, 320, 'trees').setOrigin(0, 0);

        const animConfig = {
            key: 'walk',
            frames: 'walker',
            frameRate: 60,
            repeat: -1
        };

        this.anims.create(animConfig);

        const sprite = this.add.sprite(400, 484, 'walker', 'frame_0000');

        sprite.play('walk');

        // Move the scene up to make room for a reflection.
        this.bg.y -= 200;
        this.trees.y -= 200;
        sprite.y -= 200;

        // Capture the current frame.
        this.cameras.main.forceComposite = true;
        this.add.captureFrame('capture');

        // Create animated normal map for ripples.
        this.noise = this.add.noisecell4d({
            noiseCells: [ 4, 32, 4, 4 ],
            noiseIterations: 4,
            noiseNormalMap: true,
            noiseNormalScale: 1
        }, 0, 0, this.scale.width, this.scale.height)
        .setRenderToTexture('noise-normal');

        // Show reflection.
        this.add.image(400, 500, 'capture')
        .setFlipY(true)
        .setTint(0xaabbcc)
        .enableFilters().filters.external.addDisplacement('noise-normal', 1, 1);
    }

    update ()
    {
        this.bg.tilePositionX -= 2;
        this.trees.tilePositionX -= 6;
        this.noise.noiseOffset = [
            this.noise.noiseOffset[0] - 6 / 800, // Match background scroll.
            0,
            Math.cos(this.noise.noiseOffset[0] / 10), // Evolve noise field.
            Math.sin(this.noise.noiseOffset[0] / 10),
        ];
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#301828',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] cellular noise scroll loop ==========
class Example extends Phaser.Scene
{
    noise;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/sprites/blur-bg.png');
    }

    create()
    {
        const { width, height } = this.scale;

        this.add.image(width / 2, height / 2, 'bg');

        // This technique requires 4D noise.
        this.noise = this.add.noisecell4d({
            noiseCells: [ 16, 9, 16, 16 ],
            noiseColorStart: [ 0, 0, 0, 0 ],
            noiseColorEnd: [ 1, 1, 13 / 16, 0.5 ]
        }, width / 2, height / 2, width, height)
        .setBlendMode(Phaser.BlendModes.ADD);
    }

    update (time)
    {
        const t = time / 16000;

        // Rotate in ZW.
        // THe pattern repeats, but never loses precision.
        this.noise.noiseOffset[2] = Math.cos(t);
        this.noise.noiseOffset[3] = Math.sin(t);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] cellular noise scroll z ==========
class Example extends Phaser.Scene
{
    noise2;
    noise3;

    create()
    {
        const { width, height } = this.scale;

        this.add.noisecell2d({ noiseCells: [ 5, 9] }, width * 1 / 6, height / 2, width / 3, height);
        this.noise2 = this.add.noisecell3d({ noiseCells: [ 5, 9, 1 ] }, width * 3 / 6, height / 2, width / 3, height);
        this.noise3 = this.add.noisecell4d({ noiseCells: [ 5, 9, 1, 1 ] }, width * 5 / 6, height / 2, width / 3, height);

        this.add.text(10, 10, '2D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 3 + 10, 10, '3D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width * 2 / 3 + 10, 10, '4D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }

    update (time)
    {
        // Scroll the Z axis.
        // Note that this will lose precision once it reaches high values.

        const t = time / 5000;

        // 2D noise has no extra dimension to offset.

        this.noise2.noiseOffset[2] = t;
        this.noise3.noiseOffset[2] = t;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] cellular noise scroll ==========
class Example extends Phaser.Scene
{
    noise1;
    noise2;
    noise3;

    create()
    {
        const { width, height } = this.scale;

        this.noise1 = this.add.noisecell2d({ noiseCells: [ 5, 9] }, width * 1 / 6, height / 2, width / 3, height);
        this.noise2 = this.add.noisecell3d({ noiseCells: [ 5, 9, 1 ] }, width * 3 / 6, height / 2, width / 3, height);
        this.noise3 = this.add.noisecell4d({ noiseCells: [ 5, 9, 1, 1 ] }, width * 5 / 6, height / 2, width / 3, height);

        this.add.text(10, 10, '2D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 3 + 10, 10, '3D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width * 2 / 3 + 10, 10, '4D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }

    update (time)
    {
        const t = time / 1000;

        // Circular offset.
        this.noise1.noiseOffset[0] = Math.cos(t);
        this.noise1.noiseOffset[1] = Math.sin(t);

        // Linear offset.
        // Note that precision will eventually decay - you should loop the input.
        this.noise2.noiseOffset[0] = t;

        // Multi-dimensional offset.
        this.noise3.noiseOffset[0] = t
        this.noise3.noiseOffset[1] = Math.sin(t);
        this.noise3.noiseOffset[2] = t
        this.noise3.noiseOffset[3] = Math.sin(t);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] cellular noise smooth ==========
class Example extends Phaser.Scene
{
    create()
    {
        const { width, height } = this.scale;

        this.add.noisecell2d({
            noiseCells: [ 8, 9 ],
            noiseColorStart: 0xffcc66,
            noiseColorEnd: 0x442288
        }, width / 4, height / 2, width / 2, height);

        this.add.noisecell2d({
            noiseCells: [ 8, 9 ],
            noiseColorStart: 0xccff66,
            noiseColorEnd: 0x662266,
            noiseSmoothing: 2,
            noiseMode: 2 // Render cells with smooth intersections.
        }, width * 3 / 4, height / 2, width / 2, height);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] cellular noise variation ==========
class Example extends Phaser.Scene
{
    noise2D;
    noise3D;
    noise4D;

    create()
    {
        const { width, height } = this.scale;

        this.noise2D = this.add.noisecell2d({ noiseCells: [ 5, 9] }, width * 1 / 6, height / 2, width / 3, height);
        this.noise3D = this.add.noisecell3d({ noiseCells: [ 5, 9, 4 ] }, width * 3 / 6, height / 2, width / 3, height);
        this.noise4D = this.add.noisecell4d({ noiseCells: [ 5, 9, 4, 4 ] }, width * 5 / 6, height / 2, width / 3, height);

        this.add.text(10, 10, '2D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 3 + 10, 10, '3D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width * 2 / 3 + 10, 10, '4D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }

    update (time)
    {
        const v = Math.cos(time / 1000) * 0.5 + 0.5;

        this.noise2D.noiseVariation = [ v, v ];
        this.noise3D.noiseVariation = [ v, v, v ];
        this.noise4D.noiseVariation = [ v, v, v, v ];
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] cellular noise wrap ==========
class Example extends Phaser.Scene
{
    noise;

    create()
    {
        const { width, height } = this.scale;

        // Render a noise texture with internal repetition.
        this.noise = this.add.noisecell2d({
            noiseCells: [ 8, 4 ],
            noiseWrap: [ 2, 2 ] // Wrap every 2 cells in X and Y, relative to noiseCells.
        }, 0, 0, 512, 256).setRenderToTexture('noise');

        // Render several images to show the texture tiles.
        // This happens with any integer cells:wrap ratio.
        this.add.image(width / 2 - 256, height / 2 - 128, 'noise');
        this.add.image(width / 2 + 256, height / 2 - 128, 'noise').setTint(0xff8844);
        this.add.image(width / 2 - 256, height / 2 + 128, 'noise').setTint(0x44ff88);
        this.add.image(width / 2, height / 2 + 256, 'noise').setTint(0x8844ff).setOrigin(0,1).setRotation(0.1);
    }

    update (time)
    {
        const t = time / 5000;
        this.noise.noiseOffset[0] = Math.cos(t);
        this.noise.noiseOffset[1] = Math.sin(t);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] cellular noise ==========
class Example extends Phaser.Scene
{
    create()
    {
        const { width, height } = this.scale;

        this.add.noisecell2d({ noiseCells: [ 5, 9] }, width * 1 / 6, height / 2, width / 3, height);
        this.add.noisecell3d({ noiseCells: [ 5, 9, 1 ] }, width * 3 / 6, height / 2, width / 3, height);
        this.add.noisecell4d({ noiseCells: [ 5, 9, 1, 1 ] }, width * 5 / 6, height / 2, width / 3, height);

        this.add.text(10, 10, '2D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 3 + 10, 10, '3D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width * 2 / 3 + 10, 10, '4D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] clouds with simplex noise ==========
class Example extends Phaser.Scene
{
    cloudLayers = [];

    create()
    {
        const { width, height } = this.scale;

        this.add.gradient({
            bands: [
                {
                    colorStart: 0xaa4422,
                    colorEnd: 0xffaa88,
                    colorSpace: 1
                }
            ],
            start: { x: 0, y: 1 },
            shape: { x: 0, y: -1 }
        }, width / 2, height / 2, width, height);

        const addCloudLayer = (k) => {
            const c = 1 - k * k * 0.5;
            const noise = this.add.noisesimplex3d({
                noiseOffset: [ 0, 0, k / 4 ], // Depth evolution
                noiseCells: [ 4, 4, 4 ],
                noiseIterations: 4, // Nice level of detail.
                noiseColorStart: [ 1, 1, c, 0 ], // Tint bright layers gold.
                noiseColorEnd: [ 1, c, c, 0.2 ], // Tint shadows red.
                noiseValueAdd: 0.1, // Increase open areas.
                noiseWarpAmount: 0.1,
                noiseWarpIterations: 3
            }, width / 2, height / 2 + k * 64, width / 4, width / 4)
            .setScale(5 - k / 1.7, (5 - k) / 1.7); // Simulate parallax.

            this.cloudLayers.push(noise);
        };

        // Add several layers of clouds.
        // Adjust the Z offset for every layer, so the clouds change with height.
        // This causes a lot of overdraw; you'd probably want to pre-render it in production.
        for (let i = 0; i <= 1; i += 0.05)
        {
            addCloudLayer(i);
        }
    }

    update (time)
    {
        for (const cloudLayer of this.cloudLayers)
        {
            cloudLayer.noiseOffset[0] = -time / 5000;
            cloudLayer.noiseOffset[1] = -time / 15000;
            cloudLayer.noiseFlow = time / 4000;
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] fire with simplex noise ==========
class Example extends Phaser.Scene
{
    fireNoise;
    fireWarp;
    fireRope;

    create()
    {
        const { width, height } = this.scale;

        this.add.gradient({
            bands: {
                colorStart: 0xffffff,
                colorEnd: 0x000000,
                // interpolation: 4, // Enable this for thicker fire, but with more obvious edges.
            },
            shapeMode: 2,
            start: { x: 0.5, y: 0.5 },
            shape: { x: 0.5, y: 0 }
        }, 0, 0, 256, 256).setRenderToTexture('fire-mask');

        this.fireNoise = this.add.noisesimplex2d({
            noiseCells: [ 4, 4 ],
            noiseIterations: 3,
            noiseValueAdd: 0.2
        }, 0, 0, 256, 256).setRenderToTexture('fire-noise');

        this.fireWarp = this.add.noisesimplex2d({
            noiseCells: [ 2, 2 ],
            noiseSeed: [ 11, 12 ],
            noiseIterations: 3,
            noiseNormalMap: true,
            noiseNormalScale: 2
        }, 0, 0, 256, 256).setRenderToTexture('fire-warp');

        this.add.image(128, 128, 'fire-noise');
        this.add.image(128, 128 + 256, 'fire-mask');
        this.add.image(128, 128 + 256 * 2, 'fire-warp');

        const fire = this.add.image(0, 0, 'fire-noise')
        .setOrigin(0)
        .setVisible(false)
        .enableFilters();

        fire.filters.internal.addBlend('fire-mask', Phaser.BlendModes.MULTIPLY);
        fire.filters.internal.addDisplacement('fire-warp', 1, 1);
        fire.filters.internal.addGradientMap({
            ramp: [
                {
                    colorStart: [ 0, 0, 0, 0 ], // Transparent
                    colorEnd: [ 0.5, 0.1, 0.1 ],
                    size: 0.1
                },
                {
                    colorStart: [ 0.5, 0.1, 0.1 ],
                    colorEnd: [ 1, 1, 0.3 ],
                    size: 0.3
                },
                {
                    colorStart: [ 1, 1, 0.3 ],
                    colorEnd: [ 1, 1, 1 ],
                    size: 0.7
                },
            ]
        });

        const fireTexture = this.add.renderTexture(128 + 256, 128, 256, 256)
        .setRenderMode('all', true)
        .clear()
        .draw(fire);

        fireTexture.saveTexture('fire');


        // This is one way you might stylize fire.
        const fireSprite = this.add.image(128 + 256, 128 + 256, 'fire')
        .enableFilters();

        fireSprite.filters.internal.addQuantize({
            mode: 1,
            steps: [ 16, 2, 2, 1 ],
            // dither: true
        });
        fireSprite.filters.internal.addBlocky();


        // This is a way to sculpt fire to your needs.
        this.fireRope = this.add.rope(width * 3 / 4 - 256, height * 5 / 7, 'fire', null, 16, false);
        this.fireRope.setScale(0.5);
        this.add.pointlight(this.fireRope.x, this.fireRope.y, 0xffcc88, 128, 0.2);


        // This is a surprisingly effective way to use several fire particles together.
        // They don't actually move!
        // They seem to accelerate and disperse as they rise by increasing sprite scale with height.
        // They seem to swirl by varying sprite rotation.
        const compScale = 0.75;
        const compCount = 16;
        for (let i = 0; i < compCount; i++)
        {
            const x = Math.random() * 128 * compScale;
            const y = (i * i / compCount + Math.random()) * 32 * compScale;
            const fire = this.add.image(1000 + x, 500 - y, 'fire')
            .setBlendMode(Phaser.BlendModes.ADD)
            .setRotation(Math.random() - 0.5)
            .setAlpha(1 - i * i / compCount / compCount)
            .setScale((Math.random() * 0.5 + 0.25 + i / compCount) * compScale);
        }
    }

    update (time)
    {
        const t = time / 1000;

        this.fireNoise.noiseOffset[1] = -t * 6;
        this.fireNoise.noiseFlow = t * 2;

        this.fireWarp.noiseOffset[1] = -t * 2;
        this.fireWarp.noiseFlow = t * 2;

        // Animate fireRope.
        const pointCount = this.fireRope.points.length;
        const fireRopePoints = [];
        for (let i = 0; i < pointCount; i++)
        {
            const flail = 1 - (i + 1) / pointCount;
            fireRopePoints.push({
                x: Math.sin(t * 8 + i / 4) * flail * 128 + flail * 256,
            y: -768 * flail + Math.sin(t * 7 + i / 5) * 128 * flail
            });
        }
        this.fireRope.setPoints(fireRopePoints);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] heat haze with simplex noise ==========
class Example extends Phaser.Scene
{
    noise;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/pics/space-wreck.jpg');
        this.load.image('chillno', 'assets/pics/touhou1.png');
    }

    create()
    {
        const { width, height } = this.scale;

        this.noise = this.add.noisesimplex2d({
            noiseCells: [ 9, 9 ],
            noiseIterations: 2,
            noiseNormalMap: true,
        }, 0, 0, width / 8, height / 8).setRenderToTexture('noise');

        const bg = this.add.image(width / 2, height / 2 + 128, 'bg').setScale(1.7);

        bg.enableFilters().filters.internal.addDisplacement('noise', 0.1);

        this.add.image(400, height, 'chillno').setOrigin(0, 1);
    }

    update (time)
    {
        const t = time / 1000;

        this.noise.noiseFlow = t % (Math.PI * 2);
        this.noise.noiseOffset = [ -t, -t ];
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] reflections with simplex noise ==========
class Example extends Phaser.Scene
{
    noise;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/spookysky.jpg');
    }

    create()
    {
        const { width, height } = this.scale;

        this.noise = this.add.noisesimplex2d({
            noiseCells: [ 4, 32 ],
            noiseNormalMap: true,
            noiseNormalScale: 0.3,
            noiseWarpAmount: 1
        }, 0, 0, width, height).setRenderToTexture('noise-normal');

        // Create a blank texture.
        this.textures.addFlatColor('blank', width, height, 0xffffff, 1);

        const bg = this.add.image(width / 2, height / 2, 'blank').setFlipY(true);

        bg.enableFilters().filters.internal.addImageLight({
            environmentMap: 'bg',
            normalMap: 'noise-normal',
            bulge: 1
        });
    }

    update (time)
    {
        const t = time / 800;

        this.noise.noiseFlow = t % (Math.PI * 2);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise flow ==========
class Example extends Phaser.Scene
{
    noise2d;
    noise3d;

    create()
    {
        const { width, height } = this.scale;

        this.noise2d = this.add.noisesimplex2d({
            noiseCells: [ 8, 9 ],
            noiseIterations: 3,
            noiseColorStart: 0xffaa88,
            noiseColorEnd: 0x442266
        }, width / 4, height / 2, width / 2, height);

        this.noise3d = this.add.noisesimplex3d({
            noiseCells: [ 8, 9, 4 ],
            noiseIterations: 3,
            noiseColorStart: 0x22dd22,
            noiseColorEnd: 0x662244
        }, width * 3 / 4, height / 2, width / 2, height);

        this.add.text(10, 10, '2D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 2 + 10, 10, '3D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }

    update (time)
    {
        // Prevent long-term precision loss.
        // Flow is cyclic, every 2PI radians.
        const t = (time / 1000) % (Math.PI * 2);

        this.noise2d.noiseFlow = t;
        this.noise3d.noiseFlow = t;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise iteration sculpting ==========
class Example extends Phaser.Scene
{
    noise1;
    noise2;
    noise3;
    noise4;

    create()
    {
        const { width, height } = this.scale;

        // Four variants, differing only in noise adjustments.

        this.noise1 = this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseIterations: 2
        }, width * 1 / 8, height / 2, width / 4, height);

        this.noise2 = this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseIterations: 2,
            noiseDetailPower: 4 // Increase detail quickly.
        }, width * 3 / 8, height / 2, width / 4, height);

        this.noise3 = this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseIterations: 2,
            noiseContributionPower: 1 // Subsequent octaves decay slower.
        }, width * 5 / 8, height / 2, width / 4, height);

        this.noise4 = this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseIterations: 2,
            noiseFlowPower: 8 // Subsequent octaves flow faster
        }, width * 7 / 8, height / 2, width / 4, height);

        this.add.text(10, 10, 'Default iteration', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 4 + 10, 10, 'Detail +', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 2 + 10, 10, 'Contribution decay -', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width * 3 / 4 + 10, 10, 'Flow +', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }

    update (time)
    {
        const t = (time / 1000) % (Math.PI * 2);

        this.noise1.noiseFlow = t;
        this.noise2.noiseFlow = t;
        this.noise3.noiseFlow = t;
        this.noise4.noiseFlow = t;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise iterations 2d ==========
class Example extends Phaser.Scene
{
    create()
    {
        const { width, height } = this.scale;

        this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ]
        }, width * 1 / 8, height / 2, width / 4, height);
        this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseIterations: 2
        }, width * 3 / 8, height / 2, width / 4, height);
        this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseIterations: 3
        }, width * 5 / 8, height / 2, width / 4, height);
        this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseIterations: 4
        }, width * 7 / 8, height / 2, width / 4, height);

        this.add.text(10, 10, '1 iteration', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 4 + 10, 10, '2 iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 2 + 10, 10, '3 iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width * 3 / 4 + 10, 10, '4 iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise iterations 3d ==========
class Example extends Phaser.Scene
{
    create()
    {
        const { width, height } = this.scale;

        this.add.noisesimplex3d({
            noiseCells: [ 4, 9, 4 ]
        }, width * 1 / 8, height / 2, width / 4, height);
        this.add.noisesimplex3d({
            noiseCells: [ 4, 9, 4 ],
            noiseIterations: 2
        }, width * 3 / 8, height / 2, width / 4, height);
        this.add.noisesimplex3d({
            noiseCells: [ 4, 9, 4 ],
            noiseIterations: 3
        }, width * 5 / 8, height / 2, width / 4, height);
        this.add.noisesimplex3d({
            noiseCells: [ 4, 9, 4 ],
            noiseIterations: 4
        }, width * 7 / 8, height / 2, width / 4, height);

        this.add.text(10, 10, '1 iteration', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 4 + 10, 10, '2 iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 2 + 10, 10, '3 iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width * 3 / 4 + 10, 10, '4 iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise normal map ==========
class Example extends Phaser.Scene
{
    create()
    {
        const { width, height } = this.scale;

        this.noise1 = this.add.noisesimplex2d({
            noiseCells: [ 3, 4 ],
            noiseIterations: 4,
            noiseValueFactor: 0.4 // Eliminates some regions where octaves add > 1.
        }, width * 1 / 4, height / 2, width / 2, height);

        this.noise2 = this.add.noisesimplex2d({
            noiseCells: [ 3, 4 ],
            noiseIterations: 4,
            noiseValueFactor: 0.4,
            noiseNormalMap: true,
            noiseNormalScale: 8
        }, width * 3 / 4, height / 2, width / 2, height);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise offset ==========
class Example extends Phaser.Scene
{
    cloudLayers = [];

    create()
    {
        const { width, height } = this.scale;

        this.add.gradient({
            bands: [
                {
                    colorStart: 0x2244aa,
                    colorEnd: 0x88aaff
                }
            ],
            start: { x: 0, y: 1 },
            shape: { x: 0, y: -1 }
        }, width / 2, height / 2, width, height);

        const addCloudLayer = (k) => {
            const c = 1 - k * k * 0.3;
            const noise = this.add.noisesimplex3d({
                noiseOffset: [ 0, 0, k / 4 ], // Depth evolution
                noiseCells: [ 4, 4, 4 ],
                noiseIterations: 4, // Nice level of detail.
                noiseColorStart: [ c, c, c, 0 ],
                noiseColorEnd: [ c, c, 1, 0.2 ], // Tint shadows blue.
                noiseValueAdd: 0.1 // Increase open areas.
            }, width / 2, height / 2 + k * 64, width / 4, width / 4)
            .setScale(5 - k / 1.7, (5 - k) / 1.7); // Simulate parallax.

            this.cloudLayers.push(noise);
        };

        // Add several layers of clouds.
        // Adjust the Z offset for every layer, so the clouds change with height.
        // This causes a lot of overdraw; you'd probably want to pre-render it in production.
        for (let i = 0; i <= 1; i += 0.05)
        {
            addCloudLayer(i);
        }
    }

    update (time)
    {
        for (const cloudLayer of this.cloudLayers)
        {
            cloudLayer.noiseOffset[0] = -time / 5000;
            cloudLayer.noiseOffset[1] = -time / 15000;
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise period ==========
class Example extends Phaser.Scene
{
    create()
    {
        const { width, height } = this.scale;

        this.add.noisesimplex2d({
            noiseCells: [ 8, 9 ],
            noisePeriod: [ 4, 3 ],
            noiseIterations: 2
        }, width / 4, height / 2, width / 2, height);

        this.add.noisesimplex3d({
            noiseCells: [ 8, 9, 8 ],
            noisePeriod: [ 4, 3, 4 ],
            noiseIterations: 2
        }, width * 3 / 4, height / 2, width / 2, height);

        this.add.text(10, 10, '2D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 2 + 10, 10, '3D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise warp iteration sculpting ==========
class Example extends Phaser.Scene
{
    noise1;
    noise2;
    noise3;
    noise4;

    create()
    {
        const { width, height } = this.scale;

        // Four variants, differing only in noise warp adjustments.

        this.noise1 = this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseWarpAmount: 0.5,
            noiseWarpIterations: 2
        }, width * 1 / 8, height / 2, width / 4, height);

        this.noise2 = this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseWarpAmount: 0.5,
            noiseWarpIterations: 2,
            noiseWarpDetailPower: 4 // Increase detail quickly.
        }, width * 3 / 8, height / 2, width / 4, height);

        this.noise3 = this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseWarpAmount: 0.5,
            noiseWarpIterations: 2,
            noiseWarpContributionPower: 1 // Subsequent octaves decay slower.
        }, width * 5 / 8, height / 2, width / 4, height);

        this.noise4 = this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseWarpAmount: 0.5,
            noiseWarpIterations: 2,
            noiseWarpFlowPower: 8 // Subsequent octaves flow faster
        }, width * 7 / 8, height / 2, width / 4, height);

        this.add.text(10, 10, 'Default warp', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 4 + 10, 10, 'Detail +', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 2 + 10, 10, 'Contribution decay -', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width * 3 / 4 + 10, 10, 'Flow +', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }

    update (time)
    {
        const t = (time / 1000) % (Math.PI * 2);

        this.noise1.noiseFlow = t;
        this.noise2.noiseFlow = t;
        this.noise3.noiseFlow = t;
        this.noise4.noiseFlow = t;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise warp iterations 2d ==========
class Example extends Phaser.Scene
{
    create()
    {
        const { width, height } = this.scale;

        this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseWarpAmount: 0.5
        }, width * 1 / 8, height / 2, width / 4, height);
        this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseWarpAmount: 0.5,
            noiseWarpIterations: 2
        }, width * 3 / 8, height / 2, width / 4, height);
        this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseWarpAmount: 0.5,
            noiseWarpIterations: 3
        }, width * 5 / 8, height / 2, width / 4, height);
        this.add.noisesimplex2d({
            noiseCells: [ 4, 9 ],
            noiseWarpAmount: 0.5,
            noiseWarpIterations: 4
        }, width * 7 / 8, height / 2, width / 4, height);

        this.add.text(10, 10, '1 warp iteration', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 4 + 10, 10, '2 warp iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 2 + 10, 10, '3 warp iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width * 3 / 4 + 10, 10, '4 warp iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise warp iterations 3d ==========
class Example extends Phaser.Scene
{
    create()
    {
        const { width, height } = this.scale;

        this.add.noisesimplex3d({
            noiseCells: [ 4, 9, 4 ],
            noiseWarpAmount: 0.5
        }, width * 1 / 8, height / 2, width / 4, height);
        this.add.noisesimplex3d({
            noiseCells: [ 4, 9, 4 ],
            noiseWarpAmount: 0.5,
            noiseWarpIterations: 2
        }, width * 3 / 8, height / 2, width / 4, height);
        this.add.noisesimplex3d({
            noiseCells: [ 4, 9, 4 ],
            noiseWarpAmount: 0.5,
            noiseWarpIterations: 3
        }, width * 5 / 8, height / 2, width / 4, height);
        this.add.noisesimplex3d({
            noiseCells: [ 4, 9, 4 ],
            noiseWarpAmount: 0.5,
            noiseWarpIterations: 4
        }, width * 7 / 8, height / 2, width / 4, height);

        this.add.text(10, 10, '1 warp iteration', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 4 + 10, 10, '2 warp iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 2 + 10, 10, '3 warp iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width * 3 / 4 + 10, 10, '4 warp iterations', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise warp ==========
class Example extends Phaser.Scene
{
    noise2d;
    noise3d;

    create()
    {
        const { width, height } = this.scale;

        this.noise2d = this.add.noisesimplex2d({
            noiseCells: [ 8, 9 ],
            noiseIterations: 3,
            noiseColorEnd: 0x88ff88
        }, width / 4, height / 2, width / 2, height);

        this.noise3d = this.add.noisesimplex3d({
            noiseCells: [ 8, 9, 4 ],
            noiseIterations: 3,
            noiseColorEnd: 0x8888ff
        }, width * 3 / 4, height / 2, width / 2, height);

        this.add.text(10, 10, '2D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 2 + 10, 10, '3D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }

    update (time)
    {
        const t = time / 1000;

        this.noise2d.noiseWarpAmount = Math.sin(t) * 0.5 + 0.5;
        this.noise3d.noiseWarpAmount = Math.sin(t) * 0.5 + 0.5;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise wrap toggle ==========
class Example extends Phaser.Scene
{
    noise;
    toggle = false;

    create()
    {
        const { width, height } = this.scale;

        this.noise = this.add.noisesimplex2d({
            noiseCells: [ 8, 4 ],
            noiseSeed: [ 3, 2 ], // Eliminates some distracting details
            noiseIterations: 4,
            noiseColorStart: 0x446688,
            noiseColorEnd: 0xbbffaa,
        }, width / 4, height / 2, width / 2, height / 2)
        .setRenderToTexture('noise');

        this.add.image(0, 0, 'noise').setOrigin(0);
        this.add.image(0, height / 2, 'noise').setOrigin(0);
        this.add.image(width / 2, 0, 'noise').setOrigin(0);
        this.add.image(width / 2, height / 2, 'noise').setOrigin(0);

        this.add.text(10, 10, 'Click to toggle wrap', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);

        this.input.on('pointerdown', () => {
            this.toggle = !this.toggle;
            if (this.toggle)
            {
                this.noise.noisePeriod = [ 0, 0 ];
            }
            else
            {
                this.noise.noisePeriod = [ 8, 4 ];
            }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > noise] simplex noise ==========
class Example extends Phaser.Scene
{
    create()
    {
        const { width, height } = this.scale;

        this.add.noisesimplex2d({
            noiseCells: [ 8, 9 ],
        }, width / 4, height / 2, width / 2, height);

        this.add.noisesimplex3d({
            noiseCells: [ 8, 9, 8 ],
        }, width * 3 / 4, height / 2, width / 2, height);

        this.add.text(10, 10, '2D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
        this.add.text(width / 2 + 10, 10, '3D', { fontSize: 24 }).setStroke('#ff8844', 2).setShadow(2, 2, '#333333', 2, true, false);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


