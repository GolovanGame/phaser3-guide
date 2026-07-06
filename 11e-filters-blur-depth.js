// ========== [filters > blur] blur filter ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('background', 'assets/sprites/blur-bg.png');
        this.load.image('phaserlogo', 'assets/sprites/phaser2.png');
    }

    create ()
    {
        this.add.image(400, 300, 'background').setScale(0.7);

        const logo = this.add.image(400, 300, 'phaserlogo');

        logo.enableFilters();
        const fx = logo.filters.external.addBlur();

        this.tweens.add({
            targets: fx,
            strength: 0,
            duration: 2000,
            yoyo: true,
            repeat: -1
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000022',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [filters > blur] container blur ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('game', 'assets/tests/gamemock.jpg');
        // this.load.image('touhou', 'assets/pics/touhou1.png');
    }

    create ()
    {
        const container = this.add.container();
        const mock = this.add.image(400, 300, 'game');

        container.add(mock);

        container.enableFilters();
        const fx = container.filters.internal.addBlur(1, 1, 1, 0, 0xffffff, 6);

        this.tweens.add({
            targets: fx,
            strength: 2,
            duration: 2000,
            yoyo: true,
            repeat: -1
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000022',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [filters > blur] blur filter ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('background', 'assets/sprites/blur-bg.png');
        this.load.image('phaserlogo', 'assets/sprites/phaser2.png');
    }

    create ()
    {
        this.add.image(400, 300, 'background').setScale(0.7);

        const logo = this.add.image(400, 300, 'phaserlogo');

        logo.enableFilters();
        const fx = logo.filters.external.addBlur();

        this.tweens.add({
            targets: fx,
            strength: 0,
            duration: 2000,
            yoyo: true,
            repeat: -1
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000022',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [filters > blur] container blur ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('game', 'assets/tests/gamemock.jpg');
        // this.load.image('touhou', 'assets/pics/touhou1.png');
    }

    create ()
    {
        const container = this.add.container();
        const mock = this.add.image(400, 300, 'game');

        container.add(mock);

        container.enableFilters();
        const fx = container.filters.internal.addBlur(1, 1, 1, 0, 0xffffff, 6);

        this.tweens.add({
            targets: fx,
            strength: 2,
            duration: 2000,
            yoyo: true,
            repeat: -1
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000022',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


