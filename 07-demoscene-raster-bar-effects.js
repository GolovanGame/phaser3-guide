// ========== [demoscene] chunky raster bars ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('raster', 'assets/demoscene/raster-bw-64.png');
    }

    create ()
    {
        const group = this.add.group();

        group.createMultiple({ key: 'raster', repeat: 8 });

        let ci = 0;
        const colors = [ 0xef658c, 0xff9a52, 0xffdf00, 0x31ef8c, 0x21dfff, 0x31aade, 0x5275de, 0x9c55ad, 0xbd208c ];

        const _this = this;

        group.children.forEach(child =>
        {

            child.x = 100;
            child.y = 300;
            child.depth = 9 - ci;

            child.tint = colors[ci];

            ci++;

            _this.tweens.add({
                targets: child,
                x: 700,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut',
                duration: 1500,
                delay: 100 * ci
            });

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


// ========== [demoscene] raster carpet ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        // this.load.image('raster', 'assets/demoscene/raster-w-800x16.png');
        this.load.image('raster', 'assets/demoscene/raster-bw-800x16.png');
    }

    create ()
    {
        const group = this.add.group();

        group.createMultiple({ key: 'raster', repeat: 64 });

        const hsv = Phaser.Display.Color.HSVColorWheel();

        let i = 0;

        const _this = this;

        group.children.forEach(child =>
        {

            child.x = 500;
            child.y = 100;
            child.depth = 64 - i;
            child.scaleX = 0.6;

            // child.setBlendMode(Phaser.BlendModes.ADD);

            child.setTint(hsv[i * 4].color);

            i++;

            _this.tweens.add({
                targets: child,
                props: {
                    x: { value: 300, duration: 700 },
                    y: { value: 500, duration: 2500 },
                    scaleX: { value: Math.min(0.1, child.depth / 64), duration: 4000, hold: 2000, delay: 2000 }
                },
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut',
                delay: 38 * i
            });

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


// ========== [demoscene] raster wave ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('raster', 'assets/demoscene/raster-bw-800x16.png');
    }

    create ()
    {
        const group = this.add.group();

        group.createMultiple({ key: 'raster', repeat: 64 });

        const hsv = Phaser.Display.Color.HSVColorWheel();

        let i = 0;

        const _this = this;

        group.children.forEach(child =>
        {

            child.x = 400;
            child.y = 100;
            child.depth = 64 - i;

            child.setTint(hsv[i * 4].color);

            i++;

            _this.tweens.add({
                targets: child,
                props: {
                    y: { value: 500, duration: 1500 },
                    scaleX: { value: child.depth / 64, duration: 6000, hold: 2000, delay: 2000 }
                },
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut',
                delay: 32 * i
            });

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


// ========== [demoscene] vertical raster wave ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('raster', 'assets/phaser3/bars.png', { frameWidth: 46, frameHeight: 2 });
    }

    create ()
    {
        const group = this.add.group();

        const x = 200;
        let y = 0;
        let frame = 0;

        for (let i = 0; i < 180; i++)
        {
            const bar = group.create(x, y, 'raster', frame);

            bar.setOrigin(0);

            bar.displayHeight = 600 - y;

            y += 3;

            frame++;

            if (frame === 9)
            {
                frame = 0;
            }
        }

        this.tweens.add({
            targets: group.getChildren(),
            x: 600,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut',
            duration: 1500,
            delay: function (target, key, value, targetIndex)
            {
                return targetIndex * 30;
            }
        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [demoscene > _wip] birdy nam nam ==========
class BootLoader extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('loader', 'assets/demoscene/birdy-nam-nam-loader.png');
        this.load.image('click', 'assets/demoscene/birdy-nam-nam-click.png');
    }

    create ()
    {
        this.scene.start('demo');
    }
}

class Example extends Phaser.Scene
{
    loadImage;
    track;
    bird;
    egg = 0;
    chick1;
    chick2;
    chick3;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.loadImage = this.add.image(0, 0, 'loader').setOrigin(0);

        this.load.audio('jungle', [ 'assets/audio/jungle.ogg', 'assets/audio/jungle.mp3' ]);
        this.load.animation('birdyAnims', 'assets/demoscene/birdy.json');
        this.load.image('bg1', 'assets/demoscene/birdy-nam-nam-bg1.png');
        this.load.image('bg2', 'assets/demoscene/birdy-nam-nam-bg2.png');
        this.load.atlas('birdy', 'assets/demoscene/budbrain.png', 'assets/demoscene/budbrain.json');
    }

    create ()
    {
        this.sound.pauseOnBlur = false;

        this.track = this.sound.add('jungle');

        this.anims.create({
            key: 'lay',
            frames: this.anims.generateFrameNames('birdy', { prefix: 'lay', start: 0, end: 19 }),
            frameRate: 28

            // delay: 1
        });

        if (this.sound.locked)
        {
            this.loadImage.setTexture('click');

            this.sound.once('unlocked', () =>
            {
                this.startDemo();
            });
        }
        else
        {
            this.startDemo();
        }
    }

    startDemo ()
    {
        this.loadImage.setVisible(false);

        this.add.image(0, 0, 'bg1').setOrigin(0);

        this.bird = this.add.sprite(328, 152, 'birdy', 'lay0').setOrigin(0).setDepth(10);

        this.bird.on('animationcomplete', this.dropEgg);

        this.bird.anims.playAfterDelay('lay', 2250);

        // track.once('play', function ()
        // {
        //     bird.anims.playAfterDelay('lay', 2250);
        // });

        this.track.play();
    }

    dropEgg ()
    {
        console.log('dropEgg');

        const smallEgg = this.add.image(this.bird.x + 116, 228, 'birdy', 'egg-small').setOrigin(0);

        this.tweens.add({
            targets: smallEgg,
            y: 288,
            ease: 'Linear',
            delay: 800,
            duration: 200,
            completeDelay: 800,
            onComplete: this.moveBird,
            callbackScope: this
        });

        this.egg++;
    }

    moveBird ()
    {
        console.log('moveBird', this.egg, this.bird.x);

        if (this.egg < 3)
        {
            this.bird.x -= 124;

            this.bird.setFrame('lay0');

            this.bird.anims.play({ key: 'lay', delay: 0, frameRate: 28 });
        }
        else
        {
            //  Ready for scene 2
            // this.time.addEvent({ delay: 800, callback: changeScene, callbackScope: this });
        }
    }

    changeScene ()
    {
        this.children.removeAll();

        this.add.image(0, 0, 'bg2').setOrigin(0);

        this.chick1 = this.add.sprite(100, 72, 'birdy', 'hatch1').setOrigin(0);
        this.chick2 = this.add.sprite(260, 72, 'birdy', 'hatch1').setOrigin(0);
        this.chick3 = this.add.sprite(420, 72, 'birdy', 'hatch1').setOrigin(0);

        this.chick1.anims.playAfterDelay('hatch', 1000 - 200);
        this.chick2.anims.playAfterDelay('hatch', 2000 - 200);
        this.chick3.anims.playAfterDelay('hatch', 3000 - 200);

        this.time.addEvent({ delay: 4500, callback: () => this.checkDisOut()});
    }

    checkDisOut ()
    {
        this.chick1.anims.play('lookRight');
        this.chick2.anims.play('checkDisOut');
        this.chick3.anims.play('lookLeft');
    }
}

const loaderSceneConfig = {
    key: 'loader',
    active: true,
    scene: BootLoader
};

const demoSceneConfig = {
    key: 'demo',
    active: false,
    visible: false,
    scene: Example
};

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 640,
    height: 338,
    scene: [ loaderSceneConfig, demoSceneConfig ]
};

const game = new Phaser.Game(config);


// ========== [demoscene] chunky raster bars ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('raster', 'assets/demoscene/raster-bw-64.png');
    }

    create ()
    {
        const group = this.add.group();

        group.createMultiple({ key: 'raster', repeat: 8 });

        let ci = 0;
        const colors = [ 0xef658c, 0xff9a52, 0xffdf00, 0x31ef8c, 0x21dfff, 0x31aade, 0x5275de, 0x9c55ad, 0xbd208c ];

        const _this = this;

        group.children.forEach(child =>
        {

            child.x = 100;
            child.y = 300;
            child.depth = 9 - ci;

            child.tint = colors[ci];

            ci++;

            _this.tweens.add({
                targets: child,
                x: 700,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut',
                duration: 1500,
                delay: 100 * ci
            });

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


// ========== [demoscene] raster carpet ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        // this.load.image('raster', 'assets/demoscene/raster-w-800x16.png');
        this.load.image('raster', 'assets/demoscene/raster-bw-800x16.png');
    }

    create ()
    {
        const group = this.add.group();

        group.createMultiple({ key: 'raster', repeat: 64 });

        const hsv = Phaser.Display.Color.HSVColorWheel();

        let i = 0;

        const _this = this;

        group.children.forEach(child =>
        {

            child.x = 500;
            child.y = 100;
            child.depth = 64 - i;
            child.scaleX = 0.6;

            // child.setBlendMode(Phaser.BlendModes.ADD);

            child.setTint(hsv[i * 4].color);

            i++;

            _this.tweens.add({
                targets: child,
                props: {
                    x: { value: 300, duration: 700 },
                    y: { value: 500, duration: 2500 },
                    scaleX: { value: Math.min(0.1, child.depth / 64), duration: 4000, hold: 2000, delay: 2000 }
                },
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut',
                delay: 38 * i
            });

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


// ========== [demoscene] raster wave ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('raster', 'assets/demoscene/raster-bw-800x16.png');
    }

    create ()
    {
        const group = this.add.group();

        group.createMultiple({ key: 'raster', repeat: 64 });

        const hsv = Phaser.Display.Color.HSVColorWheel();

        let i = 0;

        const _this = this;

        group.children.forEach(child =>
        {

            child.x = 400;
            child.y = 100;
            child.depth = 64 - i;

            child.setTint(hsv[i * 4].color);

            i++;

            _this.tweens.add({
                targets: child,
                props: {
                    y: { value: 500, duration: 1500 },
                    scaleX: { value: child.depth / 64, duration: 6000, hold: 2000, delay: 2000 }
                },
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut',
                delay: 32 * i
            });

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


// ========== [demoscene] vertical raster wave ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('raster', 'assets/phaser3/bars.png', { frameWidth: 46, frameHeight: 2 });
    }

    create ()
    {
        const group = this.add.group();

        const x = 200;
        let y = 0;
        let frame = 0;

        for (let i = 0; i < 180; i++)
        {
            const bar = group.create(x, y, 'raster', frame);

            bar.setOrigin(0);

            bar.displayHeight = 600 - y;

            y += 3;

            frame++;

            if (frame === 9)
            {
                frame = 0;
            }
        }

        this.tweens.add({
            targets: group.getChildren(),
            x: 600,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut',
            duration: 1500,
            delay: function (target, key, value, targetIndex)
            {
                return targetIndex * 30;
            }
        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [demoscene > _wip] birdy nam nam ==========
class BootLoader extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('loader', 'assets/demoscene/birdy-nam-nam-loader.png');
        this.load.image('click', 'assets/demoscene/birdy-nam-nam-click.png');
    }

    create ()
    {
        this.scene.start('demo');
    }
}

class Example extends Phaser.Scene
{
    loadImage;
    track;
    bird;
    egg = 0;
    chick1;
    chick2;
    chick3;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.loadImage = this.add.image(0, 0, 'loader').setOrigin(0);

        this.load.audio('jungle', [ 'assets/audio/jungle.ogg', 'assets/audio/jungle.mp3' ]);
        this.load.animation('birdyAnims', 'assets/demoscene/birdy.json');
        this.load.image('bg1', 'assets/demoscene/birdy-nam-nam-bg1.png');
        this.load.image('bg2', 'assets/demoscene/birdy-nam-nam-bg2.png');
        this.load.atlas('birdy', 'assets/demoscene/budbrain.png', 'assets/demoscene/budbrain.json');
    }

    create ()
    {
        this.sound.pauseOnBlur = false;

        this.track = this.sound.add('jungle');

        this.anims.create({
            key: 'lay',
            frames: this.anims.generateFrameNames('birdy', { prefix: 'lay', start: 0, end: 19 }),
            frameRate: 28

            // delay: 1
        });

        if (this.sound.locked)
        {
            this.loadImage.setTexture('click');

            this.sound.once('unlocked', () =>
            {
                this.startDemo();
            });
        }
        else
        {
            this.startDemo();
        }
    }

    startDemo ()
    {
        this.loadImage.setVisible(false);

        this.add.image(0, 0, 'bg1').setOrigin(0);

        this.bird = this.add.sprite(328, 152, 'birdy', 'lay0').setOrigin(0).setDepth(10);

        this.bird.on('animationcomplete', this.dropEgg);

        this.bird.anims.playAfterDelay('lay', 2250);

        // track.once('play', function ()
        // {
        //     bird.anims.playAfterDelay('lay', 2250);
        // });

        this.track.play();
    }

    dropEgg ()
    {
        console.log('dropEgg');

        const smallEgg = this.add.image(this.bird.x + 116, 228, 'birdy', 'egg-small').setOrigin(0);

        this.tweens.add({
            targets: smallEgg,
            y: 288,
            ease: 'Linear',
            delay: 800,
            duration: 200,
            completeDelay: 800,
            onComplete: this.moveBird,
            callbackScope: this
        });

        this.egg++;
    }

    moveBird ()
    {
        console.log('moveBird', this.egg, this.bird.x);

        if (this.egg < 3)
        {
            this.bird.x -= 124;

            this.bird.setFrame('lay0');

            this.bird.anims.play({ key: 'lay', delay: 0, frameRate: 28 });
        }
        else
        {
            //  Ready for scene 2
            // this.time.addEvent({ delay: 800, callback: changeScene, callbackScope: this });
        }
    }

    changeScene ()
    {
        this.children.removeAll();

        this.add.image(0, 0, 'bg2').setOrigin(0);

        this.chick1 = this.add.sprite(100, 72, 'birdy', 'hatch1').setOrigin(0);
        this.chick2 = this.add.sprite(260, 72, 'birdy', 'hatch1').setOrigin(0);
        this.chick3 = this.add.sprite(420, 72, 'birdy', 'hatch1').setOrigin(0);

        this.chick1.anims.playAfterDelay('hatch', 1000 - 200);
        this.chick2.anims.playAfterDelay('hatch', 2000 - 200);
        this.chick3.anims.playAfterDelay('hatch', 3000 - 200);

        this.time.addEvent({ delay: 4500, callback: () => this.checkDisOut()});
    }

    checkDisOut ()
    {
        this.chick1.anims.play('lookRight');
        this.chick2.anims.play('checkDisOut');
        this.chick3.anims.play('lookLeft');
    }
}

const loaderSceneConfig = {
    key: 'loader',
    active: true,
    scene: BootLoader
};

const demoSceneConfig = {
    key: 'demo',
    active: false,
    visible: false,
    scene: Example
};

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 640,
    height: 338,
    scene: [ loaderSceneConfig, demoSceneConfig ]
};

const game = new Phaser.Game(config);


