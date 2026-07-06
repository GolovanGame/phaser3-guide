// ========== [loader > texture atlas unity] load unity spritesheet animation ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.unityAtlas('ant', 'assets/atlas/ant.png', 'assets/atlas/ant.meta');
        this.load.unityAtlas('ant2', 'assets/atlas/ant2.png', 'assets/atlas/ant2.meta');
    }

    create ()
    {
        this.anims.create({
            key: 'nod',
            frames: this.anims.generateFrameNames('ant', { prefix: 'ant1Sprite_', end: 12 }),
            repeat: -1,
            repeatDelay: 2,
            frameRate: 15
        });

        this.anims.create({
            key: 'walk',
            frames: this.anims.generateFrameNames('ant2', { prefix: 'ant2Sprite_', end: 3 }),
            repeat: -1,
            frameRate: 14
        });

        const walker = this.add.sprite(1000, 250, 'ant2', 'ant2Sprite_0').play('walk');

        this.add.sprite(200, 400, 'ant', 'ant1Sprite_0').play('nod');

        this.tweens.add({
            targets: walker,
            x: -200,
            duration: 6000,
            ease: 'Linear'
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


// ========== [loader > texture atlas unity] load unity spritesheet ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.unityAtlas('asteroids', 'assets/atlas/asteroids.png', 'assets/atlas/asteroids.png.meta');
    }

    create ()
    {
        this.add.image(200, 200, 'asteroids', 'asteroids_7');
        this.add.image(400, 200, 'asteroids', 'asteroids_10');
        this.add.image(600, 200, 'asteroids', 'asteroids_13');
        this.add.image(200, 400, 'asteroids', 'asteroids_17');
        this.add.image(400, 400, 'asteroids', 'asteroids_21');
        this.add.image(600, 400, 'asteroids', 'asteroids_30');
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


// ========== [loader > texture atlas unity] load unity spritesheet animation ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.unityAtlas('ant', 'assets/atlas/ant.png', 'assets/atlas/ant.meta');
        this.load.unityAtlas('ant2', 'assets/atlas/ant2.png', 'assets/atlas/ant2.meta');
    }

    create ()
    {
        this.anims.create({
            key: 'nod',
            frames: this.anims.generateFrameNames('ant', { prefix: 'ant1Sprite_', end: 12 }),
            repeat: -1,
            repeatDelay: 2,
            frameRate: 15
        });

        this.anims.create({
            key: 'walk',
            frames: this.anims.generateFrameNames('ant2', { prefix: 'ant2Sprite_', end: 3 }),
            repeat: -1,
            frameRate: 14
        });

        const walker = this.add.sprite(1000, 250, 'ant2', 'ant2Sprite_0').play('walk');

        this.add.sprite(200, 400, 'ant', 'ant1Sprite_0').play('nod');

        this.tweens.add({
            targets: walker,
            x: -200,
            duration: 6000,
            ease: 'Linear'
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


// ========== [loader > texture atlas unity] load unity spritesheet ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.unityAtlas('asteroids', 'assets/atlas/asteroids.png', 'assets/atlas/asteroids.png.meta');
    }

    create ()
    {
        this.add.image(200, 200, 'asteroids', 'asteroids_7');
        this.add.image(400, 200, 'asteroids', 'asteroids_10');
        this.add.image(600, 200, 'asteroids', 'asteroids_13');
        this.add.image(200, 400, 'asteroids', 'asteroids_17');
        this.add.image(400, 400, 'asteroids', 'asteroids_21');
        this.add.image(600, 400, 'asteroids', 'asteroids_30');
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


