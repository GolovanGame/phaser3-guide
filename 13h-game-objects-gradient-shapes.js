// ========== [game objects > gradient] animate gradient offset ==========
class Example extends Phaser.Scene
{
    gradient;

    preload ()
    {
        this.load.image('sky', 'assets/skies/chrome.png');
    }

    create ()
    {
        this.gradient = this.add.gradient({
            repeatMode: 3, // TRIANGULAR
            start: { x: 0.5, y: 0.5 },
            shape: { x: 0.02, y: 0 },
            shapeMode: 2, // RADIAL
            dither: true,
            bands: [
                {
                    colorStart: 0xffffff,
                    colorEnd: 0x000000,
                    interpolation: 2
                }
            ]
        }, 400, 300, 800, 600);

        // Necessary for captureFrame:
        this.cameras.main.setForceComposite(true);
        this.add.captureFrame('ripples');

        this.add.image(400, 300, 'sky')
        .setScale(1.1)
        .setAlpha(0.9)
        .enableFilters()
        .filters.internal.addDisplacement('ripples');
    }

    update (time)
    {
        this.gradient.offset = time / 400;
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


// ========== [game objects > gradient] create normal map with gradients ==========
class Example extends Phaser.Scene
{
    image;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('grass', 'assets/skies/grass.jpg');
    }

    create ()
    {
        this.image = this.add.image(400, 300, 'grass');

        // Create a normal map for a sphere.
        // A spherical normal map decomposes quite simply:
        // - Blue channel: Radial gradient, flat blue into curving black at the edge.
        // - Green channel: Linear gradient, green at top, black at bottom.
        // - Red channel: Linear gradient, red at right, black at left.

        const normalWidth = 600;
        const normalHeight = 600;
        const halfNormalWidth = normalWidth / 2;
        const halfNormalHeight = normalHeight / 2;

        this.normGradB = this.add.gradient({
            bands: [
                {
                    colorStart: 0x0000ff,
                    colorEnd: 0x00007f,
                    interpolation: 4
                }
            ],
            start: { x: 0.5, y: 0.5 },
            shape: { x: 0.5, y: 0 },
            shapeMode: 2,
            repeatMode: 1
        }, halfNormalWidth, halfNormalHeight, normalWidth, normalHeight);

        this.normGradR = this.add.gradient({
            bands: [
                {
                    colorStart: 0xFF0000,
                    colorEnd: 0x000000
                }
            ],
            start: { x: 1, y: 0.5 },
            shape: { x: -1, y: 0 },
            shapeMode: 0,
            repeatMode: 1
        }, halfNormalWidth, halfNormalHeight, normalWidth, normalHeight);
        this.normGradR.setBlendMode(Phaser.BlendModes.ADD);

        this.normGradG = this.add.gradient({
            bands: [
                {
                    colorStart: 0x00ff00,
                    colorEnd: 0x000000
                }
            ],
            start: { x: 0.5, y: 0 },
            shape: { x: 0, y: 1 },
            shapeMode: 0,
            repeatMode: 1
        }, halfNormalWidth, halfNormalHeight, normalWidth, normalHeight);
        this.normGradG.setBlendMode(Phaser.BlendModes.ADD);

        // Place the gradients in a Container to be masked.
        this.normContainer = this.add.container(0, 0, [this.normGradB, this.normGradG, this.normGradR]);
        Phaser.Actions.AddMaskShape(this.normContainer, {
            region: { x: 0, y: 0, width: 600, height: 600}
        });

        // Render the gradient container to a normal map.
        this.normDT = this.textures.addDynamicTexture("normDT", 600, 600);
        this.normDT.draw(this.normContainer).render();

        // Now that we have a normal map, clean up.
        this.normContainer.destroy();


        // Create a flat white texture at a large size.
        this.textures.addFlatColor("flatWhite", 600, 600, 0xffffff, 1);


        // Use the normal map as a reflective orb.
        this.orb = this.add.gradient({
            bands: [
                {
                    colorStart: 0xeeeeee,
                    colorEnd: 0xddddff,
                    interpolation: 4
                }
            ],
            start: { x: 0.5, y: 0.5 },
            shape: { x: 0.5, y: 0 },
            shapeMode: 2,
            repeatMode: 1
        }, 200, 300, 300, 300);
        this.orb.enableFilters();
        this.imgLight = this.orb.filters.internal.addImageLight({
            normalMap: "normDT",
            environmentMap: "grass"
        });

        // Display the rendered normal map.
        this.normMapImg = this.add.image(600, 300, "normDT")
        .setScale(0.5);
    }

    update (time, delta)
    {
        this.imgLight.viewMatrix.identity().rotateX(time / 1000);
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


// ========== [game objects > gradient] gauge with masked gradient ==========
class Example extends Phaser.Scene
{
    graphics;

    create ()
    {
        // Asymmetrical conic gradient creates color that changes with angle.
        const gradient = this.add.gradient({
            shapeMode: 4, // CONIC_ASYMMETRIC
            bands: { colorStart: 0x22ff22, colorEnd: 0xff2222, colorSpace: 1 },
            start: { x: 0.5, y: 0.5 }, // Start at middle
            shape: { x: 0, y: 0.5 }
        }, 400, 350, 600, 600);

        // Create an arc to act as the gauge.
        const graphics = this.add.graphics();
        graphics.lineStyle(64, 0xffffff, 1);
        graphics.beginPath();
        graphics.arc(400, 350, 260, Phaser.Math.DegToRad(30), Phaser.Math.DegToRad(150), true);
        graphics.strokePath();
        graphics.setVisible(false);

        // Mask the gradient with the arc.
        gradient.enableFilters().filters.external.addMask(graphics);

        this.graphics = graphics;
    }

    update (time)
    {
        // Animate the gauge to rise and fall.
        const graphics = this.graphics;
        graphics.clear();
        graphics.lineStyle(64, 0xffffff, 1);
        graphics.beginPath();
        graphics.arc(400, 350, 260, Phaser.Math.DegToRad(30 - 240 * (0.5 + 0.5 * Math.sin(time / 1200)) + 4 * (0.5 + 0.5 * Math.sin(time / 3.3))), Phaser.Math.DegToRad(150), true);
        graphics.strokePath();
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


// ========== [game objects > gradient] gradient flare ==========
class Example extends Phaser.Scene
{
    gradient;

    preload ()
    {
        this.load.image('zod', 'assets/pics/zod4.png');
    }

    create ()
    {
        const zod = this.add.image(400, 300, 'zod');
        Phaser.Actions.FitToRegion(zod, 1);

        this.gradient = this.add.gradient({
            repeatMode: 1, // TRUNCATE
            start: { x: 0.5, y: 0.5 },
            shape: { x: 0.5, y: 0 },
            shapeMode: 2, // RADIAL
            bands: [
                {
                    colorStart: [ 0.5, 1, 1, 0 ],
                    colorEnd: [ 1, 1, 1, 1 ],
                    interpolation: 4,
                    start: 0.2,
                    end: 0.4
                },
                {
                    colorStart: [ 1, 1, 1, 1 ],
                    colorEnd: [ 1, 0.7, 0.3, 0 ],
                    interpolation: 3,
                    start: 0.4,
                    end: 0.8
                },
                {
                    colorStart: [ 0, 0, 0, 0 ],
                    colorEnd: [ 0, 0, 0, 0 ],
                    start: 0.8,
                    end: 1
                }
            ]
        }, 335, 215, 400, 400);
    }

    update (time)
    {
        this.gradient.offset = 0.03 * Math.sin(time / 1000);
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


// ========== [game objects > gradient] gradient repeat mode 0 extend ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.add.gradient({
            repeatMode: 0, // EXTEND
            start: { x: 0.25, y: 0.5 },
            shape: { x: 0.5, y: 0 }
        }, 400, 300, 800, 400);

        // Highlight central gradient unit.
        this.add.rectangle(400, 300, 400, 400).setStrokeStyle(1, 0xff0000, 0.5);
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


// ========== [game objects > gradient] gradient repeat mode 1 truncate ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.add.gradient({
            repeatMode: 1, // TRUNCATE
            start: { x: 0.25, y: 0.5 },
            shape: { x: 0.5, y: 0 }
        }, 400, 300, 800, 400);

        // Highlight central gradient unit.
        this.add.rectangle(400, 300, 400, 400).setStrokeStyle(1, 0xff0000, 0.5);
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


// ========== [game objects > gradient] gradient repeat mode 2 sawtooth ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.add.gradient({
            repeatMode: 2, // SAWTOOTH
            start: { x: 0.25, y: 0.5 },
            shape: { x: 0.25, y: 0 }
        }, 400, 300, 800, 400);

        // Highlight central gradient unit.
        this.add.rectangle(300, 300, 200, 400).setStrokeStyle(1, 0xff0000, 0.5);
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


// ========== [game objects > gradient] gradient repeat mode 3 triangular ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.add.gradient({
            repeatMode: 3, // TRIANGULAR
            start: { x: 0.25, y: 0.5 },
            shape: { x: 0.25, y: 0 }
        }, 400, 300, 800, 400);

        // Highlight central gradient unit.
        this.add.rectangle(300, 300, 200, 400).setStrokeStyle(1, 0xff0000, 0.5);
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


// ========== [game objects > gradient] gradient shape mode bilinear ==========
class Example extends Phaser.Scene
{
    bg;
    gradient;

    create ()
    {
        // Sneaky background gradient
        this.bg = this.add.gradient({
            shapeMode: 0,
            direction: Math.PI / 2,
            bands: [
                {
                    colorStart: 0x6699bb,
                    colorEnd: 0x000000,
                    colorSpace: 1,
                    interpolation: 4,
                }
            ]
        }, 400, 300, 1400, 800)
        .setRotation(-0.25);

        this.gradient = this.add.gradient({
            shapeMode: 1, // BILINEAR
            start: { x: 0.5, y: 0.5 }, // Start at middle
            shape: { x: 0.25, y: 0.25 } // Transition towards bottom right
        }, 400, 300, 400, 400);
    }

    update (time, delta)
    {
        const t = this.game.loop.time;
        this.bg.rotation = 0.25 * Math.sin(t / 3000);
        this.gradient.rotation = 0.03 * Math.sin(t / 1234);
        this.gradient.setPosition(
            400 + 16 * Math.sin(t / 876),
            300 + 16 * Math.sin(t / 765)
        );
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


// ========== [game objects > gradient] gradient shape mode conic asymmetric ==========
class Example extends Phaser.Scene
{
    bg;
    gradient;

    create ()
    {
        // Sneaky background gradient
        this.bg = this.add.gradient({
            repeatMode: 2,
            shapeMode: 1,
            shape: { x: 0, y: 0.3 },
            bands: [
                {
                    colorStart: 0xbb9966,
                    colorEnd: 0x996666,
                    colorSpace: 1,
                    interpolation: 2,
                }
            ]
        }, 400, 300, 1400, 800)
        .setRotation(-0.25);

        this.gradient = this.add.gradient({
            shapeMode: 4, // CONIC_ASYMMETRIC
            bands: { colorStart: 0xffffff, colorEnd: 0x000000 },
            start: { x: 0.5, y: 0.5 }, // Start at middle
            shape: { x: 0.5, y: 0 } // Transition towards edge
        }, 400, 300, 400, 400);
    }

    update (time, delta)
    {
        const t = this.game.loop.time;
        this.bg.rotation = 0.25 * Math.sin(t / 3000);
        this.gradient.rotation = 0.03 * Math.sin(t / 1234);
        this.gradient.setPosition(
            400 + 16 * Math.sin(t / 876),
            300 + 16 * Math.sin(t / 765)
        );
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


// ========== [game objects > gradient] gradient shape mode conic symmetric ==========
class Example extends Phaser.Scene
{
    bg;
    gradient;

    create ()
    {
        // Sneaky background gradient
        this.bg = this.add.gradient({
            repeatMode: 3,
            shapeMode: 1,
            shape: { x: 0, y: 0.3 },
            bands: [
                {
                    colorStart: 0x66bb99,
                    colorEnd: 0x9966bb,
                    colorSpace: 1,
                    interpolation: 2,
                }
            ]
        }, 400, 300, 1400, 800)
        .setRotation(-0.25);

        this.gradient = this.add.gradient({
            shapeMode: 3, // CONIC_SYMMETRIC
            bands: { colorStart: 0xffffff, colorEnd: 0x000000 },
            start: { x: 0.5, y: 0.5 }, // Start at middle
            shape: { x: 0.5, y: 0 } // Transition towards edge
        }, 400, 300, 400, 400);
    }

    update (time, delta)
    {
        const t = this.game.loop.time;
        this.bg.rotation = 0.25 * Math.sin(t / 3000);
        this.gradient.rotation = 0.03 * Math.sin(t / 1234);
        this.gradient.setPosition(
            400 + 16 * Math.sin(t / 876),
            300 + 16 * Math.sin(t / 765)
        );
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


// ========== [game objects > gradient] gradient shape mode linear ==========
class Example extends Phaser.Scene
{
    bg;
    gradient;

    create ()
    {
        // Sneaky background gradient
        this.bg = this.add.gradient({
            shapeMode: 2,
            start: { x: 0.5, y: 0.5 },
            shape: { x: 0, y: 0.55 },
            bands: [
                {
                    colorStart: 0x442211,
                    colorEnd: 0x6699bb,
                    colorSpace: 1,
                    interpolation: 4,
                }
            ]
        }, 400, 300, 1400, 800)
        .setRotation(-0.25);

        this.gradient = this.add.gradient({
            shapeMode: 0, // LINEAR
        }, 400, 300, 400, 400);

        // Or, because this is default:
        // this.gradient = this.add.gradient({}, 400, 300, 400, 400);
    }

    update (time, delta)
    {
        const t = this.game.loop.time;
        this.bg.rotation = 0.25 * Math.sin(t / 3000);
        this.gradient.rotation = 0.03 * Math.sin(t / 1234);
        this.gradient.setPosition(
            400 + 16 * Math.sin(t / 876),
            300 + 16 * Math.sin(t / 765)
        );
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


// ========== [game objects > gradient] gradient shape mode radial ==========
class Example extends Phaser.Scene
{
    bg;
    gradient;

    create ()
    {
        // Sneaky background gradient
        this.bg = this.add.gradient({
            repeatMode: 3,
            shapeMode: 1,
            start: { x: 0.5, y: 0.5 },
            shape: { x: 0, y: 0.3 },
            bands: [
                {
                    colorStart: 0x6699bb,
                    colorEnd: 0x996699,
                    colorSpace: 1,
                    interpolation: 2,
                }
            ]
        }, 400, 300, 1400, 800)
        .setRotation(-0.25);

        this.gradient = this.add.gradient({
            shapeMode: 2, // RADIAL
            bands: { colorStart: 0xffffff, colorEnd: 0x000000 },
            start: { x: 0.5, y: 0.5 }, // Start at middle
            shape: { x: 0.5, y: 0 } // Transition towards edge
        }, 400, 300, 400, 400);
    }

    update (time, delta)
    {
        const t = this.game.loop.time;
        this.bg.rotation = 0.25 * Math.sin(t / 3000);
        this.gradient.rotation = 0.03 * Math.sin(t / 1234);
        this.gradient.setPosition(
            400 + 16 * Math.sin(t / 876),
            300 + 16 * Math.sin(t / 765)
        );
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


// ========== [game objects > gradient] weird gradient offsets ==========
class Example extends Phaser.Scene
{
    create ()
    {
        // Bilinear offset is mirrored.
        const bilinear = this.add.gradient({
            repeatMode: 2, // SAWTOOTH
            shapeMode: 1, // BILINEAR
            start: { x: 0.5, y: 0.5 },
            shape: { x: 0.1, y: 0 },
            bands: {
                colorStart: 0xcccccc,
                colorEnd: 0x8899cc,
            }
        }, 640, 360, 1280, 720);
        this.bilinear = bilinear;

        // Symmetric conic offset is kaleidoscopic,
        // as the offset shifts the symmetry point.
        const conicSymmetric = this.add.gradient({
            repeatMode: 2, // SAWTOOTH
            shapeMode: 3, // CONIC_SYMMETRIC
            start: { x: 0.5, y: 0.5 },
            shape: { x: 1, y: 0 },
            bands: {
                colorStart: 0xff8844,
                colorEnd: 0x8844ff,
                colorSpace: 1
            }
        }, 320, 256, 384, 384);
        this.conicSymmetric = conicSymmetric;
        Phaser.Actions.AddMaskShape(conicSymmetric, { useInternal: true, region: { x: 0, y: 0, width: 384, height: 384 } });

        // Asymmetric conic is actually fine.
        const conicAsymmetric = this.add.gradient({
            repeatMode: 2, // SAWTOOTH
            shapeMode: 4, // CONIC_ASYMMETRIC
            start: { x: 0.5, y: 0.5 },
            shape: { x: 1, y: 0 },
            bands: {
                colorStart: 0x44ff88,
                colorEnd: 0xff8844,
                colorSpace: 1
            }
        }, 960, 256, 384, 384);
        this.conicAsymmetric = conicAsymmetric;
        Phaser.Actions.AddMaskShape(conicAsymmetric, { useInternal: true, region: { x: 0, y: 0, width: 384, height: 384 } });

        // You can instead reshape a symmetric conic gradient.
        // See `update`.
        const conicReshape = this.add.gradient({
            repeatMode: 2, // SAWTOOTH
            shapeMode: 3, // CONIC_SYMMETRIC
            start: { x: 0.5, y: 0.5 },
            shape: { x: 1, y: 0 },
            bands: {
                colorStart: 0xffcc44,
                colorEnd: 0x4488ff,
                colorSpace: 1
            }
        }, 640, 512, 384, 384);
        this.conicReshape = conicReshape;
        Phaser.Actions.AddMaskShape(conicReshape, { useInternal: true, region: { x: 0, y: 0, width: 384, height: 384 } });
    }

    update (time)
    {
        this.bilinear.offset = time / 1000;
        this.conicSymmetric.offset = time / 1000;
        this.conicAsymmetric.offset = time / 1000;

        // Reshape symmetric cone gradient to point in a different direction.
        // Shape is a Vector2 so supports many useful methods.
        this.conicReshape.shape.setAngle(time * Math.PI / 1000);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 1280,
    height: 720,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > gradient] animate gradient offset ==========
class Example extends Phaser.Scene
{
    gradient;

    preload ()
    {
        this.load.image('sky', 'assets/skies/chrome.png');
    }

    create ()
    {
        this.gradient = this.add.gradient({
            repeatMode: 3, // TRIANGULAR
            start: { x: 0.5, y: 0.5 },
            shape: { x: 0.02, y: 0 },
            shapeMode: 2, // RADIAL
            dither: true,
            bands: [
                {
                    colorStart: 0xffffff,
                    colorEnd: 0x000000,
                    interpolation: 2
                }
            ]
        }, 400, 300, 800, 600);

        // Necessary for captureFrame:
        this.cameras.main.setForceComposite(true);
        this.add.captureFrame('ripples');

        this.add.image(400, 300, 'sky')
        .setScale(1.1)
        .setAlpha(0.9)
        .enableFilters()
        .filters.internal.addDisplacement('ripples');
    }

    update (time)
    {
        this.gradient.offset = time / 400;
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


// ========== [game objects > gradient] create normal map with gradients ==========
class Example extends Phaser.Scene
{
    image;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('grass', 'assets/skies/grass.jpg');
    }

    create ()
    {
        this.image = this.add.image(400, 300, 'grass');

        // Create a normal map for a sphere.
        // A spherical normal map decomposes quite simply:
        // - Blue channel: Radial gradient, flat blue into curving black at the edge.
        // - Green channel: Linear gradient, green at top, black at bottom.
        // - Red channel: Linear gradient, red at right, black at left.

        const normalWidth = 600;
        const normalHeight = 600;
        const halfNormalWidth = normalWidth / 2;
        const halfNormalHeight = normalHeight / 2;

        this.normGradB = this.add.gradient({
            bands: [
                {
                    colorStart: 0x0000ff,
                    colorEnd: 0x00007f,
                    interpolation: 4
                }
            ],
            start: { x: 0.5, y: 0.5 },
            shape: { x: 0.5, y: 0 },
            shapeMode: 2,
            repeatMode: 1
        }, halfNormalWidth, halfNormalHeight, normalWidth, normalHeight);

        this.normGradR = this.add.gradient({
            bands: [
                {
                    colorStart: 0xFF0000,
                    colorEnd: 0x000000
                }
            ],
            start: { x: 1, y: 0.5 },
            shape: { x: -1, y: 0 },
            shapeMode: 0,
            repeatMode: 1
        }, halfNormalWidth, halfNormalHeight, normalWidth, normalHeight);
        this.normGradR.setBlendMode(Phaser.BlendModes.ADD);

        this.normGradG = this.add.gradient({
            bands: [
                {
                    colorStart: 0x00ff00,
                    colorEnd: 0x000000
                }
            ],
            start: { x: 0.5, y: 0 },
            shape: { x: 0, y: 1 },
            shapeMode: 0,
            repeatMode: 1
        }, halfNormalWidth, halfNormalHeight, normalWidth, normalHeight);
        this.normGradG.setBlendMode(Phaser.BlendModes.ADD);

        // Place the gradients in a Container to be masked.
        this.normContainer = this.add.container(0, 0, [this.normGradB, this.normGradG, this.normGradR]);
        Phaser.Actions.AddMaskShape(this.normContainer, {
            region: { x: 0, y: 0, width: 600, height: 600}
        });

        // Render the gradient container to a normal map.
        this.normDT = this.textures.addDynamicTexture("normDT", 600, 600);
        this.normDT.draw(this.normContainer).render();

        // Now that we have a normal map, clean up.
        this.normContainer.destroy();


        // Create a flat white texture at a large size.
        this.textures.addFlatColor("flatWhite", 600, 600, 0xffffff, 1);


        // Use the normal map as a reflective orb.
        this.orb = this.add.gradient({
            bands: [
                {
                    colorStart: 0xeeeeee,
                    colorEnd: 0xddddff,
                    interpolation: 4
                }
            ],
            start: { x: 0.5, y: 0.5 },
            shape: { x: 0.5, y: 0 },
            shapeMode: 2,
            repeatMode: 1
        }, 200, 300, 300, 300);
        this.orb.enableFilters();
        this.imgLight = this.orb.filters.internal.addImageLight({
            normalMap: "normDT",
            environmentMap: "grass"
        });

        // Display the rendered normal map.
        this.normMapImg = this.add.image(600, 300, "normDT")
        .setScale(0.5);
    }

    update (time, delta)
    {
        this.imgLight.viewMatrix.identity().rotateX(time / 1000);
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


// ========== [game objects > gradient] gauge with masked gradient ==========
class Example extends Phaser.Scene
{
    graphics;

    create ()
    {
        // Asymmetrical conic gradient creates color that changes with angle.
        const gradient = this.add.gradient({
            shapeMode: 4, // CONIC_ASYMMETRIC
            bands: { colorStart: 0x22ff22, colorEnd: 0xff2222, colorSpace: 1 },
            start: { x: 0.5, y: 0.5 }, // Start at middle
            shape: { x: 0, y: 0.5 }
        }, 400, 350, 600, 600);

        // Create an arc to act as the gauge.
        const graphics = this.add.graphics();
        graphics.lineStyle(64, 0xffffff, 1);
        graphics.beginPath();
        graphics.arc(400, 350, 260, Phaser.Math.DegToRad(30), Phaser.Math.DegToRad(150), true);
        graphics.strokePath();
        graphics.setVisible(false);

        // Mask the gradient with the arc.
        gradient.enableFilters().filters.external.addMask(graphics);

        this.graphics = graphics;
    }

    update (time)
    {
        // Animate the gauge to rise and fall.
        const graphics = this.graphics;
        graphics.clear();
        graphics.lineStyle(64, 0xffffff, 1);
        graphics.beginPath();
        graphics.arc(400, 350, 260, Phaser.Math.DegToRad(30 - 240 * (0.5 + 0.5 * Math.sin(time / 1200)) + 4 * (0.5 + 0.5 * Math.sin(time / 3.3))), Phaser.Math.DegToRad(150), true);
        graphics.strokePath();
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


// ========== [game objects > gradient] gradient flare ==========
class Example extends Phaser.Scene
{
    gradient;

    preload ()
    {
        this.load.image('zod', 'assets/pics/zod4.png');
    }

    create ()
    {
        const zod = this.add.image(400, 300, 'zod');
        Phaser.Actions.FitToRegion(zod, 1);

        this.gradient = this.add.gradient({
            repeatMode: 1, // TRUNCATE
            start: { x: 0.5, y: 0.5 },
            shape: { x: 0.5, y: 0 },
            shapeMode: 2, // RADIAL
            bands: [
                {
                    colorStart: [ 0.5, 1, 1, 0 ],
                    colorEnd: [ 1, 1, 1, 1 ],
                    interpolation: 4,
                    start: 0.2,
                    end: 0.4
                },
                {
                    colorStart: [ 1, 1, 1, 1 ],
                    colorEnd: [ 1, 0.7, 0.3, 0 ],
                    interpolation: 3,
                    start: 0.4,
                    end: 0.8
                },
                {
                    colorStart: [ 0, 0, 0, 0 ],
                    colorEnd: [ 0, 0, 0, 0 ],
                    start: 0.8,
                    end: 1
                }
            ]
        }, 335, 215, 400, 400);
    }

    update (time)
    {
        this.gradient.offset = 0.03 * Math.sin(time / 1000);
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


// ========== [game objects > gradient] gradient repeat mode 0 extend ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.add.gradient({
            repeatMode: 0, // EXTEND
            start: { x: 0.25, y: 0.5 },
            shape: { x: 0.5, y: 0 }
        }, 400, 300, 800, 400);

        // Highlight central gradient unit.
        this.add.rectangle(400, 300, 400, 400).setStrokeStyle(1, 0xff0000, 0.5);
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


// ========== [game objects > gradient] gradient repeat mode 1 truncate ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.add.gradient({
            repeatMode: 1, // TRUNCATE
            start: { x: 0.25, y: 0.5 },
            shape: { x: 0.5, y: 0 }
        }, 400, 300, 800, 400);

        // Highlight central gradient unit.
        this.add.rectangle(400, 300, 400, 400).setStrokeStyle(1, 0xff0000, 0.5);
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


// ========== [game objects > gradient] gradient repeat mode 2 sawtooth ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.add.gradient({
            repeatMode: 2, // SAWTOOTH
            start: { x: 0.25, y: 0.5 },
            shape: { x: 0.25, y: 0 }
        }, 400, 300, 800, 400);

        // Highlight central gradient unit.
        this.add.rectangle(300, 300, 200, 400).setStrokeStyle(1, 0xff0000, 0.5);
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


// ========== [game objects > gradient] gradient repeat mode 3 triangular ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.add.gradient({
            repeatMode: 3, // TRIANGULAR
            start: { x: 0.25, y: 0.5 },
            shape: { x: 0.25, y: 0 }
        }, 400, 300, 800, 400);

        // Highlight central gradient unit.
        this.add.rectangle(300, 300, 200, 400).setStrokeStyle(1, 0xff0000, 0.5);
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


// ========== [game objects > gradient] gradient shape mode bilinear ==========
class Example extends Phaser.Scene
{
    bg;
    gradient;

    create ()
    {
        // Sneaky background gradient
        this.bg = this.add.gradient({
            shapeMode: 0,
            direction: Math.PI / 2,
            bands: [
                {
                    colorStart: 0x6699bb,
                    colorEnd: 0x000000,
                    colorSpace: 1,
                    interpolation: 4,
                }
            ]
        }, 400, 300, 1400, 800)
        .setRotation(-0.25);

        this.gradient = this.add.gradient({
            shapeMode: 1, // BILINEAR
            start: { x: 0.5, y: 0.5 }, // Start at middle
            shape: { x: 0.25, y: 0.25 } // Transition towards bottom right
        }, 400, 300, 400, 400);
    }

    update (time, delta)
    {
        const t = this.game.loop.time;
        this.bg.rotation = 0.25 * Math.sin(t / 3000);
        this.gradient.rotation = 0.03 * Math.sin(t / 1234);
        this.gradient.setPosition(
            400 + 16 * Math.sin(t / 876),
            300 + 16 * Math.sin(t / 765)
        );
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


// ========== [game objects > gradient] gradient shape mode conic asymmetric ==========
class Example extends Phaser.Scene
{
    bg;
    gradient;

    create ()
    {
        // Sneaky background gradient
        this.bg = this.add.gradient({
            repeatMode: 2,
            shapeMode: 1,
            shape: { x: 0, y: 0.3 },
            bands: [
                {
                    colorStart: 0xbb9966,
                    colorEnd: 0x996666,
                    colorSpace: 1,
                    interpolation: 2,
                }
            ]
        }, 400, 300, 1400, 800)
        .setRotation(-0.25);

        this.gradient = this.add.gradient({
            shapeMode: 4, // CONIC_ASYMMETRIC
            bands: { colorStart: 0xffffff, colorEnd: 0x000000 },
            start: { x: 0.5, y: 0.5 }, // Start at middle
            shape: { x: 0.5, y: 0 } // Transition towards edge
        }, 400, 300, 400, 400);
    }

    update (time, delta)
    {
        const t = this.game.loop.time;
        this.bg.rotation = 0.25 * Math.sin(t / 3000);
        this.gradient.rotation = 0.03 * Math.sin(t / 1234);
        this.gradient.setPosition(
            400 + 16 * Math.sin(t / 876),
            300 + 16 * Math.sin(t / 765)
        );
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


// ========== [game objects > gradient] gradient shape mode conic symmetric ==========
class Example extends Phaser.Scene
{
    bg;
    gradient;

    create ()
    {
        // Sneaky background gradient
        this.bg = this.add.gradient({
            repeatMode: 3,
            shapeMode: 1,
            shape: { x: 0, y: 0.3 },
            bands: [
                {
                    colorStart: 0x66bb99,
                    colorEnd: 0x9966bb,
                    colorSpace: 1,
                    interpolation: 2,
                }
            ]
        }, 400, 300, 1400, 800)
        .setRotation(-0.25);

        this.gradient = this.add.gradient({
            shapeMode: 3, // CONIC_SYMMETRIC
            bands: { colorStart: 0xffffff, colorEnd: 0x000000 },
            start: { x: 0.5, y: 0.5 }, // Start at middle
            shape: { x: 0.5, y: 0 } // Transition towards edge
        }, 400, 300, 400, 400);
    }

    update (time, delta)
    {
        const t = this.game.loop.time;
        this.bg.rotation = 0.25 * Math.sin(t / 3000);
        this.gradient.rotation = 0.03 * Math.sin(t / 1234);
        this.gradient.setPosition(
            400 + 16 * Math.sin(t / 876),
            300 + 16 * Math.sin(t / 765)
        );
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


// ========== [game objects > gradient] gradient shape mode linear ==========
class Example extends Phaser.Scene
{
    bg;
    gradient;

    create ()
    {
        // Sneaky background gradient
        this.bg = this.add.gradient({
            shapeMode: 2,
            start: { x: 0.5, y: 0.5 },
            shape: { x: 0, y: 0.55 },
            bands: [
                {
                    colorStart: 0x442211,
                    colorEnd: 0x6699bb,
                    colorSpace: 1,
                    interpolation: 4,
                }
            ]
        }, 400, 300, 1400, 800)
        .setRotation(-0.25);

        this.gradient = this.add.gradient({
            shapeMode: 0, // LINEAR
        }, 400, 300, 400, 400);

        // Or, because this is default:
        // this.gradient = this.add.gradient({}, 400, 300, 400, 400);
    }

    update (time, delta)
    {
        const t = this.game.loop.time;
        this.bg.rotation = 0.25 * Math.sin(t / 3000);
        this.gradient.rotation = 0.03 * Math.sin(t / 1234);
        this.gradient.setPosition(
            400 + 16 * Math.sin(t / 876),
            300 + 16 * Math.sin(t / 765)
        );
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


// ========== [game objects > gradient] gradient shape mode radial ==========
class Example extends Phaser.Scene
{
    bg;
    gradient;

    create ()
    {
        // Sneaky background gradient
        this.bg = this.add.gradient({
            repeatMode: 3,
            shapeMode: 1,
            start: { x: 0.5, y: 0.5 },
            shape: { x: 0, y: 0.3 },
            bands: [
                {
                    colorStart: 0x6699bb,
                    colorEnd: 0x996699,
                    colorSpace: 1,
                    interpolation: 2,
                }
            ]
        }, 400, 300, 1400, 800)
        .setRotation(-0.25);

        this.gradient = this.add.gradient({
            shapeMode: 2, // RADIAL
            bands: { colorStart: 0xffffff, colorEnd: 0x000000 },
            start: { x: 0.5, y: 0.5 }, // Start at middle
            shape: { x: 0.5, y: 0 } // Transition towards edge
        }, 400, 300, 400, 400);
    }

    update (time, delta)
    {
        const t = this.game.loop.time;
        this.bg.rotation = 0.25 * Math.sin(t / 3000);
        this.gradient.rotation = 0.03 * Math.sin(t / 1234);
        this.gradient.setPosition(
            400 + 16 * Math.sin(t / 876),
            300 + 16 * Math.sin(t / 765)
        );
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


// ========== [game objects > gradient] weird gradient offsets ==========
class Example extends Phaser.Scene
{
    create ()
    {
        // Bilinear offset is mirrored.
        const bilinear = this.add.gradient({
            repeatMode: 2, // SAWTOOTH
            shapeMode: 1, // BILINEAR
            start: { x: 0.5, y: 0.5 },
            shape: { x: 0.1, y: 0 },
            bands: {
                colorStart: 0xcccccc,
                colorEnd: 0x8899cc,
            }
        }, 640, 360, 1280, 720);
        this.bilinear = bilinear;

        // Symmetric conic offset is kaleidoscopic,
        // as the offset shifts the symmetry point.
        const conicSymmetric = this.add.gradient({
            repeatMode: 2, // SAWTOOTH
            shapeMode: 3, // CONIC_SYMMETRIC
            start: { x: 0.5, y: 0.5 },
            shape: { x: 1, y: 0 },
            bands: {
                colorStart: 0xff8844,
                colorEnd: 0x8844ff,
                colorSpace: 1
            }
        }, 320, 256, 384, 384);
        this.conicSymmetric = conicSymmetric;
        Phaser.Actions.AddMaskShape(conicSymmetric, { useInternal: true, region: { x: 0, y: 0, width: 384, height: 384 } });

        // Asymmetric conic is actually fine.
        const conicAsymmetric = this.add.gradient({
            repeatMode: 2, // SAWTOOTH
            shapeMode: 4, // CONIC_ASYMMETRIC
            start: { x: 0.5, y: 0.5 },
            shape: { x: 1, y: 0 },
            bands: {
                colorStart: 0x44ff88,
                colorEnd: 0xff8844,
                colorSpace: 1
            }
        }, 960, 256, 384, 384);
        this.conicAsymmetric = conicAsymmetric;
        Phaser.Actions.AddMaskShape(conicAsymmetric, { useInternal: true, region: { x: 0, y: 0, width: 384, height: 384 } });

        // You can instead reshape a symmetric conic gradient.
        // See `update`.
        const conicReshape = this.add.gradient({
            repeatMode: 2, // SAWTOOTH
            shapeMode: 3, // CONIC_SYMMETRIC
            start: { x: 0.5, y: 0.5 },
            shape: { x: 1, y: 0 },
            bands: {
                colorStart: 0xffcc44,
                colorEnd: 0x4488ff,
                colorSpace: 1
            }
        }, 640, 512, 384, 384);
        this.conicReshape = conicReshape;
        Phaser.Actions.AddMaskShape(conicReshape, { useInternal: true, region: { x: 0, y: 0, width: 384, height: 384 } });
    }

    update (time)
    {
        this.bilinear.offset = time / 1000;
        this.conicSymmetric.offset = time / 1000;
        this.conicAsymmetric.offset = time / 1000;

        // Reshape symmetric cone gradient to point in a different direction.
        // Shape is a Vector2 so supports many useful methods.
        this.conicReshape.shape.setAngle(time * Math.PI / 1000);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 1280,
    height: 720,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


