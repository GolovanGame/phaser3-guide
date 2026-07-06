// ========== [game objects > capture frame] better-cameras ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('gradient24', "assets/skies/gradient24.png");
        this.load.image('phaser2', 'assets/sprites/phaser2.png');
    }

    create ()
    {
        this.add.image(400, 300, "gradient24");

        this.sprite = this.add.image(400, 400, "phaser2");
        this.sprite.enableFilters();
        this.glow = this.sprite.filters.internal.addGlow();
        this.glow.setPaddingOverride(null); // Add auto-padding.

        this.add.text(400, 100, "Read me in the cameras", {
            fontSize: 64,
            fontFamily: "Sans-serif",
            color: "#7f00ff",
        }).setOrigin(0.5, 0.5);

        // Capture the current render stage.
        this.cameras.main.setForceComposite(true);
        this.add.captureFrame("capture");
        console.log(this);

        // Display the captured scene.
        // Note, the texture will be the same size as the game,
        // so the "screens" are scaled down here.
        // To capture a different size, you can use the renderTexture method.
        this.camera1 = this.add.image(120, 120, "capture").setScale(0.25).setRotation(-0.1);
        this.camera2 = this.add.image(400, 100, "capture").setScale(0.25);
        this.camera3 = this.add.image(680, 120, "capture").setScale(0.25).setRotation(0.1);

        this.camera1.enableFilters().filters.external.addBlocky(16);
        this.camera2.enableFilters().filters.external.addGlow();
        this.camera3.enableFilters().filters.external.addShadow();
    }

    update (time)
    {
        this.sprite.rotation = Math.sin(time / 1000) * 0.1;
        this.glow.scale = 2 + 2 * Math.sin(time / 123);
        this.camera1.rotation = -0.1 + Math.sin(time / 917) * 0.05;
        this.camera3.scale = 0.25 + Math.sin(time / 1111) * 0.1;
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


// ========== [game objects > capture frame] capture underwater ==========
class Example extends Phaser.Scene
{
    bubbles = [];
    distortionConfig1 = {
        tileRotation: 1
    };
    distortionConfig2 = {
        tileRotation: -1,
        alpha: 0.5
    };
    redrawDistortion;

    preload ()
    {
        this.load.image('bubble', 'assets/particles/bubble.png');
        this.load.image('background', 'assets/sprites/blur-bg.png');
        this.load.image('phaserlogo', 'assets/sprites/phaser2.png');
        this.load.image('alien-metal-n', 'assets/textures/alien-metal-n.jpg');
    }

    create ()
    {
        this.cameras.main.setForceComposite(true);

        const width = this.renderer.width;
        const height = this.renderer.height;

        const bg = this.add.image(width / 2, height / 2, 'background');

        for (let i = 0; i < 64; i++)
        {
            const x = Phaser.Math.Between(0, width);
            const y = Phaser.Math.Between(0, height);

            const bubble = this.add.image(x, y, 'bubble')
                .setScale(0.5 + Math.random())
                .setBlendMode(Phaser.BlendModes.ADD);

            this.bubbles.push(bubble);
        }

        // Capture previous elements to texture.
        const captureFrame = this.add.captureFrame('capture');

        // Render a distortion texture.
        const distortion = this.add.renderTexture(width / 2, height / 2, width, height)
            .setVisible(false)
            .saveTexture('distortion')
        this.redrawDistortion = (time, delta) =>
        {
            this.distortionConfig1.tilePositionX = time * 0.1;
            this.distortionConfig2.tilePositionX = time * 0.1;
            distortion
                .clear()
                .repeat('alien-metal-n', undefined, undefined, undefined, undefined, undefined, this.distortionConfig1)
                .repeat('alien-metal-n', undefined, undefined, undefined, undefined, undefined, this.distortionConfig2)
                .render();
        };

        // Render the capture frame and distortion texture.
        const waterDistortion = this.add.image(width / 2, height / 2, 'capture');
        waterDistortion.enableFilters();
        waterDistortion.filters.internal.addDisplacement('distortion', 0.03, 0.03);

        // Add a logo to the scene.
        const logo = this.add.image(width / 2, height / 2, 'phaserlogo');
        logo.enableFilters();
        logo.filters.internal.addGlow();
    }

    update (time, delta)
    {
        this.redrawDistortion(time, delta);

        this.bubbles.forEach(bubble =>
        {
            bubble.scaleY = (Math.sin(bubble.scaleX * (time + bubble.x * 1234) / 256) * 0.1 + 0.9) * bubble.scaleX;
            bubble.y -= 0.1 * delta * bubble.scaleY;

            if (bubble.y < -bubble.height)
            {
                bubble.y = this.renderer.height + bubble.height;
            }
        });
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


// ========== [game objects > capture frame] better-cameras ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('gradient24', "assets/skies/gradient24.png");
        this.load.image('phaser2', 'assets/sprites/phaser2.png');
    }

    create ()
    {
        this.add.image(400, 300, "gradient24");

        this.sprite = this.add.image(400, 400, "phaser2");
        this.sprite.enableFilters();
        this.glow = this.sprite.filters.internal.addGlow();
        this.glow.setPaddingOverride(null); // Add auto-padding.

        this.add.text(400, 100, "Read me in the cameras", {
            fontSize: 64,
            fontFamily: "Sans-serif",
            color: "#7f00ff",
        }).setOrigin(0.5, 0.5);

        // Capture the current render stage.
        this.cameras.main.setForceComposite(true);
        this.add.captureFrame("capture");
        console.log(this);

        // Display the captured scene.
        // Note, the texture will be the same size as the game,
        // so the "screens" are scaled down here.
        // To capture a different size, you can use the renderTexture method.
        this.camera1 = this.add.image(120, 120, "capture").setScale(0.25).setRotation(-0.1);
        this.camera2 = this.add.image(400, 100, "capture").setScale(0.25);
        this.camera3 = this.add.image(680, 120, "capture").setScale(0.25).setRotation(0.1);

        this.camera1.enableFilters().filters.external.addBlocky(16);
        this.camera2.enableFilters().filters.external.addGlow();
        this.camera3.enableFilters().filters.external.addShadow();
    }

    update (time)
    {
        this.sprite.rotation = Math.sin(time / 1000) * 0.1;
        this.glow.scale = 2 + 2 * Math.sin(time / 123);
        this.camera1.rotation = -0.1 + Math.sin(time / 917) * 0.05;
        this.camera3.scale = 0.25 + Math.sin(time / 1111) * 0.1;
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


// ========== [game objects > capture frame] capture underwater ==========
class Example extends Phaser.Scene
{
    bubbles = [];
    distortionConfig1 = {
        tileRotation: 1
    };
    distortionConfig2 = {
        tileRotation: -1,
        alpha: 0.5
    };
    redrawDistortion;

    preload ()
    {
        this.load.image('bubble', 'assets/particles/bubble.png');
        this.load.image('background', 'assets/sprites/blur-bg.png');
        this.load.image('phaserlogo', 'assets/sprites/phaser2.png');
        this.load.image('alien-metal-n', 'assets/textures/alien-metal-n.jpg');
    }

    create ()
    {
        this.cameras.main.setForceComposite(true);

        const width = this.renderer.width;
        const height = this.renderer.height;

        const bg = this.add.image(width / 2, height / 2, 'background');

        for (let i = 0; i < 64; i++)
        {
            const x = Phaser.Math.Between(0, width);
            const y = Phaser.Math.Between(0, height);

            const bubble = this.add.image(x, y, 'bubble')
                .setScale(0.5 + Math.random())
                .setBlendMode(Phaser.BlendModes.ADD);

            this.bubbles.push(bubble);
        }

        // Capture previous elements to texture.
        const captureFrame = this.add.captureFrame('capture');

        // Render a distortion texture.
        const distortion = this.add.renderTexture(width / 2, height / 2, width, height)
            .setVisible(false)
            .saveTexture('distortion')
        this.redrawDistortion = (time, delta) =>
        {
            this.distortionConfig1.tilePositionX = time * 0.1;
            this.distortionConfig2.tilePositionX = time * 0.1;
            distortion
                .clear()
                .repeat('alien-metal-n', undefined, undefined, undefined, undefined, undefined, this.distortionConfig1)
                .repeat('alien-metal-n', undefined, undefined, undefined, undefined, undefined, this.distortionConfig2)
                .render();
        };

        // Render the capture frame and distortion texture.
        const waterDistortion = this.add.image(width / 2, height / 2, 'capture');
        waterDistortion.enableFilters();
        waterDistortion.filters.internal.addDisplacement('distortion', 0.03, 0.03);

        // Add a logo to the scene.
        const logo = this.add.image(width / 2, height / 2, 'phaserlogo');
        logo.enableFilters();
        logo.filters.internal.addGlow();
    }

    update (time, delta)
    {
        this.redrawDistortion(time, delta);

        this.bubbles.forEach(bubble =>
        {
            bubble.scaleY = (Math.sin(bubble.scaleX * (time + bubble.x * 1234) / 256) * 0.1 + 0.9) * bubble.scaleX;
            bubble.y -= 0.1 * delta * bubble.scaleY;

            if (bubble.y < -bubble.height)
            {
                bubble.y = this.renderer.height + bubble.height;
            }
        });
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


