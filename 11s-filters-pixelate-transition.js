// ========== [filters > pixelate] pixelate amount ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/neotokyo-ai.jpg');
    }

    create ()
    {
        const sprite = this.add.image(400, 300, 'pic');

        const fx = sprite.enableFilters().filters.internal.addPixelate(-1);

        this.add.text(10, 10, '[W] Increase Pixelate\n[S] Decrease Pixelate').setResolution(window.devicePixelRatio).setShadow(2, 2);

        const amount = this.add.text(790, 10, 'FX.amount: -1').setResolution(window.devicePixelRatio).setOrigin(1, 0).setShadow(2, 2);

        this.input.keyboard.on('keydown-W', () => {

            fx.amount++;
            amount.setText(`FX.amount: ${fx.amount}`);

        });

        this.input.keyboard.on('keydown-S', () => {

            if (fx.amount > -1)
            {
                fx.amount--;
                amount.setText(`FX.amount: ${fx.amount}`);
            }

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


// ========== [filters > pixelate] pixelate filter ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('phaserlogo', 'assets/sprites/phaser2.png');
    }

    create ()
    {
        const phaserLogoImg = this.add.image(this.scale.width / 2, this.scale.height / 2 - 50, 'phaserlogo');
        const fxPixelated = phaserLogoImg.enableFilters().filters.internal.addPixelate(-1);

        // Text to show the current build target
        const shape = this.add.rectangle(this.sys.scale.width / 2, this.sys.scale.height / 2 + 160, this.sys.scale.width, 30, 0x000000, 0.8);
        const textDebug = this.add.text(this.sys.scale.width / 2, this.sys.scale.height / 2 + 160, `Pixel Amount:-1.00`, {fontSize: 25}).setOrigin(.5);


        // Loop to change the pixel amount
        this.time.addEvent({
            delay: 1000,
            callback: () => {
                this.tweens.addCounter({
                    from: -1,
                    to: 10,
                    duration: 2000,
                    yoyo: true,
                    repeat: -1,
                    onUpdate: (value) => {
                        fxPixelated.amount = value.getValue();
                        textDebug.setText(`Pixel Amount:${fxPixelated.amount.toFixed(2).padStart(5, " ")}`);
                    }
                })
            }
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    pixelArt: true,
    backgroundColor: '#000022',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [filters > pixelate] pixelate sprite filter ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/neotokyo-ai.jpg');
    }

    create ()
    {
        const sprite = this.add.image(400, 300, 'pic');

        const fx = sprite.enableFilters().filters.internal.addPixelate(2);

        const text = this.add.text(10, 10, 'Click to toggle FX.Pixelate on/off').setResolution(window.devicePixelRatio);

        text.setShadow(2, 2);

        this.input.on('pointerdown', () => {

            fx.active = !fx.active;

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


// ========== [filters > pixelate] pixelate transition scene ==========
class SceneB extends Phaser.Scene
{
    constructor ()
    {
        super({
            key: 'SceneB'
        });
    }

    init ()
    {
        this.cameras.main.fadeIn(100);
        const fxCamera = this.cameras.main.filters.external.addPixelate(40);
        this.add.tween({
            targets: fxCamera,
            duration: 700,
            amount: -1,
        });
    }

    create ()
    {
        const bg = this.add.image(0, 0, "bg1")
            .setScale(.5)
            .setOrigin(0);

        const planet = this.add.image(this.sys.scale.width / 2, this.sys.scale.height / 2, "planet")
            .setScale(.3);

        // Planet rotation
        this.add.tween({
            targets: planet,
            duration: 10000,
            angle: 360,
            repeat: -1

        });

        // FX
        const pixelated = this.cameras.main.filters.external.addPixelate(-1);

        // Create button
        const buttonBox = this.add.rectangle(this.sys.scale.width / 2, this.sys.scale.height - 100, 290, 50, 0x000000, 1);
        buttonBox.setInteractive();
        const buttonText = this.add.text(this.sys.scale.width / 2, this.sys.scale.height - 100, "Click to Change Scene").setOrigin(0.5);

        // Click to change scene
        buttonBox.on('pointerdown', () => {
            // Transition to next scene
            this.add.tween({
                targets: pixelated,
                duration: 700,
                amount: 40,
                onComplete: () => {
                    this.cameras.main.fadeOut(100);
                    this.scene.start('SceneA');
                }
            })
        });

        // Hover button properties
        buttonBox.on('pointerover', () => {
            buttonBox.setFillStyle(0x222222, 1);
            this.input.setDefaultCursor('pointer');
        });

        buttonBox.on('pointerout', () => {
            buttonBox.setFillStyle(0x000000, 1);
            this.input.setDefaultCursor('default');
        });
    }
}

class SceneA extends Phaser.Scene
{
    ship;
    flame;

    constructor ()
    {
        super({ key: 'SceneA' });
    }

    init ()
    {
        this.cameras.main.fadeIn(100);
        const fxCamera = this.cameras.main.filters.external.addPixelate(40);
        this.add.tween({
            targets: fxCamera,
            duration: 700,
            amount: -1,
        });
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/');

        this.load.image("bg1", "skies/pixelsky.png");
        this.load.image("bg2", "skies/space3.png");

        this.load.image("ship", "sprites/x2kship.png");

        this.load.atlas('flares', '/particles/flares.png', '/particles/flares.json');
        this.load.image("planet", "tests/space/blue-planet.png");
    }

    create ()
    {
        const bg = this.add.image(0, 0, "bg2")
            .setOrigin(0);

        this.ship = this.add.image(200, 100, "ship")
            .setScale(1.5);

        // FX
        const pixelated = this.cameras.main.filters.external.addPixelate(-1);

        // Create button
        const buttonBox = this.add.rectangle(this.sys.scale.width / 2, this.sys.scale.height - 100, 290, 50, 0x000000, 1);
        buttonBox.setInteractive();
        const buttonText = this.add.text(this.sys.scale.width / 2, this.sys.scale.height - 100, "Click to Change Scene").setOrigin(0.5);

        // Click to change scene
        buttonBox.on('pointerdown', () => {
            // Transition to next scene
            this.add.tween({
                targets: pixelated,
                duration: 700,
                amount: 40,
                onComplete: () => {
                    this.cameras.main.fadeOut(100);
                    this.scene.start('SceneB');
                }
            })
        });

        // Hover button properties
        buttonBox.on('pointerover', () => {
            buttonBox.setFillStyle(0x222222, 1);
            this.input.setDefaultCursor('pointer');
        });

        buttonBox.on('pointerout', () => {
            buttonBox.setFillStyle(0x000000, 1);
            this.input.setDefaultCursor('default');
        });

        this.flame = this.add.particles(this.ship.x -65, this.ship.y, 'flares',
            {
                frame: 'white',
                color: [ 0xfacc22, 0xf89800, 0xf83600, 0x9f0404 ],
                colorEase: 'quad.out',
                lifespan: 1000,
                angle: { min: 175, max: 185 },
                scale: { start: 0.40, end: 0, ease: 'sine.out' },
                speed: 200,
                advance: 2000,
                blendMode: 'ADD'
            });
    }

    update ()
    {
        // Wrap ship
        this.ship.x = Phaser.Math.Wrap(this.ship.x + 1, 1, this.sys.scale.width + 50);
        this.flame.setPosition(this.ship.x -65, this.ship.y);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 700,
    height: 500,
    pixelArt: true,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: [SceneA, SceneB]
};

const game = new Phaser.Game(config);


// ========== [filters > pixelate] pixelate amount ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/neotokyo-ai.jpg');
    }

    create ()
    {
        const sprite = this.add.image(400, 300, 'pic');

        const fx = sprite.enableFilters().filters.internal.addPixelate(-1);

        this.add.text(10, 10, '[W] Increase Pixelate\n[S] Decrease Pixelate').setResolution(window.devicePixelRatio).setShadow(2, 2);

        const amount = this.add.text(790, 10, 'FX.amount: -1').setResolution(window.devicePixelRatio).setOrigin(1, 0).setShadow(2, 2);

        this.input.keyboard.on('keydown-W', () => {

            fx.amount++;
            amount.setText(`FX.amount: ${fx.amount}`);

        });

        this.input.keyboard.on('keydown-S', () => {

            if (fx.amount > -1)
            {
                fx.amount--;
                amount.setText(`FX.amount: ${fx.amount}`);
            }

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


// ========== [filters > pixelate] pixelate filter ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('phaserlogo', 'assets/sprites/phaser2.png');
    }

    create ()
    {
        const phaserLogoImg = this.add.image(this.scale.width / 2, this.scale.height / 2 - 50, 'phaserlogo');
        const fxPixelated = phaserLogoImg.enableFilters().filters.internal.addPixelate(-1);

        // Text to show the current build target
        const shape = this.add.rectangle(this.sys.scale.width / 2, this.sys.scale.height / 2 + 160, this.sys.scale.width, 30, 0x000000, 0.8);
        const textDebug = this.add.text(this.sys.scale.width / 2, this.sys.scale.height / 2 + 160, `Pixel Amount:-1.00`, {fontSize: 25}).setOrigin(.5);


        // Loop to change the pixel amount
        this.time.addEvent({
            delay: 1000,
            callback: () => {
                this.tweens.addCounter({
                    from: -1,
                    to: 10,
                    duration: 2000,
                    yoyo: true,
                    repeat: -1,
                    onUpdate: (value) => {
                        fxPixelated.amount = value.getValue();
                        textDebug.setText(`Pixel Amount:${fxPixelated.amount.toFixed(2).padStart(5, " ")}`);
                    }
                })
            }
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    pixelArt: true,
    backgroundColor: '#000022',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [filters > pixelate] pixelate sprite filter ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/neotokyo-ai.jpg');
    }

    create ()
    {
        const sprite = this.add.image(400, 300, 'pic');

        const fx = sprite.enableFilters().filters.internal.addPixelate(2);

        const text = this.add.text(10, 10, 'Click to toggle FX.Pixelate on/off').setResolution(window.devicePixelRatio);

        text.setShadow(2, 2);

        this.input.on('pointerdown', () => {

            fx.active = !fx.active;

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


// ========== [filters > pixelate] pixelate transition scene ==========
class SceneB extends Phaser.Scene
{
    constructor ()
    {
        super({
            key: 'SceneB'
        });
    }

    init ()
    {
        this.cameras.main.fadeIn(100);
        const fxCamera = this.cameras.main.filters.external.addPixelate(40);
        this.add.tween({
            targets: fxCamera,
            duration: 700,
            amount: -1,
        });
    }

    create ()
    {
        const bg = this.add.image(0, 0, "bg1")
            .setScale(.5)
            .setOrigin(0);

        const planet = this.add.image(this.sys.scale.width / 2, this.sys.scale.height / 2, "planet")
            .setScale(.3);

        // Planet rotation
        this.add.tween({
            targets: planet,
            duration: 10000,
            angle: 360,
            repeat: -1

        });

        // FX
        const pixelated = this.cameras.main.filters.external.addPixelate(-1);

        // Create button
        const buttonBox = this.add.rectangle(this.sys.scale.width / 2, this.sys.scale.height - 100, 290, 50, 0x000000, 1);
        buttonBox.setInteractive();
        const buttonText = this.add.text(this.sys.scale.width / 2, this.sys.scale.height - 100, "Click to Change Scene").setOrigin(0.5);

        // Click to change scene
        buttonBox.on('pointerdown', () => {
            // Transition to next scene
            this.add.tween({
                targets: pixelated,
                duration: 700,
                amount: 40,
                onComplete: () => {
                    this.cameras.main.fadeOut(100);
                    this.scene.start('SceneA');
                }
            })
        });

        // Hover button properties
        buttonBox.on('pointerover', () => {
            buttonBox.setFillStyle(0x222222, 1);
            this.input.setDefaultCursor('pointer');
        });

        buttonBox.on('pointerout', () => {
            buttonBox.setFillStyle(0x000000, 1);
            this.input.setDefaultCursor('default');
        });
    }
}

class SceneA extends Phaser.Scene
{
    ship;
    flame;

    constructor ()
    {
        super({ key: 'SceneA' });
    }

    init ()
    {
        this.cameras.main.fadeIn(100);
        const fxCamera = this.cameras.main.filters.external.addPixelate(40);
        this.add.tween({
            targets: fxCamera,
            duration: 700,
            amount: -1,
        });
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/');

        this.load.image("bg1", "skies/pixelsky.png");
        this.load.image("bg2", "skies/space3.png");

        this.load.image("ship", "sprites/x2kship.png");

        this.load.atlas('flares', '/particles/flares.png', '/particles/flares.json');
        this.load.image("planet", "tests/space/blue-planet.png");
    }

    create ()
    {
        const bg = this.add.image(0, 0, "bg2")
            .setOrigin(0);

        this.ship = this.add.image(200, 100, "ship")
            .setScale(1.5);

        // FX
        const pixelated = this.cameras.main.filters.external.addPixelate(-1);

        // Create button
        const buttonBox = this.add.rectangle(this.sys.scale.width / 2, this.sys.scale.height - 100, 290, 50, 0x000000, 1);
        buttonBox.setInteractive();
        const buttonText = this.add.text(this.sys.scale.width / 2, this.sys.scale.height - 100, "Click to Change Scene").setOrigin(0.5);

        // Click to change scene
        buttonBox.on('pointerdown', () => {
            // Transition to next scene
            this.add.tween({
                targets: pixelated,
                duration: 700,
                amount: 40,
                onComplete: () => {
                    this.cameras.main.fadeOut(100);
                    this.scene.start('SceneB');
                }
            })
        });

        // Hover button properties
        buttonBox.on('pointerover', () => {
            buttonBox.setFillStyle(0x222222, 1);
            this.input.setDefaultCursor('pointer');
        });

        buttonBox.on('pointerout', () => {
            buttonBox.setFillStyle(0x000000, 1);
            this.input.setDefaultCursor('default');
        });

        this.flame = this.add.particles(this.ship.x -65, this.ship.y, 'flares',
            {
                frame: 'white',
                color: [ 0xfacc22, 0xf89800, 0xf83600, 0x9f0404 ],
                colorEase: 'quad.out',
                lifespan: 1000,
                angle: { min: 175, max: 185 },
                scale: { start: 0.40, end: 0, ease: 'sine.out' },
                speed: 200,
                advance: 2000,
                blendMode: 'ADD'
            });
    }

    update ()
    {
        // Wrap ship
        this.ship.x = Phaser.Math.Wrap(this.ship.x + 1, 1, this.sys.scale.width + 50);
        this.flame.setPosition(this.ship.x -65, this.ship.y);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 700,
    height: 500,
    pixelArt: true,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: [SceneA, SceneB]
};

const game = new Phaser.Game(config);


