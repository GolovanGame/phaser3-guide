// ========== [input > dom events] on canvas out ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('sao', 'assets/pics/sword-art-online.jpg');
    }

    create ()
    {
        this.add.sprite(400, 300, 'sao');

        const graphics = this.add.graphics();

        graphics.fillStyle(0x000000, 0.5);
        graphics.fillRect(0, 0, 800, 600);
        graphics.setVisible(false);

        const text = this.add.text(0, 0, 'Move the mouse out and over the game canvas');

        this.input.on('gameout', () =>
        {

            graphics.setVisible(true);

        });

        this.input.on('gameover', () =>
        {

            graphics.setVisible(false);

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


// ========== [input > dom events] pointer button status ==========
class Example extends Phaser.Scene
{
    text;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('mouse', 'assets/sprites/mouse_jim_sachs.png');
    }

    create ()
    {
        this.add.sprite(0, 600, 'mouse').setOrigin(0, 1);

        this.text = this.add.text(10, 10, '', { fill: '#00ff00' });
    }

    update ()
    {
        const pointer = this.input.activePointer;

        this.text.setText([
            `x: ${pointer.worldX}`,
            `y: ${pointer.worldY}`,
            `isDown: ${pointer.isDown}`,
            `rightButtonDown: ${pointer.rightButtonDown()}`
        ]);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    disableContextMenu: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [input > dom events] on canvas out ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('sao', 'assets/pics/sword-art-online.jpg');
    }

    create ()
    {
        this.add.sprite(400, 300, 'sao');

        const graphics = this.add.graphics();

        graphics.fillStyle(0x000000, 0.5);
        graphics.fillRect(0, 0, 800, 600);
        graphics.setVisible(false);

        const text = this.add.text(0, 0, 'Move the mouse out and over the game canvas');

        this.input.on('gameout', () =>
        {

            graphics.setVisible(true);

        });

        this.input.on('gameover', () =>
        {

            graphics.setVisible(false);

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


// ========== [input > dom events] pointer button status ==========
class Example extends Phaser.Scene
{
    text;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('mouse', 'assets/sprites/mouse_jim_sachs.png');
    }

    create ()
    {
        this.add.sprite(0, 600, 'mouse').setOrigin(0, 1);

        this.text = this.add.text(10, 10, '', { fill: '#00ff00' });
    }

    update ()
    {
        const pointer = this.input.activePointer;

        this.text.setText([
            `x: ${pointer.worldX}`,
            `y: ${pointer.worldY}`,
            `isDown: ${pointer.isDown}`,
            `rightButtonDown: ${pointer.rightButtonDown()}`
        ]);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    disableContextMenu: true,
    scene: Example
};

const game = new Phaser.Game(config);


