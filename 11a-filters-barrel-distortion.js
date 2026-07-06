// ========== [filters > barrel] barrel filter ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.audio('heartbeat', 'assets/audio/heartbeat.mp3');
        this.load.image('heart', 'assets/games/card-memory-game/ui/heart.png');
    }

    create ()
    {
        // Description
        this.add.text(10, 10, 'Barrel FX', { font: '16px Courier', fill: '#00ff00' });

        const fx = this.add.image(this.sys.scale.width / 2, this.sys.scale.height / 2, 'heart');
        fx.setScale(9);

        this.image = fx;

        const barrel = fx.enableFilters().filters.external.addBarrel(1);

        this.add.tween({
            duration: 400,
            repeatDelay: 1000,
            targets: barrel,
            ease: Phaser.Math.Easing.Elastic.InOut,
            amount: 1.2,
            yoyo: true,
            repeat: -1,
            onRepeat: () => {
                this.sound.play("heartbeat");
            },
            onStart: () => {
                this.sound.play("heartbeat");
                this.add.tween({
                    duration: 400,
                    repeatDelay: 1000,
                    targets: fx,
                    ease: (value) => Math.round(value),
                    scale: 10,
                    yoyo: true,
                    repeat: -1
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


// ========== [filters > barrel] barrel sprite filter ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('block', 'assets/pics/lance-overdose-loader-eye.png');
    }

    create ()
    {
        let amount = 0.5;

        for (let y = 0; y < 2; y++)
        {
            for (let x = 0; x < 3; x++)
            {
                const sprite = this.add.sprite(128 + x * 256, 128 + y * 256, 'block');

                sprite.enableFilters();

                // Enlarge filter view.
                sprite.focusFiltersOverride(undefined, undefined, sprite.width + 64, sprite.height + 64);

                sprite.filters.internal.addBarrel(amount);

                this.add.text(128 + x * 256, 128 + y * 256 + 96, amount).setOrigin(0.5, 0).setResolution(window.devicePixelRatio);

                amount += 0.25;
            }
        }
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#47255b',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [filters > barrel] barrel squish filter ==========
class Block extends Phaser.GameObjects.Sprite
{
    constructor (scene, x, y)
    {
        super(scene, x, y, 'block');

        this.setScale(0.9);

        this.enableFilters();

        // Enlarge filter view.
        this.focusFiltersOverride(undefined, undefined, this.width + 64, this.height + 64);

        this.barrel = this.filters.internal.addBarrel(0.75);

        this.amount = 1;
        this.allowClick = true;

        this.setInteractive();

        this.on('pointerdown', () => this.clicked());

        this.startTween(this.amount);
    }

    startTween (amount)
    {
        this.barrel.amount = 0.75;

        this.pulseTween = this.scene.tweens.add({
            targets: this.barrel,
            amount,
            yoyo: true,
            duration: 600 - (amount * 100),
            loop: -1,
            ease: 'sine.inout'
        });
    }

    clicked ()
    {
        if (this.amount < 2 && this.allowClick)
        {
            this.pulseTween.stop();

            this.allowClick = false;

            this.scene.tweens.add({
                targets: this.barrel,
                amount: 0.3,
                duration: 100,
                yoyo: true,
                ease: 'sine.out',
                onComplete: () => this.tweenStop()
            });
        }
    }

    tweenStop ()
    {
        this.amount += 0.25;

        this.startTween(this.amount);

        this.allowClick = true;
    }

}

class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('block', 'assets/sprites/block-slime.png');
    }

    create ()
    {
        for (let y = 0; y < 2; y++)
        {
            for (let x = 0; x < 3; x++)
            {
                this.add.existing(new Block(this, 144 + x * 256, 180 + y * 256));
            }
        }

        this.add.text(10, 16, 'Click the Blocks');
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#47255b',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [filters > barrel] barrel text ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/pics/spacey.jpg');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const text = this.add.text(400, 300, 'Phaser\nBarrel FX', { align: 'center' });

        text.setOrigin(0.5, 0.5);
        text.setResolution(window.devicePixelRatio);
        text.setFontFamily('Arial');
        text.setFontStyle('bold');
        text.setFontSize(128);
        text.setShadow(8, 8);

        const fx = text.enableFilters().filters.internal.addBarrel(0.6);

        this.tweens.add({
            targets: fx,
            amount: 1.6,
            yoyo: true,
            loop: -1,
            ease: 'sine.inout'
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


// ========== [filters > barrel] barrel filter ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.audio('heartbeat', 'assets/audio/heartbeat.mp3');
        this.load.image('heart', 'assets/games/card-memory-game/ui/heart.png');
    }

    create ()
    {
        // Description
        this.add.text(10, 10, 'Barrel FX', { font: '16px Courier', fill: '#00ff00' });

        const fx = this.add.image(this.sys.scale.width / 2, this.sys.scale.height / 2, 'heart');
        fx.setScale(9);

        this.image = fx;

        const barrel = fx.enableFilters().filters.external.addBarrel(1);

        this.add.tween({
            duration: 400,
            repeatDelay: 1000,
            targets: barrel,
            ease: Phaser.Math.Easing.Elastic.InOut,
            amount: 1.2,
            yoyo: true,
            repeat: -1,
            onRepeat: () => {
                this.sound.play("heartbeat");
            },
            onStart: () => {
                this.sound.play("heartbeat");
                this.add.tween({
                    duration: 400,
                    repeatDelay: 1000,
                    targets: fx,
                    ease: (value) => Math.round(value),
                    scale: 10,
                    yoyo: true,
                    repeat: -1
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


// ========== [filters > barrel] barrel sprite filter ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('block', 'assets/pics/lance-overdose-loader-eye.png');
    }

    create ()
    {
        let amount = 0.5;

        for (let y = 0; y < 2; y++)
        {
            for (let x = 0; x < 3; x++)
            {
                const sprite = this.add.sprite(128 + x * 256, 128 + y * 256, 'block');

                sprite.enableFilters();

                // Enlarge filter view.
                sprite.focusFiltersOverride(undefined, undefined, sprite.width + 64, sprite.height + 64);

                sprite.filters.internal.addBarrel(amount);

                this.add.text(128 + x * 256, 128 + y * 256 + 96, amount).setOrigin(0.5, 0).setResolution(window.devicePixelRatio);

                amount += 0.25;
            }
        }
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#47255b',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [filters > barrel] barrel squish filter ==========
class Block extends Phaser.GameObjects.Sprite
{
    constructor (scene, x, y)
    {
        super(scene, x, y, 'block');

        this.setScale(0.9);

        this.enableFilters();

        // Enlarge filter view.
        this.focusFiltersOverride(undefined, undefined, this.width + 64, this.height + 64);

        this.barrel = this.filters.internal.addBarrel(0.75);

        this.amount = 1;
        this.allowClick = true;

        this.setInteractive();

        this.on('pointerdown', () => this.clicked());

        this.startTween(this.amount);
    }

    startTween (amount)
    {
        this.barrel.amount = 0.75;

        this.pulseTween = this.scene.tweens.add({
            targets: this.barrel,
            amount,
            yoyo: true,
            duration: 600 - (amount * 100),
            loop: -1,
            ease: 'sine.inout'
        });
    }

    clicked ()
    {
        if (this.amount < 2 && this.allowClick)
        {
            this.pulseTween.stop();

            this.allowClick = false;

            this.scene.tweens.add({
                targets: this.barrel,
                amount: 0.3,
                duration: 100,
                yoyo: true,
                ease: 'sine.out',
                onComplete: () => this.tweenStop()
            });
        }
    }

    tweenStop ()
    {
        this.amount += 0.25;

        this.startTween(this.amount);

        this.allowClick = true;
    }

}

class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('block', 'assets/sprites/block-slime.png');
    }

    create ()
    {
        for (let y = 0; y < 2; y++)
        {
            for (let x = 0; x < 3; x++)
            {
                this.add.existing(new Block(this, 144 + x * 256, 180 + y * 256));
            }
        }

        this.add.text(10, 16, 'Click the Blocks');
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#47255b',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [filters > barrel] barrel text ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/pics/spacey.jpg');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const text = this.add.text(400, 300, 'Phaser\nBarrel FX', { align: 'center' });

        text.setOrigin(0.5, 0.5);
        text.setResolution(window.devicePixelRatio);
        text.setFontFamily('Arial');
        text.setFontStyle('bold');
        text.setFontSize(128);
        text.setShadow(8, 8);

        const fx = text.enableFilters().filters.internal.addBarrel(0.6);

        this.tweens.add({
            targets: fx,
            amount: 1.6,
            yoyo: true,
            loop: -1,
            ease: 'sine.inout'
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


