// ========== [bugs] 0000 audio play ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.audio('explosion', 'assets/audio/SoundEffects/explosion.mp3');
        this.load.image('wizball', 'assets/sprites/wizball.png');
    }

    create ()
    {
        const music = this.sound.add('explosion', {volume:1});

        this.add.image(400, 300, 'wizball').setScale(4).setInteractive().addListener('pointerdown',() => {
            const progress = music.seek / music.duration;

            if (progress >= 0.9)
            {
                console.log(music.hasEnded, progress);
            }

            music.play();
        });

        this.progressText = this.add.text(50, 50, '1');

        this.events.addListener('update', () => {
            const progress = music.seek / music.duration;
        //     var rando = Math.random() * (1 - 0.9) + 0.9;
        //     // console.log(rando)
        //     if (progress > rando) {
        //         music.play();
        //     }
            this.progressText.setText(progress);
        });

        //this.sound.pauseOnBlur = true;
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


// ========== [bugs] 0000 big load 1024 canvas ==========
class SetQuantity extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    create ()
    {
        this.add.text(10, 10, `Phaser v${Phaser.VERSION}\n1024 CANVAS TEST\nSelect quantity to load`, { font: '16px Courier', fill: '#00ff00' });

        const button1 = this.add.text(10, 100, '10', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button2 = this.add.text(10, 200, '50', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button3 = this.add.text(10, 300, '100', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button4 = this.add.text(10, 400, '250', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });

        button1.setPadding(16).setOrigin(0).setInteractive();
        button2.setPadding(16).setOrigin(0).setInteractive();
        button3.setPadding(16).setOrigin(0).setInteractive();
        button4.setPadding(16).setOrigin(0).setInteractive();

        button1.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 10 });
        });

        button2.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 50 });
        });

        button3.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 100 });
        });

        button4.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 250 });
        });

        if (Phaser.VERSION === '3.55.2')
        {
            const button5 = this.add.text(10, 500, 'Swap to 3.61', { fontFamily: 'Arial', fontSize: '24px', color: '#000000', align: 'center', fixedWidth: 260, backgroundColor: '#ffffff' });

            button5.setPadding(16).setOrigin(0).setInteractive();

            button5.once('pointerdown', () => {
                window.location.href = 'https://labs.phaser.io/view.html?src=src/bugs/0000%20big%20load%201024.js&v=live';
            });
        }
        else
        {
            const button5 = this.add.text(10, 500, 'Swap to 3.55', { fontFamily: 'Arial', fontSize: '24px', color: '#000000', align: 'center', fixedWidth: 260, backgroundColor: '#ffffff' });

            button5.setPadding(16).setOrigin(0).setInteractive();

            button5.once('pointerdown', () => {
                window.location.href = 'https://labs.phaser.io/view.html?src=src/bugs/0000%20big%20load%201024.js&v=3.55.2';
            });
        }
    }
}

class Demo extends Phaser.Scene
{
    constructor()
    {
        super('BigLoad');
    }

    init (data)
    {
        this.quantity = data.quantity;

        this.add.text(10, 10, `Loading ${this.quantity} 1024px files`, { font: '16px Courier', fill: '#00ff00' });

        console.log('Quantity:', this.quantity);
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        const progress = this.add.graphics();

        this.load.on('progress', value =>
        {
            progress.clear();
            progress.fillStyle(0xffff00, 1);
            progress.fillRect(0, 100, 375 * value, 60);
        });


        for (let i = 0; i < this.quantity; i++)
        {
            this.load.image(`block${i}`, `https://labs.phaser.io/assets/pics/sao-sinon.png`);
        }
    }

    create ()
    {
        this.add.image(0, 200, 'block0').setOrigin(0).setScale(0.25);
        this.add.image(128, 328, `block${this.quantity - 1}`).setOrigin(0).setScale(0.25);
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    width: 375,
    height: 667,
    backgroundColor: '#000000',
    scene: [ SetQuantity, Demo ]
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 big load 1024 ==========
class SetQuantity extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    create ()
    {
        this.add.text(10, 10, `Phaser v${Phaser.VERSION}\n1024 TEST\nSelect quantity to load`, { font: '16px Courier', fill: '#00ff00' });

        const button1 = this.add.text(10, 100, '10', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button2 = this.add.text(10, 200, '50', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button3 = this.add.text(10, 300, '100', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button4 = this.add.text(10, 400, '250', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });

        button1.setPadding(16).setOrigin(0).setInteractive();
        button2.setPadding(16).setOrigin(0).setInteractive();
        button3.setPadding(16).setOrigin(0).setInteractive();
        button4.setPadding(16).setOrigin(0).setInteractive();

        button1.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 10 });
        });

        button2.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 50 });
        });

        button3.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 100 });
        });

        button4.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 250 });
        });

        if (Phaser.VERSION === '3.55.2')
        {
            const button5 = this.add.text(10, 500, 'Swap to 3.61', { fontFamily: 'Arial', fontSize: '24px', color: '#000000', align: 'center', fixedWidth: 260, backgroundColor: '#ffffff' });

            button5.setPadding(16).setOrigin(0).setInteractive();

            button5.once('pointerdown', () => {
                window.location.href = 'https://labs.phaser.io/view.html?src=src/bugs/0000%20big%20load%201024.js&v=live';
            });
        }
        else
        {
            const button5 = this.add.text(10, 500, 'Swap to 3.55', { fontFamily: 'Arial', fontSize: '24px', color: '#000000', align: 'center', fixedWidth: 260, backgroundColor: '#ffffff' });

            button5.setPadding(16).setOrigin(0).setInteractive();

            button5.once('pointerdown', () => {
                window.location.href = 'https://labs.phaser.io/view.html?src=src/bugs/0000%20big%20load%201024.js&v=3.55.2';
            });
        }
    }
}

class Demo extends Phaser.Scene
{
    constructor()
    {
        super('BigLoad');
    }

    init (data)
    {
        this.quantity = data.quantity;

        this.add.text(10, 10, `Loading ${this.quantity} 1024px files`, { font: '16px Courier', fill: '#00ff00' });

        console.log('Quantity:', this.quantity);
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        const progress = this.add.graphics();

        this.load.on('progress', value =>
        {
            progress.clear();
            progress.fillStyle(0xffff00, 1);
            progress.fillRect(0, 100, 375 * value, 60);
        });


        for (let i = 0; i < this.quantity; i++)
        {
            this.load.image(`block${i}`, `https://labs.phaser.io/assets/pics/sao-sinon.png`);
        }
    }

    create ()
    {
        this.add.image(0, 200, 'block0').setOrigin(0).setScale(0.25);
        this.add.image(128, 328, `block${this.quantity - 1}`).setOrigin(0).setScale(0.25);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 375,
    height: 667,
    backgroundColor: '#000000',
    scene: [ SetQuantity, Demo ]
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 big load split ==========
class SetQuantity extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    create ()
    {
        this.add.text(10, 10, `Phaser v${Phaser.VERSION}\n\nSelect quantity\nof files to load`, { font: '16px Courier', fill: '#00ff00' });

        const button1 = this.add.text(10, 100, '2500', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button2 = this.add.text(10, 200, '5000', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button3 = this.add.text(10, 300, '7500', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button4 = this.add.text(10, 400, '10000', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });

        button1.setPadding(16).setOrigin(0).setInteractive();
        button2.setPadding(16).setOrigin(0).setInteractive();
        button3.setPadding(16).setOrigin(0).setInteractive();
        button4.setPadding(16).setOrigin(0).setInteractive();

        button1.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 2500 });
        });

        button2.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 5000 });
        });

        button3.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 7500 });
        });

        button4.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 10000 });
        });

        if (Phaser.VERSION === '3.55.2')
        {
            const button5 = this.add.text(10, 500, 'Swap to 3.61', { fontFamily: 'Arial', fontSize: '24px', color: '#000000', align: 'center', fixedWidth: 260, backgroundColor: '#ffffff' });

            button5.setPadding(16).setOrigin(0).setInteractive();

            button5.once('pointerdown', () => {
                window.location.href = 'https://labs.phaser.io/view.html?src=src/bugs/0000%20big%20load.js&v=live';
            });
        }
        else
        {
            const button5 = this.add.text(10, 500, 'Swap to 3.55', { fontFamily: 'Arial', fontSize: '24px', color: '#000000', align: 'center', fixedWidth: 260, backgroundColor: '#ffffff' });

            button5.setPadding(16).setOrigin(0).setInteractive();

            button5.once('pointerdown', () => {
                window.location.href = 'https://labs.phaser.io/view.html?src=src/bugs/0000%20big%20load.js&v=3.55.2';
            });
        }
    }
}

class Demo extends Phaser.Scene
{
    constructor()
    {
        super('BigLoad');
    }

    init (data)
    {
        this.quantity = data.quantity;

        this.add.text(10, 10, `Loading ${this.quantity} files`, { font: '20px Courier', fill: '#00ff00' });

        console.log('Quantity:', this.quantity);
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        const progress = this.add.graphics();

        this.load.on('progress', value =>
        {
            progress.clear();
            progress.fillStyle(0xffff00, 1);
            progress.fillRect(0, 100, 375 * value, 60);
        });


        for (let i = 0; i < this.quantity; i++)
        {
            this.load.image(`block${i}`, 'https://labs.phaser.io/assets/sprites/128x128-v2.png');
        }
    }

    create ()
    {
        const half = Math.floor(this.quantity / 2);
        const last = this.quantity - 1;

        this.add.sprite(100, 250, 'block0');
        this.add.sprite(100, 350, `block${half}`);
        this.add.sprite(100, 450, `block${last}`);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 375,
    height: 667,
    backgroundColor: '#000000',
    scene: [ SetQuantity, Demo ]
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 big load tiny ==========
class SetQuantity extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    create ()
    {
        this.add.text(10, 10, `Phaser v${Phaser.VERSION}\n2x2 TEST\nSelect quantity to load`, { font: '16px Courier', fill: '#00ff00' });

        const button1 = this.add.text(10, 100, '2500', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button2 = this.add.text(10, 200, '5000', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button3 = this.add.text(10, 300, '7500', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button4 = this.add.text(10, 400, '10000', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });

        button1.setPadding(16).setOrigin(0).setInteractive();
        button2.setPadding(16).setOrigin(0).setInteractive();
        button3.setPadding(16).setOrigin(0).setInteractive();
        button4.setPadding(16).setOrigin(0).setInteractive();

        button1.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 2500 });
        });

        button2.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 5000 });
        });

        button3.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 7500 });
        });

        button4.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 10000 });
        });

        if (Phaser.VERSION === '3.55.2')
        {
            const button5 = this.add.text(10, 500, 'Swap to 3.61', { fontFamily: 'Arial', fontSize: '24px', color: '#000000', align: 'center', fixedWidth: 260, backgroundColor: '#ffffff' });

            button5.setPadding(16).setOrigin(0).setInteractive();

            button5.once('pointerdown', () => {
                window.location.href = 'https://labs.phaser.io/view.html?src=src/bugs/0000%20big%20load%20tiny.js&v=live';
            });
        }
        else
        {
            const button5 = this.add.text(10, 500, 'Swap to 3.55', { fontFamily: 'Arial', fontSize: '24px', color: '#000000', align: 'center', fixedWidth: 260, backgroundColor: '#ffffff' });

            button5.setPadding(16).setOrigin(0).setInteractive();

            button5.once('pointerdown', () => {
                window.location.href = 'https://labs.phaser.io/view.html?src=src/bugs/0000%20big%20load%20tiny.js&v=3.55.2';
            });
        }
    }
}

class Demo extends Phaser.Scene
{
    constructor()
    {
        super('BigLoad');
    }

    init (data)
    {
        this.quantity = data.quantity;

        this.add.text(10, 10, `Loading ${this.quantity} 2x2 files`, { font: '20px Courier', fill: '#00ff00' });

        console.log('Quantity:', this.quantity);
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        const progress = this.add.graphics();

        this.load.on('progress', value =>
        {
            progress.clear();
            progress.fillStyle(0xffff00, 1);
            progress.fillRect(0, 100, 375 * value, 60);
        });


        let p = 1;

        for (let i = 0; i < this.quantity; i++)
        {
            this.load.image(`block${i}`, `https://labs.phaser.io/assets/tests/pixels/${p}.png`);

            p++;

            if (p === 33)
            {
                p = 1;
            }
        }
    }

    create ()
    {
        for (let i = 0; i < 512; i++)
        {
            const x = Phaser.Math.Between(0, 375);
            const y = Phaser.Math.Between(200, 300);
            const key = `block${Phaser.Math.Between(0, this.quantity - 1)}`;

            this.add.image(x, y, key);
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 375,
    height: 667,
    backgroundColor: '#000000',
    scene: [ SetQuantity, Demo ]
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 big load ==========
class SetQuantity extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    create ()
    {
        this.add.text(10, 10, `Phaser v${Phaser.VERSION}\n\nSelect quantity\nof files to load`, { font: '16px Courier', fill: '#00ff00' });

        const button1 = this.add.text(10, 100, '2500', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button2 = this.add.text(10, 200, '5000', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button3 = this.add.text(10, 300, '7500', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button4 = this.add.text(10, 400, '10000', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });

        button1.setPadding(16).setOrigin(0).setInteractive();
        button2.setPadding(16).setOrigin(0).setInteractive();
        button3.setPadding(16).setOrigin(0).setInteractive();
        button4.setPadding(16).setOrigin(0).setInteractive();

        button1.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 2500 });
        });

        button2.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 5000 });
        });

        button3.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 7500 });
        });

        button4.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 10000 });
        });

        if (Phaser.VERSION === '3.55.2')
        {
            const button5 = this.add.text(10, 500, 'Swap to 3.61', { fontFamily: 'Arial', fontSize: '24px', color: '#000000', align: 'center', fixedWidth: 260, backgroundColor: '#ffffff' });

            button5.setPadding(16).setOrigin(0).setInteractive();

            button5.once('pointerdown', () => {
                window.location.href = 'https://labs.phaser.io/view.html?src=src/bugs/0000%20big%20load.js&v=live';
            });
        }
        else
        {
            const button5 = this.add.text(10, 500, 'Swap to 3.55', { fontFamily: 'Arial', fontSize: '24px', color: '#000000', align: 'center', fixedWidth: 260, backgroundColor: '#ffffff' });

            button5.setPadding(16).setOrigin(0).setInteractive();

            button5.once('pointerdown', () => {
                window.location.href = 'https://labs.phaser.io/view.html?src=src/bugs/0000%20big%20load.js&v=3.55.2';
            });
        }
    }
}

class Demo extends Phaser.Scene
{
    constructor()
    {
        super('BigLoad');
    }

    init (data)
    {
        this.quantity = data.quantity;

        this.add.text(10, 10, `Loading ${this.quantity} files`, { font: '20px Courier', fill: '#00ff00' });

        console.log('Quantity:', this.quantity);
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        const progress = this.add.graphics();

        this.load.on('progress', value =>
        {
            progress.clear();
            progress.fillStyle(0xffff00, 1);
            progress.fillRect(0, 100, 375 * value, 60);
        });


        for (let i = 0; i < this.quantity; i++)
        {
            this.load.image(`block${i}`, 'https://labs.phaser.io/assets/sprites/128x128-v2.png');
        }
    }

    create ()
    {
        const half = Math.floor(this.quantity / 2);
        const last = this.quantity - 1;

        this.add.sprite(100, 250, 'block0');
        this.add.sprite(100, 350, `block${half}`);
        this.add.sprite(100, 450, `block${last}`);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 375,
    height: 667,
    backgroundColor: '#000000',
    scene: [ SetQuantity, Demo ]
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 blur fx ==========
class Demo extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('block', 'assets/sprites/1bitblock3.png');
    }

    create ()
    {
        const b = this.add.sprite(400, 300, 'block').setScale(4);

        // b.preFX.setPadding(128);

        // b.preFX.addBlur(1, 2, 2, 10, 0xffffff, 2);

        this.cameras.main.postFX.addBlur(0, 2, 2, 10, 0xffffff, 2);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    pixelArt: true,
    backgroundColor: '#00007d',
    scene: Demo
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 canvastexture resize ==========
class Demo extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('swatch', 'assets/swatches/deluxe-paint-swatch.png', { frameWidth: 512, frameHeight: 16 });
    }

    create ()
    {
        const ct = this.textures.createCanvas('ct1', 3, 1);

        const sprite = this.add.sprite(400, 300, 'ct1');

        let width = 16;
        let height = 16;

        ct.setSize(width, height);

        ct.drawFrame('swatch', 1);

        this.input.on('pointerdown', () => {

            width += 16;
            // height += 16;

            ct.setSize(width, height);
            sprite.setSize(width, height);

            ct.update();
            ct.refresh();

            console.log(ct.width, ct.height);

            ct.drawFrame('swatch', 1);

            console.log(sprite.width, sprite.height);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    scene: Demo
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 char index ==========
class Demo extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('shortStack', 'assets/fonts/bitmap/shortStack.png', 'assets/fonts/bitmap/shortStack.xml');
    }

    create ()
    {
        const str = `Daisy was a little cow\nWho hid inside all day\nShe didn't like the rain and mud\nThat made her white coat gray`;

        const b = this.add.bitmapText(0, 0, 'shortStack', str);

        console.log(b.getTextBounds());
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    scene: Demo
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 container alpha ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/ra-einstein.png');
    }

    create ()
    {
        this.add.image(200, 200, 'pic');

        const a = this.add.graphics();

        a.fillStyle(0xff0000, 1);
        a.fillRect(0, 0, 100, 100);

        const b = this.add.graphics();

        b.fillStyle(0x00ff00, 1);
        b.fillRect(70, 0, 100, 100);

        const c = this.add.container();

        c.add(this.add.image(0, 0, 'pic'));
        c.add(a);
        c.add(b);

        c.setAlpha(0.5);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 drag scale ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#010101',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('eye', 'assets/pics/lance-overdose-loader-eye.png');
}

function create ()
{
    var container1 = this.add.container(400, 300);
    var container2 = this.add.container(0, 0);

    container1.setScale(0.5);

    var sprite = this.add.image(0, 0, 'eye').setInteractive();

    container1.add(container2);
    container2.add(sprite);

    this.input.setDraggable(sprite);

    sprite.on('drag', (pointer, dragX, dragY) => {

        sprite.x = dragX;
        sprite.y = dragY;

    });
}


// ========== [bugs] 0000 dt mem ==========
class TestScene extends Phaser.Scene {

    create ()
    {
        this.run = 0;


        this.left = this.add.text(0, 0).setLineSpacing(16);
        this.right = this.add.text(500, 0).setLineSpacing(16);
        this.current = this.add.text(0, 300, '', { fill: 'yellow' });
        this.resources = this.add.text(0, 420, '', { fill: 'lime' });
        this.runCounter = this.add.text(500, 300, 'Click to Run', { fill: 'orange' });

        this.initial = this.getMemoryInfo();

        this.input.on('pointerdown', () => this.destroyTest());

        // this.resizeTest();
    }


    resizeTest() {
        const initial = this.getMemoryInfo();

        this.add.text(500, 0, "Resize&Reuse Texture Test");

        this.add.text(500, 60, "Initial buffer: " + this.getMemoryInfo() + " MB");

        // Create the initial texture
        this.textures.addDynamicTexture("test1", 2048, 2048);

        this.add.text(500, 120, "After adding texture: " + this.getMemoryInfo() + " MB");

        // Resize the texture to 0x0 (internally destroys and creates a new texture)
        this.textures.get('test1').setSize(0, 0);

        this.add.text(500, 180, "After resizing texture to 0x0: " + this.getMemoryInfo() + " MB");

        // Resize the texture to 2048x2048 (internally destroys and creates a new texture)
        this.textures.get('test1').setSize(2048, 2048);

        this.add.text(500, 240, "After resizing texture to 2048x2048: " + this.getMemoryInfo() + " MB");

        const final = this.getMemoryInfo() - initial;

        this.add.text(500, 300, "Difference: " + final + " MB");
    }

    destroyTest ()
    {
        this.run++;
        this.runCounter.setText('Run: ' + this.run);

        this.textures.addDynamicTexture("test2", 2047, 2047);

        const before = this.getMemoryInfo();

        this.textures.remove("test2");

        const after = this.getMemoryInfo();

        const final = after - this.initial;

        this.left.setText([
            'Destroy & Create Texture Test',
            'Initial buffer: ' + this.initial + ' MB',
            'After adding texture: ' + before + ' MB',
            'After destroy texture: ' + after + ' MB',
            'Difference: ' + final + ' MB'
        ]);
    }

    getMemoryInfo() {
        const totalMemoryInfo = this.game.renderer.gl.getExtension('GMAN_webgl_memory').getMemoryInfo();
        return Math.round(totalMemoryInfo.memory.texture / 1024 / 1024);
    }

    update ()
    {
        const info = this.renderer.gl.getExtension('GMAN_webgl_memory').getMemoryInfo();

        this.current.setText([
            'Initial buffer: ' + this.initial + ' MB',
            'Current buffer: ' + Math.round(info.memory.buffer / 1024 / 1024) + ' MB',
            'Current texture: ' + Math.round(info.memory.texture / 1024 / 1024) + ' MB',
            'Current renderbuffer: ' + Math.round(info.memory.renderbuffer / 1024 / 1024) + ' MB',
            'Current drawingbuffer: ' + Math.round(info.memory.drawingbuffer / 1024 / 1024) + ' MB',
            'Current total: ' + Math.round(info.memory.total / 1024 / 1024) + ' MB',
            'Total minus Initial: ' + (Math.round(info.memory.total / 1024 / 1024) - this.initial) + ' MB'
        ]);

        this.resources.setText([
            'Resources buffer: ' + info.resources.buffer,
            'Resources renderbuffer: ' + info.resources.renderbuffer,
            'Resources program: ' + info.resources.program,
            'Resources shader: ' + info.resources.shader,
            'Resources texture: ' + info.resources.texture,
            'Resources vertexArray: ' + info.resources.vertexArray
        ]);
    }

}

const game = new Phaser.Game({
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    scene: TestScene,
    parent: 'phaser-example'
});


// ========== [bugs] 0000 frame cycle ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        const emitter = this.add.particles(400, 300, 'match3', {
            frame: { frames: [ 'Match3_Icon_12', 'Match3_Icon_11' ], cycle: true },
            angle: { min: 240, max: 300 },
            speed: { min: 200, max: 300 },
            lifespan: 3000,
            scale: { start: 0.2, end: 0.05 },
            gravityY: 200,
            frequency: 1000
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 gfx rect ==========
class Demo extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    create ()
    {
        const g = this.add.graphics();

        g.fillRect(0, 0, 400, 300);

        const g2 = this.add.graphics();

        g2.fillRect(400, 0, 400, 300);

        this.add.rectangle(400, 300, 64, 64, 0xff0000);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    pixelArt: true,
    backgroundColor: '#00007d',
    scene: Demo
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 hex corners ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('tiles', 'assets/tilemaps/iso/tilesets/hex-tiles.png');
        this.load.tilemapTiledJSON('map', 'assets/tilemaps/hex/10x10-test.json');
    }

    create ()
    {
        const map = this.add.tilemap('map');

        const tileset = map.addTilesetImage('hex-tiles', 'tiles');

        const layer = map.createLayer('Tile Layer 1', tileset);

        layer.setAlpha(0.2);

        // layer.setScale(2.8, 1.4);

        const cursors = this.input.keyboard.createCursorKeys();

        const controlConfig = {
            camera: this.cameras.main,
            left: cursors.left,
            right: cursors.right,
            up: cursors.up,
            down: cursors.down,
            zoomIn: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Q),
            zoomOut: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E),
            acceleration: 0.02,
            drag: 0.0005,
            maxSpeed: 0.7
        };

        this.controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);

        const g = this.add.graphics();

        g.lineStyle(2, 0x00ff00);

        const t = this.add.text(32, 550, 'x: 0 y: 0');

        let x = 0;
        let y = 0;

        this.input.on('pointerdown', pointer => {

            const corners = layer.getTileCorners(x, y);

            g.moveTo(corners[0].x, corners[0].y);

            g.beginPath();

            corners.forEach(corner => {

                g.lineTo(corner.x, corner.y);

            });

            g.closePath();
            g.strokePath();

        });

        this.input.keyboard.on('keydown-SPACE', () => {

            const p = layer.tileToWorldXY(x, y);

            this.add.rectangle(p.x, p.y, 4, 4, 0xff0000);

        });

        this.input.keyboard.on('keydown-A', () => {

            x--;
            t.setText(`x: ${x} y: ${y}`);

        });

        this.input.keyboard.on('keydown-D', () => {

            x++;
            t.setText(`x: ${x} y: ${y}`);

        });

        this.input.keyboard.on('keydown-S', () => {

            y++;
            t.setText(`x: ${x} y: ${y}`);

        });

        this.input.keyboard.on('keydown-W', () => {

            y--;
            t.setText(`x: ${x} y: ${y}`);

        });
    }

    update (time, delta)
    {
        this.controls.update(delta);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 hex to world ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('tiles', 'assets/tilemaps/iso/tilesets/hex-tiles.png');
        this.load.tilemapTiledJSON('map', 'assets/tilemaps/hex/10x10-test.json');
    }

    create ()
    {
        const map = this.add.tilemap('map');

        const tileset = map.addTilesetImage('hex-tiles', 'tiles');

        const layer = map.createLayer('Tile Layer 1', tileset);

        // layer.setScale(2.8, 1.4);

        const cursors = this.input.keyboard.createCursorKeys();

        const controlConfig = {
            camera: this.cameras.main,
            left: cursors.left,
            right: cursors.right,
            up: cursors.up,
            down: cursors.down,
            zoomIn: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Q),
            zoomOut: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E),
            acceleration: 0.02,
            drag: 0.0005,
            maxSpeed: 0.7
        };

        this.controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);

        const t = this.add.text(32, 550, 'x: 0 y: 0');

        let x = 0;
        let y = 0;

        this.input.on('pointerdown', pointer => {

            // const p = layer.tileToWorldXY(x, y);

            // this.add.rectangle(p.x, p.y, 4, 4, 0xff0000);

            const p1 = layer.tileToWorldXY(0, 0);
            const p2 = layer.tileToWorldXY(1, 0);
            const p3 = layer.tileToWorldXY(2, 0);
            const p4 = layer.tileToWorldXY(0, 1);
            const p5 = layer.tileToWorldXY(1, 1);
            const p6 = layer.tileToWorldXY(2, 1);
            this.add.rectangle(p1.x, p1.y, 4, 4, 0xff0000);
            this.add.rectangle(p2.x, p2.y, 4, 4, 0xff0000);
            this.add.rectangle(p3.x, p3.y, 4, 4, 0xff0000);
            this.add.rectangle(p4.x, p4.y, 4, 4, 0xff0000);
            this.add.rectangle(p5.x, p5.y, 4, 4, 0xff0000);
            this.add.rectangle(p6.x, p6.y, 4, 4, 0xff0000);


        });

        this.input.keyboard.on('keydown-SPACE', () => {

            const p = layer.tileToWorldXY(x, y);

            this.add.rectangle(p.x, p.y, 4, 4, 0xff0000);

        });

        /*
        this.input.keyboard.on('keydown-LEFT', () => {

            x--;
            t.setText(`x: ${x} y: ${y}`);

        });

        this.input.keyboard.on('keydown-RIGHT', () => {

            x++;
            t.setText(`x: ${x} y: ${y}`);

        });

        this.input.keyboard.on('keydown-DOWN', () => {

            y++;
            t.setText(`x: ${x} y: ${y}`);

        });

        this.input.keyboard.on('keydown-UP', () => {

            y--;
            t.setText(`x: ${x} y: ${y}`);

        });
        */
    }

    update (time, delta)
    {
        this.controls.update(delta);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 input ==========
new Phaser.Game({
    type: Phaser.AUTO,
    width: 300,
    height: 300,
    backgroundColor: 0x2d2d88,
    scene: {
      create () {
        let count = 0
        const text = this.add.text(0, 0, 'Click blue')
        const phaserRedRectangle = this.add.rectangle(50, 50, 150, 150, 0xFF4444).setOrigin(0).setAlpha(0.5)
        phaserRedRectangle.setInteractive()
        phaserRedRectangle.on('pointerdown', () => {
          count++;
          text.setText(`Clicked ${count} times`)
          console.log('clicked', count)
        })

        const element = this.add.dom(100, 100, 'div', 'width: 150px; height: 150px; background: #0099FF; opacity: 0.5;');
      }
    },
    dom: {
        createContainer: true
    },
    parent: 'phaser-example',
    // input: { windowEvents: false, touch: { capture: true } }
  })


// ========== [bugs] 0000 mask ==========
class Scene extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image("cloud", "assets/bugs/cloud.png");
        this.load.image("mask", "assets/bugs/mask.png");
    }

    create()
    {
        this.cameras.main.setBackgroundColor(0xA9D4C9);

        this.add.image(400, 280, "cloud");

        const cloud2 = this.add.image(400, 300 + 100, "cloud");

        const mask = this.make.image({
            x: 400,
            y: 500,
            key: 'mask',
            add: false
        });

        cloud2.mask = new Phaser.Display.Masks.BitmapMask(this, mask);

        cloud2.mask.invertAlpha = true;
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Scene
}

new Phaser.Game(config);


// ========== [bugs] 0000 move dom ==========
class Example extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('goblin', 'assets/pics/goblin.png');
        this.load.image('spider', 'assets/pics/spider.png');
    }

    create ()
    {
        const goblin = this.add.image(400, 100, 'goblin').setInteractive({ draggable: true });

        const element = this.add.dom(400, 300, 'div', 'background-color: rgba(255, 255, 0, 0.5); width: 300px; height: 200px; font: 48px Arial; font-weight: bold', 'Phaser 3');

        element.node.draggable = 'true';

        element.addListener('drag');

        element.on('drag', event => {

            console.log('dom move', event);

        });

        goblin.on('drag', (pointer, dragX, dragY) => {

            goblin.setPosition(dragX, dragY);
            this.children.bringToTop(goblin);

        });

    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Example,
    dom: {
        createContainer: true
    }
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 move test ==========
class Example extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('goblin', 'assets/pics/goblin.png');
        this.load.image('spider', 'assets/pics/spider.png');
    }

    create ()
    {
        const goblin = this.add.image(200, 300, 'goblin').setInteractive({ draggable: true });
        const spider = this.add.image(600, 300, 'spider').setInteractive({ draggable: true });

        goblin.on('drag', (pointer, dragX, dragY) => {

            goblin.setPosition(dragX, dragY);
            this.children.bringToTop(goblin);

        });

        spider.on('drag', (pointer, dragX, dragY) => {

            spider.setPosition(dragX, dragY);
            this.children.bringToTop(spider);

        });

        goblin.on('pointermove', (pointer) => {

            console.log('goblin move');

        });

        spider.on('pointermove', (pointer) => {

            console.log('spider move');

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 multi atlas complete ==========
class Scene extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.path = 'assets/atlas/';

        this.load.multiatlas('megaset', 'tp3-multi-atlas.json');

        // this.load.image('megaset', 'assets/sprites/beer.png');

        this.load.on('filecomplete-multiatlas-megaset', () => {

            console.log('multi atlas loaded');

        });
    }

    create ()
    {
        //  This frame is in the 1st atlas file (set0/data0)
        this.add.image(0, 0, 'megaset', 'snake').setOrigin(0);

        //  This frame is in the 2nd atlas file (set1/data1)
        this.add.image(0, 100, 'megaset', 'nanoha-taiken-pink').setOrigin(0);

        //  This frame is in the 3rd atlas file (set2/data2)
        // this.add.image(0, 0, 'megaset', 'hello').setOrigin(0); // trimmed
        this.add.image(300, 130, 'megaset', 'bunny').setOrigin(0); // un-trimmed

        //  This frame is in the 4th atlas file (set3/data3)
        this.add.image(64, 300, 'megaset', 'contra3').setOrigin(0);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Scene
}

new Phaser.Game(config);


// ========== [bugs] 0000 onupdate ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('ship', 'assets/tweens/spacetank.png');
    }

    create ()
    {
        const ship1 = this.add.image(200, 300, 'ship');
        const ship2 = this.add.image(600, 300, 'ship');

        // this.tweens.add({
        //     targets: [ ship1, ship2 ],
        //     alpha: {
        //         from: 1,
        //         to: 0,
        //         yoyo: true,
        //         duration: 500,
        //         ease: Phaser.Math.Easing.Sine.InOut,
        //     },
        //     onUpdate: (t) => {
        //         console.log(t.progress);
        //     }
        // });

        this.cameras.main.setBackgroundColor('rgb(87,255,0)');

        const timeline = this.add.timeline([
            {
                at: 1000,
                tween: {
                    targets: [ ship1, ship2 ],
                    alpha: {
                        from: 1,
                        to: 0,
                        yoyo: true,
                        duration: 500,
                        ease: Phaser.Math.Easing.Sine.InOut,
                    },
                    onUpdate: (t) => {
                        console.log(t.progress);
                    }
                }
            }
        ]);

        timeline.play();



    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: 'rgb(87,255,0)',
    clearBeforeRender: false,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 put tile at ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('tiles', 'assets/tilemaps/tiles/platformer_tiles.png');
    }

    create ()
    {
        const map = this.make.tilemap({ tileWidth: 16, tileHeight: 16, width: 25, height: 20 });

        const tiles = map.addTilesetImage('tiles');

        const layer = map.createBlankLayer('layer1', tiles);

        map.putTileAt(77, 1, 1);
        map.putTileAt(77, 2, 1, true, layer);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#00000',
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 round pixels ==========
class Demo extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('truck', 'assets/sprites/astorm-truck.png');
        this.load.image('bik', 'assets/sprites/bikkuriman.png');
        this.load.image('squad', 'assets/sprites/bsquadron1.png');
        this.load.image('spider', 'assets/pics/spider.png');
        this.load.image('case', 'assets/pics/case.jpg');
        this.load.script('webfont', 'https://ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js');
    }

    create ()
    {
        // this.add.image(400, 300, 'case');
        // this.add.image(200.5, 200.8, 'spider');
        // this.add.text(200.2, 400.9, 'Round Pixels', { fontFamily: 'Arial', fontSize: 96, color: '#ffffff' });
        // this.add.rectangle(500.3, 200.8, 101, 100, 0x00ff00).setOrigin(0);

        /*
        WebFont.load({
            google: {
                families: [ 'VT323' ]
            },
            active: () =>
            {
                // this.add.text(200, 400, 'The face of the\nmoon was in\nshadow.', { fontFamily: 'VT323', fontSize: 32, color: '#ffffff' });
                this.add.text(200, 400, 'phaser with round pixels', { fontFamily: 'VT323', fontSize: 32, color: '#ffffff' });
            }
        });
        */

        this.add.sprite(400, 100, 'truck');
        this.add.sprite(400, 200.4, 'truck');
        this.add.sprite(400.4, 300, 'truck');
        this.add.sprite(400.4, 400.4, 'truck');

        this.add.sprite(200, 100, 'bik');
        this.add.sprite(200, 200.4, 'bik');
        this.add.sprite(200.4, 300, 'bik');
        this.add.sprite(200, 400.4, 'bik');

        this.add.sprite(600, 80, 'squad').setScale(2);
        this.add.sprite(600, 200.4, 'squad').setScale(2);
        this.add.sprite(600.4, 320, 'squad').setScale(2);
        this.add.sprite(600.4, 440.4, 'squad').setScale(2);

        this.add.rectangle(0, 500, 800, 100, 0x00ff00).setOrigin(0).setAlpha(0.2);

        this.input.on('pointerdown', pointer => {

            if (pointer.y > 500)
            {
                this.cameras.main.roundPixels = !this.cameras.main.roundPixels;

                console.log('camera roundPixels', this.cameras.main.roundPixels);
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
    backgroundColor: '#00007d',
    scene: Demo
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 rp test ==========
class Demo extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('truck', 'assets/sprites/astorm-truck.png');
    }

    create ()
    {
        this.input.on('pointerdown', () => {

            this.cameras.main.roundPixels = !this.cameras.main.roundPixels;

        });

        this.add.text(10, 10, 'Mobile Pipeline', { font: 'bold 32px Arial', fill: '#ffffff' });
        this.add.text(10.8, 50.3, 'Mobile Pipeline', { font: 'bold 32px Arial', fill: '#ffffff' });

        const a = this.add.sprite(0, 200, 'truck');

        this.tweens.add({
            targets: a,
            x: 800,
            duration: 5000,
            ease: 'linear',
            yoyo: true,
            repeat: -1
        });

        this.add.sprite(400, 300, 'truck');
        this.add.sprite(400.5, 400, 'truck');
        this.add.sprite(400.85, 500.2, 'truck');
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    // pixelArt: true,
    backgroundColor: '#00007d',
    scene: Demo
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 rt mem ==========
class Scene extends Phaser.Scene {
    create() {
        this.dynamicTextures = [];

        const add_button = this.add.text(100, 100, 'add').setInteractive();
        const clear_button = this.add.text(200, 100, 'destroy').setInteractive()

        add_button.on('pointerdown', this.addRenderTextures, this);
        clear_button.on('pointerdown', this.removeRenderTextures, this)
    }

    addRenderTextures() {
        console.log("Adding render textures");

        for (let i = 0; i < 20; i++) {
            const dt = this.textures.addDynamicTexture(`key${i}`, 1000, 1000);
            this.dynamicTextures.push(dt);
        }
    }

    removeRenderTextures() {
        console.log("Removing render textures", this.dynamicTextures.length);

        while (this.dynamicTextures.length > 0) {
            const dt = this.dynamicTextures.pop();
            dt.destroy();
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    scene: Scene
};

const game = new Phaser.Game(config);


// ========== [bugs] 4337 drag destroy ==========
var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        create: create
    }
};

var game = new Phaser.Game(config);

function create()
{
    this.input.addPointer();

    var circ = this.add.circle(300, 200, 96, 0xffff00);

    circ.setInteractive();

    this.input.setDraggable(circ);

    circ.on('drag', function (p, x, y) {

        circ.x = x;
        circ.y = y;

    });

    var testRect = this.add.rectangle(400, 0, 128, 128, 0x00ffff);

    this.tweens.add({
        targets: testRect,
        angle: 360,
        repeat: -1,
        duration: 2000
    });

    var killRect = this.add.rectangle(0, 0, 128, 128, 0xff0000).setOrigin(0, 0);

    killRect.setInteractive();

    killRect.once('pointerdown', function () {

        circ.destroy();

    });

    this.input.keyboard.once('keydown_A', function () {

        circ.destroy();

    });

    this.input.keyboard.once('keydown-A', function () {

        circ.destroy();

    });
}


// ========== [bugs] 4391 tilemap off ==========
var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    pixelArt: true,
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('blocks', 'assets/bugs/BlockMap-extruded.png');
    this.load.spritesheet('smileys', 'assets/bugs/SmileyMap.png', { frameWidth: 26, frameHeight: 26 });
}

function create ()
{
    var data = [[0, 0, 0], [0, 0, 0], [9, 9, 9]];

    var map = this.make.tilemap({ data, tileWidth: 16, tileHeight: 16 });

    var tileset = map.addTilesetImage('blocks', null, 16, 16, 1, 2);

    // var tileset = map.addTilesetImage('blocks', null, 16, 16, 0, 0);

    // map.createLayer(0, tileset, 0, 0);

    map.createStaticLayer(0, tileset, 0, 0);

    var player = this.add.sprite(0, 0.5, 'smileys', 0);

    this.cameras.main.startFollow(player);
}


// ========== [bugs] 4644 container ==========
var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        create: create
    }
};

var game = new Phaser.Game(config);

function create ()
{
  // Create a test container
  var parentContainer = this.add.container(0,0);

  // Create a nested container
  var nestedContainer = this.add.container(0,0);

  // Create a child object
  var testObject = this.add.rectangle(0, 0, 20, 20).setOrigin(0);

  // Add object to nested container and this to the parent
  nestedContainer.add(testObject);
  parentContainer.add(nestedContainer);

  // At this point the containter is at 0x0 with a height and width of 20.
  console.log(parentContainer.getBounds());

  parentContainer.setX(100);
  parentContainer.setY(100);

  // Ths container should have moved, but not changed in size.
  console.log(parentContainer.getBounds());
}


// ========== [bugs] 4704 scene time ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super('Example');
    }

    create ()
    {
        this.logTime = true;

        console.log('create', this.time.now);

        this.input.once('pointerdown', () => {
            this.scene.restart();
        });
    }

    update ()
    {
        if (this.logTime)
        {
            console.log('update', this.time.now);
            this.logTime = false;
        }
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


// ========== [bugs] 4793 tween restart ==========
new Phaser.Game({
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create,
        update: update
    }
});

var text, arrow, tween;

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('arrow', 'assets/sprites/arrow.png');
}

function create ()
{
    text = this.add.text(30, 20, '0', { font: '16px Courier', fill: '#00ff00' });

    this.add.image(700, 300, 'arrow').setAlpha(0.5);
    arrow = this.add.image(100, 300, 'arrow');

    tween = this.tweens.add({
        targets: arrow,
        x: 700,
        ease: 'Linear',
        duration: 1000
    });

    setInterval(() => {

        if (tween.state === 25)
        {
            console.log('pending_remove');
            tween.restart();
            console.log(tween.state);
        }
        else
        {
            tween.restart();
        }

    },
    1000);
}

function update ()
{
    text.setText('Progress : ' + tween.progress + '\nState    : ' + tween.state);
}


// ========== [bugs] 4878 audio mute ==========
var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    pixelArt: true,
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.audio('theme', [
        'assets/audio/oedipus_wizball_highscore.ogg',
        'assets/audio/oedipus_wizball_highscore.mp3'
    ]);

    this.load.image('wizball', 'assets/sprites/wizball.png');
}

function create ()
{
    this.add.image(400, 300, 'wizball').setScale(2);

    var music = this.sound.add('theme');

    music.play();

    var st = this.add.text(0, 50, "Tap to start sound - then tap this to toggle mute").setFontSize(24);

    st.setInteractive();

    st.on("pointerup", () => {
        this.sound.mute = !this.sound.mute;
        st.setText('tap to toggle mute. sound.mute = ' + this.sound.mute);
    });
}


// ========== [bugs] 4905 hit area debug ==========
var game = new Phaser.Game({
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
});

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('test', 'assets/sprites/p2.jpg');
    this.load.image('image', 'assets/sprites/32x32.png');
}

function create ()
{
    var image = new Phaser.GameObjects.Sprite(this, 400, 300, 'image');

    image.setInteractive({
      draggable: true,
      hitArea: new Phaser.Geom.Rectangle(10,10,20,20),
      hitAreaCallback: Phaser.Geom.Rectangle.Contains
    });

    this.add.existing(image);
    image.setScale(8, 8);
    // image.setOrigin(0,0);

    this.input.enableDebug(image, 0xffff00);

    // var actualHitArea = this.add.rectangle(image.x + 30, image.y + 30, 60, 60);
    // actualHitArea.setOrigin(0,0);
    // actualHitArea.setStrokeStyle(2, 0x00ff00);

    image.on('drag', function (pointer, dragX, dragY) {
        image.x = dragX;
        image.y = dragY;
    });
    image.on('pointerover', function () {
        this.setTint(0x00ff00);
    });
    image.on('pointerout', function () {
        this.clearTint();
    });

    const image2 = this.add.image(150, 150, 'test') // test image has 200x200 size for example
    image2.setScale(1.7);
    image2.setInteractive(new Phaser.Geom.Circle(160, 120, 80), Phaser.Geom.Circle.Contains);
    this.input.enableDebug(image2);
    image2.on('pointerover', function () {
        this.setTint(0x00ff00);
    });
    image2.on('pointerout', function () {
        this.clearTint();
    });

}


// ========== [bugs] 4910 video oncomplete ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

var vid1, vid2, vid3, vid4;
var debug1, debug2, debug3, debug4;

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    // this.load.video('wormhole', 'assets/video/wormhole.mp4');
    // this.load.video('skull', 'assets/video/skull.mp4');
    // this.load.video('underwater', 'assets/video/underwater.mp4');
    // this.load.video('pumpkins', 'assets/video/pumpkins.mp4');
    // this.load.video('mountains', 'assets/video/mountains.mp4');
    // this.load.video('fireworks', 'assets/video/fireworks.mp4');

    this.load.setCORS('anonymous');
    this.load.setBaseURL('https://labs.phaser.io');

    this.load.video('wormhole', 'assets/video/wormhole.mp4', 'canplaythrough', false);
    this.load.video('skull', 'assets/video/skull.mp4', 'canplaythrough', false);
    this.load.video('underwater', 'assets/video/underwater.mp4', 'canplaythrough', false);
    this.load.video('pumpkins', 'assets/video/pumpkins.mp4', 'canplaythrough', false);
    this.load.video('mountains', 'assets/video/mountains.mp4', 'canplaythrough', false);
    this.load.video('fireworks', 'assets/video/fireworks.mp4', 'canplaythrough', false);
    this.load.video('fireworks2', 'assets/video/fireworks.mp4', 'canplaythrough', false);
    this.load.video('fireworks3', 'assets/video/fireworks.mp4', 'canplaythrough', false);
    this.load.video('fireworks4', 'assets/video/fireworks.mp4', 'canplaythrough', false);

}

function create ()
{
    vid1 = this.add.video(0, 0, 'wormhole').setScale(0.5).setOrigin(0).setAlpha(0.1);
    vid2 = this.add.video(400, 0, 'skull').setScale(0.5).setOrigin(0).setAlpha(0.1);
    vid3 = this.add.video(0, 300, 'mountains').setScale(0.5).setOrigin(0).setAlpha(0.1);
    vid4 = this.add.video(400, 300, 'pumpkins').setScale(0.5).setOrigin(0).setAlpha(0.1);

    vid1.play(true);
    vid2.play(true);
    vid3.play(true);
    vid4.play(true);

    window.v1 = vid1;
    window.v2 = vid2;
    window.v3 = vid3;
    window.v4 = vid4;

    debug1 = this.add.text(10, 10);
    debug2 = this.add.text(10, 100);
    debug3 = this.add.text(10, 200);
    debug4 = this.add.text(10, 300);
}

function update ()
{
    debug1.setText([
        vid1.video.paused
    ]);

    debug2.setText([
        vid2.video.paused
    ]);

    debug3.setText([
        vid3.video.paused
    ]);

    debug4.setText([
        vid4.video.paused
    ]);


}



// ========== [bugs] 5222 points ==========
class MainScene extends Phaser.Scene {
    constructor() {
      super({ key: 'main' });
    }

    create() {

      const g = this.add.graphics();

      const line = new Phaser.Geom.Line(100, 100, 300, 100);

      g.lineStyle(1, 0xff0000);
      g.strokeLineShape(line);

    //   const points = Phaser.Geom.Line.GetPoints(line, 5);
      const points = Phaser.Geom.Line.GetPoints(line, 0, 64);

      points.forEach(point => {

        this.add.circle(point.x, point.y, 4, 0x00ff00);

      });

      //   this.add.line(0, 0, 100, 100, 300, 100, 0xff0000).setOrigin(0);

    //   this.add.rectangle(100, 100, 5, 5, 0x0000ff);
    //   this.add.rectangle(300, 100, 5, 5, 0x0000ff);

    //   Phaser.Actions.PlaceOnLine(balls, line);

    }

    update() {
    }
  }

  const config = {
    type: Phaser.AUTO,
    width: 640,
    height: 480,
    backgroundColor: '#000000',
    parent: 'game',
    scene: [MainScene]
  }
  const game = new Phaser.Game(config);


// ========== [bugs] 5399 resize mask ==========
class Demo extends Phaser.Scene
{
    constructor ()
    {
        super('demo');
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('logo', 'https://raw.githubusercontent.com/photonstorm/phaser3-typescript-project-template/master/dist/assets/phaser3-logo.png');
        this.load.image('libs', 'https://raw.githubusercontent.com/photonstorm/phaser3-typescript-project-template/master/dist/assets/libs.png');
        this.load.image('mask', 'https://raw.githubusercontent.com/photonstorm/phaser3-examples/master/public/assets/sprites/mask1.png');
    }

    create ()
    {
        const libImage = this.add.image(400, 300, 'libs');

        const logo = this.add.image(400, 300, 'logo');

        let maskSprite = this.make.sprite({ x: 400, y: 300, key: 'mask', add: false });
        let bitmapMask = new Phaser.Display.Masks.BitmapMask(this, maskSprite);
        logo.setMask(bitmapMask);
    }
}

const config = {
    type: Phaser.WEBGL,
    backgroundColor: '#125555',
    width: 800,
    height: 600,
    pixelArt: true,
    scale: {
      mode: Phaser.Scale.ScaleModes.RESIZE,
    },
    scene: Demo
};

const game = new Phaser.Game(config);


// ========== [bugs] 5420 plugin ==========
const frag = `\
#ifdef GL_FRAGMENT_PRECISION_HIGH
#define highmedp highp
#else
#define highmedp mediump
#endif
precision highmedp float;
// Scene buffer
uniform sampler2D uMainSampler;
varying vec2 outTexCoord;
// Effect parameters
uniform float intensity;
void main (void) {
  vec4 front = texture2D(uMainSampler, outTexCoord);
  float gray = dot(front.rgb, vec3(0.299, 0.587, 0.114));
  gl_FragColor = mix(front, vec4(gray, gray, gray, front.a), intensity);
}\
`;

class GrayScalePostFxPipeline extends Phaser.Renderer.WebGL.Pipelines.PostFXPipeline {
    constructor(game) {
        super({
            game: game,
            renderTarget: true,
            fragShader: frag,
            uniforms: [
                'uMainSampler',
                'intensity'
            ]
        });

        this._intensity = 1;
    }

    onPreRender() {
        this.set1f('intensity', this._intensity);
    }

    // intensity
    get intensity() {
        return this._intensity;
    }

    set intensity(value) {
        this._intensity = Clamp(value, 0, 1);
    }

    setIntensity(value) {
        this.intensity = value;
        return this;
    }
}

class GrayScalePipelinePlugin extends Phaser.Plugins.BasePlugin {

    constructor(pluginManager) {
        super(pluginManager);
    }

    start() {

        console.log('plugin start');

        var eventEmitter = this.game.events;

        eventEmitter.on('destroy', this.destroy, this);

        this.game.renderer.pipelines.addPostPipeline('rexGrayScalePostFx', GrayScalePostFxPipeline);
    }
}

class Demo extends Phaser.Scene {
    constructor() {
        super({
            key: 'examples'
        })
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bob', 'assets/sprites/apple.png');
    }

    create() {
        this.add.sprite(200, 200, 'bob');
        this.add.sprite(400, 200, 'bob');
        this.add.sprite(600, 200, 'bob');

        this.cameras.main.setPostPipeline(GrayScalePostFxPipeline);
    }
}

var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Demo,
    plugins: {
        global: [{
            key: 'rexGrayScalePipeline',
            plugin: GrayScalePipelinePlugin,
            start: true
        }]
    }
};

var game = new Phaser.Game(config);


// ========== [bugs] 5423 rt to shader ==========
function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('apple', 'assets/sprites/apple.png');
    this.load.image('metal', 'assets/textures/alien-metal.jpg');
    this.load.glsl('bundle', 'assets/shaders/bundle.glsl.js');
}

function create()
{
    const rt = this.add.renderTexture(0, 0, 512, 512).setVisible(false);

    rt.fill(0x00066, 1, 0, 0, 512, 512);

    for (var i = 0; i < 64; i++)
    {
        rt.draw('apple', Phaser.Math.Between(50, 462), Phaser.Math.Between(50, 462));
    }

    rt.saveTexture('rt');

    const shader = this.add.shader('Tunnel', 400, 300, 800, 600, [ 'rt' ]);
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        preload: preload,
        create: create
    }
  };

const game = new Phaser.Game(config);


// ========== [bugs] 5426 rt canvas alpha ==========
var config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    width: 1200,
    height: 600,
    backgroundColor: '#2d2d88',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('bg', 'assets/pics/purple-dots.png');
    this.load.image('nayuki', 'assets/pics/nayuki.png');
}

function create ()
{
    var bob = this.make.image({ key: 'nayuki' }, false).setOrigin(0, 0);

    // var rt = this.add.renderTexture(400, 300, 800, 600).setOrigin(0.5, 0.5);
    var rt = this.add.renderTexture(0, 0, 800, 600);

    // rt.draw('bg', 0, 0);

    // rt.drawFrame('nayuki');

    rt.draw(bob, 0, 0);

    // this.add.image(0, 0, 'nayuki').setOrigin(0, 0);

    // var b = this.add.image(0, 0, 'bg').setOrigin(0, 0).setAlpha(1);

    // this.input.on('pointerdown', () => {

    //     b.visible = !b.visible;

    // });


}


// ========== [bugs] 5429 stroke ==========
var config = {
    width: 800,
    height: 600,
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: {
        create: create
    }
};

var game = new Phaser.Game(config);

function arc (g, x, y, radius, startAngle, endAngle, anticlockwise, overshoot)
{
    if (anticlockwise === undefined) { anticlockwise = false; }
    if (overshoot === undefined) { overshoot = 0; }

    g.commandBuffer.push(
        0,
        x, y, radius, startAngle, endAngle, anticlockwise, overshoot
    );
}

function strokeRoundedRect (g, x, y, width, height, radius)
{
    if (radius === undefined) { radius = 20; }

    var tl = radius;
    var tr = radius;
    var bl = radius;
    var br = radius;

    var maxRadius = Math.min(width, height) / 2;

    if (typeof radius !== 'number')
    {
        tl = Phaser.Utils.Objects.GetFastValue(radius, 'tl', 20);
        tr = Phaser.Utils.Objects.GetFastValue(radius, 'tr', 20);
        bl = Phaser.Utils.Objects.GetFastValue(radius, 'bl', 20);
        br = Phaser.Utils.Objects.GetFastValue(radius, 'br', 20);
    }

    tl = Math.min(tl, maxRadius);
    tr = Math.min(tr, maxRadius);
    bl = Math.min(bl, maxRadius);
    br = Math.min(br, maxRadius);

    g.beginPath();
    // g.moveTo(x + tl, y);
    // g.lineTo(x + width - tr, y);
    g.moveTo(480, y);
    // g.moveTo(x + width - tr, y);

    // g.arc(x + width - tr, y + tr, tr, -Phaser.Math.TAU, 0);

    //  The issue is a moveTo that ends on the exact same x as the arc - if they differ, even slightly, it renders fine

    g.commandBuffer.push(
        0,
        x + width - tr, y + tr, tr, -Phaser.Math.TAU, 0, false, 0
    );

    // g.lineTo(x + width, y + height - br);
    // g.moveTo(x + width, y + height - br);
    // g.arc(x + width - br, y + height - br, br, 0, Phaser.Math.TAU);
    // g.lineTo(x + bl, y + height);
    // g.moveTo(x + bl, y + height);
    // g.arc(x + bl, y + height - bl, bl, Phaser.Math.TAU, Math.PI);
    // g.lineTo(x, y + tl);
    // g.moveTo(x, y + tl);
    // g.arc(x + tl, y + tl, tl, -Math.PI, -Phaser.Math.TAU);
    g.strokePath();
}

function create ()
{
    this.add.text(500, 32, 'v16');

    var graphics = this.add.graphics();

    graphics.lineStyle(6, 0xffff00, 1);
    graphics.strokeRoundedRect(200, 140, 300, 100);

    // strokeRoundedRect(graphics, 200, 140, 300, 100);
}


// ========== [bugs] 5441 poly bounds ==========
class Test extends Phaser.Scene
{
    create ()
    {
        var redPoly = this.add.polygon(100,100, [[-20,-20], [20, -20], [20, 20], [-20,20]]).setStrokeStyle(1, 0xff0000);

        var greenPoly = this.add.polygon(100,100, [[0,0], [40, 0], [40, 40], [0,40]]).setStrokeStyle(1, 0x00ff00);

            // console.log("Red:", redPoly)
            // console.log("Green:", greenPoly)

        console.log("Red Polygon bounds:", redPoly.getBounds());
        console.log("Green Polygon bounds:", greenPoly.getBounds());

        var p1 = new Phaser.Geom.Polygon([[-20,-20], [20, -20], [20, 20], [-20,20]]);
        var b1 = Phaser.Geom.Polygon.GetAABB(p1);

        console.log(b1);

    }
}

var game = new Phaser.Game({
    width: 800,
    height: 600,
    type: Phaser.AUTO,
    parent: 'phaser-example',
    backgroundColor: "#242424",
    scene: Test
});


// ========== [bugs] 5445 rt snapshot ==========
class Test extends Phaser.Scene {

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('image0', 'assets/pics/ra-einstein.png');
        this.load.image('image1', 'assets/sprites/mushroom2.png');
    }

    create ()
    {
        this.add.tileSprite(400, 300, 800, 600, 'image1');

        const text = this.add.text(10, 10, "Hello!", {
			fontSize: "48px"
		});

		const renderTextrure = this.add.renderTexture(10, 100, 300, 300);

        renderTextrure.draw(text);

        this.input.once('pointerdown', () => {

            this.sys.renderer.snapshot(img => {
                img.style.position = "fixed";
                img.style.left = window.innerWidth / 2 - 350 + "px";
                img.style.top = window.innerHeight / 2 - 150 + "px";
                img.style.border = "solid 1px red";
                document.body.appendChild(img);
            });

            /*
            renderTextrure.snapshot(img => {
                img.style.position = "fixed";
                img.style.left = window.innerWidth / 2 - 350 + "px";
                img.style.top = window.innerHeight / 2 - 150 + "px";
                img.style.border = "solid 1px red";
                document.body.appendChild(img);
            });
            */

        });
	}
}

var game = new Phaser.Game({
    width: 800,
    height: 600,
    type: Phaser.AUTO,
    parent: 'phaser-example',
    backgroundColor: "#242424",
    scene: Test
});


// ========== [bugs] 5452 light fill ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('mushroom', 'assets/particles/glass.png');
    }

    create ()
    {
        this.add.image(200, 300, 'mushroom').setPipeline("Light2D");
        this.add.image(400, 300, 'mushroom').setTint(0xff00ff).setPipeline("Light2D");
        this.add.image(600, 300, 'mushroom').setTintFill(0xff00ff).setPipeline("Light2D");

        this.lights.enable()
        this.lights.setAmbientColor("#0x999999")

        this.lights.addLight(200, 300, 1000, undefined, 2)
        this.lights.addLight(400, 300, 1000, undefined, 2)
        this.lights.addLight(600, 300, 1000, undefined, 2)
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    scene: [ Example ]
};

const game = new Phaser.Game(config);


// ========== [bugs] 5454 tween play ==========
new Phaser.Game({
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
});

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('arrow', 'assets/sprites/arrow.png');
}

function create ()
{
    this.add.image(700, 300, 'arrow').setAlpha(0.5);

    const arrow = this.add.image(100, 300, 'arrow');

    const tween = this.tweens.add({
      targets: arrow,
      x: 600,
      duration: 1000,
      loop: -1
    });

    tween.play();
}


// ========== [bugs] 5456 memory ==========
class Scene1 extends Phaser.Scene {
    constructor() {
        super("scene1");
    }

    preload() {
        for (let i = 1; i<= 500; i++) {
            // this.load.image('apple' + i, 'assets/sprites/apple.png')
            this.load.image('apple' + i, 'assets/pics/uv-grid.jpg')
        }
    }

    create() {

        this.add.text(100, 100, 'Scene 1', { color: '#00ff00', align: 'left' });

        for (let i = 1; i <= 32; i++)
        {
            let x = Phaser.Math.Between(0, 800);
            let y = Phaser.Math.Between(0, 600);

            this.add.image(x, y, 'apple' + i);
        }

        this.input.once('pointerdown', () => {

            for (let i = 1; i<= 500; i++)
            {
                this.textures.remove('apple' + i)
            }

            this.scene.start('scene2');

        });
    }
}

class Scene2 extends Phaser.Scene {
    constructor() {
        super("scene2");
    }

    create() {

        this.add.text(100, 100, 'Textures Cleared', { color: '#00ff00', align: 'left' });

        this.input.once('pointerdown', () => {

            this.scene.start('scene3');

        });

    }
}

class Scene3 extends Phaser.Scene {
    constructor() {
        super("scene3");
    }

    create() {

        this.add.text(100, 100, 'Click to start', { color: '#00ff00', align: 'left' });

        this.input.once('pointerdown', () => {

            this.scene.start('scene1');

        });

    }
}

var gameConfig = {
    type: Phaser.CANVAS,
    scale: {
        width: 800,
        height: 600
    },
    parent: 'phaser-example',
    antialias: true,
    mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    scene: [Scene3, Scene1, Scene2]
}

new Phaser.Game(gameConfig);


// ========== [bugs] 5464 scene restart ==========
function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('apple', 'assets/sprites/apple.png');
    this.load.image('image1', 'assets/sprites/mushroom2.png');
}

function create()
{
    this.add.tileSprite(400, 300, 800, 600, 'apple');

    let x = Phaser.Math.Between(100, 400);

    this.add.text(x, 100, 'Phaser', { fontFamily: 'Arial', fontSize: 64, color: '#00ff00' });

    this.add.text(x, 200, 'Phaser', { fontFamily: 'Arial', fontSize: 64, color: '#00ff00' });

    this.add.text(x, 300, 'Phaser', { fontFamily: 'Arial', fontSize: 64, color: '#00ff00' });

    this.input.once('pointerdown', () => {

        this.scene.restart();

        console.log('restarted');

    });
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        preload: preload,
        create: create
    }
  };

const game = new Phaser.Game(config);


// ========== [bugs] 5464 text ==========
function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('apple', 'assets/sprites/apple.png');
}

function create()
{
    this.add.text(100, 100, 'Phaser', { fontFamily: 'Arial', fontSize: 64, color: '#00ff00' });

    let t = this.add.text(100, 200, 'Phaser', { fontFamily: 'Arial', fontSize: 64, color: '#00ff00' });

    this.add.text(100, 300, 'Phaser', { fontFamily: 'Arial', fontSize: 64, color: '#00ff00' });

    this.input.once('pointerdown', () => {

        t.destroy();

    });
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        preload: preload,
        create: create
    }
  };

const game = new Phaser.Game(config);


// ========== [bugs] 5476 light depth ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super('Example');
        this.character = null;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('logo', 'assets/sprites/phaser2.png')
        this.load.image('particle', 'assets/particles/yellow.png')
    }

    create ()
    {
        this.lights.enable()
        this.lights.setAmbientColor(0x000000)

        this.cursorKeys = this.input.keyboard.createCursorKeys()

        this.light = this.lights.addLight(0, 0, 300, 0xffffff, 3)
        this.character = this.add.image(500, 600, 'particle')

        const image = this.add.image(500, 500, 'logo')

        this.add.image(500, 300, 'particle')

        image.setDepth(image.y).setPipeline('Light2D')
    }

    update ()
    {
        if (this.light && this.character)
        {
            const { x, y } = this.character
            this.light.setPosition(x, y)
        }

        if (this.character)
        {
            if (this.cursorKeys)
            {
                if (this.cursorKeys.down.isDown) 	this.character.y += 3
                if (this.cursorKeys.up.isDown) 		this.character.y -= 3
                if (this.cursorKeys.left.isDown) 	this.character.x -= 3
                if (this.cursorKeys.right.isDown) this.character.x += 3
            }
            this.character.setDepth(this.character.y)
        }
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


// ========== [bugs] 5478 display none ==========
var config = {
    type: Phaser.AUTO,
    scale: {
        mode: Phaser.Scale.RESIZE,
      width: 800,
      height: 600
    },
    parent: 'phaser-example',
    physics: {
      default: "arcade",
      arcade: {
        gravity: { y: 200 }
      }
    },
    scene: {
      preload: preload,
      create: create
    }
  };

  var game = new Phaser.Game(config);

  function preload() {
    this.load.image("sky", "assets/skies/space3.png");
    this.load.image("logo", "assets/sprites/phaser3-logo.png");
    this.load.image("red", "assets/particles/red.png");
  }

  function create() {
    this.add.image(400, 300, "sky");

    var particles = this.add.particles("red");

    var emitter = particles.createEmitter({
      speed: 100,
      scale: { start: 1, end: 0 },
      blendMode: "ADD"
    });

    var logo = this.physics.add.image(400, 100, "logo");

    logo.setVelocity(100, 200);
    logo.setBounce(1, 1);
    logo.setCollideWorldBounds(true);

    emitter.startFollow(logo);

}

    let button = document.createElement('button');
    button.textContent = 'Toggle';
    document.body.appendChild(button);

let isHidden = false;
  const div = document.getElementById('phaser-example');
  button.addEventListener("click", () => {
    isHidden = !isHidden;
    div.style.display = isHidden ? "block" : "none";
  });


// ========== [bugs] 5483 layer input ==========
class Example extends Phaser.Scene {
    constructor() {
      super();
    }

    preload() {
      this.load.image(
        "elephant", "assets/sprites/elephant.png"
      );
    }

    create() {
      const elephant1 = this.add.sprite(100, 100, "elephant");
      const elephant2 = this.add.sprite(130, 120, "elephant");
      elephant1.depth = 2;
      elephant1.setInteractive({
        pixelPerfect: false,
        useHandCursor: true
      });
      elephant2.depth = 3;
      elephant2.setInteractive({
        pixelPerfect: false,
        useHandCursor: true
      });
      elephant1.on('pointerdown', function (){
        alert("elephant 1");
      });
      elephant2.on('pointerdown', function (){
        alert("elephant 2");
      });

      const layer = this.add.layer();

      // remove the line below and the alerts work as expected
      layer.add([elephant1, elephant2]);
    }
  }

  const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: "#2d2d2d",
    parent: "phaser-example",
    scene: Example
  };

  const game = new Phaser.Game(config);


// ========== [bugs] 5489 container input ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#010101',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('buttonBG', 'assets/sprites/button-bg.png');
    this.load.image('buttonText', 'assets/sprites/button-text.png');
}

function create ()
{
    var bg = this.add.image(0, 0, 'buttonBG');
    var bg2 = this.add.image(200, 400, 'buttonBG');
    var text = this.add.image(0, 0, 'buttonText');

    bg.setInteractive({ draggable: true });
    bg2.setInteractive({ draggable: true });

    var container = this.add.container(400, 100, [ bg, text ]);

    bg2.on('pointerdown', function () {

        console.log('Clicked button 2');

    });

    bg.on('pointerdown', function () {

        console.log('Clicked button');

    });

    bg.on('pointerover', function () {

        this.setTint(0xff44ff);

    });

    bg.on('pointerout', function () {

        this.clearTint();

    });

    console.log('bg', bg.displayList);
    console.log('bg2', bg2.displayList);

    var graphics = this.add.graphics();

    graphics.width = 1024 * 16;
    graphics.height = 1024 * 16;

    graphics.setInteractive({
        draggable: true
    });
}


// ========== [bugs] 5493 spine blue ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super({
            pack: {
                files: [
                    { type: 'scenePlugin', key: 'SpinePlugin', url: 'plugins/3.8.95/SpinePluginDebug.js', sceneKey: 'spine' }
                ]
            }
        });
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('logo', 'assets/sprites/phaser.png');

        this.load.setPath('assets/spine/3.8/demos/');

        this.load.spine('set1', 'demos.json', [ 'atlas1.atlas' ], true);
    }

    create ()
    {
        this.add.image(0, 0, 'logo').setOrigin(0);

        this.add.ellipse(130, 200, 96, 128, 0xffffff);

        // this.add.image(300, 0, 'logo').setOrigin(0);

        this.add.spine(460, 600, 'set1.spineboy', 'idle', true);

        this.add.image(500, 0, 'logo').setOrigin(0);
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 5494 iso cull ==========
var config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

var controls;
var layer;
var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('tiles', 'assets/tilemaps/iso/iso-64x64-outside.png');
}


function fillLayer() {
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        layer.putTileAt(0, i, j);
      }
    }
  }

function create ()
{
    var map = this.make.tilemap({ tileWidth: 64, tileHeight: 64  });
    map.orientation = 1;

    var tileset1 = map.addTilesetImage('iso-64x64-outside', 'tiles');

    layer = map.createBlankLayer('ground', tileset1);

    // layer.setSkipCull(true);

    console.log(layer);

    var cursors = this.input.keyboard.createCursorKeys();

    // this.cameras.main.setScroll(-340, -100);

    fillLayer();

    var controlConfig = {
        camera: this.cameras.main,
        left: cursors.left,
        right: cursors.right,
        up: cursors.up,
        down: cursors.down,
        acceleration: 0.04,
        drag: 0.0005,
        maxSpeed: 0.7
    };

    controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);
}

function update (time, delta)
{
    controls.update(delta);
}


// ========== [bugs] 5501 bitmap text ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
        this.load.bitmapFont('lato', 'assets/fonts/bitmap/lato_0.png', 'assets/fonts/bitmap/lato.xml');
    }

    create ()
    {
        const t1 = this.add.bitmapText(0, 0, 'desyrel', 'The desyrel font');
        const t2 = this.add.bitmapText(0, 100, 'lato', 'The lato font');

        console.log(t1);
        console.log(t2);
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: [ Example ]
};

const game = new Phaser.Game(config);


// ========== [bugs] 5507 always enabled ==========
var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        create: create
    }
};

var game = new Phaser.Game(config);

function create()
{
    //  Test 1

    /*
    var invisibleRect = this.add.rectangle(400, 300, 300, 300, 0x00ff00);
    var rect = this.add.rectangle(400, 300, 256, 256, 0x0000ff);
    var text = this.add.text(128, 128, "0").setFontSize(28);
    var count = 0;

    invisibleRect.name = 'invis';
    invisibleRect.setInteractive();
    invisibleRect.input.alwaysEnabled = true;

    invisibleRect.on('pointerdown', function () {
        count++;
        text.text = count.toString();
    });

    rect.name = 'rect';
    rect.setInteractive();

    invisibleRect.alpha = 0;

    // invisibleRect.setDepth(0);
    rect.setDepth(-1);
    */

    //  Test 2
    var invisibleRect = this.add.rectangle(400, 300, 300, 300, 0x00ff00);
    var rect = this.add.rectangle(400, 300, 256, 256, 0x0000ff).setAlpha(0.5);
    var rect2 = this.add.rectangle(350, 300, 256, 256, 0xff0000).setAlpha(0.5);
    var text = this.add.text(128, 128, "0").setFontSize(28);
    var count = 0;

    invisibleRect.name = 'invis';
    invisibleRect.setInteractive();
    invisibleRect.input.alwaysEnabled = true;

    invisibleRect.on('pointerdown', function () {
        count++;
        text.text = count.toString();
    });

    rect.name = 'rect1';
    rect.setInteractive();

    rect2.name = "rect2"
    rect2.setInteractive();

    invisibleRect.alpha = 0;
    // invisibleRect.alpha = 0.3;

    invisibleRect.setDepth(3);
    rect.setDepth(2);
    rect2.setDepth(1);

    console.log(this.input);
}


// ========== [bugs] 5508 input ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#010101',
    parent: 'phaser-example',
    scene: {
    preload: preload,
    create: create
    }
    };
    var game = new Phaser.Game(config);
    function preload () {
    this.load.image('lemming', 'assets/sprites/lemming.png');
    }
    function create () {
    // if you comment this line, pointerdown will work as expected
    const dropArea = this.add.sprite(400, 320, 'lemming').setInteractive({dropZone: true});
    const container = this.add.container(400, 300);
    const sprite0 = this.add.sprite(0, 0, 'lemming');
    container.add(sprite0).setSize(64, 64)
    .setInteractive()
    .on('pointerdown', () => console.log('I will never happen :-('));;
    }


// ========== [bugs] 5509 rt tint ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brain', 'assets/sprites/beer.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(200, 300, 256, 256);

        const sprite = this.add.image(400, 300, 'brain');

        sprite.setTint(0xff0000);

        rt.fill(0x00ff00);

        rt.draw('brain', 0, 0, 1, 0xff0000);
        rt.draw(sprite, 128, 128);
    }
}

new Phaser.Game({
  width: 800,
  height: 600,
  type: Phaser.WEBGL,
  parent: 'phaser-example',
  scene: Example
});


// ========== [bugs] 5522 lights ==========
var config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};


var game = new Phaser.Game(config);

var tilesprite;

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('brick', ['assets/normal-maps/brick.jpg', 'assets/normal-maps/brick_n.png']);
}

function create ()
{
    tilesprite = this.add.tileSprite(400, 300, 800, 600, 'brick').setPipeline('Light2D');

    this.lights.enable();
    this.lights.setAmbientColor(0x808080);

    var spotlight = this.lights.addLight(400, 300, 280).setIntensity(3);

    this.input.on('pointermove', function (pointer) {

        spotlight.x = pointer.x;
        spotlight.y = pointer.y;

    });

    var i = 0;

    this.input.on('pointerdown', (pointer) => {

        if (i === 1) {
            //this.lights.enable();
            this.lights.active = true;
            i = 0;
        } else {
            //this.lights.disable();
            this.lights.active = false;
            i = 1;
        }
    });
}

function update ()
{
    tilesprite.tilePositionX += 0.3;
    tilesprite.tilePositionY += 0.6;
}


// ========== [bugs] 5538 dom input ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super('Example');
    }

    create ()
    {
        let textbutton = this.add.text(50, 50, "Text", { font: '64px Courier' });

        textbutton.setInteractive();

        let x = 0;

        textbutton.on('pointerup', () => {
            console.log('clicked text object');
            this.add.text(100, 100 + 50 * x, "inserted", { font: '64px Courier' });
            x++;
        });

        var div = document.createElement('div');
        div.setAttribute("style", "color: white; font: 48px Arial;");
        div.innerText = "DOM Element";

        let el = this.add.dom(500, 80, div);

        el.addListener('click');

        el.on('click', (event) => {

            console.log('clicked dom thingy');

            el.destroy();

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example,
    dom: {
        createContainer: true
    }
};

const game = new Phaser.Game(config);


// ========== [bugs] 5538 ios input ==========
class Example extends Phaser.Scene {
    constructor() {
        super({ key: 'Example' });
    }
    create() {
        let textbutton = this.add.text(50, 50, "Text", { font: '64px Courier' });
        textbutton.setInteractive();
        let self = this;
        let x = 0;
        textbutton.on('pointerup', function (event) {
            self.add.text(100, 100 + 50 * x, "inserted", { font: '64px Courier' });
            x++;
            // el.destroy()    //does not cause the issue either
        });
        var div = document.createElement('div');
        div.setAttribute("style", "color: white; font: 48px Arial;");
        div.innerText = "DOM Element";
        let el = this.add.dom(500, 80, div);
        //after the following event handler is called, the event handler for "textbutton" above does not get called any further
        div.addEventListener('pointerup', function (event) {
            textbutton.text = 'boom';
            el.destroy();
            // div.remove() //causes the same issue
        });
        // el.destroy()  //if "el" is destroyed outside of event handler, the issue does not arise
    }
}
const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#220000',
    parent: 'phaser-example',
    scene: [Example],
    dom: {
        createContainer: true
    },
};
const game = new Phaser.Game(config);


// ========== [bugs] 5563 fbo ==========
class MyGame extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('logo', 'assets/sprites/phaser2.png');
    }

    create ()
    {
        this.logo = this.add.image(200, 200, 'logo');
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: MyGame,
    scale: {
        mode: Phaser.Scale.RESIZE
    }
};

const game = new Phaser.Game(config);


// ========== [bugs] 5570 mesh ==========
var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
  this.load.image('powerups', 'assets/obj/powerups.png');
  this.load.obj('skull', 'assets/obj/skull.obj');
}

function create ()
{
    const mesh = this.add.mesh(400, 300, 'powerups');

    mesh.addVerticesFromObj('skull', 0.1);

    mesh.panZ(7);
    mesh.modelRotation.y += 0.5;

    this.debug = this.add.graphics().setScrollFactor(0);

    this.input.keyboard.on('keydown-D', () => {

        if (mesh.debugCallback)
        {
            mesh.setDebug();
        }
        else
        {
            mesh.setDebug(this.debug);
        }

    });

    const rotateRate = 1;
    const panRate = 1;
    const zoomRate = 4;

    this.input.on('pointermove', pointer => {

        if (!pointer.isDown)
        {
            return;
        }

        if (!pointer.event.shiftKey)
        {
            mesh.modelRotation.y += pointer.velocity.x * (rotateRate / 800);
            mesh.modelRotation.x += pointer.velocity.y * (rotateRate / 600);
        }
        else
        {
            mesh.panX(pointer.velocity.x * (panRate / 800));
            mesh.panY(pointer.velocity.y * (panRate / 600));
        }

    });

    this.input.on('wheel', (pointer, over, deltaX, deltaY, deltaZ) => {

        mesh.panZ(deltaY * (zoomRate / 600));

    });

    this.mesh = mesh;

    const cursors = this.input.keyboard.createCursorKeys();

    const controlConfig = {
        camera: this.cameras.main,
        left: cursors.left,
        right: cursors.right,
        up: cursors.up,
        down: cursors.down,
        zoomIn: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Q),
        zoomOut: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E),
        acceleration: 0.06,
        drag: 0.0005,
        maxSpeed: 1.0
    };

    this.controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);

    this.t = this.add.text(10, 10).setScrollFactor(0);

    window.cam = this.cameras.main;
}

function update (time, delta)
{
    this.controls.update(delta);

    this.debug.clear();
    this.debug.lineStyle(1, 0x00ff00);

    this.t.text = this.mesh.totalRendered;
}


// ========== [bugs] 5571 line to line ==========
function create()
{
    const line1 = new Phaser.Geom.Line(100, 100, 200, 200);
    const line2 = new Phaser.Geom.Line(300, 100, 300, 300);

    const result = Phaser.Geom.Intersects.GetLineToLine(line1, line2);

    console.log(result);
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        create: create
    }
  };

const game = new Phaser.Game(config);


// ========== [bugs] 5572 ff audio ==========
var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.audio('sfx', [ 'assets/audio/stage_sfx2.mp3' ]);
}

function create ()
{
    var sound1 = this.sound.add('sfx');

    sound1.play();
}


// ========== [bugs] 5576 destroy group ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.spritesheet('invader2', 'assets/tests/invaders/invader2.png', { frameWidth: 44, frameHeight: 32 });
}

function create ()
{
    var invaders = this.add.group([
        { key: 'invader2', frame: 0, repeat: 10, setXY: { x: 32, y: 148, stepX: 52 } },
        { key: 'invader2', frame: 0, repeat: 10, setXY: { x: 32, y: 148 + 48, stepX: 52 } }
    ]);

    invaders.runChildUpdate = true;

    Phaser.Actions.IncX(invaders.getChildren(), 100);
    Phaser.Actions.SetTint(invaders.getChildren(), 0x00ff00);

    this.input.once('pointerdown', () => {

        console.log('Group destroyed');

        invaders.destroy();

    });
}


// ========== [bugs] 5592 pointer move ==========
class Demo extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        this.input.on('pointermove', () => {
            console.log('move');
        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 400,
    height: 300,
    scene: Demo,
    backgroundColor: 0x444444
};

const game = new Phaser.Game(config);


// ========== [bugs] 5596 spine canvas ==========
let spineboy
let container

class Example extends Phaser.Scene
{
    constructor ()
    {
        super({
            pack: {
                files: [
                    { type: 'scenePlugin', key: 'SpinePlugin', url: 'plugins/3.8.95/SpinePluginDebug.js', sceneKey: 'spine' }
                ]
            }
        });
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('logo', 'assets/sprites/phaser.png');
        this.load.setPath('assets/spine/3.8/demos/');
        this.load.spine('set1', 'demos.json', [ 'atlas1.atlas' ], true);
    }

    create ()
    {
        this.add.image(0, 0, 'logo').setOrigin(0);
        container = this.add.spineContainer()
        spineboy = this.add.spine(400, 600, 'set1.spineboy', 'idle', true);
        container.add(spineboy)

        container.setScale(0.5)
    }

    update(time, delta)
    {
        this.cameras.main.setZoom(Math.sin(time / 1000));
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 5603 rt mac os ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('wheel', 'assets/pics/large-color-wheel.png');
    }

    create ()
    {
        this.add.image(400, 300, 'wheel');

        // this.texture = this.textures.addDynamicTexture('test', 800, 600);

        this.texture = this.add.renderTexture(400, 300, 100, 100);
    }

    update ()
    {
        this.texture.beginDraw();
        this.texture.endDraw();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 5608 hex tile ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('tiles', 'assets/tilemaps/iso/tilesets/hex-tiles.png');
        this.load.tilemapTiledJSON('map', 'assets/tilemaps/hex/10x10-test.json');
    }

    create ()
    {
        const map = this.add.tilemap('map');

        const tileset = map.addTilesetImage('hex-tiles', 'tiles');

        const layer = map.createLayer('Tile Layer 1', tileset);

        // layer.setScale(2.8, 1.4);

        const cursors = this.input.keyboard.createCursorKeys();

        const controlConfig = {
            camera: this.cameras.main,
            left: cursors.left,
            right: cursors.right,
            up: cursors.up,
            down: cursors.down,
            zoomIn: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Q),
            zoomOut: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E),
            acceleration: 0.02,
            drag: 0.0005,
            maxSpeed: 0.7
        };

        this.controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);

        const cols = [
            0xff0000,
            0x00ff00,
            0x0000ff,
            0xff00ff,
            0xffff00,
            0x00ffff
        ];

        let c = 0;

        this.input.on('pointerdown', pointer => {

            const tile = layer.getTileAtWorldXY(pointer.worldX, pointer.worldY);

            if (tile)
            {
                tile.tint = cols[c];

                c++;

                if (c === cols.length)
                {
                    c = 0;
                }
            }

        });
    }

    update (time, delta)
    {
        this.controls.update(delta);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 5617 debug 1 ==========
class Example extends Phaser.Scene
{
    info;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/sprites');

        this.load.image('blockAP');
        this.load.image('blockBP');
        this.load.image('blockANP');
        this.load.image('blockBNP');
        this.load.image('blockANM');
        this.load.image('blockBNM');
    }

    create ()
    {
        let colliderSet = false;

        const setVelocity = (body, v) =>
        {
            if (colliderSet)
            {
                body.setVelocityY(v);
            }
            else
            {
                this.info.setColor('#ff0000');
            }
        };

        this.physics.world.setBounds(0, 0, 800 + 256, 600);

        //  Test 1

        const test1A = this.physics.add.image(80, 500, 'blockAP').setCollideWorldBounds().setInteractive();
        const test1B = this.physics.add.image(80, 150, 'blockBP').setCollideWorldBounds().setInteractive();

        test1A.setBounce(0.5);
        test1B.setBounce(0.5);
        test1A.setCircle(32);
        test1B.setCircle(32);

        test1A.on('pointerdown', () =>
        {
            setVelocity(test1A, -200);
        });

        test1B.on('pointerdown', () =>
        {
            setVelocity(test1B, 200);
        });

        //  Test 2

        const test2A = this.physics.add.image(208, 500, 'blockANP').setCollideWorldBounds().setInteractive();
        const test2B = this.physics.add.image(208, 150, 'blockBNP').setCollideWorldBounds().setInteractive();

        test2A.setBounce(0.5);
        test2B.setBounce(0.5);
        test2A.setPushable(false);
        test2B.setPushable(false);
        test2A.setCircle(32);
        test2B.setCircle(32);

        test2A.on('pointerdown', () =>
        {
            setVelocity(test2A, -200);
        });

        test2B.on('pointerdown', () =>
        {
            setVelocity(test2B, 200);
        });

        //  Test 3

        const test3A = this.physics.add.image(336, 500, 'blockAP').setCollideWorldBounds().setInteractive();
        const test3B = this.physics.add.image(336, 150, 'blockBNP').setCollideWorldBounds().setInteractive();

        test3A.setBounce(0.5);
        test3B.setBounce(0.5);
        test3B.setPushable(false);
        test3A.setCircle(32);
        test3B.setCircle(32);

        test3A.on('pointerdown', () =>
        {
            setVelocity(test3A, -200);
        });

        test3B.on('pointerdown', () =>
        {
            setVelocity(test3B, 200);
        });

        //  Test 4

        const test4A = this.physics.add.image(464, 500, 'blockANP').setCollideWorldBounds().setInteractive();
        const test4B = this.physics.add.image(464, 150, 'blockBP').setCollideWorldBounds().setInteractive();

        test4A.setBounce(0.5);
        test4B.setBounce(0.5);
        test4A.setPushable(false);
        test4A.setCircle(32);
        test4B.setCircle(32);

        test4A.on('pointerdown', () =>
        {
            setVelocity(test4A, -200);
        });

        test4B.on('pointerdown', () =>
        {
            setVelocity(test4B, 200);
        });

        //  Test 5

        const test5A = this.physics.add.image(592, 500, 'blockAP').setCollideWorldBounds().setInteractive();
        const test5B = this.physics.add.image(592, 150, 'blockBNM').setCollideWorldBounds().setInteractive();

        test5A.setBounce(0.5);
        test5B.setBounce(0.5);
        test5B.setImmovable(true);
        test5A.setCircle(32);
        test5B.setCircle(32);

        test5A.on('pointerdown', () =>
        {
            setVelocity(test5A, -200);
        });

        test5B.on('pointerdown', () =>
        {
            setVelocity(test5B, 200);
        });

        //  Test 6

        const test6A = this.physics.add.image(720, 500, 'blockANP').setCollideWorldBounds().setInteractive();
        const test6B = this.physics.add.image(720, 150, 'blockBNM').setCollideWorldBounds().setInteractive();

        test6A.setBounce(0.5);
        test6B.setBounce(0.5);
        test6A.setPushable(false);
        test6B.setImmovable(true);
        test6A.setCircle(32);
        test6B.setCircle(32);

        test6A.on('pointerdown', () =>
        {
            setVelocity(test6A, -200);
        });

        test6B.on('pointerdown', () =>
        {
            setVelocity(test6B, 200);
        });

        //  Test 7

        const test7A = this.physics.add.image(848, 500, 'blockANM').setCollideWorldBounds().setInteractive();
        const test7B = this.physics.add.image(848, 150, 'blockBP').setCollideWorldBounds().setInteractive();

        test7A.setBounce(0.5);
        test7B.setBounce(0.5);
        test7A.setImmovable(true);
        test7B.setPushable(true);
        test7A.setCircle(32);
        test7B.setCircle(32);

        test7A.on('pointerdown', () =>
        {
            setVelocity(test7A, -200);
        });

        test7B.on('pointerdown', () =>
        {
            setVelocity(test7B, 200);
        });

        //  Test 8

        const test8A = this.physics.add.image(976, 500, 'blockANM').setCollideWorldBounds().setInteractive();
        const test8B = this.physics.add.image(976, 150, 'blockBNP').setCollideWorldBounds().setInteractive();

        test8A.setBounce(0.5);
        test8B.setBounce(0.5);
        test8A.setImmovable(true);
        test8B.setPushable(false);
        test8A.setCircle(32);
        test8B.setCircle(32);

        test8A.on('pointerdown', () =>
        {
            setVelocity(test8A, -200);
        });

        test8B.on('pointerdown', () =>
        {
            setVelocity(test8B, 200);
        });

        //  Runner

        this.info = this.add.text(16, 16, 'Click the collider first:');

        const atob = this.add.text(280, 16, 'A to B').setInteractive();
        const btoa = this.add.text(400, 16, 'B to A').setInteractive();

        atob.once('pointerdown', () =>
        {

            atob.setColor('#ffff00');
            btoa.setAlpha(0.2);
            colliderSet = true;

            this.physics.add.collider(test1A, test1B);
            this.physics.add.collider(test2A, test2B);
            this.physics.add.collider(test3A, test3B);
            this.physics.add.collider(test4A, test4B);
            this.physics.add.collider(test5A, test5B);
            this.physics.add.collider(test6A, test6B);
            this.physics.add.collider(test7A, test7B);
            this.physics.add.collider(test8A, test8B);

        });

        btoa.once('pointerdown', () =>
        {

            btoa.setColor('#ffff00');
            atob.setAlpha(0.2);
            colliderSet = true;

            this.physics.add.collider(test1B, test1A);
            this.physics.add.collider(test2B, test2A);
            this.physics.add.collider(test3B, test3A);
            this.physics.add.collider(test4B, test4A);
            this.physics.add.collider(test5B, test5A);
            this.physics.add.collider(test6B, test6A);
            this.physics.add.collider(test7B, test7A);
            this.physics.add.collider(test8B, test8A);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800 + 256,
    height: 600,
    parent: 'phaser-example',
    backgroundColor: '#2d2d2d',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: true
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 5617 debug 2 ==========
class Example extends Phaser.Scene
{
    info;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/sprites');

        this.load.image('blockAP');
        this.load.image('blockBP');
        this.load.image('blockANP');
        this.load.image('blockBNP');
        this.load.image('blockANM');
        this.load.image('blockBNM');
    }

    create ()
    {
        let colliderSet = false;

        const setVelocity = (body, v) =>
        {
            if (colliderSet)
            {
                body.setVelocityY(v);
            }
            else
            {
                this.info.setColor('#ff0000');
            }
        };

        this.physics.world.setBounds(0, 0, 800 + 256, 600);

        //  Test 1

        const test1A = this.physics.add.image(80, 500, 'blockAP').setCollideWorldBounds().setInteractive();
        const test1B = this.physics.add.image(80, 150, 'blockBP').setCollideWorldBounds().setInteractive();

        test1A.setBounce(0.5);
        test1B.setBounce(0.5);
        test1A.setCircle(32);
        // test1B.setCircle(32);

        test1A.on('pointerdown', () =>
        {
            setVelocity(test1A, -200);
        });

        test1B.on('pointerdown', () =>
        {
            setVelocity(test1B, 200);
        });

        //  Test 2

        const test2A = this.physics.add.image(208, 500, 'blockANP').setCollideWorldBounds().setInteractive();
        const test2B = this.physics.add.image(208, 150, 'blockBNP').setCollideWorldBounds().setInteractive();

        test2A.setBounce(0.5);
        test2B.setBounce(0.5);
        test2A.setPushable(false);
        test2B.setPushable(false);
        test2A.setCircle(32);
        // test2B.setCircle(32);

        test2A.on('pointerdown', () =>
        {
            setVelocity(test2A, -200);
        });

        test2B.on('pointerdown', () =>
        {
            setVelocity(test2B, 200);
        });

        //  Test 3

        const test3A = this.physics.add.image(336, 500, 'blockAP').setCollideWorldBounds().setInteractive();
        const test3B = this.physics.add.image(336, 150, 'blockBNP').setCollideWorldBounds().setInteractive();

        test3A.setBounce(0.5);
        test3B.setBounce(0.5);
        test3B.setPushable(false);
        test3A.setCircle(32);
        // test3B.setCircle(32);

        test3A.on('pointerdown', () =>
        {
            setVelocity(test3A, -200);
        });

        test3B.on('pointerdown', () =>
        {
            setVelocity(test3B, 200);
        });

        //  Test 4

        const test4A = this.physics.add.image(464, 500, 'blockANP').setCollideWorldBounds().setInteractive();
        const test4B = this.physics.add.image(464, 150, 'blockBP').setCollideWorldBounds().setInteractive();

        test4A.setBounce(0.5);
        test4B.setBounce(0.5);
        test4A.setPushable(false);
        test4A.setCircle(32);
        // test4B.setCircle(32);

        test4A.on('pointerdown', () =>
        {
            setVelocity(test4A, -200);
        });

        test4B.on('pointerdown', () =>
        {
            setVelocity(test4B, 200);
        });

        //  Test 5

        const test5A = this.physics.add.image(592, 500, 'blockAP').setCollideWorldBounds().setInteractive();
        const test5B = this.physics.add.image(592, 150, 'blockBNM').setCollideWorldBounds().setInteractive();

        test5A.setBounce(0.5);
        test5B.setBounce(0.5);
        test5B.setImmovable(true);
        test5A.setCircle(32);
        // test5B.setCircle(32);

        test5A.on('pointerdown', () =>
        {
            setVelocity(test5A, -200);
        });

        test5B.on('pointerdown', () =>
        {
            setVelocity(test5B, 200);
        });

        //  Test 6

        const test6A = this.physics.add.image(720, 500, 'blockANP').setCollideWorldBounds().setInteractive();
        const test6B = this.physics.add.image(720, 150, 'blockBNM').setCollideWorldBounds().setInteractive();

        test6A.setBounce(0.5);
        test6B.setBounce(0.5);
        test6A.setPushable(false);
        test6B.setImmovable(true);
        test6A.setCircle(32);
        // test6B.setCircle(32);

        test6A.on('pointerdown', () =>
        {
            setVelocity(test6A, -200);
        });

        test6B.on('pointerdown', () =>
        {
            setVelocity(test6B, 200);
        });

        //  Test 7

        const test7A = this.physics.add.image(848, 500, 'blockANM').setCollideWorldBounds().setInteractive();
        const test7B = this.physics.add.image(848, 150, 'blockBP').setCollideWorldBounds().setInteractive();

        test7A.setBounce(0.5);
        test7B.setBounce(0.5);
        test7A.setImmovable(true);
        test7B.setPushable(true);
        test7A.setCircle(32);
        // test7B.setCircle(32);

        test7A.on('pointerdown', () =>
        {
            setVelocity(test7A, -200);
        });

        test7B.on('pointerdown', () =>
        {
            setVelocity(test7B, 200);
        });

        //  Test 8

        const test8A = this.physics.add.image(976, 500, 'blockANM').setCollideWorldBounds().setInteractive();
        const test8B = this.physics.add.image(976, 150, 'blockBNP').setCollideWorldBounds().setInteractive();

        test8A.setBounce(0.5);
        test8B.setBounce(0.5);
        test8A.setImmovable(true);
        test8B.setPushable(false);
        test8A.setCircle(32);
        // test8B.setCircle(32);

        test8A.on('pointerdown', () =>
        {
            setVelocity(test8A, -200);
        });

        test8B.on('pointerdown', () =>
        {
            setVelocity(test8B, 200);
        });

        //  Runner

        this.info = this.add.text(16, 16, 'Click the collider first:');

        const atob = this.add.text(280, 16, 'A to B').setInteractive();
        const btoa = this.add.text(400, 16, 'B to A').setInteractive();

        atob.once('pointerdown', () =>
        {

            atob.setColor('#ffff00');
            btoa.setAlpha(0.2);
            colliderSet = true;

            this.physics.add.collider(test1A, test1B);
            this.physics.add.collider(test2A, test2B);
            this.physics.add.collider(test3A, test3B);
            this.physics.add.collider(test4A, test4B);
            this.physics.add.collider(test5A, test5B);
            this.physics.add.collider(test6A, test6B);
            this.physics.add.collider(test7A, test7B);
            this.physics.add.collider(test8A, test8B);

        });

        btoa.once('pointerdown', () =>
        {

            btoa.setColor('#ffff00');
            atob.setAlpha(0.2);
            colliderSet = true;

            this.physics.add.collider(test1B, test1A);
            this.physics.add.collider(test2B, test2A);
            this.physics.add.collider(test3B, test3A);
            this.physics.add.collider(test4B, test4A);
            this.physics.add.collider(test5B, test5A);
            this.physics.add.collider(test6B, test6A);
            this.physics.add.collider(test7B, test7A);
            this.physics.add.collider(test8B, test8A);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800 + 256,
    height: 600,
    parent: 'phaser-example',
    backgroundColor: '#2d2d2d',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: true
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 5617 push circle ==========
var config = {
    type: Phaser.AUTO,
    width: 864,
    height: 632,
    parent: 'phaser-example',
    backgroundColor: '#2d2d2d',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: true
        }
    },
    scene: {
        preload: preload,
        create: create,
        update: update,
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.setPath('assets/sprites');
    this.load.image('blockANP');
    this.load.image('blockBNP');
    this.load.image('blockAP');
    this.load.image('blockBP');
}

var cursors
var active

function create ()
{
    this.physics.world.setBounds(0, 0, 864, 632);

    cursors = this.input.keyboard.createCursorKeys();

    var left = this.physics.add.image(200, 196-16, 'blockANP').setCollideWorldBounds().setInteractive();
    var right = this.physics.add.image(600, 196-16, 'blockBNP').setCollideWorldBounds().setInteractive();
    var leftRect = this.physics.add.image(400, 196-16, 'blockANP').setCollideWorldBounds().setInteractive();

    var t = this.add.text(10, 10, 'Click to take control');

    window.left = left;
    window.right = right;
    window.rect = leftRect;

    // left.setBounce(0.5);
    // right.setBounce(0.5);

    // If either one of these are a circle they will get pushed.

    left.setCircle(32);
    right.setCircle(32);

    active = left;

    left.on('pointerdown', () => {

        active = left;
        t.setText('Moving left circle');

    });

    right.on('pointerdown', () => {

        active = right;
        t.setText('Moving right circle');

    });

    leftRect.on('pointerdown', () => {

        active = leftRect;
        t.setText('Moving leftRect');

    });

    // left.setPushable(false);
    // right.setPushable(false);
    // leftRect.setPushable(false);

    if (left.body.pushable)
    {
        left.setTexture('blockAP');
    }

    if (right.body.pushable)
    {
        right.setTexture('blockBP');
    }

    if (leftRect.body.pushable)
    {
        leftRect.setTexture('blockAP');
    }

    this.physics.add.collider(left, right);
    this.physics.add.collider(leftRect, right);
}

function update ()
{
    if (cursors.left.isDown)
    {
        active.setVelocityX(-160);
    }
    else if (cursors.right.isDown)
    {
        active.setVelocityX(160);
    }
    else if (cursors.up.isDown)
    {
        active.setVelocityY(-160);
    }
    else if (cursors.down.isDown)
    {
        active.setVelocityY(160);
    }
    else {
        active.setVelocity(0)
    }
}


// ========== [bugs] 5617 pushable false bodies ==========
class Example extends Phaser.Scene {
    preload() {
        this.load.setPath('assets/sprites');
        this.load.image('blockANP');
        this.load.image('blockBNP');
    }

    create() {
        this.physics.world.setBounds(0, 0, 864, 632);

        this.cursors = this.input.keyboard.createCursorKeys();

        this.left = this.physics.add.image(500, 196 - 16, 'blockANP').setCollideWorldBounds().setInteractive();
        this.right = this.physics.add.image(600, 196 - 16, 'blockBNP').setCollideWorldBounds().setInteractive();

        this.left.setBounce(0.5);
        this.right.setBounce(0.5);

        // If either one of these are a circle they will get pushed.

        this.left.setCircle(32);
        this.right.setCircle(32);

        this.left.setPushable(false);
        this.right.setPushable(false);

        this.physics.add.collider(this.left, this.right);
    }


    update() {
        if (this.cursors.left.isDown) {
            this.left.setVelocityX(-160);
        }
        else if (this.cursors.right.isDown) {
            this.left.setVelocityX(160);
        }
        else if (this.cursors.up.isDown) {
            this.left.setVelocityY(-160);
        }
        else if (this.cursors.down.isDown) {
            this.left.setVelocityY(160);
        }
        else {
            this.left.setVelocity(0)
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: true
        }
    },
};

const game = new Phaser.Game(config);


// ========== [bugs] 5627 spine mask ==========
var config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d66',
    scene: {
        preload: preload,
        create: create,
        update: update,
        pack: {
            files: [
                { type: 'scenePlugin', key: 'SpinePlugin', url: 'plugins/3.8.95/SpinePluginDebug.js', sceneKey: 'spine' }
            ]
        }
    }
};

var controls;

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('logo', 'assets/sprites/phaser.png');

    this.load.setPath('assets/spine/3.8/spineboy');

    this.load.spine('boy', 'spineboy-pro.json', 'spineboy-pro.atlas', true);

    this.load.setPath('assets/spine/3.8/coin');

    this.load.spine('coin', 'coin-pro.json', 'coin-pro.atlas');
}

function create ()
{
    const spineContainer = this.add.spineContainer(200, 400);

    const spineBoy = this.add.spine(0, 50, 'boy', 'walk', true).setScale(0.5);
    spineContainer.add(spineBoy)

    //add mask to spineContainer
    spineContainer.maskShape = this.add.graphics()
    .fillStyle(0x7fff00, 0.2) //for debugging purposes
    .setVisible(true) //set true for debugging purposes
    .setDepth(5)
    .fillRect(
      Math.ceil(100),
      Math.ceil(100),
      Math.ceil(300),
      Math.ceil(300)
    )
    const mask = new Phaser.Display.Masks.GeometryMask(this, spineContainer.maskShape)
    spineContainer.setMask(mask)

    // this.add.image(0, 0, 'logo');

    const coin = this.add.spine(200, 300, 'coin', 'rotate', true).setScale(0.3);

    var cursors = this.input.keyboard.createCursorKeys();

    var controlConfig = {
        camera: this.cameras.main,
        left: cursors.left,
        right: cursors.right,
        up: cursors.up,
        down: cursors.down,
        acceleration: 0.06,
        drag: 0.0005,
        maxSpeed: 1.0
    };

    controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);
}

function update (time, delta)
{
    controls.update(delta);
}


// ========== [bugs] 5667 ios blend ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('background', 'assets/bugs/background.png');
        this.load.multiatlas('spin_wave', 'assets/bugs/e_spinwave.json', 'assets/bugs');
    }

    create ()
    {
        this.add.sprite(320, 180, 'background');

        this.anims.create({
            key: "spin",
            frames: this.anims.generateFrameNames('spin_wave', {
                start: 0,
                end: 31,
                zeroPad: 3,
                prefix: 'e_spinwave_',
                suffix: '.png'
            }),
            frameRate: 15,
            yoyo: false,
            repeat: -1
        });

        let spinWave = this.add.sprite(320, 180).play('spin');

        spinWave.setBlendMode(Phaser.BlendModes.ADD);
    }
}

const config = {
	type: Phaser.WEBGL,
	width: 640,
	height: 360,
	pixelArt: true,
    parent: 'phaser-example',
	scene: Example
}

const game = new Phaser.Game(config);


// ========== [bugs] 5680 anim delay ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('zombie', 'assets/animations/zombie.png', 'assets/animations/zombie.json');
    }

    create ()
    {
        this.anims.create({
            key: 'walk',
            frames: this.anims.generateFrameNames('zombie', { prefix: 'walk_', end: 8, zeroPad: 3 }),
            repeat: -1,
            frameRate: 8,
            repeatDelay: 1000,
            delay: 3000,
            showBeforeDelay: true
        });

        this.anims.create({ key: 'death', frames: this.anims.generateFrameNames('zombie', { prefix: 'Death_', end: 5, zeroPad: 3 }), frameRate: 12 });

        const rob = this.add.sprite(400, 560, 'zombie').setOrigin(0.5, 1).play('walk');

        this.input.once('pointerdown', function () {
            rob.play('death');
        }, this);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: [ Example ]
};

const game = new Phaser.Game(config);


// ========== [bugs] 5699 rend list ==========
const game = new Phaser.Game({
    parent: "phaser-example",
    width: 800,
    height: 600,
    scene: {
      create: create,
    }
  })

  function create() {
    const rect1 = this.add.rectangle(400, 300, 800, 600, 0xff0000).setInteractive();
    const rect2 = this.add.rectangle(400, 300, 200, 100, 0x00ff00).setInteractive();

    this.input.setDraggable(rect2);

    rect2.on("drag", function(pointer, dragX, dragY) {
      rect2.x = Phaser.Math.Clamp(dragX, 200, 600);
      rect2.y = Phaser.Math.Clamp(dragY, 100, 400);
    });
  }


// ========== [bugs] 5707 rt beyond canvas ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('uv', 'assets/pics/uv-grid-4096-ian-maclachlan.png');
    }

    create ()
    {
        /*
        this.add.image(400, 300, 'uv');

        this.renderer.snapshot(image => {

            document.body.appendChild(image);

        });
        */

        const texture = this.textures.addDynamicTexture('test', 4096, 4096);

        texture.stamp('uv', null, 2048, 2048);

        texture.snapshot(image => {

            document.body.appendChild(image);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 5720 fill ==========
function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('apple', 'assets/sprites/apple.png');
}

function create()
{
    this.add.text(10, 10, 'Phaser', { fontFamily: 'Arial', fontSize: 64, color: '#00ff00' });

    this.add.circle(200, 300, 100, 0x6666ff);
    this.add.rectangle(300, 300, 64, 128, 0x6666ff);
    var t1 = this.add.isobox(150, 500, 200, 400, 0x00b9f2, 0x016fce, 0x028fdf);
    var t3 = this.add.isotriangle(640, 500, 100, 100, false, 0x8dcb0e, 0x3f8403, 0x63a505);
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        preload: preload,
        create: create
    }
  };

const game = new Phaser.Game(config);


// ========== [bugs] 5774 canvas ==========
/* global colors, Phaser */

class Example extends Phaser.Scene {
  init() {
    const { pixelArt, roundPixels } = this.game.config;
    console.info("pixelArt", pixelArt);
    console.info("roundPixels", roundPixels);
    console.assert(
      pixelArt === false,
      "pixelArt should be true not %s",
      pixelArt
    );
    console.assert(
      roundPixels === true,
      "roundPixels should be true not %s",
      roundPixels
    );
  }

  preload() {
    this.load.image("pic", "assets/pics/baal-loader.png");
    this.load.image("spaceman", "assets/sprites/exocet_spaceman.png");
    this.load.spritesheet("spritesheet", "assets/sprites/dude.png", {
      frameWidth: 32,
      frameHeight: 48
    });
  }

  create() {
    const img1 = this.add.image(0, 0, "pic").setOrigin(0, 0);
    const img2 = this.add.image(0, 0, "spaceman").setOrigin(0, 0);
    const img3 = this.add.image(0, 0, "spritesheet", 4).setOrigin(0, 0);

    console.log(this.cameras.main);

    this.tweens.add({
      targets: [img1, img2, img3],
      props: { x: 1, y: 1 },
      repeat: -1,
      yoyo: true
    });
  }
}

const config = {
  type: Phaser.CANVAS,
  roundPixels: true,
  scene: [Example]
};

new Phaser.Game(config);


// ========== [bugs] 5781 iso tile ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('tiles', 'assets/tilemaps/iso/tilesets/isometric-sandbox-sheet.png');
        this.load.tilemapTiledJSON('map', 'assets/tilemaps/iso/tilemaps/sandbox.json');
    }

    create ()
    {
        const map = this.add.tilemap('map');

        const tileset = map.addTilesetImage('isometric-sandbox-sheet', 'tiles');

        const layer = map.createLayer('Tile Layer 1', tileset);

        // layer.setScale(4, 4);

        const cursors = this.input.keyboard.createCursorKeys();

        this.cameras.main.centerOn(0, 150);

        const controlConfig = {
            camera: this.cameras.main,
            left: cursors.left,
            right: cursors.right,
            up: cursors.up,
            down: cursors.down,
            zoomIn: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Q),
            zoomOut: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E),
            acceleration: 0.02,
            drag: 0.0005,
            maxSpeed: 0.7
        };

        this.controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);

        this.input.on('pointerdown', pointer => {

            // const tile = layer.getTileAtWorldXY(pointer.worldX, pointer.worldY);

            // const x = pointer.worldX;
            // const y = pointer.worldY;

            // const tileXY = layer.worldToTileXY(pointer.worldX, pointer.worldY, true);

            // const tile = layer.getTileAt(tileXY.x, tileXY.y);

            const tile = layer.getIsoTileAtWorldXY(pointer.worldX, pointer.worldY, false);

            if (tile)
            {
                tile.tint = 0xff0000;
            }

            // const tileX = layer.worldToTileX(x, true);
            // const tileY = layer.worldToTileX(y, true);
            // console.log(tileXY, tileX, tileY);
            // console.log(tileXY);

        });
    }

    update (time, delta)
    {
        this.controls.update(delta);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 5802 geom post ==========
const fragShader = `
#define SHADER_NAME TEST

precision mediump float;

varying vec2 outTexCoord;
uniform sampler2D uMainSampler;

void main(){
    // do nothing
    gl_FragColor =  texture2D(uMainSampler, outTexCoord);
}
`;

 class TestPostFxPipeline extends Phaser.Renderer.WebGL.Pipelines.PostFXPipeline{
    constructor(game) {
        super({
            game,
            // renderTarget: true,
            fragShader,
            uniforms: ['uMainSampler'],
        });
    }
}

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        const text = this.add.text(20, 20, 'please click! post-fx pipeline: off').setFontSize(16);

        const graphics = this.add.graphics();

        graphics.fillStyle(0x00ff00).fillCircle(70, 100, 50);

        const arc = this.add.arc(120, 100, 50).setFillStyle(0xff0000, 1.0);

        arc.setMask(graphics.createGeometryMask());

        this.input.once('pointerdown', () => {

            text.text = 'post-fx pipeline: on';

            // this.cameras.main.setPostPipeline(TestPostFxPipeline);
            this.cameras.main.postFX.addPixelate(4);

        });
    }
}

const config = {
  width: 800,
  height: 600,
  scene: Example,
  parent: 'phaser-example',
  pipeline: [TestPostFxPipeline],
};

const game = new Phaser.Game(config);


// ========== [bugs] 5803 update list ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#010101',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.atlas('walker', 'assets/animations/walker.png', 'assets/animations/walker.json');
}

function create ()
{
    const animConfig = {
        key: 'walk',
        frames: 'walker',
        frameRate: 60,
        repeat: -1
    };

    this.anims.create(animConfig);

    const sprite = this.add.sprite(0, 0, 'walker', 'frame_0000');

    // const sprite = new Phaser.GameObjects.Sprite(this, 0, 0, 'walker', 'frame_0000');

    sprite.play('walk');

    sprite.destroy();

    // var container = this.add.container(400, 300);

    // container.add(sprite);

    console.log(this);
}


// ========== [bugs] 5818 container update ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#010101',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.atlas('walker', 'assets/animations/walker.png', 'assets/animations/walker.json');
}

function create ()
{
    const animConfig = {
        key: 'walk',
        frames: 'walker',
        frameRate: 60,
        repeat: -1
    };

    this.anims.create(animConfig);

    // const sprite = this.add.sprite(0, 0, 'walker', 'frame_0000');

    const sprite = new Phaser.GameObjects.Sprite(this, 0, 0, 'walker', 'frame_0000');

    sprite.play('walk');

    // sprite.destroy();

    var container = this.add.container(400, 300);

    container.add(sprite);

    container.destroy();

    console.log(this);
}


// ========== [bugs] 5830 rtl ==========
function create ()
{
    // RTL without padding
    this.add.text(
        400, 250,
        'יא פרו...',
        {
            fixedWidth: 300, fixedHeight: 80,
            backgroundColor: '#333333',
            rtl: true
        }
    );

    // RTL with lett/right padding
    this.add.text(
        400, 350,
        'יא פרו...',
        {
            fixedWidth: 300, fixedHeight: 80,
            padding: {
                left: 30, right: 30
            },
            backgroundColor: '#333300',
            rtl: true
        }
    );
}

var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: {
        create: create
    }
};

var game = new Phaser.Game(config);


// ========== [bugs] 5846 container move ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#010101',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.atlas('walker', 'assets/animations/walker.png', 'assets/animations/walker.json');
}

function create ()
{
    const animConfig = {
        key: 'walk',
        frames: 'walker',
        frameRate: 60,
        repeat: -1
    };

    this.anims.create(animConfig);

    const sprite = this.add.sprite(0, 0, 'walker', 'frame_0000');

    sprite.play('walk');

    var container1 = this.add.container(400, 300);
    var container2 = this.add.container(400, 300);

    container1.add(sprite);
    container2.add(sprite);

    sprite.destroy();

    container1.destroy();
    container2.destroy();

    console.log(this);
}


// ========== [bugs] 5847 step particles ==========
class Demo extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create()
    {
        let follow = this.add.rectangle(0, 100, 400, 20, 0xff0000);

        this.add.tween({
            targets: follow,
            duration: 10000,
            x: this.scale.width,
            yoyo: true,
            repeat: -1
        });

        var stepConfig = {
            frame: 'blue',
            x: { start: -160, end: 200, steps: 8 },
            y: 10,
            speedY: 200,
            lifespan: 4000,
            scale: 0.5,
            quantity: 8,
            frequency: 250,
        }

        this.add.particles('flares').createEmitter(stepConfig).startFollow(follow);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    scene: Demo
};

const game = new Phaser.Game(config);


// ========== [bugs] 5867 pointer out ==========
class Demo extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        this.input.topOnly = false;

        this.add.zone(400, 300, 800, 600).setInteractive();
        this.add.zone(400, 300, 800, 600).setInteractive();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Demo,
    backgroundColor: 0x444444
};

const game = new Phaser.Game(config);


// ========== [bugs] 5873 video ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.video('tokyo', 'assets/bugs/tokyo.mp4', true);
}

function create ()
{
    var vid = this.add.video(400, 300, 'tokyo');

    vid.play();
}


// ========== [bugs] 5883 layer camera ==========
class Demo extends Phaser.Scene {
    constructor() {
        super({
            key: 'examples'
        })
    }

    preload() {
    }

    create() {
        var print = this.add.text(0, 0, '');

        var layer = this.add.layer();
        this.cameras.main.ignore(layer);

        var circle0 = this.add.circle(400, 300, 50).setStrokeStyle(3, 0x0000ff)
            .setInteractive()
            .on('pointerdown', function() {
                print.text += 'Click circle0\n';
            })

        layer.add(circle0)

        var point = this.add.circle(400, 300, 10, 0xff0000);
    }
}

var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Demo,
    backgroundColor: 0x444444
};

var game = new Phaser.Game(config);


// ========== [bugs] 5884 bounds ==========
var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('bg', 'assets/skies/background1.png');
}

function create ()
{
    this.add.image(400, 300, 'bg');


    var r4 = this.add.rectangle(200, 400, 148, 148, 0xff6699);
r4.setInteractive();
  r4.on('pointerover', () => {
    r4.setFillStyle(0x9966ff);
  })
    r4.on('pointerout', () => {
    r4.setFillStyle(0xff6699);
  })


}

setTimeout(() => {
  document.body.prepend(document.createElement("INPUT"))
}, 4000);


// ========== [bugs] 5924 ios ==========
class Demo extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');   
        this.load.multiatlas('megaset', 'assets/loader-tests/texture-packer-multi-atlas.json', 'assets/loader-tests/');
    }

    create()
    {
        var atlasTexture = this.textures.get('megaset');

        var frames = atlasTexture.getFrameNames();

        for (var i = 0; i < frames.length; i++)
        {
            var x = Phaser.Math.Between(0, 1024);
            var y = Phaser.Math.Between(100, 768);

            let image = this.add.image(x, y, 'megaset', frames[i]);

            this.add.tween({
                targets: image,
                x: x + Phaser.Math.Between(-100, 100),
                y: y + Phaser.Math.Between(-100, 100),
                yoyo: true,
                repeat: -1
            });
        }

        this.add.text(32, 32, 'iOS ' + this.renderer.maxTextures).setDepth(1000);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Demo
};

const game = new Phaser.Game(config);


// ========== [bugs] 5939 snapshot fringe ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
		const text = this.add.text(0, 0, "0123ABC", {
			fontSize: "180px",
			fontStyle: "900",
		});

        //  DT test
        const texture = this.textures.addDynamicTexture('text', text.width, text.height);
        //texture.fill(0x000000, 0.0001);
        texture.draw(text);

        //  Issue 5939 example:
        // this.add.rectangle(0, 300, 800, 400, 0xf7f5f5).setOrigin(0);
        // const texture = this.add.renderTexture(0, 300, text.width, text.height).setOrigin(0, 0);
        // texture.draw(text);

        texture.snapshot(image => {

            const div = document.createElement('div');
            div.style = 'background: white';
            div.appendChild(image);
            document.body.appendChild(div);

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


// ========== [bugs] 5952 game config ==========
var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scale: {
        width: 400,
        height: 300
    },
    scene: {
        create: create
    }
};

var game = new Phaser.Game(config);

function create ()
{
    var srcA = {
        a: {
            c: 100
        }
    }

    var srcB = {
        b: {

        }
    }

    var value = Phaser.Utils.Objects.GetValue(srcA, 'a.b.c', 66, srcB)

    console.log(value)

    this.add.text(200, 200, 'hello: ' + value);
}


// ========== [bugs] 5970 scale mode ==========
new Phaser.Game({
    scale: {
      mode: Phaser.Scale.FIT,
      width: 800,
      height: 600
    },
    callbacks: {
      postBoot: function (game) {
        console.assert(
          game.scale.scaleMode === Phaser.Scale.FIT,
          "Expected scaleMode %s but got %s",
          Phaser.Scale.FIT,
          game.scale.scaleMode
        );
      }
    }
  });


// ========== [bugs] 5974 headless ==========
class MyScene extends Phaser.Scene
{
    constructor()
    {
        super('MyScene');
    }

    create ()
    {
        console.log('MyScene.create');
    }
}

class Demo extends Phaser.Scene
{
    constructor()
    {
        super('Demo');
    }

    create ()
    {
        console.log('Demo.create');

        this.time.delayedCall(500, () => {

            console.log('Add');

            this.scene.add('MyScene', MyScene, true);

        });
    }
}

const config = {
    type: Phaser.HEADLESS,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    scene: Demo
};

const game = new Phaser.Game(config);


// ========== [bugs] 5976 shape mask ==========
class Scene extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/barbarian-loading.png');
    }

    create()
    {
        // const shape = this.add.rectangle(400, 300, 300, 200, 0xff0000);
        // const shape = this.add.circle(400, 300, 120, 0xff0000);
        const shape = this.add.isobox(400, 300, 80, 80, 0x00b9f2, 0x016fce, 0x028fdf);

        const mask = shape.createBitmapMask();

        const pic = this.add.image(400, 300, 'pic');

        pic.mask = mask;

    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Scene
}

new Phaser.Game(config);


// ========== [bugs] 5986 tween ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: {
        create: create
    }
};

var game = new Phaser.Game(config);
var tween = null;
var tweenAlive = false;

function create ()
{
    var box = this.add.rectangle(100, 100, 100, 100, 0xff0000);
    var reference = this.add.rectangle(100, 210, 100, 100, 0xff0000);
    var boxWidthText = this.add.text(200, 100, "BOX SCALE X: " + box.scaleX);

    this.input.on(Phaser.Input.Events.POINTER_DOWN, function () {
        if (tween) {
            tween.stop(0);
            tween = null;
            boxWidthText.setText("BOX SCALE X: " + box.scaleX);

        } else {
            tween = this.tweens.add({
                targets: box,
                scaleX: 0.25,
                paused: false,
                yoyo: true,
                repeat: -1
            });
        }

    }, this);

    this.add.text(20, 20, 'Click to start/stop scale tween');
}


// ========== [bugs] 6000 rt resize ==========
const parent = 'phaser-example';
const config = {
  canvasStyle: 'width: 100%; height: 100%',
  scale: {
    mode: Phaser.Scale.RESIZE,
    parent,
    resizeInterval: 50,
  },
  backgroundColor: '#adadad',
  disableContextMenu: true,
  parent,
  _width: 1024, _height: 1024,
  type: Phaser.WEBGL,
  scene: {
    preload,
    create,
    update,
  },
};
const game = new Phaser.Game(config);

const CANVAS_WIDTH = 512;
const CANVAS_HEIGHT = CANVAS_WIDTH;

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('box', 'assets/sprites/crate.png');
    this.load.image('grid', 'assets/pics/uv-grid.jpg');
}

function create() {

    // Zoom into the top-left corner which has our canvas.
  this.cameras.main.setOrigin(0, 0);

//   this.add.image(0, 0, 'grid').setOrigin(0, 0);

  const rt = this.add.renderTexture(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    rt.fill(0xff0000, 1);
    rt.draw('grid', 0, 0);

  const edgeBrush = this.add.circle(-1_000, -1_000, 20, 0xff0000).setOrigin(0.5, 0.5);

  rt.draw(edgeBrush, 0, 0);
  rt.draw(edgeBrush, CANVAS_WIDTH, 0);
  rt.draw(edgeBrush, 0, CANVAS_HEIGHT);
  rt.draw(edgeBrush, CANVAS_WIDTH, CANVAS_HEIGHT);

  var b = this.add.image(0, 0, 'box').setVisible(false);

  // Events
  this.input.on('pointerdown', (pointer) => {
    // const {x, y} = normalizePoint(pointer, this.scale.canvasBounds);

    if (pointer.which === 3 || pointer.button === 2)
    {
        rt.clear();
    }
    else
    {
        rt.draw(b, pointer.worldX, pointer.worldY);
    }

}, this);

//   this.input.on('pointermove', (pointer) => {
//     if (pointer.isDown) {
//       const {x, y} = normalizePoint(pointer, this.scale.canvasBounds);
//       rt.draw('box', x, y);
//     //   rt.draw(brush, x, y);
//     }
//   }, this);
}

function update(time, delta) {
  const {width, height} = this.scale.canvasBounds;
  // Zoom the camera so that rt spans the full width and height.
  // This would zoom the width and height separately, but that feature
  // was only added in 3.50, so in order to make this example work in 3.24.1,
  // we keep the canvas width and height identical.
  this.cameras.main.setZoom(
    width / CANVAS_WIDTH
  );
}

/** Given a pointer event, returns an x/y coord normalized to CANVAS_WIDTH x CANVAS_HEIGHT. */
function normalizePoint(pointer, canvasBounds) {
  const {width, height} = canvasBounds;
  return {x: pointer.x / width * CANVAS_WIDTH, y: pointer.y / height * CANVAS_HEIGHT};
}


// ========== [bugs] 6001 json datakey ==========
const data = {
    test1: {
        files: [
            {
                type: 'image',
                key: 'beer',
                url: 'assets/sprites/beer.png'
            },
            {
                type: 'image',
                key: 'donut',
                url: 'assets/sprites/donut.png'
            },
        ]
    },
    test2: {
        files: [
            {
                type: 'image',
                key: 'ginger',
                url: 'assets/sprites/gingerbread.png'
            },
            {
                type: 'image',
                key: 'hotdog',
                url: 'assets/sprites/hotdog.png'
            },
        ]
    }
}

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        // this.load.pack('pack', data);
        this.load.pack('pack', data, 'test1');
        // this.load.json('bob', data, 'test2');
    }

    create ()
    {
        // console.log(this.cache.json.get('bob'));

        this.add.image(400, 300, 'beer');
        // this.add.image(400, 300, 'hotdog');
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6005 tween play ==========
var config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.spritesheet('fish', 'assets/sprites/fish-136x80.png', { frameWidth: 136, frameHeight: 80 });
}

function create ()
{
    var image1 = this.add.image(0, 80, 'fish', 0);

    var tween = this.tweens.add({
        targets: image1,
        props: {
            x: { value: 700, duration: 4000, flipX: true },
            y: { value: 500, duration: 8000,  },
        },
        ease: 'Sine.easeInOut',
        yoyo: true,
        repeat: -1,
        paused: true
    });

    tween.play();
}


// ========== [bugs] 6006 input over ==========
var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('eye', 'assets/pics/lance-overdose-loader-eye.png');
}

function create ()
{
    var sprite = this.add.sprite(800, 300, 'eye').setInteractive();

    sprite.on('pointerover', function (event) {

        this.setTint(0xff0000);

    });

    sprite.on('pointerout', function (event) {

        this.clearTint();

    });

    this.input.on('gameout', () => {

        sprite.setTint(0x00ff00);

    });
}


// ========== [bugs] 6009 tween update to ==========
var config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

var arrow;
var tween;
var text;

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('arrow', 'assets/sprites/arrow.png');
}

function create ()
{
    text = this.add.text(30, 20, '0', { font: '16px Courier', fill: '#00ff00' });

    arrow = this.add.image(400, 300, 'arrow');

    tween = this.tweens.add({
        targets: arrow,
        x: 600,
        y: 300,
        ease: 'Sine.easeIn',
        duration: 2000,
        paused: true
    });

    this.input.on('pointerdown', function () {

        tween.updateTo('x', this.input.x, true);
        tween.updateTo('y', this.input.y, true);

        tween.play();

    },this);
}

function update ()
{
    arrow.rotation = Math.atan2(this.input.y - arrow.y, this.input.x - arrow.x);

    if (tween.isPlaying())
    {
        text.setText('Progress: ' + tween.progress);
    }
    else
    {
        text.setText('Click to start');
    }
}


// ========== [bugs] 6016 kill tweens nested ==========
var config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('block', 'assets/sprites/50x50.png');
    this.load.spritesheet('fish', 'assets/sprites/fish-136x80.png', { frameWidth: 136, frameHeight: 80 });
}

function create ()
{
    var c = 0;
    var blocks = [];

    for (var i = 0; i < 108; i++)
    {
        var block = this.add.image(0, 0, 'block').setScale(0.3);

        blocks.push(block);

        this.tweens.add({
            targets: block,
            scaleX: 1,
            scaleY: 1,
            ease: 'Sine.easeInOut',
            duration: 300,
            delay: c * 50,
            repeat: -1,
            yoyo: true
        });

        c++;

        if (c % 12 === 0)
        {
            c = 0;
        }
    }

    Phaser.Actions.GridAlign(blocks, {
        width: 12,
        height: 10,
        cellWidth: 60,
        cellHeight: 60,
        x: 70,
        y: 60
    });

    var image1 = this.add.image(0, 80, 'fish', 0);

    this.tweens.add({
        targets: image1,
        props: {
            x: { value: 700, duration: 4000, flipX: true },
            y: { value: 500, duration: 8000,  },
        },
        ease: 'Sine.easeInOut',
        yoyo: true,
        repeat: -1
    });

    var image2 = this.add.image(400, 80, 'fish', 1);

    this.tweens.add({
        targets: image2,
        props: {
            x: { value: 500, duration: 2000, flipX: true },
            y: { value: 500, duration: 10000,  },
        },
        ease: 'Sine.easeInOut',
        yoyo: true,
        repeat: -1
    });

    var image3 = this.add.image(800, 200, 'fish', 2).setFlipX(true);

    this.tweens.add({
        targets: image3,
        props: {
            x: { value: 70, flipX: true },
            y: { value: 250 },
        },
        duration: 3000,
        ease: 'Power1',
        yoyo: true,
        repeat: -1
    });

    var image4 = this.add.image(100, 550, 'fish', 2).setScale(0.75);

    this.tweens.add({
        targets: image4,
        props: {
            x: { value: 700, duration: 2000, flipX: true },
            y: { value: 50, duration: 15000,  },
        },
        ease: 'Sine.easeInOut',
        yoyo: true,
        repeat: -1
    });

    this.input.once('pointerdown', () => {

        this.tweens.killTweensOf([ image1, blocks, image4 ]);

    });
}


// ========== [bugs] 6022 spine atlas ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super({
            pack: {
                files: [
                    { type: 'scenePlugin', key: 'SpinePlugin', url: 'plugins/3.8.95/SpinePluginDebug.js', sceneKey: 'spine' }
                ]
            }
        });
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/spine/3.8/coin');
        this.load.spine('coin1', 'coin-pro.json', 'coin-pro.atlas');

        this.load.setPath('assets/spine/3.8/coin2');
        this.load.spine('coin2', 'coin-pro.json', 'coin-pro.atlas');
    }

    create ()
    {
        this.add.spine(300, 300, 'coin1', 'animation', true);
        this.add.spine(600, 300, 'coin2', 'animation', true);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6027 pointer leftButtonReleased returns wrong value ==========
class Example extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/gradient29.png');
        this.load.image('char', 'assets/pics/nayuki.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.add.text(16, 16, 'Drag the Sprite').setFontSize(24).setShadow(1, 1);

        const sprite = this.add.sprite(400, 300, 'char');

        sprite.setInteractive({ draggable: true });

        sprite.on('drag', (pointer, dragX, dragY) => sprite.setPosition(dragX, dragY));
        sprite.on('dragend', this.onSceneDragEndHandler);
    }

    onSceneDragEndHandler(pointer, gameObject)
    {
        console.log(pointer.leftButtonReleased(), pointer.rightButtonReleased());
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6033 retina graphics ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        const DPR = window.devicePixelRatio;
        // const DPR = 2;
        const { width, height } = this.scale
        const overlayFade = this.add.rectangle(width / 2, height / 2, width, height, 0x000000);
        const help1Mask = this.add.graphics().fillRoundedRect(0, 0, 115*DPR, 38*DPR, 16*DPR).setVisible(false)
        const geoMask = help1Mask.createGeometryMask()
        geoMask.invertAlpha = true
        overlayFade.setMask(geoMask)
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#00ff00',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6040 move scene ==========
class Controller extends Phaser.Scene {

    constructor ()
    {
        super({ key: 'Controller', active: true });
    }

    create ()
    {
        this.input.on('pointerdown', function (pointer) {
            // this.scene.moveBelow('SceneA', 'SceneB');
            // this.scene.moveBelow('SceneB', 'SceneA');
            // this.scene.moveAbove('SceneB', 'SceneA');
            this.scene.moveAbove('SceneA', 'SceneB');
        }, this);
    }
}

class SceneA extends Phaser.Scene {

    constructor ()
    {
        super({ key: 'SceneA', active: true });
    }

    create ()
    {
        this.add.rectangle(340, 300, 64, 64, 0xff33cc);
        this.add.text(340, 300, 'A');
    }
}

class SceneB extends Phaser.Scene {

    constructor ()
    {
        super({ key: 'SceneB', active: true });
    }

    create ()
    {
        this.add.rectangle(380, 300, 64, 64, 0xbbb3cc);
        this.add.text(380, 300, 'B');
    }
}

let config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: [ Controller, SceneA, SceneB ]

    // When left mouse is clicked, SceneA and SceneB will be swapped regardless of the order
};

let game = new Phaser.Game(config);


// ========== [bugs] 6041 drag container ==========
class Example extends Phaser.Scene
{
    constructor () {
        super();
    }

    create () {

        const slider = this.add.container(400, 300);

        const bar = this.add.rectangle(0, 0, 400, 32, 0x9d9d9d);
        const control = this.add.circle(0, 0, 24, 0xff00ff)

        slider.add([ bar, control ]);

        control.setInteractive({ draggable: true });

        control.on('drag', function (pointer, dragX, dragY) {

            control.x = Phaser.Math.Clamp(dragX, -200, 200);
            // console.log(dragX);

        });

        slider.setSize(400, 32);
        slider.setInteractive({ draggable: true });

        slider.on('drag', function (pointer, dragX, dragY) {

            slider.x = dragX;
            slider.y = dragY;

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


// ========== [bugs] 6052 anim in container ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#010101',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.atlas('walker', 'assets/animations/walker.png', 'assets/animations/walker.json');
}

function create ()
{
    const animConfig = {
        key: 'walk',
        frames: 'walker',
        frameRate: 60,
        repeat: -1
    };

    this.anims.create(animConfig);

    const sprite = this.add.sprite(0, 0, 'walker', 'frame_0000');

    // const sprite = new Phaser.GameObjects.Sprite(this, 0, 0, 'walker', 'frame_0000');

    sprite.play('walk');

    var container = this.add.container(400, 300);

    // container.add(sprite);

    console.log(this.sys.updateList)

    this.time.delayedCall(2000, () => { container.add(sprite); console.log(sprite); console.log(this.sys.updateList) });
}


// ========== [bugs] 6057 rt frame ==========
const USE_WEBGL = true; // Change to `true` to see bugs

class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('mario', 'assets/bugs/mario4x4.png');
        this.load.spritesheet('marioss', 'assets/bugs/mario4x4.png', { frameWidth: 128, frameHeight: 128 });
    }

    create ()
    {
        const origin = this.add.renderTexture(0, 0, 256, 256).setIsSpriteTexture(true);

        origin.draw('mario', 0, 0, 1, 0xffffff, true);

        origin.saveTexture('test-texture');

        const sqSize = 128;

        const f1 = origin.texture.add('square-1', 0, 0, 0, sqSize, sqSize);
        const f2 = origin.texture.add('square-2', 0, sqSize, 0, sqSize, sqSize);
        const f3 = origin.texture.add('square-3', 0, 0, sqSize, sqSize, sqSize);
        const f4 = origin.texture.add('square-4', 0, sqSize, sqSize, sqSize, sqSize);

        this.add.text(0, sqSize * 2, 'Original (RT)', {color: '#000', fontSize: 24}).setOrigin(0,0);

        // ----------- Test cases ------------------

        let offset = 256 + 10;
        // `Image`
        this.add.text(offset, sqSize * 2, 'Image', {color: '#000', fontSize: 24}).setOrigin(0,0);
        [
          ['square-1', 0, 0],
          ['square-2', sqSize+1, 0],
          ['square-3', 0, sqSize+1],
          ['square-4', sqSize+1, sqSize+1]
        ].forEach(([frame, x, y])=>{
          this.add.image(offset + x, y, 'test-texture', frame).setOrigin(0,0);
        });

        offset = (256 * 2) + (10 * 2);

        // `Sprite`
        this.add.text(offset, sqSize * 2, 'Sprite', {color: '#000', fontSize: 24}).setOrigin(0,0);
        [
          ['square-1', 0, 0],
          ['square-2', sqSize+1, 0],
          ['square-3', 0, sqSize+1],
          ['square-4', sqSize+1, sqSize+1]
        ].forEach(([frame, x, y])=>{
          this.add.sprite(offset + x, y, 'test-texture', frame).setOrigin(0,0);
        });

        offset = (256 * 3) + (10 * 3);

        // `Blitter`
        this.add.text(offset, sqSize * 2, 'Blitter', {color: '#000', fontSize: 24}).setOrigin(0,0);
        const blitter = this.add.blitter(0, 0, 'test-texture');
        [
          ['square-1', 0, 0],
          ['square-2', sqSize+1, 0],
          ['square-3', 0, sqSize+1],
          ['square-4', sqSize+1, sqSize+1]
        ].forEach(([frame, x, y])=>{
          blitter.create(offset + x, y, frame);
        });

        offset = (256 * 4) + (10 * 4);

        // `RenderTexture`
        this.add.text(offset, sqSize * 2, 'RT.drawFrame',  {color: '#000', fontSize: 24}).setOrigin(0,0);
        const target = this.add.renderTexture(offset, 0, 512, 512).setIsSpriteTexture(true);
        [
            ['square-1', 0, 0],
            ['square-2', sqSize+1, 0],
            ['square-3', 0, sqSize+1],
            ['square-4', sqSize+1, sqSize+1]
        ].forEach(([frame, x, y])=>{
          target.drawFrame('test-texture', frame, x, y);
        });
    }
}

new Phaser.Game({
  width: 1350,
  height: 524,
  type: USE_WEBGL ? Phaser.WEBGL : Phaser.CANVAS,
  backgroundColor: 0xFFFFFF,
  parent: 'phaser-example',
  scene: Example
});


// ========== [bugs] 6074 put tile at hexmap ==========
class Example extends Phaser.Scene
{
    controls;

    preload ()
    {
        this.load.image('tiles', 'assets/tilemaps/iso/tilesets/hexagonal-mini-6x.png');
        this.load.tilemapTiledJSON('map', 'assets/tilemaps/iso/hexagonal-mini-6x.json');
    }

    create ()
    {
        const map = this.make.tilemap({ key: 'map' });
        const tileset = map.addTilesetImage('hexmini-6x', 'tiles');
        const platforms = map.createLayer('Ground', tileset);

        const uiLayer = map.createBlankLayer('beep', tileset);
        uiLayer.putTileAt(2, 2, 2);
        uiLayer.putTileAt(2, 3, 2);

        const cursors = this.input.keyboard.createCursorKeys();

        this.cameras.main.setZoom(2);
        this.cameras.main.centerOn(200, 100);

        const controlConfig = {
            camera: this.cameras.main,
            left: cursors.left,
            right: cursors.right,
            up: cursors.up,
            down: cursors.down,
            acceleration: 0.02,
            drag: 0.0005,
            maxSpeed: 0.7
        };

        this.controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);
    }

    update (time, delta)
    {
        this.controls.update(delta);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6078 scene remove ==========
class ContainerTest extends Phaser.GameObjects.Container {
    constructor(scene, x, y) {
		super(scene, 166, 275);
        console.log("container:constructor");
	}

	addedToScene() {
		super.addedToScene()
		console.log("container:addedToScene");
	}
}

var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#010101',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');

}

function create ()
{
    console.log("create");

    container = this.add.container(400, 300);

    container2 = new ContainerTest(this, 100, 100);
    container.add(container2);

    this.input.keyboard.on("keyup-T", () => {
        console.log("Input detected")
        this.scene.remove();
    })
}


// ========== [bugs] 6091 go duplication ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#010101',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.atlas('walker', 'assets/animations/walker.png', 'assets/animations/walker.json');
}

function create ()
{
    const animConfig = {
        key: 'walk',
        frames: 'walker',
        frameRate: 60,
        repeat: -1
    };

    this.anims.create(animConfig);

    const sprite = this.add.sprite(0, 0, 'walker', 'frame_0000');

    sprite.play('walk');

    var container = this.add.container(400, 300);

    container.add(sprite);

    this.add.existing(sprite);

    console.log(this);
}


// ========== [bugs] 6093 graphics canvas ==========
var config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: {
        create: create
    }
};

var game = new Phaser.Game(config);

function create () {
    var graphics = this.add.graphics();
    graphics.lineStyle(4, 0xff00ff);
    graphics.strokeCircle(0, 0, 60);
    var container = this.add.container(400, 300, [ graphics ]);
}


// ========== [bugs] 6097 render config ==========
var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    transparent: true,
    render: {},
    scene: {
        create: create
    }
};

var game = new Phaser.Game(config);

function create ()
{
    this.add.text(200, 200, 'Phaser 3.60');
}


// ========== [bugs] 6120 post fx ==========
const frag = `\
#ifdef GL_FRAGMENT_PRECISION_HIGH
#define highmedp highp
#else
#define highmedp mediump
#endif
precision highmedp float;
// Scene buffer
uniform sampler2D uMainSampler;
varying vec2 outTexCoord;
// Effect parameters
uniform float intensity;
void main (void) {
  vec4 front = texture2D(uMainSampler, outTexCoord);
  float gray = dot(front.rgb, vec3(0.299, 0.587, 0.114));
  gl_FragColor = mix(front, vec4(gray, gray, gray, front.a), intensity);
}\
`;

  class GrayScalePostFxPipeline extends Phaser.Renderer.WebGL.Pipelines.PostFXPipeline {
    constructor(game) {
      super({
        game: game,
        renderTarget: true,
        fragShader: frag,
        // uniforms: [
        //   'uMainSampler',
        //   'intensity'
        // ]
      });

      this._intensity = 1;
    }

    onPreRender() {
      this.set1f('intensity', this._intensity);
    }

    // intensity
    get intensity() {
      return this._intensity;
    }

    set intensity(value) {
      this._intensity = Clamp(value, 0, 1);
    }

    setIntensity(value) {
      this.intensity = value;
      return this;
    }
  }

  class GrayScalePipelinePlugin extends Phaser.Plugins.BasePlugin {

    constructor(pluginManager) {
      super(pluginManager);
    }

    start() {

      console.log('plugin start');

      var eventEmitter = this.game.events;

      eventEmitter.on('destroy', this.destroy, this);

      this.game.renderer.pipelines.addPostPipeline('rexGrayScalePostFx', GrayScalePostFxPipeline);
    }
  }

  class Demo extends Phaser.Scene {
    constructor() {
      super({
        key: 'examples'
      })
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
      this.load.image('bob', 'assets/sprites/apple.png');
    }

    create() {
        this.add.sprite(100, 100, 'bob'); // Disappear in ios 15.4
        const obj1 = this.add.sprite(110, 110, 'bob');
        obj1.setPostPipeline(GrayScalePostFxPipeline);
        this.add.sprite(120, 120, 'bob');

    }
  }

  var config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Demo,
    plugins: {
      global: [{
        key: 'rexGrayScalePipeline',
        plugin: GrayScalePipelinePlugin,
        start: true
      }]
    }
  };

  var game = new Phaser.Game(config);


// ========== [bugs] 6121 rtl ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        const str1 = "این یک آزمایش است.";

        // Few sentences with punctuation and numerals.
        const str2 = "۱ آزمایش. 2 آزمایش، سه آزمایش & Foo آزمایش!";

        // Needs implicit bidi marks to display correctly.
        const str3 = "آزمایش برای Foo Ltd. و Bar Inc. باشد که آزموده شود.";

        // Implicit bidi marks added; "Foo Ltd.&lrm; و Bar Inc.&lrm;"
        const str4 = "آزمایش برای Foo Ltd.‎ و Bar Inc.‎ باشد که آزموده شود.";

        this.add.text(10, 10, 'Normal?!');

        const t1 = this.add.text(700, 100, str1, { fontFamily: 'Arial', fontSize: 32, color: '#000000', rtl: true });
        this.add.text(700, 200, str2, { fontFamily: 'Arial', fontSize: 32, color: '#000000', rtl: true });
        this.add.text(700, 300, str3, { fontFamily: 'Arial', fontSize: 32, color: '#000000', rtl: true });
        this.add.text(700, 400, str4, { fontFamily: 'Arial', fontSize: 32, color: '#000000', rtl: true });

        let i = 0;

        this.input.on('pointerdown', () => {

            i++;

            t1.setText(`${str1} ${i}`);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    backgroundColor: '#efefef',
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6123 interactive load ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: {
        init: init,
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function init ()
{
    console.log('init -------------');
}

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    console.log('preload -------------');

    const rect = this.add.rectangle(400, 300, 200, 100, 0xff0000);

    rect.setInteractive();

    rect.on('pointerdown', () => {

        console.log('clicked');

    });

    this.load.setBaseURL('https://labs.phaser.io');
    this.load.setPath('assets/sprites/');

    this.load.image('atari130xe');
    this.load.image('atari400');
    this.load.image('atari800');
    this.load.image('atari800xl');
    this.load.image('128x128');
    this.load.image('128x128-v2');
    this.load.image('a');
    this.load.image('advanced_wars_land');
    this.load.image('advanced_wars_tank');
    this.load.image('amiga-cursor');
    this.load.image('aqua_ball');
    this.load.image('arrow');
    this.load.image('arrows');
    this.load.image('asteroids_ship');
    this.load.image('asteroids_ship_white');
    this.load.image('asuna_by_vali233');
    this.load.image('atari1200xl');
    this.load.image('b');
    this.load.image('baddie_cat_1');
    this.load.image('balls');
    this.load.image('beball1');
    this.load.image('bikkuriman');
    this.load.image('block');
    this.load.image('blue_ball');
    this.load.image('bluebar');
    this.load.image('bluemetal_32x32x4');
    this.load.image('bobs-by-cleathley');
    this.load.image('bsquadron1');
    this.load.image('bsquadron2');
    this.load.image('bsquadron3');
    this.load.image('budbrain_chick');
    this.load.image('bullet');
    this.load.image('bunny');
    this.load.image('cakewalk');
    this.load.image('car');
    this.load.image('carrot');
    this.load.image('centroid');
    this.load.image('chain');
    this.load.image('checkerboard');
    this.load.image('chick');
    this.load.image('chunk');
    this.load.image('clown');
    this.load.image('coin');
    this.load.image('cokecan');
    this.load.image('columns-blue');
    this.load.image('columns-orange');
    this.load.image('columns-red');
    this.load.image('copy-that-floppy');
    this.load.image('crate');
    this.load.image('crate32');
    this.load.image('cursor-rotate');
    this.load.image('darkwing_crazy');
    this.load.image('default');
    this.load.image('diamond');
    this.load.image('dragcircle');
    this.load.image('drawcursor');
    this.load.image('dude');
    this.load.image('eggplant');
    this.load.image('elephant');
    this.load.image('enemy-bullet');
    this.load.image('exocet_spaceman');
    this.load.image('explosion');
    this.load.image('eyes');
    this.load.image('firstaid');
    this.load.image('fish-136x80');
    this.load.image('flectrum');
    this.load.image('flectrum2');
    this.load.image('fork');
    this.load.image('fruitnveg32wh37');
    this.load.image('fruitnveg64wh37');
    this.load.image('fuji');
    this.load.image('gameboy_seize_color_40x60');
    this.load.image('gem');
    this.load.image('gem-blue-16x16x4');
    this.load.image('gem-green-16x16x4');
    this.load.image('gem-red-16x16x4');
    this.load.image('ghost');
    this.load.image('green_ball');
    this.load.image('healthbar');
    this.load.image('helix');
    this.load.image('hello');
    this.load.image('hotdog');
    this.load.image('humstar');
    this.load.image('ilkke');
    this.load.image('interference_ball_48x48');
    this.load.image('interference_tunnel');
    this.load.image('jets');
    this.load.image('kirito_by_vali233');
    this.load.image('lemming');
    this.load.image('longarrow');
    this.load.image('longarrow-down');
    this.load.image('longarrow-white');
    this.load.image('longarrow2');
    this.load.image('loop');
    this.load.image('maggot');
    this.load.image('magnify-glass-inside');
    this.load.image('magnify-glass-outside');
    this.load.image('mask1');
    this.load.image('mask2');
    this.load.image('master');
    this.load.image('melon');
    this.load.image('metalface78x92');
    this.load.image('metalslug_monster39x40');
    this.load.image('metalslug_mummy37x45');
    this.load.image('mine');
    this.load.image('mouse_jim_sachs');
    this.load.image('mushroom');
    this.load.image('mushroom2');
    this.load.image('onion');
    this.load.image('orange-cat1');
    this.load.image('orange-cat2');
    this.load.image('orb-blue');
    this.load.image('orb-green');
    this.load.image('orb-red');
    this.load.image('oz_pov_melting_disk');
    this.load.image('pacman_by_oz_28x28');
    this.load.image('palm-tree-left');
    this.load.image('palm-tree-right');
    this.load.image('pangball');
    this.load.image('parsec');
    this.load.image('particle1');
    this.load.image('pepper');
    this.load.image('phaser');
    this.load.image('phaser-dude');
    this.load.image('phaser-large');
    this.load.image('phaser-ship');
    this.load.image('phaser_tiny');
    this.load.image('phaser1');
    this.load.image('phaser2');
    this.load.image('phaser3-logo-alpha');
    this.load.image('pineapple');
    this.load.image('plane');
    this.load.image('platform');
    this.load.image('player');
    this.load.image('purple_ball');
    this.load.image('ra_dont_crack_under_pressure');
    this.load.image('rain');
    this.load.image('red_ball');
    this.load.image('rgblaser');
    this.load.image('saw');
    this.load.image('shinyball');
    this.load.image('ship');
    this.load.image('shmup-baddie');
    this.load.image('shmup-baddie-bullet');
    this.load.image('shmup-baddie2');
    this.load.image('shmup-baddie3');
    this.load.image('shmup-boom');
    this.load.image('shmup-bullet');
    this.load.image('shmup-ship');
    this.load.image('shmup-ship2');
    this.load.image('skull');
    this.load.image('slime');
    this.load.image('slimeeyes');
    this.load.image('snake');
    this.load.image('snowflake-pixel');
    this.load.image('snowflakes');
    this.load.image('snowflakes_large');
    this.load.image('sonic');
    this.load.image('sonic_havok_sanity');
    this.load.image('soundtracker');
    this.load.image('space-baddie');
    this.load.image('space-baddie-purple');
    this.load.image('spaceman');
    this.load.image('speakers');
    this.load.image('spikedball');
    this.load.image('spinObj_01');
    this.load.image('spinObj_02');
    this.load.image('spinObj_03');
    this.load.image('spinObj_04');
    this.load.image('spinObj_05');
    this.load.image('spinObj_06');
    this.load.image('spinObj_07');
    this.load.image('spinObj_08');
    this.load.image('splat');
    this.load.image('steelbox');
    this.load.image('stormlord-dragon96x64');
    this.load.image('strip1');
    this.load.image('strip2');
    this.load.image('tetrisblock1');
    this.load.image('tetrisblock2');
    this.load.image('tetrisblock3');
    this.load.image('thrust_ship');
    this.load.image('thrust_ship2');
    this.load.image('tinycar');
    this.load.image('tomato');
    this.load.image('treasure_trap');
    this.load.image('tree-european');
    this.load.image('ufo');
    this.load.image('ukko-fujilogy-texture-64x64');
    this.load.image('vu');
    this.load.image('wabbit');
    this.load.image('wasp');
    this.load.image('wizball');
    this.load.image('x2kship');
    this.load.image('xenon2_bomb');
    this.load.image('xenon2_ship');
    this.load.image('yellow_ball');
    this.load.image('zelda-hearts');
    this.load.image('zelda-life');

    this.load.on('filecomplete', (key) => {
        console.log('Loaded', key);
    });
}

function create ()
{
    console.log('create -------------');

    var keys = this.textures.getTextureKeys();

    for (var i = 0; i < keys.length; i++)
    {
        var x = Phaser.Math.Between(0, 800);
        var y = Phaser.Math.Between(0, 600);

        this.add.image(x, y, keys[i]);
    }
}


// ========== [bugs] 6126 physics light ==========
var config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 150 }
        }
    },
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('brick', ['assets/normal-maps/brick.jpg', 'assets/normal-maps/brick_n.png']);
    this.load.image('phaser', 'assets/sprites/block.png');
}

function create ()
{
    var brick = this.add.sprite(0, 0, 'brick');
    brick.setOrigin(0);
    brick.setPipeline('Light2D');

    var light = this.lights.addLight(400, 200, 100).setIntensity(4);

    // light.angle = 0;
    // light.scaleX = 1;
    // light.scaleY = 1;
    // light.displayOriginX = 0.5;
    // light.displayOriginY = 0.5;

    this.physics.world.enable(light);

    light.body.setVelocity(200, 160);
    light.body.setBounce(1, 1);
    light.body.setCollideWorldBounds(true);

    console.log(light);

    this.lights.enable().setAmbientColor(0x555555);

    var logo = this.physics.add.image(300, 100, 'phaser');
    logo.setVelocity(-100, 160);
    logo.setBounce(1, 1);
    logo.setCollideWorldBounds(true);
}


// ========== [bugs] 6133 zone angle ==========
var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('fork', 'assets/sprites/fork.png');
}

function create ()
{
    //  So we can see our zone
    var r2 = this.add.rectangle(400, 300, 300, 150, 0x9966ff).setAngle(40);

    var fork = this.add.image(1024, 600, 'fork').setOrigin(0.5, 0).setAngle(-20);

    var zone1 = this.add.zone(400, 300).setSize(300, 150).setAngle(40).setInteractive();

    this.input.on('gameobjectdown', function (pointer, gameObject) {

        fork.x = pointer.x;
        fork.y = pointer.y;

    });
}


// ========== [bugs] 6169 tween pause ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('block', 'assets/sprites/block.png');
}

function create ()
{
    var marker = this.add.image(100, 300, 'block').setAlpha(0.3);
    var image = this.add.image(100, 300, 'block');

    var tween = this.tweens.add({
        targets: image,
        x: 700,
        duration: 6000,
        ease: 'Power2'
    });

    tween.pause();

    this.input.once('pointerdown', () => {

        tween.resume();

    });
}


// ========== [bugs] 6173 kill tweens of ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('block', 'assets/sprites/block.png');
}

function create ()
{
    var marker = this.add.image(100, 300, 'block').setAlpha(0.3);
    var image = this.add.image(100, 300, 'block');

    var tween = this.tweens.add({
        targets: image,
        x: 700,
        delay: 1000,
        duration: 6000,
        ease: 'Power2'
    });

    // doesnt stop tween
    this.tweens.killTweensOf(image);

    this.input.on('pointerdown', ()=>{
        // does stop tween
        this.tweens.killTweensOf(image);
    });
}


// ========== [bugs] 6178 matter polygon ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        this.matter.world.setBounds(0, 0, 800, 600);
        this.matter.add.mouseSpring({ stiffness: 0.1 });

        const verts = [
          { x: 50, y: 0 },
          { x: 100, y: 60 },
          { x: 0, y: 75 }
        ];

        //  This will work properly because the vertices are
        //  centered around 0x0

        const body = this.matter.add.fromVertices(300, 300, verts);

        const poly = this.add.polygon(body.position.x, body.position.y, verts, 0x8d8d8d);

        //  Tell the Game Object to use the existing body, don't create a new one
        this.matter.add.gameObject(poly, body, false);

        //  In this case the verts are not centered, so we cannot
        //  use them to create the Polygon from. Instead we create
        //  the body first and use _those_ verts to create the Polygon

        const verts2 = [
            { x: 0, y: -50 },
            { x: 50, y: 10 },
            { x: -50, y: 25 }
        ];

        const body2 = this.matter.add.fromVertices(500, 300, verts2);

        const polyVerts = [];

        const bx = body2.position.x;
        const by = body2.position.y;

        const cx = body2.centerOffset.x;
        const cy = body2.centerOffset.y;

        body2.vertices.forEach(vert => {
            polyVerts.push({ x: vert.x - bx + cx, y: vert.y - by + cy });
        });

        const poly2 = this.add.polygon(bx, by, polyVerts, 0x8d8d8d);

        //  Account for the fact that in this set of verts, the
        //  origin isn't the center
        poly2.setDisplayOrigin(cx, cy);

        this.matter.add.gameObject(poly2, body2, false);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example,
    physics: {
        default: 'matter',
        matter: {
            gravity: { y: 0 },
            debug: {

                showAngleIndicator: true,
                angleColor: 0xe81153,

                showVelocity: true,
                velocityColor: 0x00aeef,

                showCollisions: true,
                collisionColor: 0xf5950c,

                showBody: true,
                showInternalEdges: true,

                showPositions: true,
                positionSize: 4,
                positionColor: 0xe042da,

                showJoint: true,
                jointColor: 0xe0e042,
                jointLineOpacity: 1,
                jointLineThickness: 2,

                pinSize: 4,
                pinColor: 0x42e0e0,

                springColor: 0xe042e0,

                anchorColor: 0xefefef,
                anchorSize: 4,

                showConvexHulls: true,
                hullColor: 0xd703d0
            }
        }
    }
};

const game = new Phaser.Game(config);


// ========== [bugs] 6180 cam zoom snapshot ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('uv', 'assets/pics/uv-grid-4096-ian-maclachlan.png');
    }

    create ()
    {
        this.add.image(2048, 2048, 'uv');

        this.cameras.main.setZoom(0.75);
        this.cameras.main.setScroll(2000, 1024);

        this.renderer.snapshotArea(0, 0, 256, 256, image => {

            document.body.appendChild(image);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6187 word wrap ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        var messages = [ 'Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet', 'Test 1', 'Test 2', 'Test 3' ];

        var textStyle = {
            wordWrap: { width: 385, useAdvancedWrap: true }
        };

        var text = this.add.text(0, 0, '', textStyle);

        text.setText(messages.join('\n'));
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6188 map copy ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('tiles', 'assets/tilemaps/tiles/kenny_ground_64x64.png');
        this.load.tilemapTiledJSON('map', 'assets/tilemaps/maps/copy-test.json');
    }

    create ()
    {
        const map = this.add.tilemap('map');

        const tileset = map.addTilesetImage('ground', 'tiles');

        const layer = map.createLayer('Tile Layer 1', tileset);

        this.input.once('pointerdown', pointer => {

// When trying to copy more then half the map tilemap.copy() does not work as expected. It works in one direction but not the other.
// If the map is 5x5 and you want to move columns 2-5 to the left one it works fine. If you want to move columns 1-4 to the right one it just replicates column 1 over and over.
// This happens when you pass the half way point on a map. So on an 11x11 moving tiles 1-5 to over to column 6 works perfectly fine. Moving columns 1-6 over to column 5 is when it starts to mess up.

            //  Map is 12x12

            //  Works
            // map.copy(0, 0, 6, 12, 6, 0);

            map.copy(0, 0, 26, 3, 3, 4);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6253 tween restart ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: {
        init: init,
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function init ()
{
    this.input.once('pointerdown', () => {

        console.log('restarting');

        this.scene.restart();

    });
}

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('block', 'assets/sprites/block.png');
}

function create ()
{
    var image = this.add.image(100, 300, 'block');

    var tween = this.tweens.add({
        delay: 100,
        targets: image,
        x: 700
    });

    console.log(tween);
}


// ========== [bugs] 6268 layer destroy ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    pixelArt: true,
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

var controls;

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.tilemapTiledJSON('map1', 'assets/tilemaps/maps/super-mario.json');
    this.load.image('tiles1', 'assets/tilemaps/tiles/super-mario.png');

    this.load.tilemapTiledJSON('map3', 'assets/tilemaps/maps/super-mario-3.json');
    this.load.image('tiles3', 'assets/tilemaps/tiles/super-mario-3.png');
}

function create ()
{
    var map1 = this.make.tilemap({ key: 'map1' });
    var tileset1 = map1.addTilesetImage('SuperMarioBros-World1-1', 'tiles1');
    var layer1 = map1.createLayer('World1', tileset1, 0, 0);

    var map2 = this.add.tilemap('map3');
    var tileset2 = map2.addTilesetImage('SuperMarioBrosMap1-3_bank.png', 'tiles3');
    var layer2 = map2.createLayer('ShoeBox Tile Grab', tileset2, 700, 300);

    var cursors = this.input.keyboard.createCursorKeys();

    var controlConfig = {
        camera: this.cameras.main,
        left: cursors.left,
        right: cursors.right,
        speed: 0.5
    };

    controls = new Phaser.Cameras.Controls.FixedKeyControl(controlConfig);

    this.cameras.main.setBounds(0, 0, layer2.x + layer2.width + 600, 0);

    this.input.once('pointerdown', () => {

        map1.destroyLayer(layer1);

    });
}

function update (time, delta)
{
    controls.update(delta);
}


// ========== [bugs] 6282 scene restart ==========
class ButtonComponent extends Phaser.GameObjects.Container {
    constructor(config) {
        super(config.scene);
        this.config = config;
        this.spawnButton();
    }
    spawnButton(){

        this.x = this.config.x;
        this.y = this.config.y;

        this.background = this.scene.add.image(0,0,this.config.background);

        this.background.setInteractive();

        this.background.on('pointerdown',this.onPush, this);
        this.background.on('pointerup', this.onPull, this);
        this.background.on('pointerout', this.onOut, this);

        this.text = this.scene.add.text(0,0,'test',{
            fontSize: 120 * this.scene.game.scaleHeight * 3,
            fontFamily: 'Tahoma',
            padding: 10,
            lineSpacing: 20,
            align: 'center',
            fill: '#ffffff',
            wordWrap: {
                width: this.background.displayWidth - 10,
            }
        });

        this.firstScale = this.background.scale;

        this.add(this.background);
        this.add(this.text);
        this.scene.add.existing(this);
    }

    destroy(fromScene){
        super.destroy(fromScene);
    }

    onPush(){
        this.tweenObject('push');
    }

    onPull() {
        if (typeof this.config.onPush === "function") {
            this.config.onPush();
            //this.scene.scene.start('Game');
        }
        this.tweenObject('pull');
    }

    onOut() {
        this.tweenObject('pull');
    }

    tweenObject(status) {
        const pressure = (status === "push" ? 0.9 : 1);
        if (typeof this.text !== "undefined") {
            this.config.scene.tweens.add({
                targets: this.text,
                scale: this.firstScale * pressure,
                ease: 'Linear',
                duration: 100,
            });
        }
        this.scene.tweens.add({
            targets: this.background,
            scale: this.firstScale * pressure,
            ease: 'Linear',
            duration: 100,
        });
    }
}

class Boot extends Phaser.Scene
{
    constructor ()
    {
        super('Boot');
    }

    create ()
    {
        console.log('Boot.create');

        this.scene.start('Preloader');
    }
}

class Preloader extends Phaser.Scene
{
    constructor ()
    {
        super('Preloader');
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/gradient21.png');
        this.load.image('logo', 'assets/sprites/phaser3-logo.png');
        this.load.image('button', 'assets/sprites/button-bg.png');
        this.load.image('blade', 'assets/sprites/blade.png');
    }

    create ()
    {
        console.log('Preloader.create');

        this.scene.start('Title');
    }
}

class Title extends Phaser.Scene
{
    constructor ()
    {
        super('Title');
    }

    create ()
    {
        console.log('Title.create');

        this.add.image(400, 300, 'bg');
        const logo = this.add.image(400, -200, 'logo');

        this.tweens.add({
            targets: logo,
            y: 200,
            ease: 'Bounce.out'
        });

        // const button = this.add.image(400, 400, 'button');

        // button.setInteractive();

        // button.once('pointerdown', () => {

        //     this.scene.start('Game');

        // });

        const button = new ButtonComponent({
            scene: this,
            x:400, y:400,
            background: 'button',
            onPush:this.goToGameScene.bind(this)
        });
    }

    goToGameScene() {
        this.scene.start('Game');
    }
}

class Game extends Phaser.Scene
{
    constructor ()
    {
        super('Game');
    }

    create ()
    {
        console.log('Game.create');

        this.add.image(400, 300, 'bg');
        const blade = this.add.image(400, 300, 'blade');

        this.tweens.add({
            targets: blade,
            angle: 360,
            repeat: -1,
            ease: 'linear'
        });

        blade.setInteractive();

        blade.once('pointerdown', () => {

            this.scene.start('Title');

        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: [ Boot, Preloader, Title, Game ]
};

const game = new Phaser.Game(config);


// ========== [bugs] 6283 ios16 ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        const d = this.add.text(32, 32, 'Click It: 0');
        let c = 0;

        this.input.on('pointerdown', () => {

            c++;

            d.setText('Click It: ' + c);
        })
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


// ========== [bugs] 6293 physics ==========
var config = {
  type: Phaser.AUTO,
  width: 1500,
  height: 500,
  parent: 'phaser-example',
  physics: {
    default: "arcade",
    arcade: {
        fixedStep: false,
        useTree: false,
      //debug: true,
      debugShowBody: true
    }
  },
  scene: {
    preload: preload,
    create: create,
    update: update
  }
};

var game = new Phaser.Game(config);

var speed = 250;
var ship;
const W = 10000;
const H = 1000;

function preload() {
  this.load.image('ship', 'assets/sprites/thrust_ship.png');
}

function create() {
  this.cameras.main.setBounds( 0, 0, W, H );
  bg = this.add.tileSprite( W/2, H/2, W, H, 'ship' );
  bg.alpha = 0.3;
  ship = this.physics.add.image(200, 120, 'ship');
  ship.scale = 5;
  ship.setVelocity( speed * 2, 0 );

	ship2 = this.add.sprite(200, 300, 'ship');
  ship2.scale = 5;
}

let lastX = 0;
function update( timeMS, dt ) {
  //const dX = Math.abs( ship.x - lastX );
  //console.log( `dX = ${ dX.toFixed( 2 ) }, FPS = ${ this.game.loop.actualFps.toFixed( 4 ) }` );
  //lastX = ship.x;

  const speedAccel = 2.0;
  //const dir = this.input.activePointer.x > config.width/2 ? 1 : -1;
  //ship.setVelocity( speed * speedAccel, 0 );
  if ( ship.x > config.width ) ship.x = 0;

  ship2.x += 0.25025 * speedAccel * dt;
  if ( ship2.x > config.width ) ship2.x = 0;

  //this.cameras.main.centerOn( ship.x, ship.y );
}


// ========== [bugs] 6305 POINTER_UP_OUTSIDE ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('block', 'assets/sprites/block.png');
    }

    create ()
    {
        this.input.on(Phaser.Input.Events.POINTER_UP_OUTSIDE, () => console.info('phaser pointer up outside'));
        this.input.on(Phaser.Input.Events.POINTER_UP, () => console.info('phaser pointer up inside'));

        this.add.text(this.scale.width / 2, this.scale.height / 2, 'This is a test Phaser game', { align: 'center', color: '#ffffff', fontSize: '32px', fontFamily: 'Arial' }).setOrigin(0.5);

        this.game.canvas.addEventListener('mousedown', () => console.log('mouse down on canvas'));

        const block = this.physics.add.image(400, 100, 'block')
            .setVelocity(100, 200)
            .setBounce(1, 1)
            .setCollideWorldBounds(true);

        this.input.setDraggable(block.setInteractive());

        this.input.on('dragstart', (pointer, obj) =>
        {
            obj.body.moves = false;
        });

        this.input.on('drag', (pointer, obj, dragX, dragY) =>
        {
            obj.setPosition(dragX, dragY);
        });

        this.input.on('dragend', (pointer, obj) =>
        {
            obj.body.moves = true;
        });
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
            debug: true,
            gravity: { y: 200 }
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);
window.addEventListener('mouseup', () => console.info('mouse up on window'));

// ========== [bugs] 6327 aseprite ==========
class Demo extends Phaser.Scene {
	constructor() {
		super({})
	}

	preload() {
		this.load.aseprite("player", "assets/tests/player.png", "assets/tests/player.json")
		this.load.image("player-sheet", "assets/tests/player.png")
	}

	create() {
		// Animated sprite from Aseprite
		this.anims.createFromAseprite("player")
		const player = new Phaser.GameObjects.Container(this)
		const sprite = this.add.sprite(20, 20, "player")
		player.add(sprite)
		this.add.existing(player)
		sprite.play({ key: "PLAYER_IDLE_D", repeat: -1 })

		// Basic sprite for comparison
		const spritesheet = new Phaser.GameObjects.Sprite(this, 80, 10, "player-sheet").setOrigin(0, 0)
		this.add.existing(spritesheet)
	}

	update() {}
}

const zoom = 3

var config = {
	type: Phaser.AUTO,
	parent: "game",
	backgroundColor: "#000000",
	width: 960 / zoom,
	height: 540 / zoom,
	pixelArt: true,
	scale: {
		parent: "phaser-example",
		zoom: zoom,
	},
	scene: Demo,
}

new Phaser.Game(config)


// ========== [bugs] 6362 spine atlas ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super({
            pack: {
                files: [
                    { type: 'scenePlugin', key: 'SpinePlugin', url: 'plugins/3.8.95/SpinePluginDebug.js', sceneKey: 'spine' }
                ]
            }
        });
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('logo', 'assets/sprites/phaser2.png');

        this.load.setPath('assets/spine/3.8/demos/');

        this.load.spine('set1', 'demos.json', [ 'atlas1.atlas' ], true);
    }

    create ()
    {
        this.add.image(32, 32, 'logo').setOrigin(0);

        this.input.once('pointerdown', () => {

            this.make.spine({
                x: 600,
                y: 600,
                key: 'set1.spineboy'
            }, true);

        });

        window.setTimeout(() => {

            this.make.spine({
                x: 400,
                y: 600,
                key: 'set1.spineboy'
            }, false);

        }, 1000);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6367 text ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        this.add.text(10, 10, 'Hello World');
        this.add.text(10, 100, 'Hello World');
        this.add.text(10, 200, 'Hello World');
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

let game = new Phaser.Game(config);


// ========== [bugs] 6371 particles global space ==========
class ParticlesSquare extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('flare', 'assets/particles/white-flare.png');
    }

    create ()
    {
        let particles = this.add.particles(300, 300, "flare", {
            lifespan: 1500,
            alpha: { start: 0, end: 1 },
            scale: 0.2,
            quantity: 20,
            emitting: false,
        })

        // emit zone position is in local emitter space (as expected)
        let emitZone = new Phaser.Geom.Circle(0, 0, 300)
        particles.addEmitZone({
            source: emitZone,
            type: "random",
            quantity: -1,
        })

        // deathZone position is in global space
        let deathZone = new Phaser.Geom.Circle(0, 0, 200)
        // you need to manually calculate the offset to put it in the right place
        // let deathZone = new Phaser.Geom.Circle(particles.x, particles.y, 100)
        particles.addDeathZone({
            source: deathZone,
            type: "onEnter",
        })

        particles.start(1500)

    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: ParticlesSquare
};

const game = new Phaser.Game(config);


// ========== [bugs] 6380 spine ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super({
            pack: {
                files: [
                    { type: 'scenePlugin', key: 'SpinePlugin', url: 'plugins/3.8.95/SpinePluginDebug.js', sceneKey: 'spine' }
                ]
            }
        });
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('logo', 'assets/sprites/phaser.png');

        this.load.setPath('assets/spine/3.8/demos/');

        this.load.spine('set1', 'demos.json', [ 'atlas1.atlas' ], true);
    }

    create ()
    {
        let boy1 = this.add.spine(120, 400, 'set1.spineboy', 'idle', true).setScale(0.5);
        boy1.drawDebug = true;

        let boy2 = this.add.spine(400, 400, 'set1.spineboy', 'idle', true).setScale(0.5);

        let image1 = this.add.image(200, 450, 'logo').setOrigin(0);

        let container = this.add.container();

        container.add([ boy1, boy2, image1 ]);

        boy2.visible = false;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6407 post fx mask ==========
class Demo extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/neotokyo-ai.jpg');
        this.load.image('logo', 'assets/sprites/phaser2.png');
        this.load.image('card', 'assets/pics/slug.png');
    }

    create ()
    {
        const m1 = this.make.graphics();
        m1.fillCircle(200, 300, 200);
        m1.fillCircle(600, 300, 200);
        const mask1 = m1.createGeometryMask();

        const a = this.add.image(400, 300, 'pic');
        const b = this.add.image(600, 300, 'logo');
        const c = this.add.image(200, 300, 'card');

        a.setMask(mask1);

        // const area1 = this.textures.addDynamicTexture('area1', 128, 128);
        // area1.fill(0x00ff00);
        // area1.drawFrame('card');
        // this.add.sprite(650, 100, 'area1');

        // a.preFX.addPixelate(4);
        // a.preFX.addBarrel(4);
        // a.postFX.addBarrel(4.0);
        // b.preFX.addBarrel(0.5);
        // b.postFX.addBarrel(0.5);
        // b.postFX.addPixelate(4);
        // c.postFX.addBarrel(0.5);
        // c.preFX.addBarrel(0.5);

        //  pre + pre + cam post = works
        //  post + pre + cam post = pre invisible
        //  pre + post + cam post = cam post fails
        //  post + pre + post + cam post = everything fails after first post (but cam post works)

        const m = this.make.graphics();
        // m.fillRectShape(new Phaser.Geom.Rectangle(50, 150, 700, 300));
        m.fillCircle(400, 300, 300);
        const mask = m.createGeometryMask();

        //  depth buffer true + camera mask and camera postFX = normal sprites work, postfx ones invisible
        //  depth buffer false + camera mask and camera postFX = mask ignored, fx works
        //  depth buffer false + sprite mask and sprite postFX = works
        //  depth buffer false + camera mask and sprite postFX = works
        //  depth buffer false + sprite mask and camera postFX = mask ignored, fx works
        //  depth buffer true + sprite mask and camera postFX = all works
        //  depth buffer true + sprite mask and sprite postFX = sprite invisible
        //  depth buffer true + camera mask and sprite postFX = sprite invisible
        //  depth buffer true + sprite postFX, camera empty = sprite works

        // mask.invertAlpha = true;

        this.cameras.main.setMask(mask);
        // this.cameras.main.postFX.addPixelate(4);
        // this.cameras.main.postFX.addGradient();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    scene: Demo
};

const game = new Phaser.Game(config);


// ========== [bugs] 6411 rt resize ==========
class Demo extends Phaser.Scene {
    constructor() {
        super({
            key: 'examples'
        })
    }

    preload() {
        this.load.image('mushroom', 'assets/sprites/mushroom2.png');
    }

    create() {
        var rt = this.add.renderTexture(400, 300, 64, 64);
        rt
            .resize(128, 128)
            .drawFrame('mushroom', undefined, 0, 0)
            .drawFrame('mushroom', undefined, 0, 64)
            .drawFrame('mushroom', undefined, 64, 0)
            .drawFrame('mushroom', undefined, 64, 64)
    }
}

var config = {
    type: Phaser.AUTO,
    scale: {
        parent: 'phaser-example',
        width: 800,
        height: 600,
    },
    scene: Demo
};

var game = new Phaser.Game(config);


// ========== [bugs] 6425 particles ==========
class ParticlesSquare extends Phaser.Scene
{
    preload()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image("smokeTest", "assets/particles/smoke0.png");
    }

    create()
    {
        const mainCam = this.cameras.main;
        const width = 1600;
        const height = 1200;

        mainCam.setBackgroundColor("#FFFFFF");
        mainCam.setZoom(0.50);
        mainCam.centerOn(width/2,height/2)

        for (let x = 0; x < width; x +=100)
        {
            for (let y = 0; y < height; y += 200)
            {
                this.add.particles(0, 0, "smokeTest", {
                    x,
                    y,
                    lifespan: { min: 3000, max: 5000 },
                    speed: { min: 5, max: 25 },
                    angle: { min: 270 - 10, max: 270 + 10 },
                    timeScale: 0.35,
                    gravityX: -2,
                    gravityY: -5,
                    scale: {
                        start: 0.33,
                        end: 1.2,
                        ease: Phaser.Math.Easing.Cubic.In
                    },
                    rotate: { min: 0, max: 360 },
                    alpha: { start: 0.6, end: 0 },
                    quantity: 1,
                    tint: [0x000000, 0x141414, 0x292929, 0x2e2e2e],
                    frequency: 25,
                    // blendMode: Phaser.BlendModes.NORMAL,
                    // particleBringToTop: true,
                });

            }
        }

    }
}
const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: ParticlesSquare
};

const game = new Phaser.Game(config);


// ========== [bugs] 6434 aseprite ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.path = 'assets/bugs/';

        this.load.aseprite('Head', 'MainChrHead.png', 'MainChrHead.json');
        this.load.aseprite('Body', 'MainChr.png', 'MainChr.json');
    }

    create ()
    {
        this.add.sprite(100, 100, 'Head', '0').setScale(4);
        this.add.sprite(300, 100, 'Body', '0').setScale(4);

        // console.log(this.cache.json.get('Head'));
        // console.log(this.cache.json.get('Body'));

        const BodyTags = this.anims.createFromAseprite("Body");
        const HeadTags = this.anims.createFromAseprite("Head");

        // console.log(BodyTags[0].frames[0], HeadTags[0].frames[0]);
        // console.log(BodyTags, HeadTags);

        // const tags = this.anims.createFromAseprite('paladin');
        // console.log(tags);

        // const step = this.anims.createFromAseprite('paladin', 'step');
        // const delay = this.anims.createFromAseprite('paladin', 'Delay');
        // const release = this.anims.createFromAseprite('paladin', 'release');

        // console.log(step);
        // console.log(delay);
        // console.log(release);

        // const sprite = this.add.sprite(500, 300).play({ key: 'step', repeat: -1 }).setScale(6);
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


// ========== [bugs] 6440 clear fx ==========
class Demo extends Phaser.Scene {
    constructor() {
        super({
            key: 'examples'
        })
    }

    preload() {
    }

    create() {
        var gameObject0 = CreateGameObject(this, 200, 300)

        var gameObject1 = CreateGameObject(this, 400, 300)
        gameObject1.preFX.addPixelate(10);
        gameObject1.preFX.clear();

        var gameObject2 = CreateGameObject(this, 600, 300)
        gameObject2.postFX.addPixelate(10);
        gameObject2.postFX.clear();

    }
}

var CreateGameObject = function (scene, x, y) {
    return scene.add.text(x, y, 'Phaser3\nPhaser3\nPhaser3\nPhaser3', {
        fontSize: 25,
    })
}

var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: [Demo]
};

var game = new Phaser.Game(config);


// ========== [bugs] 6503 resize fx ==========
class GameScene extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bomb', 'assets/sprites/bombcolor.png');
    }

    create ()
    {
        const bomb1 = this.add.image(200, 200, 'bomb');
        const bomb2 = this.add.image(500, 200, 'bomb');
        const bomb3 = this.add.image(800, 200, 'bomb');

        bomb1.preFX.addGlow(0x0000ff);

        bomb3.postFX.addGlow(0x00ff00);
    }
}

new Phaser.Game({
    type: Phaser.AUTO,
    scale: {
        mode: Phaser.Scale.RESIZE,
        parent: 'phaser-example',
        width: '100%',
        height: '100%'
    },
    scene: GameScene,
    parent: 'phaser-example'
});


// ========== [bugs] 6515 particle multi ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.path = 'assets/atlas/';
        this.load.multiatlas('megaset', 'tp3-multi-atlas.json');
    }

    create ()
    {
        // Good - This frame from the 1st atlas would be displayed correctly
        this.add.image(40, 60, 'megaset', 'diamond')
        // Good - This frame from the 2nd atlas would be displayed correctly
        this.add.image(80, 60, 'megaset', 'gem')

        // Good - These particles of a frame from the 1st atlas would be displayed correctly
        this.add.particles(40, 200, 'megaset', { frame: 'diamond' });
        // Bad - These particles of a frame from the 2nd atlas would be displayed incorrectly
        this.add.particles(80, 200, 'megaset', { frame: 'gem' });
    }
}

new Phaser.Game({
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    scene: Example,
    parent: 'phaser-example'
});


// ========== [bugs] 6527 mask resize 2 ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('mask', 'assets/tests/masks/chrome-mask.png');
        this.load.image('pic', 'assets/pics/brilliance-jim-sachs.png');
    }

    create ()
    {
        const rt = this.make.sprite({
            x: 400,
            y: 300,
            key: 'mask',
            add: false
        });

        const mask = rt.createBitmapMask();

        const pic = this.add.image(400, 300, 'pic');

        pic.setMask(mask);

        console.log(mask);

        window['renderer'] = this.renderer;
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: '100%',
    height: '100%',
    scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6527 mask resize ==========

class Demo extends Phaser.Scene {
    constructor() {
        super({
            key: 'examples'
        })
    }

    preload() {
    }

    create() {
        var layer = this.add.layer();
        for (var i = 0; i < 8; i++) {
            var gameObject = this.add.rectangle(0, 0, 1, 1, 0x888888)
                .setStrokeStyle(2, 0xFFFFFF)
                .setOrigin(0)
            layer.add(gameObject);
        }
        this.myLayer = layer;

        CreateCanvasTexture(this, 'mask');
        var maskImage = this.add.image(0, 0, 'mask').setOrigin(0);
        layer.setMask(maskImage.createBitmapMask());
    }

    update(time, delta) {
        ResizeGameObjects(this.myLayer.getAll());
    }
}

var CreateCanvasTexture = function (scene, key) {
    var texture = scene.textures.createCanvas('mask', 2048, 2048);
    var canvas = texture.getCanvas();
    var context = texture.getContext();
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.rect(0, 0, canvas.width, canvas.height);
    context.fillStyle = 'rgba(255,0,0,0.2)';
    context.fill();
    texture.refresh();
}

var ResizeGameObjects = function (gameObjects) {
    var scene = gameObjects[0].scene;
    var { width, height } = scene.scale.displaySize;
    if ((scene.savedWidth === width) && (scene.savedHeight === height)) {
        return;
    }
    scene.savedWidth = width;
    scene.savedHeight = height;

    var cellWidth = width / gameObjects.length;
    gameObjects.forEach(function (gameObject, i) {
        gameObject.setSize(cellWidth - 2, cellWidth - 2)
        gameObject.setPosition(i * cellWidth, 0);
    })
}

var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    scene: [Demo]
};

var game = new Phaser.Game(config);


// ========== [bugs] 6586 plane rendering size ==========
class ParticlesSquare extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('knight', 'assets/animations/knight.png', 'assets/animations/knight.json');
    }

    create ()
    {
        this.anims.create({
            key: 'idle',
            frames: this.anims.generateFrameNames('knight', { prefix: 'idle/frame', start: 0, end: 5, zeroPad: 4 }),
            frameRate: 8,
            repeat: -1
        });

        this.anims.create({
            key: 'attack',
            frames: this.anims.generateFrameNames('knight', { prefix: 'attack_A/frame', start: 0, end: 13, zeroPad: 4 }),
            frameRate: 8,
            repeat: -1
        });

        var sprite = this.add.sprite(300, 300, 'knight', 'idle/frame0000')
        var plane = this.add.plane(500, 300, 'knight', 'idle/frame0000', 79, 63)

        this.debug = this.add.graphics();
        plane.setDebug(this.debug);

        this.input.on('pointerdown', function ()
        {
            sprite.play('attack');
            plane.play('attack');
        })
    }

    update ()
    {
        this.debug.clear();
        this.debug.lineStyle(1, 0x00ff00, 0.5);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: ParticlesSquare
};

const game = new Phaser.Game(config);


// ========== [bugs] 6604 line width ==========
class Example extends Phaser.Scene
{

    create ()
    {
        const line = this.add.line(400, 300, 0, 0, 256, 0, 0xff0000);

        line.setLineWidth(32, 64);
    }

}

const config = {
    type: Phaser.CANVAS,
    // type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6614 atlas prefix ==========
class Example extends Phaser.Scene {
    FilePackObject = {
        test1: {
            prefix: "superCoolPrefix-",
            files: [
                {
                    type: "image",
                    key: "taikodrummaster",
                    url: "assets/pics/taikodrummaster.jpg",
                },
                {
                    type: "multiatlas",
                    key: "megaset",
                    url: "assets/atlas/tp3-multi-atlas.json",
                    path: "assets/atlas",
                },
            ],
        },
    };

    preload() {
        // this.load.setPrefix("superCoolPrefix-");
        // this.load.image("taikodrummaster", 'assets/pics/taikodrummaster.jpg');
        // this.load.multiatlas("megaset", 'assets/atlas/tp3-multi-atlas.json', 'assets/atlas');
        // this.load.atlas("megaset", 'assets/atlas/megaset-0.png', 'assets/atlas/megaset-0.json');
        this.load.pack("pack1", this.FilePackObject);
    }

    create() {
        console.log(this.textures.list);

        this.add.image(400, 300, "superCoolPrefix-taikodrummaster");

        this.add.image(0, 0, "superCoolPrefix-megaset", "contra1").setOrigin(0);

        // this.add.image(0, 0, "megaset", "contra1").setOrigin(0);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    scene: Example,
    parent: "phaser-example",
};

const game = new Phaser.Game(config);


// ========== [bugs] 6615 rt fill ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const rt = this.add.renderTexture(0, 0, 200, 200).setOrigin(0);

        rt.fill(0x00ff00, 1, 0, 0, 200, 200);

        rt.fill(0xff0000, 1, 0, 0, 50, 50);

        this.add.rectangle(0, 200, 200, 200, 0xffff00).setOrigin(0);

        // rt.drawFrame('mushroom',undefined, 0, 0, 1, 0xff0000)
    }

}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6616 rt stamp ==========
class Game extends Phaser.Scene {
    constructor() {
        super({
            key: 'Game'
        })
    }

    // preload() {
    //     this.load.image('mushroom', 'assets/sprites/mushroom.png');
    // }

    create() {

        var rt = this.add.renderTexture(400, 300, 200, 200);

        rt.stamp('__WHITE', undefined, 0, 0, {scale: 10});
    }
}

var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scale: {
        // mode: Phaser.Scale.FIT,
        // autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    backgroundColor: '#0a0067',
    scene: Game,

};

var game = new Phaser.Game(config);


// ========== [bugs] 6631 bitmapfont kerning ==========
class Example extends Phaser.Scene
{

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('title', 'https://raw.githubusercontent.com/monteiz/phaser-3-example/main/title.png', 'https://raw.githubusercontent.com/monteiz/phaser-3-example/main/title.fnt');
        this.load.bitmapFont('shortStack', 'assets/fonts/bitmap/shortStack.png', 'assets/fonts/bitmap/shortStack.fnt');

        this.fonts = ['iceicebaby', 'atari-smooth', 'azo-fire', 'carrier_command', 'vermin', 'chiller', 'clarendon', 'desyrel-pink', 'gem', 'gothic', 'hyperdrive', 'topaz-fill']

        for (let i = 0; i < this.fonts.length; i++)
        {
            this.load.bitmapFont(this.fonts[i], 'assets/fonts/bitmap/' + this.fonts[i] + '.png', 'assets/fonts/bitmap/' + this.fonts[i] + '.xml');
        }
    }
    
    create ()
    {
        const fontSize = 40;
        this.add.dynamicBitmapText(10, 10, 'title', 'YOU CAN WAIT!').setFontSize(fontSize);
        this.add.dynamicBitmapText(10, 10 + fontSize, 'shortStack', 'YOU CAN WIN!').setFontSize(fontSize);

        for (let i = 0; i < this.fonts.length; i++)
        {
            this.add.dynamicBitmapText(10, 50 + ((i+1) * fontSize), this.fonts[i], 'YOU CAN WAIT!').setFontSize(fontSize);
        }
    }

}

const config = {
    // type: Phaser.CANVAS,
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6671 get tiles within shape ==========
class Example extends Phaser.Scene
{
    controls;

    preload ()
    {
        this.load.image('tiles', 'assets/tilemaps/iso/iso-64x64-outline.png');
        this.load.image('tiles2', 'assets/tilemaps/iso/iso-64x64-building.png');
        this.load.tilemapTiledJSON('map', 'assets/tilemaps/iso/isorpg.json');
    }

    create ()
    {
        this.overlappingTiles = [];
        this.map = this.add.tilemap('map');

        const tileset1 = this.map.addTilesetImage('iso-64x64-outside', 'tiles');
        const tileset2 = this.map.addTilesetImage('iso-64x64-building', 'tiles2');

        this.layer1 = this.map.createLayer('Tile Layer 1', [ tileset1, tileset2 ]);

        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 } });

        this.radius = 64;
        this.circle = new Phaser.Geom.Circle(400, 300, this.radius);
        this.rectangle = new Phaser.Geom.Rectangle(0, 0, this.radius * 2, this.radius * 2);
        const cursors = this.input.keyboard.createCursorKeys();

        // this.layer1.setScale(2, 2);
        // this.cameras.main.setZoom(2);

        const controlConfig = {
            camera: this.cameras.main,
            left: cursors.left,
            right: cursors.right,
            up: cursors.up,
            down: cursors.down,
            acceleration: 0.04,
            drag: 0.0005,
            maxSpeed: 0.7
        };

        this.controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);
        this.input.on('pointermove', this.updateCircle, this);

        this.text = this.add.text(16, 16, '', {
            font: '16px Arial',
            backgroundColor: '#000000',
            fill: '#ffffff'
        });
        this.text.setScrollFactor(0);
        console.log(this.text);
    }

    updateCircle ()
    {
        const point = this.input.activePointer.positionToCamera(this.cameras.main);

        this.overlappingTiles.forEach((tile) => { tile.tint = 0xffffff; });
        this.overlappingTiles = [];

        this.circle.setPosition(point.x, point.y);
        this.rectangle.setPosition(point.x - this.radius, point.y - this.radius);
        this.graphics.clear();
        this.graphics.strokeCircleShape(this.circle);
        this.graphics.strokeRectShape(this.rectangle);

        var tiles = this.layer1.getTilesWithinShape(this.circle);
        // var tiles = this.layer1.getTilesWithinShape(this.rectangle);
        tiles.forEach(tile =>
        {
            this.overlappingTiles.push(tile);
        });

        this.overlappingTiles.forEach((tile) => { tile.tint = 0xff0000; });
    }

    update (time, delta)
    {
        this.controls.update(delta);

        const worldPoint = this.input.activePointer.positionToCamera(this.cameras.main);

        const message = [ `Mouse Position: ${worldPoint.x}, ${worldPoint.y}` ];

        const tile = this.map.getTileAtWorldXY(worldPoint.x, worldPoint.y);
        if (tile)
        {
            message.push(`Tile Center Position: ${tile.getCenterX()}, ${tile.getCenterY()}`);
            message.push(`Tile Bounds: ${tile.getLeft()}, ${tile.getTop()} -> ${tile.getRight()}, ${tile.getBottom()}`);
        }

        this.text.setText(message);

        // this.updateCircle(worldPoint);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6674 resize ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        // 1198 = ok horizontal
        // 865 = bad vertical

        // 1209 - bad horizontal
        // 867  - bad vertical

        // 1210 = good horizontal
        // 870 = good vertical

        /*
            872 = good vertical
            902 = good vertical
            1028



            903 = bad vertical!
            947 = bad vertical!
            1031 = bad vertical

            1213 = bad horizontal
            1220 - good horizontal
            1026 good h
            1041 bad h


        */




        // this.scale.displaySize.setSnap(1, 1);

        this.load.image('tiles', 'assets/tilemaps/tiles/catastrophi_tiles_16.png');
        this.load.tilemapCSV('map', 'assets/tilemaps/csv/catastrophi_level2.csv');
    }

    create ()
    {
        const map = this.make.tilemap({ key: 'map', tileWidth: 16, tileHeight: 16 });
        const tileset = map.addTilesetImage('tiles');
        const layer = map.createLayer(0, tileset, 0, 0);

        // this.cameras.main.roundPixels = true;
        // Visual test to make sure tiles don't bleed while scrolling at certain speeds
    }

    update (time, delta)
    {
        this.cameras.main.scrollX = (200 + Math.cos(time / 1000) * 200);
        this.cameras.main.scrollY = (100 + Math.sin(time / 1000) * 500);
    }
}

const config = {
    type: Phaser.WEBGL,
    scale: { mode: Phaser.Scale.RESIZE, autoRound: false }, // <--- Just add this to reproduce
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    pixelArt: true, // <--- These do not improve bleeding
    roundPixels: true, // <--- These do not improve bleeding
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6677 bloom ==========
class GameScene extends Phaser.Scene {

	preload() {
  	this.load.image('bomb', 'assets/sprites/bombcolor.png');
  }

  create() {
    const bomb = this.add.image(200, 200, 'bomb')
    bomb.postFX.addBloom(0xffffff, 2, 2, 2, 2);


    this.input.on('wheel', (pointer, gameobjects, dx, dy, dz) => {
      this.scale.resize(this.scale.gameSize.width + dy, this.scale.gameSize.height + dy);
    });
  }
}

new Phaser.Game({
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  scene: [GameScene],
  parent: 'phaser-example'
});


// ========== [bugs] 6681 fx frame ==========
class Demo extends Phaser.Scene {

    preload() {

        this.load.image('mushroom', 'https://raw.githubusercontent.com/rexrainbow/phaser3-rex-notes/master/assets/images/mushroom.png');
        this.load.image('classroom', 'https://raw.githubusercontent.com/rexrainbow/phaser3-rex-notes/master/assets/images/backgrounds/classroom.png');
    }

    create() {

        this.add.image(400, 300, 'classroom')

        var gameObject = this.add.image(400, 200, 'mushroom')

        this.gameObject = gameObject;
    }

    update() {

      if (this.effect) {
        this.gameObject.postFX.remove(this.effect);
        this.effect = undefined;
      } else {
        this.effect = this.gameObject.postFX.addShadow(10, -10, 0.006, 1, 0xff0000, 10)
      }
    }
}

var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scale: {
        // mode: Phaser.Scale.FIT,
        // autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    scene: Demo
};

var game = new Phaser.Game(config);


// ========== [bugs] 6682 dyn can ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const t = this.textures.addDynamicTexture('area1', 128, 128).fill(0x00ff00);

        console.log(t);

        this.add.image(100, 100, 'area1').setOrigin(0);
    }
}

const config = {
    width: 800,
    height: 600,
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6691 trim tile ==========
class Example extends Phaser.Scene {
    preload() {
        this.load.path = 'assets/atlas/trimsheet/';
        this.load.atlas('testanims', 'trimsheet.png', 'trimsheet.json');
    }

    create() {
        const t1 = this.textures.addSpriteSheetFromAtlas('boom1', {
            atlas: 'testanims',
            frame: 'explosion-notrim',
            frameWidth: 64,
            frameHeight: 64,
            endFrame: 23
        });

        for (let i = 0; i < 10; i++) this.add.image(32 + 65 * i, 200, 'boom1', i);

        const map = this.make.tilemap({ data: [[0, 1, 2, 3, 4], [5, 6, 7, 8, 9]], tileWidth: 64, tileHeight: 64 });

        const tiles = map.addTilesetImage('boom1');

        const layer = map.createLayer(0, tiles, 0, 0);

        console.log(tiles);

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


// ========== [bugs] 6702 audio loop ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.audio('theme', [
            'assets/audio/kyobi/wavs/nextLevel.wav'
        ]);
    }

    create ()
    {
        this.add.text(32, 32, 'Click to start music', { fill: '#ffffff' });

        this.sound.pauseOnBlur = false;

        this.input.once('pointerdown', () => {

            const music = this.sound.add('theme');

            music.play({ loop: true });

            this.add.text(32, 64, '5 seconds until loop', { fill: '#ffffff' });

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


// ========== [bugs] 6716 setCrop ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload () 
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('map', 'assets/tests/camera/earthbound-scarab.png');
        this.load.image('map2', 'assets/tests/camera/earthbound-scarab.png');
        this.load.image('ship', 'assets/sprites/shmup-ship2.png');
    }

    create () 
    {
        // Set world bounds
        this.matter.world.setBounds(0, 0, 800, 600);

        this.background = this.add.image(0, 0, "map2").setOrigin(0,0);

        //  Add a minimap
        this.minimap = this.add.image(20, 20, "map").setOrigin(0,0);
        this.minimap.frame.setCutSize(64, 64);

        //  Add a player ship and camera follow
        this.player = this.matter.add.sprite(512, 512, 'ship')
            .setFixedRotation()
            .setFrictionAir(0.05)
            .setMass(30);
            
        this.cursors = this.input.keyboard.createCursorKeys();
    }

    update () 
    {
        if (this.cursors.left.isDown)
        {
            this.player.thrustBack(0.1);
            this.player.flipX = true;
        }
        else if (this.cursors.right.isDown)
        {
            this.player.thrust(0.1);
            this.player.flipX = false;
        }
        if (this.cursors.up.isDown)
        {
            this.player.thrustLeft(0.1);
        }
        else if (this.cursors.down.isDown)
        {
            this.player.thrustRight(0.1);
        }

        this.minimap.frame.setCutPosition(this.player.x, this.player.y);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    pixelArt: true,
    physics: {
        default: 'matter',
        matter: {
            gravity: {
                x: 0,
                y: 0
            },
            enableSleeping: true
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6717 bitmap text maxWidth ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.fonts = [ 'iceicebaby', 'atari-smooth', 'azo-fire', 'carrier_command', 'vermin', 'chiller', 'clarendon', 'desyrel-pink', 'gem', 'gothic', 'hyperdrive', 'topaz-fill' ]

        for (let i = 0; i < this.fonts.length; i++)
        {
            this.load.bitmapFont(this.fonts[ i ], 'assets/fonts/bitmap/' + this.fonts[ i ] + '.png', 'assets/fonts/bitmap/' + this.fonts[ i ] + '.xml');
        }
    }

    create ()
    {
        this.add.text(10, 10, 'Enter your name:', { font: '32px Courier', fill: '#ffffff' });

        const currentText = [];
        const textEntry = this.add.bitmapText(10, 50, 'gem')
            .setFontSize(20)
            .setMaxWidth(200);

        this.input.keyboard.on('keydown', event =>
        {
            if (event.keyCode === 8 && textEntry.text.length > 0)
            {
                textEntry.text = textEntry.text.substr(0, textEntry.text.length - 1);
            }
            else if (event.keyCode === 32 || (event.keyCode >= 48 && event.keyCode <= 90))
            {
                textEntry.text += event.key;
                // textEntry.setText([...currentText, event.code].join("") );
            }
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


// ========== [bugs] 6724 layer ==========
class Example2 extends Phaser.Scene
{
    constructor ()
    {
        super('example2');
    }

    create ()
    {
        this.add.text(10, 10, 'Layer 2', { font: '16px Courier', fill: '#00ff00' });

        this.input.once('pointerdown', () => {

            this.scene.start('example1');

        });
    }
}

class Example extends Phaser.Scene
{
    constructor ()
    {
        super('example1');
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('spaceman', 'assets/sprites/exocet_spaceman.png');
    }

    create ()
    {
        this.add.text(10, 10, 'Scene 1', { font: '16px Courier', fill: '#00ff00' });

        this.add.sprite(400, 300, 'spaceman');

        const bob = this.add.container();

        bob.add(this.add.sprite(500, 400, 'spaceman'));
        bob.add(this.add.sprite(550, 500, 'spaceman'));

        const spaceman = this.add.sprite(150, 300, 'spaceman');

        const layer = this.add.layer();

        layer.add([ spaceman ]);

        this.input.once('pointerdown', () => {

            this.scene.start('example2');

        });

        console.log(this.children);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    parent: 'phaser-example',
    scene: [ Example, Example2 ]
};

const game = new Phaser.Game(config);


// ========== [bugs] 6754 disabled button pollRate ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('eye', 'assets/pics/lance-overdose-loader-eye.png');
    }

    create ()
    {
        const sprite = this.add.sprite(400, 300, 'eye').setInteractive({ cursor: 'pointer' });

        sprite.on('pointerdown', function (pointer)
        {
            this.input.disable(sprite);
            this.input.manager.resetCursor(sprite.input);
            sprite.clearTint();
        }, this);

        sprite.on('pointerover', function (pointer)
        {
            this.setTint(0xff0000);
        });

        sprite.on('pointerout', function (pointer)
        {
            this.clearTint();
        });

        sprite.on('pointerup', function (pointer)
        {
            this.clearTint();
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6764 group collisions ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('blockA', 'assets/sprites/blockA.png');
        this.load.image('blockB', 'assets/sprites/blockB.png');
        this.load.image('blockC', 'assets/sprites/blockC.png');
    }

    create ()
    {
        const blockA = this.add.sprite(200, 300, 'blockA');
        const blockB = this.add.sprite(400, 300, 'blockB');
        const blockC = this.add.sprite(600, 300, 'blockC');

        const group1 = this.physics.add.group();
        const group2 = this.physics.add.group();

        group1.add(blockA);
        group2.add(blockB);
        group2.add(blockC);

        // Uncomment the lines below to enable the collisions
        // const everything = 2147483647;
        // group1.collisionMask = everything;
        // group2.collisionMask = everything;

        const category1 = this.physics.nextCategory();
        const category2 = this.physics.nextCategory();

        blockA.body.setCollisionCategory(category1);
        blockA.body.addCollidesWith(category2);

        blockB.body.setCollisionCategory(category2);
        blockB.body.addCollidesWith(category1);

        blockC.body.setCollisionCategory(category2);
        blockC.body.addCollidesWith(category1);

        function decimalToBinary (decimal)
        {
            return decimal.toString(2);
        }

        console.log(group1.collisionMask, group2.collisionMask);
        console.log(blockA.body.collisionMask, blockA.body.collisionCategory, decimalToBinary(blockA.body.collisionMask), decimalToBinary(blockB.body.collisionCategory), (blockA.body.collisionMask & blockB.body.collisionCategory) !== 0);
        console.log(blockB.body.collisionMask, blockB.body.collisionCategory, decimalToBinary(blockB.body.collisionMask), decimalToBinary(blockA.body.collisionCategory), (blockB.body.collisionMask & blockA.body.collisionCategory) !== 0);
        console.log(blockC.body.collisionMask, blockC.body.collisionCategory, decimalToBinary(blockC.body.collisionMask), decimalToBinary(blockA.body.collisionCategory), (blockC.body.collisionMask & blockA.body.collisionCategory) !== 0);

        this.physics.add.collider(group1, group2);

        this.input.once('pointerdown', () =>
        {
            blockA.body.setVelocityX(200);
        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    background: '#2d2d2d',
    // pixelArt: true,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: true
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6769 mask resize ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('ayu', 'assets/pics/ayu.png');
    }

    create ()
    {
        this.scale.resize(800, 600);

        const sprite = this.add.sprite(400, 300, 'ayu');

        const rt = this.make.renderTexture({x: 0, y: 0, width: 800, height: 600, add: false}).setOrigin(0.0);

        const mask = new Phaser.Display.Masks.BitmapMask(this, rt);

        console.log(this.renderer);

        rt.fill(0x000000, 1);

        this.input.on('pointerdown', pointer => {
            sprite.setMask(mask);
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 200,
    height: 150,
    backgroundColor: '#0a440a',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 6773 onActive Tweens fire twice ==========
class Example extends Phaser.Scene
{
	constructor()
	{
		super();
	}

	preload ()
	{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
		this.load.atlas('assets', 'assets/atlas/tweenparts.png', 'assets/atlas/tweenparts.json');
	}

	create ()
	{
		const onActive = function (tween, targets)
		{
			console.count(`onActive ${targets[ 0 ].name}`);
		};

		this.tweens.chain({
			loop: 1,
			onActive: function () { console.log('🔗 onActive Chain 🔗') },
			onLoop: function () { console.log('🔗 onLoop Chain 🔗') },
			tweens: [
				{ targets: { name: 'A', value: 0 }, value: 1, onActive },
				{ targets: { name: 'B', value: 0 }, value: 1, onActive },
				{ targets: { name: 'C', value: 0 }, value: 1, onActive },
			]
		});
	}
}

const config = {
	type: Phaser.AUTO,
	width: 800,
	height: 600,
	backgroundColor: '#2d2d2d',
	parent: 'phaser-example',
	scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6788 line text ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.add.line(100, 100, 100, 100, 400, 300, 0x00ff00);
        
        this.add.text(100, 100, 'Hello World', { fontFamily: 'Arial', fontSize: 32, color: '#00ff00' });

        this.add.line(400, 300, 100, 100, -200, 150, 0x00ff00);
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


// ========== [bugs] 6790 createfromobjects position ==========
class Example extends Phaser.Scene
{
    controls;

    preload ()
    {
        this.load.image('tiles', 'assets/tilemaps/iso/iso-64x64-outside.png');
        this.load.tilemapTiledJSON('map', 'assets/tilemaps/iso/iso6790.json');
    }

    create ()
    {
        // setup tilemap
        const map = this.add.tilemap('map');
        const tileset = map.addTilesetImage('tileset', 'tiles');
        map.createLayer('Calque 1', tileset);

        this.cameras.main.setZoom(1);
        this.cameras.main.centerOn(200, 100);
        
        const tileLayer = map.layers[0];

        /** Suggested Calculation **/
        // if (map.orientation === 3) {
        let realWidth = 0, realHeight = 0;
        if (tileLayer.staggerAxis === 'y') {
            const triangleHeight = (tileLayer.tileHeight - tileLayer.hexSideLength) / 2;
            realWidth = tileLayer.tileWidth * ( tileLayer.width + 0.5);                
            realHeight = tileLayer.height * (tileLayer.hexSideLength + triangleHeight) + triangleHeight;
        } else {
            const triangleWidth = (tileLayer.tileWidth - tileLayer.hexSideLength) / 2;
            realWidth =  tileLayer.width * (tileLayer.hexSideLength + triangleWidth) + triangleWidth;
            realHeight = tileLayer.tileHeight * ( tileLayer.height + 0.5);
        }
        // }


        // add debug text
        const text = this.add.text(10, 10, [     
            `Orientation: ${tileLayer.orientation}`,
            `Stagger Axis: ${tileLayer.staggerAxis}`,
            `Stagger Index: ${tileLayer.staggerIndex}`,
            '',
            `Width: ${map.width}`,
            `TileWidth: ${map.tileWidth}`,
            `Width in pixels (Red): ${map.widthInPixels}`,
            `Correct Width (Green): ${realWidth}`,
            '',
            `Height: ${map.height}`,
            `TileHeight: ${map.tileHeight}`,
            `Height in pixels (Red): ${map.heightInPixels}`,
            `Correct Height (Green): ${realHeight}`,
        ]);
        text.setShadow(2, 2, '#000000', 1);
        

        // draw rectangle of the wrong size using widthInPixels & heightInPixels
        this.add.rectangle(0, 0, map.widthInPixels, map.heightInPixels, 0xff0000, 0.2).setOrigin(0,0);
        
        // draw rectangle of the correct size
        this.add.rectangle(0, 0, realWidth, realHeight, 0x00ff00, 0.2).setOrigin(0,0);

    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#1d1d1d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6792 direct control platforms ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('dude', 'src/games/firstgame/assets/dude.png', { frameWidth: 32, frameHeight: 48 });
        this.load.atlas('tiles', 'assets/sets/platformer.png', 'assets/sets/platformer.json');
        this.load.image('bg', 'assets/sets/background.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const water = this.physics.add.staticGroup();

        for (let i = 0; i < 6; i++)
        {
            water.create(i * 128, 552, 'tiles', '17');
        }

        const ground = this.physics.add.staticGroup();

        ground.create(64, 536, 'tiles', '6');
        ground.create(64, 536-128, 'tiles', '6');
        ground.create(64, 536-256, 'tiles', '6');
        ground.create(64, 536-384, 'tiles', '3');
        ground.create(736, 536, 'tiles', '1');

        this.add.image(740, 440, 'tiles', 'sign2');

        const platform1 = this.physics.add.image(600, 128, 'tiles', 'platform1').setScale(0.5).setDirectControl().setImmovable();
        const platform2 = this.physics.add.image(700, 270, 'tiles', 'platform1').setScale(0.5).setDirectControl().setImmovable();
        const platform3 = this.physics.add.image(200, 400, 'tiles', 'platform1').setScale(0.5).setDirectControl().setImmovable();

        this.physics.world.setBounds(0, -400, 800, 1000);

        this.player = this.physics.add.sprite(64, 64, 'dude').setBounce(0.2).setCollideWorldBounds(true);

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

        this.tweens.add({
            targets: platform1,
            x: 200,
            duration: 4000,
            yoyo: true,
            repeat: -1
        });

        this.tweens.add({
            targets: platform2,
            x: 250,
            duration: 3000,
            yoyo: true,
            repeat: -1
        });

        this.tweens.add({
            targets: platform3,
            x: 550,
            y: 450,
            duration: 2500,
            yoyo: true,
            repeat: -1
        });

        this.cursors = this.input.keyboard.createCursorKeys();

        this.physics.add.collider(this.player, ground);
        this.physics.add.collider(this.player, [ platform1, platform2, platform3 ]);
        this.physics.add.collider(this.player, water, () => this.player.setPosition(64, 64));
    }

    update ()
    {
        if (this.cursors.left.isDown)
        {
            this.player.setVelocityX(-160);

            this.player.anims.play('left', true);
        }
        else if (this.cursors.right.isDown)
        {
            this.player.setVelocityX(160);

            this.player.anims.play('right', true);
        }
        else
        {
            this.player.setVelocityX(0);

            this.player.anims.play('turn');
        }

        if (this.cursors.up.isDown && this.player.body.touching.down)
        {
            this.player.setVelocityY(-330);
        }
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 500 },
            // debug: true
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6794 blur resize ==========
class GameScene extends Phaser.Scene {

	preload() {
  }
  
  create() {
 		const poly = new Phaser.Geom.Polygon();
    poly.setTo([ new Phaser.Math.Vector2(200, 100), new Phaser.Math.Vector2(350, 100), new Phaser.Math.Vector2(375, 200), new Phaser.Math.Vector2(150, 200) ]);
    const graphics = this.add.graphics();
    graphics.postFX.addBlur();
		const blackOverlay = this.add.graphics();
    blackOverlay.fillStyle(0x000000, 1);
    blackOverlay.fillRect(0,0, 1000,1000);
      

    graphics.lineStyle(5, 0xFFFFFF);
    graphics.fillStyle(0xFFFFFF);
    graphics.fillPoints(poly.points, true);
       
    let mask = new Phaser.Display.Masks.BitmapMask(this, graphics);
    mask.invertAlpha = true;
    blackOverlay.setMask(mask);
  }
}

new Phaser.Game({
  type: Phaser.WEBGL,
  width: 800,
  height: 600,
  scene: [GameScene],
  parent: 'phaser-example',
  scale: {
    mode: Phaser.Scale.RESIZE,
  },
});

// ========== [bugs] 6796 context lost handler ==========
class Example extends Phaser.Scene {
    preload() {
        this.load.image('eye', 'assets/pics/lance-overdose-loader-eye.png');
    }

    create() {
        const gl = this.game.context;
        const renderer = this.game.renderer;

        var contextLost = function (event) 
        {
            console.log('custom context lost event here');
        };

        renderer.setContextHandlers(contextLost)

        const sprite = this.add.sprite(400, 300, 'eye').setInteractive();

        sprite.on('pointerdown', function (pointer) {
            gl.getExtension("WEBGL_lose_context").loseContext();
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 6796 context restored handler ==========
class Example extends Phaser.Scene {
    preload() {
        this.load.image('eye', 'assets/pics/lance-overdose-loader-eye.png');
    }

    create() {
        const gl = this.game.context;
        const renderer = this.game.renderer;

        var contextRestored = function (event) 
        {
            console.log('custom context restored event here');
        };

        renderer.setContextHandlers(undefined, contextRestored)

        const sprite = this.add.sprite(400, 300, 'eye').setInteractive();

        sprite.on('pointerdown', function (pointer) {
            gl.getExtension("WEBGL_lose_context").restoreContext();
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 6806 dynamic texture ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('banner', 'assets/atlas/banners.png', 'assets/atlas/banners.json');
        this.load.image('bubble', 'assets/particles/bubble.png');
        this.load.image('birdie', 'assets/pics/birdy.png');
    }

    create ()
    {
        const graphics = this.add.graphics();
        graphics.lineStyle(1, 0xff0000);

        const scale = 0.2;
        const birdie1 = this.add.sprite(0, 0, 'birdie')
            .setScale(scale)
            .setOrigin(0, 0);

        const glowController = birdie1.preFX.addGlow(0xffff00, 4, 0, false, 0.1, 32);
        // const blurController = birdie1.preFX.addBlur();
        // const barrelController = birdie1.preFX.addBarrel(2);
        // const bloomController = birdie1.preFX.addBloom(0xffffff, 1, 1, 2, 1.2);
        // const cmController = birdie1.preFX.addColorMatrix().night();
        // const displacementController = birdie1.preFX.addDisplacement('distort', -0.03, -0.03);
        // const gradientController = birdie1.preFX.addGradient(0x0000ff, 0x00ff00, 0);
        // const pixelateController = birdie1.preFX.addPixelate(5);
        // const shadowController = birdie1.preFX.addShadow(0, 0, 0.006, 2, 0x999999, 10);
        // const vignetteController = birdie1.preFX.addVignette(0.5, 0.5, 0.3, 0.5);
        // const shineController = birdie1.postFX.addShine(1, .2, 5);
        // console.log(glowController);
        
        const texture1 = this.textures.addDynamicTexture("birdie_glow1", 800, 600); //500, 334
        texture1.draw(birdie1, 0, 0);

        const texture2 = this.textures.addDynamicTexture("birdie_glow2", birdie1.width * scale, birdie1.height * scale);
        texture2.stamp('birdie_glow1', null, 400, 300);

        const clone1 = this.add.sprite(100, 100, "birdie_glow1").setOrigin(0);
        const bounds1 = clone1.getBounds();
        graphics.strokeRectShape(bounds1);

        const clone2 = this.add.sprite(400, 300, "birdie_glow2")
        const bounds2 = clone2.getBounds();
        graphics.strokeRectShape(bounds2);

        birdie1.destroy();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    background: '#2d2d2d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6807 bitmapText setMaxWidth ==========
class Example extends Phaser.Scene
{
    preload() {
        this.load.bitmapFont('gothic', 'https://labs.phaser.io/assets/fonts/bitmap/gothic.png', 'https://labs.phaser.io/assets/fonts/bitmap/gothic.xml');
    }

    create() {
        this.graphics = this.add.graphics({ x: 0, y: 0, fillStyle: { color: 0xff00ff, alpha: 1 } });
        // Text
        this.text = this.add.text(100, 100, 'Hello Phaser', { fontFamily: 'Arial Black', fontSize: 32 });
        this.text.style.setWordWrapWidth(30);

        // Bitmap Text 
        const bitmapText = this.add.bitmapText(100, 400, 'gothic', 'Hello Phaser', 32);
        bitmapText.setMaxWidth(30);
        this.bounds2 = bitmapText.getTextBounds(true);
    }

    update ()
    {
        this.graphics.clear();

        this.graphics.lineStyle(1, 0xff0000, 1);
        this.graphics.strokeRectShape(this.text.getBounds());

        this.graphics.fillRect(this.bounds2.global.x, this.bounds2.global.y, this.bounds2.global.width, this.bounds2.global.height);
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


// ========== [bugs] 6812 timeline ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('timeline', 'assets/atlas/timeline.png', 'assets/atlas/timeline.json');
        this.load.image('bg', 'assets/skies/spookysky.jpg');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.thread = this.add.graphics();

        this.spider = this.add.sprite(400, 100, 'timeline', 'spider');

        const timeline = this.add.timeline([
            {
                at: 2000,
                tween: {
                    targets: this.spider,
                    y: 400,
                    ease: 'bounce.out',
                    duration: 5000,
                    onComplete: () => {
                        console.log("Tween completed");
                    }
                }
            },
            {
                at: 4000,
                tween: {
                    targets: this.spider,
                    x: 200,
                    angle: 30,
                    ease: 'sine.out',
                    duration: 1000,
                    yoyo: true,
                    repeat: -1,
                    repeatDelay: 2000
                }
            },
            {
                at: 6000,
                tween: {
                    targets: this.spider,
                    x: 600,
                    angle: -30,
                    ease: 'sine.out',
                    duration: 1000,
                    yoyo: true,
                    repeat: -1,
                    repeatDelay: 2000
                }
            }
        ]);

        timeline.play();

        this.time.delayedCall(3000, () => {
            timeline.destroy();
            console.log("Timeline destroyed");
        })
    }

    update ()
    {
        this.thread.clear();
        this.thread.lineStyle(1, 0xffffff, 0.7);
        this.thread.lineBetween(400, 0, this.spider.x, this.spider.y);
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

// ========== [bugs] 6814 mesh ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('ayu', 'assets/pics/ayu.png');
    }

    create ()
    {
        var cnt = 10;

        for(var i = 0; i < cnt; i++) {
            for(var j = 0; j < cnt; j++) {        
                const mesh = this.add.mesh(50 + i * 100, 50 + j  * 100, 'ayu');
                Phaser.Geom.Mesh.GenerateGridVerts({
                    mesh,
                    widthSegments: 10
                });
                mesh.hideCCW = false;
                mesh.panZ(20);
            }
        }
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1000,
    height: 800,
    backgroundColor: '#0a440a',
    parent: 'phaser-example',
    scene: Example,
    batchSize: 512,
};

let game = new Phaser.Game(config);

// ========== [bugs] 6816 glow post fx ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bomb', 'assets/sprites/bombcolor.png');
    }

    create ()
    {
        const bomb1 = this.add.sprite(200, 300, 'bomb');
        bomb1.setInteractive({ useHandCursor: true });

        bomb1.on('pointerover', () =>
        {
            bomb1.postFX.addGlow(0xffffff, 32);
        });
        bomb1.on('pointerout', () =>
        {
            bomb1.postFX.clear();
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6820 disableInteractive ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('eye', 'assets/pics/lance-overdose-loader-eye.png');
    }

    create ()
    {
        this.input.topOnly = false;
        
        for (var i = 0; i < 2; i++)
        {
            const sprite = this.add.sprite(400, 300, 'eye')
                .setInteractive({ draggable: true })
                .on('dragend', function ()
                {
                    console.log('sprite', sprite.id);
                    this.disableInteractive();
                });
            sprite.id = i;
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 6822 mesh null currentbatch ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('https://labs.phaser.io/assets/obj/racing/');
        this.load.obj('roadStart', 'roadStartPositions.obj', 'roadStartPositions.mtl');
    }

    create ()
    {
        this.add.rectangle(50, 50, 50, 50, 0xff0000, 0.25).setPipeline('Light2D');

        const track = this.add.mesh(400, 300);

        track.setPipeline('Light2D');

        const rot90 = Phaser.Math.DegToRad(90);
        const rot180 = Phaser.Math.DegToRad(180);

        track.addVerticesFromObj('roadStart', 1, 0, 0, 0, rot90, rot180);

        track.setRotation(Math.random());
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#0a440a',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);

// ========== [bugs] 6823 spacing ==========
class Example extends Phaser.Scene
{
    controls;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.tilemapTiledJSON('map', 'assets/tilemaps/maps/desert.json');
        // this.load.spritesheet('Desert', 'assets/tilemaps/tiles/tmw_desert_spacing.png', {frameWidth:32, frameHeight:32, spacing:1 , margin: 1});
        this.load.image('Desert', 'assets/tilemaps/tiles/tmw_desert_spacing.png');
        this.load.image('drawtiles-spaced', 'assets/tilemaps/tiles/drawtiles-spaced.png');
    }

    create ()
    {
        // 1 - Tilesets loaded from Tiled will having the spacing properties already set

        const map = this.make.tilemap({ key: 'map' });
        // console.log('addTilesetImage desert');
        // const tiles = map.addTilesetImage('Desert');
        const tiles = map.addTilesetImage('Desert', null, 32, 32, 1, 1);
        // console.log('create layer');
        // const layer = map.createLayer(0, 'Desert', 0, 0);
        const layer = map.createLayer(0, tiles, 0, 0);
        layer.setScrollFactor(0.5);
        layer.setAlpha(0.75);


        // 2 - Tilesets loaded outside of a Tiled JSON file will need the spacing properties set (if
        // your tileset has a margin or padding)

        const level = [
            [ 2, 2, 2, 2 ],
            [ 2, 2, 2, 2 ],
            [ 2, 2, 2, 2 ],
            [ 2, 2, 2, 2 ]
        ];
        const map2 = this.make.tilemap({ tileWidth: 32, tileHeight: 32, data: level });

        // addTilesetImage Parameters:
        //  tilesetName, key, tileWidth, tileHeight, tileMargin, tileSpacing
        const tiles2 = map2.addTilesetImage('drawtiles-spaced', null, 32, 32, 1, 2);

        const layer2 = map2.createLayer(0, tiles2, 200, 200);
        layer2.setScale(2);


        const cursors = this.input.keyboard.createCursorKeys();
        const controlConfig = {
            camera: this.cameras.main,
            left: cursors.left,
            right: cursors.right,
            up: cursors.up,
            down: cursors.down,
            speed: 0.5
        };
        this.controls = new Phaser.Cameras.Controls.FixedKeyControl(controlConfig);
    }

    update (time, delta)
    {
        this.controls.update(delta);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 6829 iOS audio bug ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.audio('theme', [
            'assets/audio/oedipus_wizball_highscore.ogg',
            'assets/audio/oedipus_wizball_highscore.mp3'
        ]);

        this.load.image('wizball', 'assets/sprites/wizball.png');
    }

    create ()
    {
        this.add.image(400, 300, 'wizball').setScale(4);

        const music = this.sound.add('theme');

        console.log(music);
        console.log('play?', music.play());

        this.sound.pauseOnBlur = true;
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


// ========== [bugs] 6831 Normal Map Rotation ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        for (let i = 0; i < 8; i++)
        {
            this.load.image('skull' + i, [ 'assets/tests/lights/skull.png', 'assets/tests/lights/skull-n.png' ]);
        }
    }

    create ()
    {
        this.centreX = 400;
        this.centreY = 300;
        this.centreRotation = 0;

        this.skulls = [];
        this.turretMountPoints = {
            1: { x: -100, y: -200 },
            2: { x: 100, y: -200 },
            3: { x: -100, y: -100 },
            4: { x: 100, y: -100 },
            5: { x: -100, y: 50 },
            6: { x: 100, y: 50 },
            7: { x: -100, y: 0 },
            8: { x: 100, y: 0 },
        };

        for (let i = 0; i < 8; i++)
        {
            // const randomX = Phaser.Math.Between(1, 9) * 0.1;
            // const randomY = Phaser.Math.Between(2, 8) * 0.1;
            // const randomAngle = Phaser.Math.Between(0, 180);
            const texture = 'skull' + i;
            const skull = this.add.sprite(this.centreX, this.centreY, 'skull0')
                .setPipeline('Light2D');

            // console.log(skull.getPipelineName());
            this.skulls.push(skull);
        }

        // var lightManager = this.sys.lights;

        this.lights.enable();
        this.lights.setAmbientColor(0x808080);

        // const spotlight = this.lights.addLight(400, 300, 280).setIntensity(3);
        const spotlight = this.lights.addLight(500, -500, 10000, "0xffffff", 3);

        // this.input.on('pointermove', pointer =>
        // {

        //     spotlight.x = pointer.x;
        //     spotlight.y = pointer.y;

        // });
    }

    update ()
    {
        if (this.skulls.length === 0) return;

        for (let index = 0; index < this.skulls.length; index++)
        {
            const offset = this.turretMountPoints[ index + 1 ];
            const skull = this.skulls[ index ];

            const rotatedX =
                this.centreX +
                offset.x * Math.cos(this.centreRotation) -
                offset.y * Math.sin(this.centreRotation);
            const rotatedY =
                this.centreY +
                offset.x * Math.sin(this.centreRotation) +
                offset.y * Math.cos(this.centreRotation);


            const pointer = this.input.mousePointer;
            const dx = pointer.worldX - skull.x;
            const dy = pointer.worldY - skull.y;

            const angle = Math.atan2(dy, dx); // ANGLE IN RADS

            // Finally we set the rotation of the turret to point at mouse
            skull.setPosition(rotatedX, rotatedY);
            skull.setRotation(angle + Math.PI / 2);
        }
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


// ========== [bugs] 6833 different input behavior ==========
class Example extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('char', 'assets/pics/nayuki.png');
    }

    create ()
    {
        const sprite = this.add.sprite(400, 300, 'char');

        sprite.setInteractive();

        this.input.on(Phaser.Input.Events.POINTER_DOWN, () => {
            console.log('SCENE POINTER_DOWN');
        });

        this.input.on(Phaser.Input.Events.POINTER_UP, () => {
            console.log('SCENE POINTER_UP');
        });

        sprite.on(Phaser.Input.Events.POINTER_DOWN, () => {
            console.log('>>>> SPRITE POINTER_DOWN');
        });

        sprite.on(Phaser.Input.Events.POINTER_UP, () => {
            console.log('>>>> SPRITE POINTER_UP');
            sprite.input.enabled = false;
            console.log(sprite.input.enabled);
            this.time.delayedCall(1000, () => {
                sprite.input.enabled = true;
                console.log("------------------------")
            });
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6836 postFX Wipe ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pyramid', 'assets/sprites/pyramid.png');
        this.load.image('bg', 'assets/skies/space4.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.pyramid = this.add.image(400, 300, 'pyramid');
        this.fx = this.pyramid.postFX.addWipe(0.1, 1, 1);

        this.fadeOutPyramid();
    }

    fadeInPyramid()
    {
        this.fx.progress = 0;
        this.fx.reveal = true;
        
        this.tweens.add({
            targets: this.fx,
            progress: 1,
            duration: 2000,
            callbackScope: this,
            onComplete: () => {
                this.fadeOutPyramid();
            }
        });
    }

    fadeOutPyramid()
    {
        this.fx.progress = 0;
        this.fx.reveal = false;

        this.tweens.add({
            targets: this.fx,
            progress: 1,
            duration: 2000,
            callbackScope: this,
            onComplete: () => {
                this.fadeInPyramid();
            }
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#0a0067',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [bugs] 6837 scaleManager ios ==========
class Example extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    }

    create ()
    {
        var print = this.add.text(0, 0, '');

        this.scale.on('orientationchange', function (orientation)
        {
            var s = [ orientation ];
            if (orientation === Phaser.Scale.PORTRAIT)
            {
                s.push('PORTRAIT PRIMARY')
            }
            else if (orientation === Phaser.Scale.PORTRAIT_SECONDARY)
            {
                s.push('PORTRAIT SECONDARY')
            }
            else if (orientation === Phaser.Scale.LANDSCAPE)
            {
                s.push('LANDSCAPE PRIMARY')
            }
            else if (orientation === Phaser.Scale.LANDSCAPE_SECONDARY)
            {
                s.push('LANDSCAPE SECONDARY')
            } else
            {
                s.push('??')
            }

            print.text = s.join('\n')
        });

        print.text = this.scale.orientation;
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6844 timeline destroy errors ==========
class Example extends Phaser.Scene
{
    timelines = []
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('timeline', 'https://labs.phaser.io/assets/atlas/timeline.png', 'https://labs.phaser.io/assets/atlas/timeline.json');
    }

    create ()
    {
        const timeline = this.createTimeline();
        timeline.play()
        setTimeout(() => {if (timeline.isPlaying()) timeline.destroy()},100)
        setTimeout(() => {if (timeline.isPlaying()) timeline.destroy()},2300) // this causes the error

    }

    createTimeline(){
        
        return this.add.timeline([
            {
                at: 1000,
                tween: {
                    targets: this.add.sprite(400, 700, 'timeline', 'tombstone'),
                    y: 400,
                    duration: 1000,
                    ease: 'Power2'
                }
            }
        ]);

    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#020286',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 6850 drag multiple cameras ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.r = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('apple', 'assets/sprites/apple.png');
        this.load.glsl('bundle', 'assets/shaders/bundle.glsl.js');
    }

    create ()
    {
        const texture = this.textures.addDynamicTexture('shaderTexture', 512, 512);

        this.apples = [];

        for (let i = 0; i < 64; i++)
        {
            const x = Phaser.Math.Between(25, 487);
            const y = Phaser.Math.Between(25, 487);

            this.apples.push({ x, y });
        }

        this.texture = texture;

        this.add.shader('Tunnel', 400, 300, 800, 600, [ 'shaderTexture' ]);
    }

    update ()
    {
        this.texture.fill(0x000066);

        this.apples.forEach(apple => {

            this.texture.stamp('apple', null, apple.x, apple.y, { rotation: this.r });

        });

        this.texture.clear(0, 0, 100, 100);
        this.r += 0.1;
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


// ========== [bugs] 6853 clear rectangle 2 ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.r = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('apple', 'assets/sprites/apple.png');
        this.load.glsl('bundle', 'assets/shaders/bundle.glsl.js');
    }

    create ()
    {
        const texture = this.textures.addDynamicTexture('shaderTexture', 512, 512);

        this.apples = [];

        for (let i = 0; i < 64; i++)
        {
            const x = Phaser.Math.Between(25, 487);
            const y = Phaser.Math.Between(25, 487);

            this.apples.push({ x, y });
        }

        this.texture = texture;

        this.add.shader('Tunnel', 400, 300, 800, 600, [ 'shaderTexture' ]);
    }

    update ()
    {
        this.texture.fill(0x000066);

        this.apples.forEach(apple => {

            this.texture.stamp('apple', null, apple.x, apple.y, { rotation: this.r });

        });

        this.texture.clear(0, 0, 100, 100);
        this.r += 0.1;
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


// ========== [bugs] 6853 clear rectangle ==========
class Example extends Phaser.Scene
{
    bitmaptext;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('banner', 'assets/atlas/banners.png', 'assets/atlas/banners.json');
    }

    create ()
    {
        const GetRandom = Phaser.Utils.Array.GetRandom;

        //  Create our Dynamic Texture which is 512x512 in size
        const banner = this.textures.addDynamicTexture('playerBanner', 512, 512);

        //  Draw a flag to our texture
        banner.stamp('banner', 'flag_02_green', 256, 256);

        //  Now add the finished banner texture to a Sprite
        this.add.sprite(400, 300, 'playerBanner');

        banner.clear(100, 100, 100, 100);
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


// ========== [bugs] 6854 postFxPipeline type ==========
class TestPostFX extends Phaser.Renderer.WebGL.Pipelines.PostFXPipeline {
}

class Example extends Phaser.Scene
{
    create()
    {
        console.log('create');
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example,
    pipeline: TestPostFX
};

const game = new Phaser.Game(config);


// ========== [bugs] 6856 spine prefx memory leak ==========
class Example extends Phaser.Scene
{
    constructor()
    {
        super({
            pack: {
                files: [
                    {
                        type: 'scenePlugin',
                        key: 'SpinePlugin',
                        url: 'plugins/3.8.95/SpinePluginDebug.js',
                        sceneKey: 'spine'
                    }
                ]
            }
        });
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/spine/3.8/owl/');
        this.load.spine('owl', 'owl-pro.json', 'owl-pro.atlas', true);
    }

    create ()
    {
        this.add.spine(400, 500, 'owl', 'idle', true).setScale(0.7);
        this.counter = this.add.text(10, 10, "", { fontSize: 32 })
            .setOrigin(0)
            .setInteractive()
            .on('pointerdown', () =>
            {
                this.counter.preFX.addColorMatrix()
            });
    }

    update ()
    {
        this.counter.setText(
            "glAttribLocationWrappers:" + this.renderer.glAttribLocationWrappers.length
        );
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


// ========== [bugs] 6857 tilesprite dimensions ==========
class Example extends Phaser.Scene
{
    iter = 0;
    image1;
    image0;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('image0', 'assets/pics/ra-einstein.png');
        this.load.image('image1', 'assets/sprites/mushroom2.png');
    }

    create ()
    {
        this.image0 = this.add.tileSprite(400, 300, 500, 500, 'image0');

        // this.image0.setAngle(25);
        // this.image0.setScale(0.5);

        this.image1 = this.add.tileSprite(400, 300, 0, 384, 'image1');
    }

    update ()
    {
        // this.image0.tilePositionX = Math.cos(this.iter) * 400;
        // this.image0.tilePositionY = Math.sin(this.iter) * 400;
        // this.image1.tilePositionX = Math.cos(-this.iter) * 400;
        // this.image1.tilePositionY = Math.sin(-this.iter) * 400;
        // this.iter += 0.01;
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


// ========== [bugs] 6860 bitmaptext line wrap ==========
const text = `
the end is never | the end is never | the end is never A 
the end is never | the end is never | the end is never B
the end is never | the end is never | the end is never C
the end is never | the end is never | the end is never D`

const text2 = `first line overlaps with itself 
 second line ends with a space
third line not wrapped as it should be`

const text3 = `first line overlaps with itself
second line ends with a space \n sssssssssssssssssssssssssssssssssssssssssssssssss
third line not wrapped as it should be`;

class Example extends Phaser.Scene {
    preload() {
        this.load.bitmapFont('shortStack', 'assets/fonts/bitmap/shortStack.png', 'assets/fonts/bitmap/shortStack.xml');
        this.load.bitmapFont("atari", "assets/fonts/bitmap/atari-smooth.png", "assets/fonts/bitmap/atari-smooth.xml");
    }

    create() {
        this.add.bitmapText(0, 300, 'shortStack', text, 16).setMaxWidth(400);
        this.add.bitmapText(50, 50, 'atari', text3, 20).setMaxWidth(300);

        const rect = this.add.rectangle(50, 50, 300, 200).setOrigin(0);
        rect.setStrokeStyle(2, 0x1a65ac);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example,
};

const game = new Phaser.Game(config);


// ========== [bugs] 6862 iOS autocenter inconsistent ==========
var gameContainerSizeDebug;

class MainScene extends Phaser.Scene {

    constructor() {
        super({ key: "MainScene" });
    }

    create() {
        
        gameContainerSizeDebug = this.add.graphics({ 
            lineStyle: { width: 1, color: 0xffffff, alpha: 1 }, 
            fillStyle: { color: 0xff0000, alpha: 0 } 
        }).strokeRect(0, 0, 144, 256).strokeCircle(144 / 2, 256 / 2, 42).beginPath().moveTo(0, 0).lineTo(144, 256).strokePath().beginPath().moveTo(144, 0).lineTo(0, 256).strokePath().beginPath().moveTo(-1024, 256/2).lineTo(1024,256/2).strokePath().beginPath().moveTo(144/2, -1024).lineTo(144/2,1024).strokePath();

    }
}

const config = {
    type: Phaser.AUTO,
    width: 144,
    height: 256,
    backgroundColor: '#333',
    pixelArt: true,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        zoom: 1,
    },
    scene: [ MainScene ]
};

const game = new Phaser.Game(config)

// http://bs-local.com:8080/mobile.html?src=src\bugs\6862%20iOS%20autocenter%20inconsistent.js
// https://phaser.io/sandbox/A3KSEgq7

// ========== [bugs] 6871 arcade body size ==========
class Example extends Phaser.Scene
{
    element;
    player;
    cursors;

    preload ()
    {
        this.load.image('block', 'assets/sprites/crate32.png');
        this.load.html('body', 'assets/html/arcade-body.html');
    }

    create ()
    {
        // var data = this.cache.html.get('body');
        const domElement = this.add.dom(400, 0).createFromCache('body')
            .setOrigin(0);
        this.physics.add.existing(domElement, false);

        this.cursors = this.input.keyboard.createCursorKeys();
        this.element = this.add.dom(300, 200, 'div', 'font-size: 96px', '💩')
            .setOrigin(0);

        this.physics.add.existing(this.element, false);

        this.element.body.setCollideWorldBounds(true);

        const element = this.add.dom(100, 100, 'div', 'font-size: 96px; background-color: #FFFFFF', '💩').setOrigin(0);

        this.physics.add.existing(element, false);

        element.body.setCollideWorldBounds(true)
        // .setSize(element.width, element.height);
        // console.log(element.displayWidth, element.displayHeight);

        const box = this.physics.add.image(100, 100, 'block');
    }

    update ()
    {
        return;
        this.element.body.setVelocity(0);

        if (this.cursors.left.isDown)
        {
            this.element.body.setVelocityX(-300);
        }
        else if (this.cursors.right.isDown)
        {
            this.element.body.setVelocityX(300);
        }

        if (this.cursors.up.isDown)
        {
            this.element.body.setVelocityY(-300);
        }
        else if (this.cursors.down.isDown)
        {
            this.element.body.setVelocityY(300);
        }
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    backgroundColor: '#0072bc',
    scale: {
        mode: Phaser.Scale.ScaleModes.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    width: 600,
    height: 450,
    dom: {
        createContainer: true
    },
    physics: {
        default: 'arcade',
        arcade: {
            debug: true
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 6874 rp ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        // this.load.image('bg', 'assets/pics/checker.png');
        this.load.image('bg', 'assets/skies/spookysky.jpg');
    }

    create ()
    {
        // this.add.image(0, 0, 'bg').setOrigin(0, 0).setDisplaySize(256, 256);

        // this.add.image(1, 1, 'bg').setOrigin(0, 0).setDisplaySize(256, 256);

        // this.add.image(140, 140, 'bg').setDisplaySize(257, 257);
        // this.add.image(140+257, 140, 'bg').setDisplaySize(257, 257);
        // this.add.image(140+257+257, 140, 'bg').setDisplaySize(257, 257);
        //   this.add.image(201, 300, 'bg').setDisplaySize(101, 101);

        //  49 x 249 (3.80)
        //  50 x 249 (dev)

        const p1 = this.add.image(100, 100, 'bg').setDisplaySize(101, 101);

        this.add.image(251.32, 103, 'bg').setDisplaySize(101, 101);

        this.add.image(401, 123, 'bg').setOrigin(0, 0).setDisplaySize(101, 101);


        // const p2 = this.add.image(201, 100, 'bg').setDisplaySize(101, 101);

        // console.log/(p1.x, p1.y, 'pic2', p2.x, p2.y);
        // console.log(p1.getBounds()); // x: 49.5, y: 249.5, wh: 101 (3.80 and dev)

    }
}

const config = {
    type: Phaser.WEBGL,
    backgroundColor: "00dd00",
    parent: 'phaser-example',
    scene: Example,
    roundPixels: true,
    width: 800,
    height: 600
};

const game = new Phaser.Game(config);

// ========== [bugs] 6878 zoom ==========
class Example extends Phaser.Scene {
    preload() {
        this.load.image('bg', 'assets/pics/uv-grid-diag.png');
        this.load.image('ship', 'assets/sprites/phaser-ship.png');
    }

    create() {
        this.cameras.main.setBounds(0, 0, 1024 * 4, 1024 * 4);
        for (let y = 0; y < 4; y++) {
            for (let x = 0; x < 4; x++) {
                this.add.image(1024 * x, 1024 * y, 'bg').setOrigin(0);
            }
        }
        this.player = this.add.image(1000, 1024, 'ship');
        
        this.cameras.main.startFollow(this.player, false);
        this.cameras.main.setDeadzone(5, 5);
        this.cameras.main.setZoom(5);
        this.tweens.add({
            targets: this.player,
            x: 1300,
            yoyo: true,
            duration: 300 * 200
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

// ========== [bugs] 6879 fx rp ==========
class Example extends Phaser.Scene {

    preload() {
        this.load.image('bg', 'assets/pics/debug-grid-1920x1920.png');
        this.load.image('square', 'assets/sprites/32x32-white.png');
    }

    create() {

        this.add.image(0, 0, 'bg').setOrigin(0);

        let fx = false;

        for (let x = 2; x < 8; x += 2) {
            for (let y = 2; y < 8; y += 2) {

                const s = this.add.image(32 * x, 32 * y, 'square').setOrigin(0);

                if (fx)
                {
                    const gradient = s.preFX.addGradient();
                    gradient.color1 = 0x00ff00;
                    gradient.color2 = 0x0000ff;
                }

                fx = !fx;
            }
        }

        // this.cameras.main.roundPixels = false;

        this.tweens.add({
            targets: this.cameras.main,
            scrollX: 50,
            scrollY: 50,
            duration: 5000,
            yoyo: true,
            repeat: -1,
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

// ========== [bugs] 6885 leave fullscreen ==========
class GameScene extends Phaser.Scene {

    preload() {
        this.load.spritesheet('fullscreen', 'https://labs.phaser.io/assets/ui/fullscreen.png', { frameWidth: 64, frameHeight: 64 });
    }

    create() {
        const button = this.add.image(100, 100, 'fullscreen', 0).setInteractive();
        button.on('pointerup', () => {
            if (this.scale.isFullscreen) {
                button.setFrame(0);
            } else {
                button.setFrame(1);
            }
            this.scale.toggleFullscreen();
        });

        this.scale.on(Phaser.Scale.Events.ENTER_FULLSCREEN, () => console.log('enter fullscreen'));
        this.scale.on(Phaser.Scale.Events.LEAVE_FULLSCREEN, () => console.log('leave fullscreen'));
    }

}
const game = new Phaser.Game({
    type: Phaser.AUTO,
    backgroundColor: 0xaaaaaa,
    scene: [GameScene]
});

// ========== [bugs] 6892 matter pause ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('ball', 'https://labs.phaser.io/assets/sprites/pangball.png');
    }

    create ()
    {
        this.matter.world.setBounds(0, 0, 800, 600, 32, true, true, false, true);

        for (let i = 0; i < 64; i++)
        {
            const ball = this.matter.add.image(Phaser.Math.Between(100, 700), Phaser.Math.Between(-600, 0), 'ball');
            ball.setCircle();
            ball.setFriction(0.005);
            ball.setBounce(1);
        }

let p = false;
     this.input.keyboard.on("keydown-SPACE", (event) => {

      p = !p;

      if (! p) {
        this.matter.resume();
      } else {
        this.matter.pause();
      }
    });
    this.input.keyboard.addCapture("SPACE");
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#1d1d1d',
    parent: 'phaser-example',
    physics: {
        default: 'matter',
        matter: {
            enableSleeping: true
            
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 6893 scene before plugins ==========
class TestPlugin extends Phaser.Plugins.BasePlugin
{

    constructor(pluginManager)
    {
        super(pluginManager);
    }

    wibble ()
    {
        console.log('hello');
    }

}

class Example extends Phaser.Scene
{
    constructor()
    {
        super({
            key: "example"
        });
    }

    preload ()
    {
        this.load.image('elephant', 'assets/sprites/elephant.png');
    }

    create ()
    {
        console.log('create');
        this.test.wibble();
    }
}

var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#1d1d1d',
    parent: 'phaser-example',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [ Example ],
    plugins: {
        global: [
            { key: 'TestPlugin', plugin: TestPlugin, start: false, mapping: 'test' }
        ]
    },
};

var game = new Phaser.Game(config);

// ========== [bugs] 6910 listeners increasing ==========
class Example extends Phaser.Scene
{
    constructor()
    {
        super({
            key: "example"
        });
    }

    preload ()
    {
        this.load.image('button', 'assets/sprites/button-bg.png');
    }

    create ()
    {
        this.button_click_index = 0;
        this.buttons = [];

        const button1 = this.add.image(400, 100, 'button')
            .setScale(0.5)
            .setInteractive({ draggable: true })
            .addListener('pointerdown', () => 
            {
                this.button_click_index = 0;
                console.log(this.button_click_index);
            })
            .addListener('drag',
                (_pointer, _dragX, dragY) =>
                {
                    this.drag(_pointer,
                        _dragX,
                        dragY)
                });
        this.buttons.push(button1);

        const button2 = this.add.image(400, 200, 'button')
            .setScale(0.5)
            .setInteractive({ draggable: true })
            .addListener('pointerdown', () => 
            {
                this.button_click_index = 0;
                console.log(this.button_click_index);
            })
            .addListener('drag', (
                _pointer,
                _dragX,
                dragY) =>
            {
                this.drag(_pointer,
                    _dragX,
                    dragY)
            });

        this.buttons.push(button2);
    }

    drag (_pointer, _dragX, dragY)
    {
        for (let i = 0; i < this.buttons.length; i++)
        {
            this.buttons[ i ].setY(dragY + i * 200);
        }
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#1d1d1d',
    parent: 'phaser-example',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [ Example ]
};

const game = new Phaser.Game(config);

// ========== [bugs] 6962 grid outline style ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const g1 = this.add.grid(100, 100, 128, 96, 32, 32, 0x057605);

        const g2 = this.add.grid(300, 340, 512, 256, 64, 64, 0x00b9f2, 1, 0xffffff, 1);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#1d1d1d',
    parent: 'phaser-example',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 6972 ignore destroy ==========
class Example extends Phaser.Scene
{
    offset;
    graphics;
    bob;

    preload ()
    {
        this.load.atlas('atlas', 'assets/atlas/megaset-2.png', 'assets/atlas/megaset-2.json');
    }

    create ()
    {
        this.testimage = this.add.image(400, 300, 'atlas', 'hello');
        this.testimage.ignoreDestroy = true; // comment out this line and the code works

        this.time.delayedCall(1000, ()=> this.scene.stop())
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


// ========== [bugs] 6979 undefined color value ==========
class Example extends Phaser.Scene
{
    constructor()
    {
        super({
            key: "example"
        });
    }

    create ()
    {
        let interpValue = 0.5;
        const colorA = Phaser.Display.Color.IntegerToColor(0x000000); //Black
        const colorB = Phaser.Display.Color.IntegerToColor(0xFFFFFF); //White
        const colorObject = Phaser.Display.Color.Interpolate.ColorWithColor(colorA, colorB, 1, interpValue);
        console.log(colorObject);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#1d1d1d',
    parent: 'phaser-example',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [ Example ]
};

const game = new Phaser.Game(config);

// ========== [bugs] 6980 spine scene rendering ==========
class Example extends Phaser.Scene
{
    constructor()
    {
        super({
            pack: {
                files: [
                    { type: 'scenePlugin', key: 'SpinePlugin', url: 'plugins/spine4.1/SpinePluginDebug.js', sceneKey: 'spine1' }
                ]
            },
            key: "example"
        });
    }

    preload ()
    {
        this.load.image('logo', 'assets/sprites/phaser.png');
        this.load.atlas('atlas', 'assets/atlas/megaset-2.png', 'assets/atlas/megaset-2.json');

        this.load.setPath('assets/spine/4.1/demos/');

        this.load.spine('set1', 'demos.json', [ 'atlas1.atlas', 'atlas2.atlas', 'heroes.atlas' ], true);
    }

    create ()
    {
        // this.cameras.main.setBackgroundColor(0xffffff);
        this.add.image(300,300, "atlas", "frame");
        this.testSpine = this.add.spine(400, 500, 'set1.alien').setScale(0.5);

        this.time.delayedCall(2000, () => 
        {
            // this.testSpine.destroy();
            this.scene.start("test");
        });
    }
}

class Test extends Phaser.Scene
{
    constructor()
    {
        super({
            pack: {
                files: [
                    { type: 'scenePlugin', key: 'SpinePlugin', url: 'plugins/spine4.1/SpinePluginDebug.js', sceneKey: 'spine2' }
                ]
            },
            key: "test"
        });
    }

    create ()
    {
        this.cameras.main.setBackgroundColor(0x111111);
        
        this.add.image(300,300, "atlas", "frame");
        this.testSpine2 = this.add.spine(400, 500, 'set1.spineboy', 'idle', true);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#1d1d1d',
    parent: 'phaser-example',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [ Example, Test ]
};

const game = new Phaser.Game(config);

// ========== [bugs] 6986 cursor does not change ==========
class Example extends Phaser.Scene
{
    constructor() { super('example') }

    create ()
    {
        this.scene.launch('test');
    }
}

class Test extends Phaser.Scene
{
    constructor() { super('test') }

    preload ()
    {
        this.load.image('ball', 'assets/sprites/pangball.png');
    }

    create ()
    {
        this.input.setPollOnMove();
        
        console.log('Test Scene');
        const ball = this.add.image(400, 300, 'ball');
        ball.setInteractive({ useHandCursor: true });
        ball.on('pointerdown', () =>
        {
            // this.scale.canvas.style.cursor = 'default'; // I had to manually change the cursor.
            this.scene.sleep();
            // this.scene.stop();
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#1d1d1d',
    parent: 'phaser-example',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [Example, Test]
};

const game = new Phaser.Game(config);

// ========== [bugs] 6990 tiled image collection ==========
class Example extends Phaser.Scene
{
    controls;

    preload ()
    {
        this.load.image('tiles', 'assets/tilemaps/tiles/dangerous-kiss-x2.png');
        this.load.tilemapTiledJSON('map2', 'assets/tilemaps/maps/dangerous-kiss.json');

        this.load.tilemapTiledJSON('map', 'assets/tilemaps/maps/image-collection.json');
        this.load.image('advanced_wars_tank', 'assets/sprites/advanced_wars_tank.png');
        this.load.image('alienbusters', 'assets/sprites/alienbusters.png');
        this.load.image('aqua_ball', 'assets/sprites/aqua_ball.png');
        this.load.image('arrow', 'assets/sprites/arrow.png');
        this.load.image('car90', 'assets/sprites/car90.png');
        this.load.image('car-yellow', 'assets/sprites/car-yellow.png');
        this.load.image('columns-red', 'assets/sprites/columns-red.png');
    }

    create ()
    {
        const map = this.make.tilemap({ key: 'map' });

        // The map was created with 8x8 tiles, but we want to load it with a 2x high resolution tileset
        map.setBaseTileSize(8, 8);

        const tilesetCollections = [];

        map.imageCollections.forEach((collection) =>
        {
            collection.images.forEach((img) =>
            {
                let tmpname = img.image;
                tmpname = tmpname.replace('../../sprites/', '').replace('.png', '');

                const tileset = map.addTilesetImage(img.image, tmpname);
                tilesetCollections.push(tileset);
            });
        })

        const layer = map.createLayer('MapLayer', tilesetCollections, 0, 0);

        const debugWindow = this.add.graphics();
        map.renderDebug(debugWindow);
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


// ========== [bugs] 6992 tilemap calculation ==========
    class Example extends Phaser.Scene
{
    controls;

    preload ()
    {
        this.load.image('tiles', 'assets/tilemaps/iso/tilesets/tileset.png');
        this.load.tilemapTiledJSON('map', 'assets/tilemaps/iso/hexagonal.json');
    }

    create ()
    {
        // setup tilemap
        const map = this.add.tilemap('map');
        const tileset = map.addTilesetImage('tileset', 'tiles');
        map.createLayer('Calque 1', tileset);

        this.cameras.main.setZoom(1);
        this.cameras.main.centerOn(200, 100);
        
        const tileLayer = map.layers[0];

        /** Suggested Calculation **/
        // if (map.orientation === 3) {
        let realWidth = 0, realHeight = 0;
        if (tileLayer.staggerAxis === 'y') {
            const triangleHeight = (tileLayer.tileHeight - tileLayer.hexSideLength) / 2;
            realWidth = tileLayer.tileWidth * ( tileLayer.width + 0.5);                
            realHeight = tileLayer.height * (tileLayer.hexSideLength + triangleHeight) + triangleHeight;
        } else {
            const triangleWidth = (tileLayer.tileWidth - tileLayer.hexSideLength) / 2;
            realWidth =  tileLayer.width * (tileLayer.hexSideLength + triangleWidth) + triangleWidth;
            realHeight = tileLayer.tileHeight * ( tileLayer.height + 0.5);
        }
        // }


        // add debug text
        const text = this.add.text(10, 10, [     
            `Orientation: ${tileLayer.orientation}`,
            `Stagger Axis: ${tileLayer.staggerAxis}`,
            `Stagger Index: ${tileLayer.staggerIndex}`,
            '',
            `Width: ${map.width}`,
            `TileWidth: ${map.tileWidth}`,
            `Width in pixels (Red): ${map.widthInPixels}`,
            `Correct Width (Green): ${realWidth}`,
            '',
            `Height: ${map.height}`,
            `TileHeight: ${map.tileHeight}`,
            `Height in pixels (Red): ${map.heightInPixels}`,
            `Correct Height (Green): ${realHeight}`,
        ]);
        text.setShadow(2, 2, '#000000', 1);
        

        // draw rectangle of the wrong size using widthInPixels & heightInPixels
        this.add.rectangle(0, 0, map.widthInPixels, map.heightInPixels, 0xff0000, 0.2).setOrigin(0,0);
        
        // draw rectangle of the correct size
        this.add.rectangle(0, 0, realWidth, realHeight, 0x00ff00, 0.2).setOrigin(0,0);

    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#1d1d1d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6995 prefx rectangle ==========
    class Example extends Phaser.Scene
{
    offset;
    graphics;
    bob;

    preload ()
    {
        this.load.atlas('atlas', 'assets/atlas/megaset-2.png', 'assets/atlas/megaset-2.json');
    }

    create ()
    {
        let text = this.add.text( 512, 325, 'TEST TEXT', { fontFamily: 'Arial', fontSize: 48, color: '#808080' } );
        text.preFX?.addShine();

        this.add.rectangle( 512, 640, 800, 20, 0xffffff, 0.2 );
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#1d1d1d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6996 crop wrong math ==========
class Example extends Phaser.Scene
{
    offset;
    graphics;
    bob;

    preload ()
    {
        this.load.atlas('atlas', 'assets/atlas/megaset-2.png', 'assets/atlas/megaset-2.json');
    }

    create ()
    {
        this.add.image(400, 300, 'atlas', 'hello').setAlpha(0.3);

        this.graphics = this.add.graphics();

        this.bob = this.add.image(400, 300, 'atlas', 'hello');

        const cropWidth = 200;
        const cropHeight = 100;

        this.bob.setCrop(20, 20, cropWidth, cropHeight);

        this.offset = this.bob.getTopLeft();

        this.input.on('pointermove', pointer =>
        {

            this.bob.setCrop(
                (pointer.x - this.offset.x) - cropWidth / 2,
                (pointer.y - this.offset.y) - cropHeight / 2,
                cropWidth,
                cropHeight
            );
        });
    }

    update ()
    {
        this.graphics.clear();
        this.graphics.lineStyle(1, 0x00ff00);
        this.graphics.strokeRect(this.offset.x + this.bob._crop.x, this.offset.y + this.bob._crop.y, this.bob._crop.width, this.bob._crop.height);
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


// ========== [bugs] 7001 scale matter gameobject ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('blue', 'assets/sprites/columns-blue.png');
    }

    create ()
    {
        this.matter.world.setBounds().disableGravity();

        //  By default it will create a rectangular body the size of the texture
        const rect = this.matter.add.image(200, 50, 'blue');

        //  Just make the body move around and bounce
        rect.setVelocity(3, 1);
        rect.setAngularVelocity(0.01);
        rect.setBounce(1);
        rect.setFriction(0, 0, 0);

        rect.setInteractive();

        rect.once('pointerup', () =>
        {
            rect.scale = 2;
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#1b1464',
    parent: 'phaser-example',
    physics: {
        default: 'matter',
        matter: {
            debug: true
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 7002 wordwrap ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const longString = 'This is very long text that should wrap to another line but when letter spacing is applied, the wrapping doesn\'t get adjusted.';
        const style = {
            align: 'center',
            color: '#ffffff',
            wordWrap: {
                width: 250,
                // useAdvancedWrap: true
            }
        };

        // add a rect behind the text to show where the bounds should be
        const rect = this.add.rectangle(this.scale.width / 4, this.scale.height / 4, 250, 250, 0xffffff, 0).setStrokeStyle(2, 0xff0000);
        this.text = this.add.text(rect.x, rect.y, longString, style).setOrigin(0.5);
        rect.setSize(250, this.text.height);

        // add a rect behind the text to show where the bounds should be
        const rectForLetterSpacing = this.add.rectangle(this.scale.width / 4 * 3, this.scale.height / 4, 250, 250, 0xffffff, 0).setStrokeStyle(2, 0xff0000);
        this.textWithLetterSpacing = this.add.text(rectForLetterSpacing.x, rectForLetterSpacing.y, longString, style).setOrigin(0.5)
            .setLetterSpacing(10); // note: letter spacing is missing from the style config
        rectForLetterSpacing.setSize(250, this.textWithLetterSpacing.height);

        // add a rect behind the text to show where the bounds should be
        const rectForLetterSpacingNeg = this.add.rectangle(this.scale.width / 4, this.scale.height / 4 * 3, 250, 250, 0xffffff, 0).setStrokeStyle(2, 0xff0000);
        this.textWithLetterSpacingNeg = this.add.text(rectForLetterSpacingNeg.x, rectForLetterSpacingNeg.y, longString, style).setOrigin(0.5)
            .setLetterSpacing(-2); // note: letter spacing is missing from the style config
        rectForLetterSpacingNeg.setSize(250, this.textWithLetterSpacingNeg.height);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 7003 kill tweens error ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const i = this.add.rectangle(500, 500, 100, 100, 0xff0000);

        // doing it this way doesn't cause the error
        // this.add.tween({ targets: i, duration: 1000, props: { scale: 0.5 }, onComplete: () => this.tweens.killTweensOf(i) });

        // doing it this way does cause the error
        // this.add.tween({ targets: i, duration: 1000, props: { scale: 0.5 } }).once(Phaser.Tweens.Events.TWEEN_COMPLETE, () => this.tweens.killTweensOf(i));
        this.add.tween({ targets: i, duration: 1000, props: { scale: 0.5 } }).once(Phaser.Tweens.Events.TWEEN_COMPLETE, () => this.tweens.killAll());
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 7005 array tween target ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        this.add.circle(0, 0, 100, 0xff0000);
        this.add.rectangle(this.scale.width, 0, 100, 100, 0x00ff00);
        this.add.ellipse(0, this.scale.height, 100, 100, 0x00ff00);
        this.add.star(this.scale.width, this.scale.height, 5, 25, 100, 0x00ff00);

        this.tweens.add({ targets: this.children.list, duration: 1000, props: { x: this.scale.width / 2, y: this.scale.height / 2 } })
            .on(Phaser.Tweens.Events.TWEEN_START, () => console.log('added on start listener'));

        // add another item afterwards
        const t = this.add.text(0, 0, 'Test Text', { align: 'center' }).setOrigin(0.5);
        console.log('add item');

        // move it so that it's within the original lists count
        this.children.moveTo(t, 1);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 7006 particle death zones ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const rect1 = new Phaser.Geom.Rectangle(100, 50, 100, 100);
        const rect2 = new Phaser.Geom.Rectangle(200, 350, 400, 200);
        const rect3 = new Phaser.Geom.Rectangle(550, 150, 200, 100);

        const emitter = this.add.particles(400, 100, 'flares', {
            frame: [ 'red', 'green', 'blue' ],
            speed: 300,
            gravityY: 400,
            lifespan: 4000,
            scale: 0.4,
            blendMode: 'ADD',
            deathZone: [ rect1, rect2, rect3 ]
        });

        this.input.on('pointerdown', pointer => {

            emitter.setPosition(pointer.worldX, pointer.worldY);

        });

        const graphics = this.add.graphics();

        graphics.lineStyle(1, 0x00ff00, 1);

        graphics.strokeRectShape(rect1);
        graphics.strokeRectShape(rect2);
        graphics.strokeRectShape(rect3);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 7007 tweenchain onstart ==========
class Example extends Phaser.Scene
{
    create() {
        this.objToTween = this.add.circle(this.scale.width / 2,this.scale.height / 2,50,0xff0000);
    
        const chain = this.tweens.chain({
          tweens: [
            { targets: this.objToTween, duration: 500, props: { alpha: 0 } },
            { targets: this.objToTween, duration: 500, props: { alpha: 1 } },
            { targets: this.objToTween, duration: 500, props: { alpha: 0 } },
            { targets: this.objToTween, duration: 500, props: { alpha: 1 } },
          ],
          onStart: () => console.log('chain start!')
        });
    
        chain.on(Phaser.Tweens.Events.TWEEN_START, () => console.log('added on start listener')); // I assume this should work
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


// ========== [bugs] 7008 tweens persist destroyed ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.objToTween1 = this.add.circle(this.scale.width / 4, this.scale.height / 2, 50, 0xff0000);

        const persistTweenWithoutCompleteDelay = this.add.tween({ targets: this.objToTween1, duration: 500, props: { scale: 0 }, yoyo: true, persist: true });
        persistTweenWithoutCompleteDelay.name = 'noDelay';

        persistTweenWithoutCompleteDelay.on(Phaser.Tweens.Events.TWEEN_COMPLETE, () =>
        {
            this.time.delayedCall(500, () =>
            {
                persistTweenWithoutCompleteDelay.play();
            });
        });

        this.objToTween2 = this.add.circle(this.scale.width / 4 * 3, this.scale.height / 2, 50, 0xff0000);

        const persistTweenWithCompleteDelay = this.add.tween({ targets: this.objToTween2, duration: 500, props: { scale: 0 }, yoyo: true, persist: true, completeDelay: 500 });
        persistTweenWithCompleteDelay.name = 'withDelay';

        persistTweenWithCompleteDelay.on(Phaser.Tweens.Events.TWEEN_COMPLETE, () =>
        {
            this.time.delayedCall(500, () =>
            {
                persistTweenWithCompleteDelay.play();
            });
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


// ========== [bugs] 7011 getfirst ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const array = [
            { name: 'Alice', visible: true },
            { name: 'Bob', visible: false },
            { name: 'Charlie', visible: true },
            { name: 'Dave', visible: false },
            { name: 'Eve', visible: true }
        ];
        const property = 'visible';
        const value = false;

        const getFirst = Phaser.Utils.Array.GetFirst(array, property, value, 0);
        console.log(getFirst);
        const getLast = Phaser.Utils.Array.GetFirst(array, property, value, -1);
        console.log(getLast);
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


// ========== [bugs] 7018 aseprite framerate ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.path = 'assets/animations/aseprite/';

        this.load.aseprite('paladin', 'paladin.png', 'paladin.json');
    }

    create ()
    {
        const tags = this.anims.createFromAseprite('paladin');

        const sprite = this.add.sprite(500, 300).play({
            key: 'Magnum Break',
            repeat: -1,
            frameRate: 4
        }).setScale(6);

        for (let i = 0; i < tags.length; i++)
        {
            const label = this.add.text(32, 32 + (i * 16), tags[ i ].key, { color: '#00ff00' });

            label.setInteractive();
        }

        this.input.on('gameobjectdown', (pointer, obj) =>
        {
            // const frameRate = Phaser.Math.RND.between(0,1) ? 4 : undefined;
            
            sprite.play({
                key: obj.text,
                repeat: -1,
                // frameRate: frameRate
            });

        });

        this.input.on('gameobjectover', (pointer, obj) =>
        {

            obj.setColor('#ff00ff');

        });

        this.input.on('gameobjectout', (pointer, obj) =>
        {

            obj.setColor('#00ff00');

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

// ========== [bugs] 7021 multiatlas tileset ==========
class Example extends Phaser.Scene
{

    preload ()
    {
        // this.load.setPath('assets/loader-tests/');
        // this.load.multiatlas('megaset', 'texture-packer-multi-atlas.json');

        this.load.multiatlas('megaset', 'assets/loader-tests/texture-packer-multi-atlas.json', 'assets/loader-tests/');
    }

    create ()
    {
        const atlasTexture = this.textures.get('megaset');
        const frames = atlasTexture.getFrameNames();
        const firstFrame = this.textures.getFrame('megaset', frames[20]);

        const rows = 1024;
        const cols = 768;
        const tileSize = 256;

        this.tileMap = this.make.tilemap({ tileWidth: tileSize, tileHeight: firstFrame.height, width: rows, height: cols });

        const tileset = this.tileMap.addTilesetImage('megaset');

        const layer = this.tileMap.createBlankLayer('layer1', tileset);
        layer.forEachTile(tile => {
            const randomIndex = Math.floor(Math.random() * frames.length);
            tile.index = randomIndex;
        });

        console.log(this.tileMap.tilesets);

        // for (let i = 0; i < frames.length; i++)
        // {
        //     const x = Phaser.Math.Between(0, 1024);
        //     const y = Phaser.Math.Between(0, 768);

        //     this.add.image(x, y, 'megaset', frames[ i ]);
        // }
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 7027 limit expand scale mode ==========
const width = 1080;
const height = 1920;

class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();
        // draw a red rectangle with outline only the size of the game
        graphics.lineStyle(20, 0xff0000);
        graphics.strokeRect(0, 0, width, height);
        
        // draw a blue circle at all four corners of the game
        graphics.fillStyle(0x0000ff);
        graphics.fillCircle(0, 0, 50);
        graphics.fillCircle(width, 0, 50);
        graphics.fillCircle(0, height, 50);
        graphics.fillCircle(width, height, 50);

    }
}

const config = {
    type: Phaser.AUTO,
    backgroundColor: '#2dab2d',
    scale: {
        parent: 'phaser-example',
        mode: Phaser.Scale.EXPAND,
        // mode: Phaser.Scale.FIT,
        // mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: width,
        height: height,
        max: {
            width: 4000,
            height: 100,
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 7028 drag gameobject ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('bg', 'assets/skies/gradient13.png');
        this.load.atlas('rocket', 'assets/animations/rocket.png', 'assets/animations/rocket.json');
    }

    create ()
    {
        // const r0 = this.add.rectangle(this.scale.width * .75, this.scale.height * 0.75, 100, 100, 0xff0000).setInteractive({ draggable: true })
        //     .on(Phaser.Input.Events.GAMEOBJECT_DRAG, (pointer, x, y) =>
        //     {
        //         r0.setPosition(x, y);
        //         console.log(x, y);
        //     })

        //     .on(Phaser.Input.Events.GAMEOBJECT_DRAG_END, (pointer, x, y) =>
        //     {
        //         r0.setPosition(x, y); // this does not work as expected
        //         console.log(x, y);

        //         const localX = r0.x + x;
        //         const localY = r0.y + y;
        //         console.log(r0.x, r0.y, x, y);
        //         r0.setPosition(localX, localY); // this does not work either
        //     });

        // const r1 = this.add.rectangle(this.scale.width * .75 + 150, this.scale.height * 0.75, 100, 100, 0xff0000).setInteractive({ draggable: true })
        //     .on(Phaser.Input.Events.GAMEOBJECT_DRAG, (pointer, x, y) =>
        //     {
        //         r1.setPosition(x, y);
        //         console.log(x, y);
        //     })
        //     .on(Phaser.Input.Events.GAMEOBJECT_DRAG_END, (pointer, x, y) =>
        //     {
        //         r1.setPosition(x, y); // this does not work as expected
        //         console.log(x, y);

        //         const localX = r1.x + x;
        //         const localY = r1.y + y;
        //         console.log(localX, localY);
        //         r1.setPosition(localX, localY); // this does not work either
        //     });

        const c = this.add.container(250, 250);
        const r2 = this.add.rectangle(0, 0, 100, 100, 0xff0000).setInteractive({ draggable: true })
            .on(Phaser.Input.Events.GAMEOBJECT_DRAG, (pointer, x, y) =>
            {
                r2.setPosition(x, y);
                console.log(x, y);
            })
            .on(Phaser.Input.Events.GAMEOBJECT_DRAG_END, (pointer, x, y) =>
            {
                // r2.setPosition(x, y); // this does not work as expected
                // console.log(x, y);

                const localX = r2.x + x;
                const localY = r2.y + y;
                console.log(localX, localY);
                r2.setPosition(localX, localY); // this does not work either
            });

        const r3 = this.add.rectangle(150, 0, 100, 100, 0xff0000).setInteractive({ draggable: true })
            .on(Phaser.Input.Events.GAMEOBJECT_DRAG, (pointer, x, y) =>
            {
                r3.setPosition(x, y);
                console.log(x, y);
            })
            .on(Phaser.Input.Events.GAMEOBJECT_DRAG_END, (pointer, x, y) =>
            {
                // r3.setPosition(x, y); // this does not work as expected
                // console.log(x, y);

                const localX = r3.x + x;
                const localY = r3.y + y;
                console.log(localX, localY);
                r3.setPosition(localX, localY); // this does not work either
            });

        c.add([ r2, r3 ]);
    }

    createText ()
    {
        this.text = this.add.text(16, 16, '', {
            font: '16px Arial',
            backgroundColor: '#000000',
            fill: '#ffffff'
        });
    }

    updateText (x, y)
    {
        const result = {
            x: this.rocket.x + x,
            y: this.rocket.y + y,
        }
        const message = [ `Rocket: ${this.rocket.x}, ${this.rocket.y}` ];
        message.push(`Display Origin: ${this.rocket.displayOriginX}, ${this.rocket.displayOriginY}`);
        message.push(`Mouse Position: ${this.rocket.input.localX}, ${this.rocket.input.localY}`);
        message.push(`Expected RESULT: ${result.x}, ${result.y}`);

        this.text.setText(message);
    }

    // update (time, delta)
    // {
    //     const worldPoint = this.input.activePointer.positionToCamera(this.cameras.main);

    //     const message = [ `Mouse Position: ${this.rocket.input.localX}, ${this.rocket.input.localY}` ];

    //     this.text.setText(message);

    //     // this.updateCircle(worldPoint);
    // }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 7029 webgl grid ==========
class Example extends Phaser.Scene 
{
    constructor()
    {
        super();
    }

    create ()
    {
        const grid = this.add.grid(200, 200, 200, 200, 40, 40, 0xff00ff, 0.2, 0xff0000);
        grid.lineWidth = 10; // Only works on CANVAS
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 7034 arcade physics categories ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('mine', 'assets/sprites/mine.png');
        this.load.image('arrow', 'assets/sprites/arrow.png');
    }

    create ()
    {
        this.physics.world.setBounds(0, 0, 800, 600);

        // --- 1) Define Categories (bitmask values) ---
        this.categories = {
            playerMelee: 1,  // 2^0 -> 0b0001
            playerRanged: 2,  // 2^1 -> 0b0010
            enemyMelee: 4,  // 2^2 -> 0b0100
            enemyRanged: 8   // 2^3 -> 0b1000
        };

        // --- 2) Create Four Groups ---
        this.playerMeleeGroup = this.physics.add.group();
        this.playerRangedGroup = this.physics.add.group();

        this.playerMeleeGroup.setCollisionCategory(this.categories.playerMelee);
        this.playerMeleeGroup.setCollidesWith([ this.categories.playerMelee, this.categories.playerRanged ]);
        
        this.playerRangedGroup.setCollisionCategory(this.categories.playerRanged);
        this.playerRangedGroup.setCollidesWith([ this.categories.playerMelee, this.categories.playerRanged ]);

        // --- 3) Add Some Containers, One for Each Type ---
        // Player Melee
        this.playerMelee1 = this.createUnit(
            100, 300, 0x00ff00, "playerMelee1",
            this.categories.playerMelee,
            [ this.categories.playerMelee, this.categories.playerRanged ],
            this.playerMeleeGroup
        );
        // Player Ranged
        this.playerRanged1 = this.createUnit(
            200, 300, 0x008800, "playerRanged1",
            this.categories.playerRanged,
            [ this.categories.playerMelee, this.categories.playerRanged ],
            this.playerRangedGroup
        );
        // -- Player Melee <-> Player Ranged (friendly collisions) --
        this.physics.add.collider(
            this.playerMeleeGroup,
            this.playerRangedGroup,
            this.handleFriendlyCollision,
            undefined,
            this
        );

        // --- 5) DEMO: Remove Collision After 6s ---
        this.time.addEvent({
            delay: 6000,
            callback: () =>
            {
                // e.g. Player Ranged no longer collides with player Melee
                console.log('remove ranged collision from melee');
                this.playerRanged1.body.removeCollidesWith(this.categories.playerMelee);
                // console.log('remove player Melee');
                // this.playerMelee1.body.removeCollidesWith(this.categories.playerRanged);

            },
            callbackScope: this
        });

        // --- 6) Drag Behavior (optional) ---
        // Make containers draggable
        this.input.setDraggable([
            this.playerMelee1,
            this.playerRanged1,
        ]);

        this.input.on('dragstart', (pointer, obj) =>
        {
            console.log("dragstart on", obj.name);
            // Stop velocity if you don't want it fighting the drag
            obj.body.setVelocity(0, 0);
        });

        this.input.on('drag', (pointer, obj, dragX, dragY) =>
        {
            obj.setPosition(dragX, dragY);
        });

        this.input.on('dragend', (pointer, obj) =>
        {
            console.log("dragend on", obj.name);
            // Re-enable velocity if desired
            // obj.body.setVelocityX(50);
        });

        // this.removeCollisions();
    }

    removeCollisions () 
    {
        console.log('remove player Ranged');
        this.playerRanged1.body.removeCollidesWith(this.categories.playerMelee);
        console.log('remove player Melee');
        this.playerMelee1.body.removeCollidesWith(this.categories.playerRanged);
    }

    // --- Create a container with a rectangle, apply physics, etc. ---
    createUnit (x, y, color, name, collisionCat, collidesWithCats, group, velocityX = 50)
    {
        const container = this.add.container(x, y);
        container.setName(name);
        container.setSize(50, 50);

        // Make an internal rectangle to visualize it
        const rect = this.add.rectangle(0, 0, 50, 50, color);
        container.add(rect);

        // check if `name` includes the string 'melee'
        // if so, add a mine sprite to the container
        const sprite = this.add.image(0, 0, name.includes('Melee') ? 'mine' : 'arrow');
        container.add(sprite);

        // For input + dragging
        container.setSize(50, 50);
        container.setInteractive();

        // Add Arcade Physics
        this.physics.world.enable(container);
        container.body.setCollideWorldBounds(true);
        container.body.setVelocityX(velocityX);

        // Assign categories
        container.body.setCollisionCategory(collisionCat);
        container.body.setCollidesWith(collidesWithCats);

        // Add to the correct group
        group.add(container);

        return container;
    }

    // --- Collision Callbacks ---
    handleFriendlyCollision (go1, go2)
    {
        console.log("Friendly collision between:", go1.name, "and", go2.name);
    }

    handleOpponentCollision (go1, go2)
    {
        console.log("Opponent collision between:", go1.name, "and", go2.name);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    pixelArt: true,
    physics: {
        default: "arcade",
        arcade: {
            gravity: { y: 0 },
            debug: true
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 7045 error stopping scene ==========
class Example extends Phaser.Scene 
{
    constructor()
    {
        super();
    }

    preload()
    {
        this.load.image('block', 'assets/sprites/block.png');
    }

    create() {
        this.add.text(20, 20, "Will stop scene in ⏱ 1 s …")

        const i1 = this.add.image(160, 160, "block");
        const i2 = this.add.image(160, 260, "block");
        const i3 = this.add.image(160, 360, "block");

        i2.on("destroy", () => {
            i1.destroy();
        });

        this.time.delayedCall(1000, () => { this.scene.stop() })
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 7048 tween persist ==========
class Example extends Phaser.Scene 
{
    constructor()
    {
        super();
    }

    preload()
    {
        this.load.image('block', 'assets/sprites/block.png');
    }

    create()
    {
        var marker = this.add.image(100, 300, 'block').setAlpha(0.3);
        var image = this.add.image(100, 300, 'block');

        var tween = this.tweens.chain({
            // paused: true,
            persist: true,
            tweens: [{
                targets: image,
                x: 700,
                delay: 1000,
                duration: 6000,
                ease: 'Power2'
            }]
        });

        var toggle = false;
        this.input.on('pointerdown', function () 
        {
            if (toggle) {
                tween.stop();
            } else {
                tween.play();
            }
            toggle = !toggle;
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 7051 rendering text ==========
class MainScene extends Phaser.Scene
{

    constructor()
    {
        super({ key: "MainScene" });
    }

    preload ()
    {
        this.load.image('mushroom', 'assets/sprites/mushroom2.png');
        this.load.image('block', 'assets/sprites/block.png');
    }

    create ()
    {
        // render out the player health bar
        const playerMonsterName = this.add.text(30, 20, 'IGUANIGNITE', {
            color: '#7E3D3F',
            fontSize: '32px',
        });
        this.add.container(556, 318, [
            this.add.image(0, 0, BATTLE_ASSET_KEYS.HEALTH_BAR_BACKGROUND).setOrigin(0),
            playerMonsterName,
            this.add.text(30, 55, 'HP', { // this line
                color: '#FF6505',
                fontSize: '24px',
                fontStyle: 'italic',
            }),
            this.add.text(playerMonsterName.width + 35, 23, 'L5', {
                color: '#ED474B',
                fontSize: '28px',
            }),
            this.add
                .text(443, 80, '25/25', {
                    color: '#7E3D3F',
                    fontSize: '16px',
                })
                .setOrigin(1, 0),
        ]);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: 0xFFFFFF,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [ MainScene ]
};

const game = new Phaser.Game(config);

// ========== [bugs] 7054 immovable circle ==========
class MainScene extends Phaser.Scene
{

    constructor()
    {
        super({ key: "MainScene" });
    }

    preload ()
    {
        this.load.image('mushroom', 'assets/sprites/mushroom2.png');
        this.load.image('block', 'assets/sprites/block.png');
    }

    create ()
    {
        const mushroom = this.physics.add.image(200, 350, 'mushroom')
            .setCircle(30)
            .setImmovable(true);

        const block = this.physics.add.image(500, 300, 'block')
            .setVelocity(-100, 0)
            .setBounce(1)
            .setCollideWorldBounds(true);

        this.physics.add.collider(mushroom, block);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    physics: {
        default: 'arcade',
        arcade: {
            debug: true,
        }
    },
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [ MainScene ]
};

const game = new Phaser.Game(config);

// ========== [bugs] 7057 scalemanager android ==========
class Example extends Phaser.Scene
{

    constructor()
    {
        super({ key: "Example" });
    }

    preload ()
    {
        this.load.image("earth", "assets/pics/ayu.png");
    }

    create ()
    {
        this.earth = this.add.image(this.scale.width * 0.5, this.scale.height * 0.5, "earth");

        this.text = this.add.text(10, 10, '', { font: '16px Courier', fill: '#ffffff' });

        this.scale.on('resize', this.resize, this);
    }

    resize (gameSize, baseSize, displaySize, previousWidth, previousHeight)
    {
        const width = gameSize.width;
        const height = gameSize.height;

        this.cameras.resize(width, height);
    }

    update (time)
    {

        // cover window size
        const w = this.scale.width;
        const h = this.scale.height;

        this.earth.setPosition(w * 0.5, h * 0.5);
        this.earth.setDisplaySize(w, h);

        this.text.setText([
            `width: ${this.scale.width}`,
            `height: ${this.scale.height}`,
            `parentSize.width: ${this.scale.parentSize.width}`,
            `parentSize.height: ${this.scale.parentSize.height}`,
        ]);
    }

}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    pixelArt: true,
    scale: {
        // mode: Phaser.Scale.RESIZE,
        mode: Phaser.Scale.ScaleModes.RESIZE,
        // autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 7059 camera rendering ==========
class MainScene extends Phaser.Scene
{

    constructor()
    {
        super({ key: "MainScene" });
    }

    init() {
        this.cameras.main.setSize(400, 300).setName('1').setBackgroundColor(0xff0000);

        this.cameras.add(400, 0, 400, 300).setName('2').setBackgroundColor(0x00ffff);
        this.cameras.add(0, 300, 400, 300).setName('3').setBackgroundColor(0x0000ff);
        this.cameras.add(400, 300, 400, 300).setName('4').setBackgroundColor(0xffff00);
    }

    preload() {
        this.load.image("earth", "assets/pics/ayu.png");

        this.load.scripts('inspector', [
            'https://cdn.jsdelivr.net/npm/tweakpane@3.1.0',
            'https://cdn.jsdelivr.net/npm/phaser-plugin-inspector@2.4.1',
        ]);
    }

    create ()
    {
        this.earth = this.add.image(200, 150, "earth");
        // const gui = new dat.GUI();
        // for (let i = 0; i < this.cameras.cameras.length; i++)
        // {
        //     const camera = this.cameras.cameras[ i ];
        //     gui.add(camera, 'alpha', 0.1, 1).step(0.1);
        // }
    }

    update (time)
    {
        this.earth.rotation += 0.005;
        this.earth.y = this.earth.y + Math.sin(time / 1000 * 2)
    }

}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    pixelArt: true,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [ MainScene ]
};

const game = new Phaser.Game(config);

// ========== [bugs] 7063 particle emitter custom moveTo ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/gradient26.png');
        this.load.image('ball', 'assets/demoscene/green_ball.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        let x = 400;
        let y = 570;

        this.input.on('pointermove', pointer => {
            x = pointer.worldX;
            y = pointer.worldY;
        });

        const balls = this.add.particles(0, 0, 'ball', {
            x: { min: 300, max: 500 },
            y: 0,
            advance: 2000,
            moveToX: {
                onEmit: () => {
                    return x;
                },
                onUpdate: () => {
                    return x;
                }
            },
            moveToY: {
                onEmit: () => {
                    return y;
                },
                onUpdate: () => {
                    return y;
                }
            },
            lifespan: 2000,
            sortProperty: 'lifeT',
            sortOrderAsc: true
        });
        // Workaround:
        // balls.moveTo = true;

        const text = this.add.text();

        this.events.on('update', () => {
            text.text = `moveTo: ${balls.moveToX}, ${balls.moveToY}`
        })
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

// ========== [bugs] 7070 frame duration ignored ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.path = 'assets/animations/aseprite/';

        // this.load.aseprite('paladin', 'paladin.png', 'paladin.json');
        this.load.spritesheet('boom', 'assets/sprites/explosion.png', { frameWidth: 64, frameHeight: 64, endFrame: 23 });
    }

    create ()
    {
        const durationArray = [ 10, 20, 30, 40 ]

        const frames = this.anims.generateFrameNames("boom", { start: 0, end: 23 })

        for (let i = 0; i < frames.length; i++)
        {
            frames[ i ].duration = 10 + (i * 10);
        }

        this.game.anims.create({ key: "test", frames: frames })
        const sprite = this.add.sprite(400, 300, "boom").play({ key: "test" }) // will run at 24 FPS, ignore durationArray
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

// ========== [bugs] 7077 rtl texts ==========
class MainScene extends Phaser.Scene
{

    constructor()
    {
        super({ key: "MainScene" });
    }

    create ()
    {
        const rtlText1 = this.add.text(200, 100, 'Text 1', { rtl: true });
        rtlText1.destroy();

        const regularText2 = this.add.text(200, 200, 'Text 2', { rtl: false }); // In Chrome / Edge, Text 2 would not be shown!

        const regularText3 = this.add.text(200, 300, 'Text 3', { rtl: false }); // In Chrome / Edge, Text 2 would not be shown!
        
        const regularText4 = this.add.text(200, 400, 'Text 4', { rtl: false }); // In Chrome / Edge, Text 2 would not be shown!
        
        const regularText5 = this.add.text(200, 500, 'Text 5', { rtl: true }); // In Chrome / Edge, Text 2 would not be shown!
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    pixelArt: true,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [ MainScene ]
};

const game = new Phaser.Game(config);

// ========== [bugs] 7093 tween chain delay ==========
/* global colors, Phaser */

class Example extends Phaser.Scene
{

  preload ()
  {
    this.load.image('mySprite', 'https://labs.phaser.io/assets/particles/red.png');
  }

  create ()
  {
    // const sprite = this.add.image(400, 300, 'mySprite');

    // this.tweens.chain({
    //   delay: 1,
    //   tweens: [
    //     {
    //       targets: sprite,
    //       x: 500
    //     }
    //   ]
    // });

    this.objToTween = this.add.circle(this.scale.width / 2, this.scale.height / 2, 50, 0xff0000);

    const chain = this.tweens.chain({
      delay: 1,
      tweens: [
        { targets: this.objToTween, duration: 500, props: { alpha: 0 } },
        { targets: this.objToTween, duration: 500, props: { alpha: 1 } },
        { targets: this.objToTween, duration: 500, props: { alpha: 0 } },
        { targets: this.objToTween, duration: 500, props: { alpha: 1 } },
      ],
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

new Phaser.Game(config);


// ========== [bugs] 7142 color matrix ==========
// const fx = myGameObject.postFx.addColorMatrix();
// scene.tweens.addCounter({
//     from: 0,
//     to: 1,
//     duration: 100,
//     onUpdate: (tween) => fx.brightness(tween.getValue()),
//     onComplete: () => obj.postFX.remove(fx), // `fx as any` would work just fine
// });

class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('egg', 'assets/sprites/bombstar.png');
    }

    create ()
    {
        this.add.sprite(200, 300, 'egg');

        const bomb = this.add.sprite(600, 300, 'egg');

        const fx = bomb.postFX.addColorMatrix();

        const tween = this.tweens.addCounter({
            from: 0,
            to: 360,
            duration: 1000,
            // loop: -1,
            onUpdate: () =>
            {
                fx.hue(tween.getValue());
            },
            onComplete: () => bomb.postFX.remove(fx)
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d66',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 7147 timeline events ==========
class Example extends Phaser.Scene
{

    create ()
    {
        const timeline = this.add.timeline();

        for (let i = 0; i < 50; i++)
        {
            timeline.add({
                at: i * 20,
                once: true, // comment out to get to fin
                run: () => console.log(i * 20)
            });
        }

        // timeline.add({
        //     at: 1000,
        //     run: () => console.log('fin')
        // });

        timeline.play();
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d66',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] matter attractor ==========
// const { Physics } = require("phaser");

class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('sun', 'assets/tests/space/sun.png');
        this.load.image('alien', 'assets/sprites/space-baddie.png');
    }

    create ()
    {
        //  You can enable the Attractors plugin either via the game config (see above), or explicitly in code:
        // this.matter.enableAttractorPlugin();

        this.matter.world.setBounds();

        this.aliens = this.matter.add.imageStack('alien', null, 0, 500, 50, 2, 0, 0, {
            mass: 1,
            ignorePointer: true
        });

        this.sun = this.matter.add.image(400, 200, 'sun', null, {
            shape: {
                type: 'circle',
                radius: 64
            },
            attractors: [
                (bodyA, bodyB) => ({
                    x: (bodyA.position.x - bodyB.position.x) * 0.000001,
                    y: (bodyA.position.y - bodyB.position.y) * 0.000001
                })
            ]
        });

        this.matter.add.mouseSpring();
    }

    update ()
    {
        const bodies = this.aliens.bodies;
        const force = { x: 0, y: -0.00001 };

        for (let i = 0; i < bodies.length; i++) 
        {
            // Phaser.Physics.Matter.Matter.Body.applyForce(bodies[i], bodies[i].position, force);
        }
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    physics: {
        default: 'matter',
        matter: {
            gravity: {
                scale: 0
            },
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] matter wrap bounds ==========
class Example extends Phaser.Scene
{
    create ()
    {
        //  Let's create a bunch of random shaped objects and add them to the world
        for (let i = 0; i < 48; i++)
        {
            const x = Phaser.Math.Between(100, 700);
            const y = Phaser.Math.Between(100, 500);

            const wrapBounds = {
                min: {
                    x: 0,
                    y: 0
                },
                max: {
                    x: 800,
                    y: 600
                }
            };

            if (Math.random() < 0.7)
            {
                const sides = Phaser.Math.Between(3, 14);
                const radius = Phaser.Math.Between(8, 50);

                this.matter.add.polygon(x, y, sides, radius, { restitution: 0.9, wrapBounds: wrapBounds });
            }
            else
            {
                const width = Phaser.Math.Between(16, 128);
                const height = Phaser.Math.Between(8, 64);

                this.matter.add.rectangle(x, y, width, height, { restitution: 0.9, wrapBounds: wrapBounds });
            }
        }

        this.matter.add.mouseSpring();
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    physics: {
        default: 'matter',
        matter: {
            gravity: {
                x: 0.05,
                y: 0.1
            },
            debug: true
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] polygon rays ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        const border = new Phaser.Geom.Polygon([ 0, 0, 800, 0, 800, 600, 0, 600, 0, 0 ]);

        const shape1 = new Phaser.Geom.Polygon([ 100, 150, 120, 50, 200, 80, 140, 210, 100, 150 ]);
        const shape2 = new Phaser.Geom.Polygon([ 100, 200, 120, 250, 60, 300, 100, 200 ]);
        const shape3 = new Phaser.Geom.Polygon([ 200, 260, 220, 150, 300, 200, 350, 320, 200, 260 ]);
        const shape4 = new Phaser.Geom.Polygon([ 340, 60, 360, 40, 370, 70, 340, 60 ]);
        const shape5 = new Phaser.Geom.Polygon([ 450, 190, 560, 170, 540, 270, 430, 290, 450, 190 ]);
        const shape6 = new Phaser.Geom.Polygon([ 400, 95, 580, 50, 480, 150, 400, 95 ]);
        const shape7 = new Phaser.Geom.Polygon([ 100, 150, 120, 50, 200, 80, 140, 210, 100, 150 ]);
        const shape8 = new Phaser.Geom.Polygon([ 100, 200, 120, 250, 60, 300, 100, 200 ]);
        const shape9 = new Phaser.Geom.Polygon([ 200, 260, 220, 150, 300, 200, 350, 320, 200, 260 ]);
        const shape10 = new Phaser.Geom.Polygon([ 340, 60, 360, 40, 370, 70, 340, 60 ]);
        const shape11 = new Phaser.Geom.Polygon([ 450, 190, 560, 170, 540, 270, 430, 290, 450, 190 ]);
        const shape12 = new Phaser.Geom.Polygon([ 400, 95, 580, 50, 480, 150, 400, 95 ]);

        Phaser.Geom.Polygon.Translate(shape2, 0, 150);
        Phaser.Geom.Polygon.Translate(shape5, 50, 0);
        Phaser.Geom.Polygon.Translate(shape7, 550, 200);
        Phaser.Geom.Polygon.Translate(shape8, 300, 200);
        Phaser.Geom.Polygon.Translate(shape9, 280, 170);
        Phaser.Geom.Polygon.Translate(shape10, 140, 480);
        Phaser.Geom.Polygon.Translate(shape11, -300, 270);
        Phaser.Geom.Polygon.Translate(shape12, 200, -30);

        // const shapes = [ border, shape1, shape2, shape3, shape4, shape5, shape6, shape7, shape8, shape9, shape10, shape11, shape12 ];

        const shapes = [ shape1 ];

        const ray = new Phaser.Geom.Line(400, 300, 400, 300);

        const debug = this.add.graphics();

        const draw = (pointer) => {

            const intersects = Phaser.Geom.Intersects.GetRaysFromPointToPolygon(pointer.worldX, pointer.worldY, shapes);

            // console.log(intersects);

            debug.clear();

            //  Draw the intersections

            debug.lineStyle(1, 0xff0000);
            debug.fillStyle(0xff0000);

            intersects.forEach(line => {

                ray.setTo(pointer.worldX, pointer.worldY, line.x, line.y);

                debug.strokeLineShape(ray);
                debug.fillCircle(line.x, line.y, 4);

            });

            //  Draw all shapes

            debug.lineStyle(1, 0x00ff00);

            shapes.forEach(shape => {

                debug.strokePoints(shape.points);

            });

        };

        this.input.on('pointerdown', (pointer) => {

            const intersects = Phaser.Geom.Intersects.GetRaysFromPointToPolygon(pointer.worldX, pointer.worldY, shapes);

            console.log(pointer.worldX, pointer.worldY, intersects);

        });

        draw({ worldX: 140, worldY: 96 });
        // draw({ worldX: 450, worldY: 200 });
        // draw({ worldX: 400, worldY: 200 });

        this.input.on('pointermove', pointer => draw(pointer));

        /*
        const line1 = new Phaser.Geom.Line(140, 128, 140, 129);

        debug.lineStyle(4, 0xff0000);
        debug.strokeLineShape(line1);

        const line2 = new Phaser.Geom.Line(140, 210, 100, 150);

        debug.lineStyle(1, 0x00ff00);
        debug.strokeLineShape(line2);

        const c = Phaser.Geom.Intersects.GetLineToLine(line1, line2, true);

        console.log('direct test');
        console.log(c);
        */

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

let game = new Phaser.Game(config);


// ========== [bugs] 0000 audio play ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.audio('explosion', 'assets/audio/SoundEffects/explosion.mp3');
        this.load.image('wizball', 'assets/sprites/wizball.png');
    }

    create ()
    {
        const music = this.sound.add('explosion', {volume:1});

        this.add.image(400, 300, 'wizball').setScale(4).setInteractive().addListener('pointerdown',() => {
            const progress = music.seek / music.duration;

            if (progress >= 0.9)
            {
                console.log(music.hasEnded, progress);
            }

            music.play();
        });

        this.progressText = this.add.text(50, 50, '1');

        this.events.addListener('update', () => {
            const progress = music.seek / music.duration;
        //     var rando = Math.random() * (1 - 0.9) + 0.9;
        //     // console.log(rando)
        //     if (progress > rando) {
        //         music.play();
        //     }
            this.progressText.setText(progress);
        });

        //this.sound.pauseOnBlur = true;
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


// ========== [bugs] 0000 big load 1024 canvas ==========
class SetQuantity extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    create ()
    {
        this.add.text(10, 10, `Phaser v${Phaser.VERSION}\n1024 CANVAS TEST\nSelect quantity to load`, { font: '16px Courier', fill: '#00ff00' });

        const button1 = this.add.text(10, 100, '10', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button2 = this.add.text(10, 200, '50', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button3 = this.add.text(10, 300, '100', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button4 = this.add.text(10, 400, '250', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });

        button1.setPadding(16).setOrigin(0).setInteractive();
        button2.setPadding(16).setOrigin(0).setInteractive();
        button3.setPadding(16).setOrigin(0).setInteractive();
        button4.setPadding(16).setOrigin(0).setInteractive();

        button1.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 10 });
        });

        button2.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 50 });
        });

        button3.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 100 });
        });

        button4.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 250 });
        });

        if (Phaser.VERSION === '3.55.2')
        {
            const button5 = this.add.text(10, 500, 'Swap to 3.61', { fontFamily: 'Arial', fontSize: '24px', color: '#000000', align: 'center', fixedWidth: 260, backgroundColor: '#ffffff' });

            button5.setPadding(16).setOrigin(0).setInteractive();

            button5.once('pointerdown', () => {
                window.location.href = 'https://labs.phaser.io/view.html?src=src/bugs/0000%20big%20load%201024.js&v=live';
            });
        }
        else
        {
            const button5 = this.add.text(10, 500, 'Swap to 3.55', { fontFamily: 'Arial', fontSize: '24px', color: '#000000', align: 'center', fixedWidth: 260, backgroundColor: '#ffffff' });

            button5.setPadding(16).setOrigin(0).setInteractive();

            button5.once('pointerdown', () => {
                window.location.href = 'https://labs.phaser.io/view.html?src=src/bugs/0000%20big%20load%201024.js&v=3.55.2';
            });
        }
    }
}

class Demo extends Phaser.Scene
{
    constructor()
    {
        super('BigLoad');
    }

    init (data)
    {
        this.quantity = data.quantity;

        this.add.text(10, 10, `Loading ${this.quantity} 1024px files`, { font: '16px Courier', fill: '#00ff00' });

        console.log('Quantity:', this.quantity);
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        const progress = this.add.graphics();

        this.load.on('progress', value =>
        {
            progress.clear();
            progress.fillStyle(0xffff00, 1);
            progress.fillRect(0, 100, 375 * value, 60);
        });


        for (let i = 0; i < this.quantity; i++)
        {
            this.load.image(`block${i}`, `https://labs.phaser.io/assets/pics/sao-sinon.png`);
        }
    }

    create ()
    {
        this.add.image(0, 200, 'block0').setOrigin(0).setScale(0.25);
        this.add.image(128, 328, `block${this.quantity - 1}`).setOrigin(0).setScale(0.25);
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    width: 375,
    height: 667,
    backgroundColor: '#000000',
    scene: [ SetQuantity, Demo ]
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 big load 1024 ==========
class SetQuantity extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    create ()
    {
        this.add.text(10, 10, `Phaser v${Phaser.VERSION}\n1024 TEST\nSelect quantity to load`, { font: '16px Courier', fill: '#00ff00' });

        const button1 = this.add.text(10, 100, '10', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button2 = this.add.text(10, 200, '50', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button3 = this.add.text(10, 300, '100', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button4 = this.add.text(10, 400, '250', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });

        button1.setPadding(16).setOrigin(0).setInteractive();
        button2.setPadding(16).setOrigin(0).setInteractive();
        button3.setPadding(16).setOrigin(0).setInteractive();
        button4.setPadding(16).setOrigin(0).setInteractive();

        button1.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 10 });
        });

        button2.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 50 });
        });

        button3.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 100 });
        });

        button4.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 250 });
        });

        if (Phaser.VERSION === '3.55.2')
        {
            const button5 = this.add.text(10, 500, 'Swap to 3.61', { fontFamily: 'Arial', fontSize: '24px', color: '#000000', align: 'center', fixedWidth: 260, backgroundColor: '#ffffff' });

            button5.setPadding(16).setOrigin(0).setInteractive();

            button5.once('pointerdown', () => {
                window.location.href = 'https://labs.phaser.io/view.html?src=src/bugs/0000%20big%20load%201024.js&v=live';
            });
        }
        else
        {
            const button5 = this.add.text(10, 500, 'Swap to 3.55', { fontFamily: 'Arial', fontSize: '24px', color: '#000000', align: 'center', fixedWidth: 260, backgroundColor: '#ffffff' });

            button5.setPadding(16).setOrigin(0).setInteractive();

            button5.once('pointerdown', () => {
                window.location.href = 'https://labs.phaser.io/view.html?src=src/bugs/0000%20big%20load%201024.js&v=3.55.2';
            });
        }
    }
}

class Demo extends Phaser.Scene
{
    constructor()
    {
        super('BigLoad');
    }

    init (data)
    {
        this.quantity = data.quantity;

        this.add.text(10, 10, `Loading ${this.quantity} 1024px files`, { font: '16px Courier', fill: '#00ff00' });

        console.log('Quantity:', this.quantity);
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        const progress = this.add.graphics();

        this.load.on('progress', value =>
        {
            progress.clear();
            progress.fillStyle(0xffff00, 1);
            progress.fillRect(0, 100, 375 * value, 60);
        });


        for (let i = 0; i < this.quantity; i++)
        {
            this.load.image(`block${i}`, `https://labs.phaser.io/assets/pics/sao-sinon.png`);
        }
    }

    create ()
    {
        this.add.image(0, 200, 'block0').setOrigin(0).setScale(0.25);
        this.add.image(128, 328, `block${this.quantity - 1}`).setOrigin(0).setScale(0.25);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 375,
    height: 667,
    backgroundColor: '#000000',
    scene: [ SetQuantity, Demo ]
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 big load split ==========
class SetQuantity extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    create ()
    {
        this.add.text(10, 10, `Phaser v${Phaser.VERSION}\n\nSelect quantity\nof files to load`, { font: '16px Courier', fill: '#00ff00' });

        const button1 = this.add.text(10, 100, '2500', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button2 = this.add.text(10, 200, '5000', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button3 = this.add.text(10, 300, '7500', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button4 = this.add.text(10, 400, '10000', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });

        button1.setPadding(16).setOrigin(0).setInteractive();
        button2.setPadding(16).setOrigin(0).setInteractive();
        button3.setPadding(16).setOrigin(0).setInteractive();
        button4.setPadding(16).setOrigin(0).setInteractive();

        button1.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 2500 });
        });

        button2.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 5000 });
        });

        button3.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 7500 });
        });

        button4.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 10000 });
        });

        if (Phaser.VERSION === '3.55.2')
        {
            const button5 = this.add.text(10, 500, 'Swap to 3.61', { fontFamily: 'Arial', fontSize: '24px', color: '#000000', align: 'center', fixedWidth: 260, backgroundColor: '#ffffff' });

            button5.setPadding(16).setOrigin(0).setInteractive();

            button5.once('pointerdown', () => {
                window.location.href = 'https://labs.phaser.io/view.html?src=src/bugs/0000%20big%20load.js&v=live';
            });
        }
        else
        {
            const button5 = this.add.text(10, 500, 'Swap to 3.55', { fontFamily: 'Arial', fontSize: '24px', color: '#000000', align: 'center', fixedWidth: 260, backgroundColor: '#ffffff' });

            button5.setPadding(16).setOrigin(0).setInteractive();

            button5.once('pointerdown', () => {
                window.location.href = 'https://labs.phaser.io/view.html?src=src/bugs/0000%20big%20load.js&v=3.55.2';
            });
        }
    }
}

class Demo extends Phaser.Scene
{
    constructor()
    {
        super('BigLoad');
    }

    init (data)
    {
        this.quantity = data.quantity;

        this.add.text(10, 10, `Loading ${this.quantity} files`, { font: '20px Courier', fill: '#00ff00' });

        console.log('Quantity:', this.quantity);
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        const progress = this.add.graphics();

        this.load.on('progress', value =>
        {
            progress.clear();
            progress.fillStyle(0xffff00, 1);
            progress.fillRect(0, 100, 375 * value, 60);
        });


        for (let i = 0; i < this.quantity; i++)
        {
            this.load.image(`block${i}`, 'https://labs.phaser.io/assets/sprites/128x128-v2.png');
        }
    }

    create ()
    {
        const half = Math.floor(this.quantity / 2);
        const last = this.quantity - 1;

        this.add.sprite(100, 250, 'block0');
        this.add.sprite(100, 350, `block${half}`);
        this.add.sprite(100, 450, `block${last}`);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 375,
    height: 667,
    backgroundColor: '#000000',
    scene: [ SetQuantity, Demo ]
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 big load tiny ==========
class SetQuantity extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    create ()
    {
        this.add.text(10, 10, `Phaser v${Phaser.VERSION}\n2x2 TEST\nSelect quantity to load`, { font: '16px Courier', fill: '#00ff00' });

        const button1 = this.add.text(10, 100, '2500', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button2 = this.add.text(10, 200, '5000', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button3 = this.add.text(10, 300, '7500', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button4 = this.add.text(10, 400, '10000', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });

        button1.setPadding(16).setOrigin(0).setInteractive();
        button2.setPadding(16).setOrigin(0).setInteractive();
        button3.setPadding(16).setOrigin(0).setInteractive();
        button4.setPadding(16).setOrigin(0).setInteractive();

        button1.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 2500 });
        });

        button2.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 5000 });
        });

        button3.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 7500 });
        });

        button4.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 10000 });
        });

        if (Phaser.VERSION === '3.55.2')
        {
            const button5 = this.add.text(10, 500, 'Swap to 3.61', { fontFamily: 'Arial', fontSize: '24px', color: '#000000', align: 'center', fixedWidth: 260, backgroundColor: '#ffffff' });

            button5.setPadding(16).setOrigin(0).setInteractive();

            button5.once('pointerdown', () => {
                window.location.href = 'https://labs.phaser.io/view.html?src=src/bugs/0000%20big%20load%20tiny.js&v=live';
            });
        }
        else
        {
            const button5 = this.add.text(10, 500, 'Swap to 3.55', { fontFamily: 'Arial', fontSize: '24px', color: '#000000', align: 'center', fixedWidth: 260, backgroundColor: '#ffffff' });

            button5.setPadding(16).setOrigin(0).setInteractive();

            button5.once('pointerdown', () => {
                window.location.href = 'https://labs.phaser.io/view.html?src=src/bugs/0000%20big%20load%20tiny.js&v=3.55.2';
            });
        }
    }
}

class Demo extends Phaser.Scene
{
    constructor()
    {
        super('BigLoad');
    }

    init (data)
    {
        this.quantity = data.quantity;

        this.add.text(10, 10, `Loading ${this.quantity} 2x2 files`, { font: '20px Courier', fill: '#00ff00' });

        console.log('Quantity:', this.quantity);
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        const progress = this.add.graphics();

        this.load.on('progress', value =>
        {
            progress.clear();
            progress.fillStyle(0xffff00, 1);
            progress.fillRect(0, 100, 375 * value, 60);
        });


        let p = 1;

        for (let i = 0; i < this.quantity; i++)
        {
            this.load.image(`block${i}`, `https://labs.phaser.io/assets/tests/pixels/${p}.png`);

            p++;

            if (p === 33)
            {
                p = 1;
            }
        }
    }

    create ()
    {
        for (let i = 0; i < 512; i++)
        {
            const x = Phaser.Math.Between(0, 375);
            const y = Phaser.Math.Between(200, 300);
            const key = `block${Phaser.Math.Between(0, this.quantity - 1)}`;

            this.add.image(x, y, key);
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 375,
    height: 667,
    backgroundColor: '#000000',
    scene: [ SetQuantity, Demo ]
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 big load ==========
class SetQuantity extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    create ()
    {
        this.add.text(10, 10, `Phaser v${Phaser.VERSION}\n\nSelect quantity\nof files to load`, { font: '16px Courier', fill: '#00ff00' });

        const button1 = this.add.text(10, 100, '2500', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button2 = this.add.text(10, 200, '5000', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button3 = this.add.text(10, 300, '7500', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });
        const button4 = this.add.text(10, 400, '10000', { fontFamily: 'Arial', fontSize: '24px', color: '#ffffff', align: 'center', fixedWidth: 260, backgroundColor: '#0000cc' });

        button1.setPadding(16).setOrigin(0).setInteractive();
        button2.setPadding(16).setOrigin(0).setInteractive();
        button3.setPadding(16).setOrigin(0).setInteractive();
        button4.setPadding(16).setOrigin(0).setInteractive();

        button1.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 2500 });
        });

        button2.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 5000 });
        });

        button3.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 7500 });
        });

        button4.once('pointerdown', () => {
            this.scene.start('BigLoad', { quantity: 10000 });
        });

        if (Phaser.VERSION === '3.55.2')
        {
            const button5 = this.add.text(10, 500, 'Swap to 3.61', { fontFamily: 'Arial', fontSize: '24px', color: '#000000', align: 'center', fixedWidth: 260, backgroundColor: '#ffffff' });

            button5.setPadding(16).setOrigin(0).setInteractive();

            button5.once('pointerdown', () => {
                window.location.href = 'https://labs.phaser.io/view.html?src=src/bugs/0000%20big%20load.js&v=live';
            });
        }
        else
        {
            const button5 = this.add.text(10, 500, 'Swap to 3.55', { fontFamily: 'Arial', fontSize: '24px', color: '#000000', align: 'center', fixedWidth: 260, backgroundColor: '#ffffff' });

            button5.setPadding(16).setOrigin(0).setInteractive();

            button5.once('pointerdown', () => {
                window.location.href = 'https://labs.phaser.io/view.html?src=src/bugs/0000%20big%20load.js&v=3.55.2';
            });
        }
    }
}

class Demo extends Phaser.Scene
{
    constructor()
    {
        super('BigLoad');
    }

    init (data)
    {
        this.quantity = data.quantity;

        this.add.text(10, 10, `Loading ${this.quantity} files`, { font: '20px Courier', fill: '#00ff00' });

        console.log('Quantity:', this.quantity);
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        const progress = this.add.graphics();

        this.load.on('progress', value =>
        {
            progress.clear();
            progress.fillStyle(0xffff00, 1);
            progress.fillRect(0, 100, 375 * value, 60);
        });


        for (let i = 0; i < this.quantity; i++)
        {
            this.load.image(`block${i}`, 'https://labs.phaser.io/assets/sprites/128x128-v2.png');
        }
    }

    create ()
    {
        const half = Math.floor(this.quantity / 2);
        const last = this.quantity - 1;

        this.add.sprite(100, 250, 'block0');
        this.add.sprite(100, 350, `block${half}`);
        this.add.sprite(100, 450, `block${last}`);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 375,
    height: 667,
    backgroundColor: '#000000',
    scene: [ SetQuantity, Demo ]
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 blur fx ==========
class Demo extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('block', 'assets/sprites/1bitblock3.png');
    }

    create ()
    {
        const b = this.add.sprite(400, 300, 'block').setScale(4);

        // b.preFX.setPadding(128);

        // b.preFX.addBlur(1, 2, 2, 10, 0xffffff, 2);

        this.cameras.main.postFX.addBlur(0, 2, 2, 10, 0xffffff, 2);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    pixelArt: true,
    backgroundColor: '#00007d',
    scene: Demo
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 canvastexture resize ==========
class Demo extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('swatch', 'assets/swatches/deluxe-paint-swatch.png', { frameWidth: 512, frameHeight: 16 });
    }

    create ()
    {
        const ct = this.textures.createCanvas('ct1', 3, 1);

        const sprite = this.add.sprite(400, 300, 'ct1');

        let width = 16;
        let height = 16;

        ct.setSize(width, height);

        ct.drawFrame('swatch', 1);

        this.input.on('pointerdown', () => {

            width += 16;
            // height += 16;

            ct.setSize(width, height);
            sprite.setSize(width, height);

            ct.update();
            ct.refresh();

            console.log(ct.width, ct.height);

            ct.drawFrame('swatch', 1);

            console.log(sprite.width, sprite.height);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    scene: Demo
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 char index ==========
class Demo extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('shortStack', 'assets/fonts/bitmap/shortStack.png', 'assets/fonts/bitmap/shortStack.xml');
    }

    create ()
    {
        const str = `Daisy was a little cow\nWho hid inside all day\nShe didn't like the rain and mud\nThat made her white coat gray`;

        const b = this.add.bitmapText(0, 0, 'shortStack', str);

        console.log(b.getTextBounds());
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    scene: Demo
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 container alpha ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/ra-einstein.png');
    }

    create ()
    {
        this.add.image(200, 200, 'pic');

        const a = this.add.graphics();

        a.fillStyle(0xff0000, 1);
        a.fillRect(0, 0, 100, 100);

        const b = this.add.graphics();

        b.fillStyle(0x00ff00, 1);
        b.fillRect(70, 0, 100, 100);

        const c = this.add.container();

        c.add(this.add.image(0, 0, 'pic'));
        c.add(a);
        c.add(b);

        c.setAlpha(0.5);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 drag scale ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#010101',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('eye', 'assets/pics/lance-overdose-loader-eye.png');
}

function create ()
{
    var container1 = this.add.container(400, 300);
    var container2 = this.add.container(0, 0);

    container1.setScale(0.5);

    var sprite = this.add.image(0, 0, 'eye').setInteractive();

    container1.add(container2);
    container2.add(sprite);

    this.input.setDraggable(sprite);

    sprite.on('drag', (pointer, dragX, dragY) => {

        sprite.x = dragX;
        sprite.y = dragY;

    });
}


// ========== [bugs] 0000 dt mem ==========
class TestScene extends Phaser.Scene {

    create ()
    {
        this.run = 0;


        this.left = this.add.text(0, 0).setLineSpacing(16);
        this.right = this.add.text(500, 0).setLineSpacing(16);
        this.current = this.add.text(0, 300, '', { fill: 'yellow' });
        this.resources = this.add.text(0, 420, '', { fill: 'lime' });
        this.runCounter = this.add.text(500, 300, 'Click to Run', { fill: 'orange' });

        this.initial = this.getMemoryInfo();

        this.input.on('pointerdown', () => this.destroyTest());

        // this.resizeTest();
    }


    resizeTest() {
        const initial = this.getMemoryInfo();

        this.add.text(500, 0, "Resize&Reuse Texture Test");

        this.add.text(500, 60, "Initial buffer: " + this.getMemoryInfo() + " MB");

        // Create the initial texture
        this.textures.addDynamicTexture("test1", 2048, 2048);

        this.add.text(500, 120, "After adding texture: " + this.getMemoryInfo() + " MB");

        // Resize the texture to 0x0 (internally destroys and creates a new texture)
        this.textures.get('test1').setSize(0, 0);

        this.add.text(500, 180, "After resizing texture to 0x0: " + this.getMemoryInfo() + " MB");

        // Resize the texture to 2048x2048 (internally destroys and creates a new texture)
        this.textures.get('test1').setSize(2048, 2048);

        this.add.text(500, 240, "After resizing texture to 2048x2048: " + this.getMemoryInfo() + " MB");

        const final = this.getMemoryInfo() - initial;

        this.add.text(500, 300, "Difference: " + final + " MB");
    }

    destroyTest ()
    {
        this.run++;
        this.runCounter.setText('Run: ' + this.run);

        this.textures.addDynamicTexture("test2", 2047, 2047);

        const before = this.getMemoryInfo();

        this.textures.remove("test2");

        const after = this.getMemoryInfo();

        const final = after - this.initial;

        this.left.setText([
            'Destroy & Create Texture Test',
            'Initial buffer: ' + this.initial + ' MB',
            'After adding texture: ' + before + ' MB',
            'After destroy texture: ' + after + ' MB',
            'Difference: ' + final + ' MB'
        ]);
    }

    getMemoryInfo() {
        const totalMemoryInfo = this.game.renderer.gl.getExtension('GMAN_webgl_memory').getMemoryInfo();
        return Math.round(totalMemoryInfo.memory.texture / 1024 / 1024);
    }

    update ()
    {
        const info = this.renderer.gl.getExtension('GMAN_webgl_memory').getMemoryInfo();

        this.current.setText([
            'Initial buffer: ' + this.initial + ' MB',
            'Current buffer: ' + Math.round(info.memory.buffer / 1024 / 1024) + ' MB',
            'Current texture: ' + Math.round(info.memory.texture / 1024 / 1024) + ' MB',
            'Current renderbuffer: ' + Math.round(info.memory.renderbuffer / 1024 / 1024) + ' MB',
            'Current drawingbuffer: ' + Math.round(info.memory.drawingbuffer / 1024 / 1024) + ' MB',
            'Current total: ' + Math.round(info.memory.total / 1024 / 1024) + ' MB',
            'Total minus Initial: ' + (Math.round(info.memory.total / 1024 / 1024) - this.initial) + ' MB'
        ]);

        this.resources.setText([
            'Resources buffer: ' + info.resources.buffer,
            'Resources renderbuffer: ' + info.resources.renderbuffer,
            'Resources program: ' + info.resources.program,
            'Resources shader: ' + info.resources.shader,
            'Resources texture: ' + info.resources.texture,
            'Resources vertexArray: ' + info.resources.vertexArray
        ]);
    }

}

const game = new Phaser.Game({
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    scene: TestScene,
    parent: 'phaser-example'
});


// ========== [bugs] 0000 frame cycle ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        const emitter = this.add.particles(400, 300, 'match3', {
            frame: { frames: [ 'Match3_Icon_12', 'Match3_Icon_11' ], cycle: true },
            angle: { min: 240, max: 300 },
            speed: { min: 200, max: 300 },
            lifespan: 3000,
            scale: { start: 0.2, end: 0.05 },
            gravityY: 200,
            frequency: 1000
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 gfx rect ==========
class Demo extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    create ()
    {
        const g = this.add.graphics();

        g.fillRect(0, 0, 400, 300);

        const g2 = this.add.graphics();

        g2.fillRect(400, 0, 400, 300);

        this.add.rectangle(400, 300, 64, 64, 0xff0000);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    pixelArt: true,
    backgroundColor: '#00007d',
    scene: Demo
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 hex corners ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('tiles', 'assets/tilemaps/iso/tilesets/hex-tiles.png');
        this.load.tilemapTiledJSON('map', 'assets/tilemaps/hex/10x10-test.json');
    }

    create ()
    {
        const map = this.add.tilemap('map');

        const tileset = map.addTilesetImage('hex-tiles', 'tiles');

        const layer = map.createLayer('Tile Layer 1', tileset);

        layer.setAlpha(0.2);

        // layer.setScale(2.8, 1.4);

        const cursors = this.input.keyboard.createCursorKeys();

        const controlConfig = {
            camera: this.cameras.main,
            left: cursors.left,
            right: cursors.right,
            up: cursors.up,
            down: cursors.down,
            zoomIn: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Q),
            zoomOut: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E),
            acceleration: 0.02,
            drag: 0.0005,
            maxSpeed: 0.7
        };

        this.controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);

        const g = this.add.graphics();

        g.lineStyle(2, 0x00ff00);

        const t = this.add.text(32, 550, 'x: 0 y: 0');

        let x = 0;
        let y = 0;

        this.input.on('pointerdown', pointer => {

            const corners = layer.getTileCorners(x, y);

            g.moveTo(corners[0].x, corners[0].y);

            g.beginPath();

            corners.forEach(corner => {

                g.lineTo(corner.x, corner.y);

            });

            g.closePath();
            g.strokePath();

        });

        this.input.keyboard.on('keydown-SPACE', () => {

            const p = layer.tileToWorldXY(x, y);

            this.add.rectangle(p.x, p.y, 4, 4, 0xff0000);

        });

        this.input.keyboard.on('keydown-A', () => {

            x--;
            t.setText(`x: ${x} y: ${y}`);

        });

        this.input.keyboard.on('keydown-D', () => {

            x++;
            t.setText(`x: ${x} y: ${y}`);

        });

        this.input.keyboard.on('keydown-S', () => {

            y++;
            t.setText(`x: ${x} y: ${y}`);

        });

        this.input.keyboard.on('keydown-W', () => {

            y--;
            t.setText(`x: ${x} y: ${y}`);

        });
    }

    update (time, delta)
    {
        this.controls.update(delta);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 hex to world ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('tiles', 'assets/tilemaps/iso/tilesets/hex-tiles.png');
        this.load.tilemapTiledJSON('map', 'assets/tilemaps/hex/10x10-test.json');
    }

    create ()
    {
        const map = this.add.tilemap('map');

        const tileset = map.addTilesetImage('hex-tiles', 'tiles');

        const layer = map.createLayer('Tile Layer 1', tileset);

        // layer.setScale(2.8, 1.4);

        const cursors = this.input.keyboard.createCursorKeys();

        const controlConfig = {
            camera: this.cameras.main,
            left: cursors.left,
            right: cursors.right,
            up: cursors.up,
            down: cursors.down,
            zoomIn: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Q),
            zoomOut: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E),
            acceleration: 0.02,
            drag: 0.0005,
            maxSpeed: 0.7
        };

        this.controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);

        const t = this.add.text(32, 550, 'x: 0 y: 0');

        let x = 0;
        let y = 0;

        this.input.on('pointerdown', pointer => {

            // const p = layer.tileToWorldXY(x, y);

            // this.add.rectangle(p.x, p.y, 4, 4, 0xff0000);

            const p1 = layer.tileToWorldXY(0, 0);
            const p2 = layer.tileToWorldXY(1, 0);
            const p3 = layer.tileToWorldXY(2, 0);
            const p4 = layer.tileToWorldXY(0, 1);
            const p5 = layer.tileToWorldXY(1, 1);
            const p6 = layer.tileToWorldXY(2, 1);
            this.add.rectangle(p1.x, p1.y, 4, 4, 0xff0000);
            this.add.rectangle(p2.x, p2.y, 4, 4, 0xff0000);
            this.add.rectangle(p3.x, p3.y, 4, 4, 0xff0000);
            this.add.rectangle(p4.x, p4.y, 4, 4, 0xff0000);
            this.add.rectangle(p5.x, p5.y, 4, 4, 0xff0000);
            this.add.rectangle(p6.x, p6.y, 4, 4, 0xff0000);


        });

        this.input.keyboard.on('keydown-SPACE', () => {

            const p = layer.tileToWorldXY(x, y);

            this.add.rectangle(p.x, p.y, 4, 4, 0xff0000);

        });

        /*
        this.input.keyboard.on('keydown-LEFT', () => {

            x--;
            t.setText(`x: ${x} y: ${y}`);

        });

        this.input.keyboard.on('keydown-RIGHT', () => {

            x++;
            t.setText(`x: ${x} y: ${y}`);

        });

        this.input.keyboard.on('keydown-DOWN', () => {

            y++;
            t.setText(`x: ${x} y: ${y}`);

        });

        this.input.keyboard.on('keydown-UP', () => {

            y--;
            t.setText(`x: ${x} y: ${y}`);

        });
        */
    }

    update (time, delta)
    {
        this.controls.update(delta);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 input ==========
new Phaser.Game({
    type: Phaser.AUTO,
    width: 300,
    height: 300,
    backgroundColor: 0x2d2d88,
    scene: {
      create () {
        let count = 0
        const text = this.add.text(0, 0, 'Click blue')
        const phaserRedRectangle = this.add.rectangle(50, 50, 150, 150, 0xFF4444).setOrigin(0).setAlpha(0.5)
        phaserRedRectangle.setInteractive()
        phaserRedRectangle.on('pointerdown', () => {
          count++;
          text.setText(`Clicked ${count} times`)
          console.log('clicked', count)
        })

        const element = this.add.dom(100, 100, 'div', 'width: 150px; height: 150px; background: #0099FF; opacity: 0.5;');
      }
    },
    dom: {
        createContainer: true
    },
    parent: 'phaser-example',
    // input: { windowEvents: false, touch: { capture: true } }
  })


// ========== [bugs] 0000 mask ==========
class Scene extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image("cloud", "assets/bugs/cloud.png");
        this.load.image("mask", "assets/bugs/mask.png");
    }

    create()
    {
        this.cameras.main.setBackgroundColor(0xA9D4C9);

        this.add.image(400, 280, "cloud");

        const cloud2 = this.add.image(400, 300 + 100, "cloud");

        const mask = this.make.image({
            x: 400,
            y: 500,
            key: 'mask',
            add: false
        });

        cloud2.mask = new Phaser.Display.Masks.BitmapMask(this, mask);

        cloud2.mask.invertAlpha = true;
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Scene
}

new Phaser.Game(config);


// ========== [bugs] 0000 move dom ==========
class Example extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('goblin', 'assets/pics/goblin.png');
        this.load.image('spider', 'assets/pics/spider.png');
    }

    create ()
    {
        const goblin = this.add.image(400, 100, 'goblin').setInteractive({ draggable: true });

        const element = this.add.dom(400, 300, 'div', 'background-color: rgba(255, 255, 0, 0.5); width: 300px; height: 200px; font: 48px Arial; font-weight: bold', 'Phaser 3');

        element.node.draggable = 'true';

        element.addListener('drag');

        element.on('drag', event => {

            console.log('dom move', event);

        });

        goblin.on('drag', (pointer, dragX, dragY) => {

            goblin.setPosition(dragX, dragY);
            this.children.bringToTop(goblin);

        });

    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Example,
    dom: {
        createContainer: true
    }
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 move test ==========
class Example extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('goblin', 'assets/pics/goblin.png');
        this.load.image('spider', 'assets/pics/spider.png');
    }

    create ()
    {
        const goblin = this.add.image(200, 300, 'goblin').setInteractive({ draggable: true });
        const spider = this.add.image(600, 300, 'spider').setInteractive({ draggable: true });

        goblin.on('drag', (pointer, dragX, dragY) => {

            goblin.setPosition(dragX, dragY);
            this.children.bringToTop(goblin);

        });

        spider.on('drag', (pointer, dragX, dragY) => {

            spider.setPosition(dragX, dragY);
            this.children.bringToTop(spider);

        });

        goblin.on('pointermove', (pointer) => {

            console.log('goblin move');

        });

        spider.on('pointermove', (pointer) => {

            console.log('spider move');

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 multi atlas complete ==========
class Scene extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.path = 'assets/atlas/';

        this.load.multiatlas('megaset', 'tp3-multi-atlas.json');

        // this.load.image('megaset', 'assets/sprites/beer.png');

        this.load.on('filecomplete-multiatlas-megaset', () => {

            console.log('multi atlas loaded');

        });
    }

    create ()
    {
        //  This frame is in the 1st atlas file (set0/data0)
        this.add.image(0, 0, 'megaset', 'snake').setOrigin(0);

        //  This frame is in the 2nd atlas file (set1/data1)
        this.add.image(0, 100, 'megaset', 'nanoha-taiken-pink').setOrigin(0);

        //  This frame is in the 3rd atlas file (set2/data2)
        // this.add.image(0, 0, 'megaset', 'hello').setOrigin(0); // trimmed
        this.add.image(300, 130, 'megaset', 'bunny').setOrigin(0); // un-trimmed

        //  This frame is in the 4th atlas file (set3/data3)
        this.add.image(64, 300, 'megaset', 'contra3').setOrigin(0);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Scene
}

new Phaser.Game(config);


// ========== [bugs] 0000 onupdate ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('ship', 'assets/tweens/spacetank.png');
    }

    create ()
    {
        const ship1 = this.add.image(200, 300, 'ship');
        const ship2 = this.add.image(600, 300, 'ship');

        // this.tweens.add({
        //     targets: [ ship1, ship2 ],
        //     alpha: {
        //         from: 1,
        //         to: 0,
        //         yoyo: true,
        //         duration: 500,
        //         ease: Phaser.Math.Easing.Sine.InOut,
        //     },
        //     onUpdate: (t) => {
        //         console.log(t.progress);
        //     }
        // });

        this.cameras.main.setBackgroundColor('rgb(87,255,0)');

        const timeline = this.add.timeline([
            {
                at: 1000,
                tween: {
                    targets: [ ship1, ship2 ],
                    alpha: {
                        from: 1,
                        to: 0,
                        yoyo: true,
                        duration: 500,
                        ease: Phaser.Math.Easing.Sine.InOut,
                    },
                    onUpdate: (t) => {
                        console.log(t.progress);
                    }
                }
            }
        ]);

        timeline.play();



    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: 'rgb(87,255,0)',
    clearBeforeRender: false,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 put tile at ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('tiles', 'assets/tilemaps/tiles/platformer_tiles.png');
    }

    create ()
    {
        const map = this.make.tilemap({ tileWidth: 16, tileHeight: 16, width: 25, height: 20 });

        const tiles = map.addTilesetImage('tiles');

        const layer = map.createBlankLayer('layer1', tiles);

        map.putTileAt(77, 1, 1);
        map.putTileAt(77, 2, 1, true, layer);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#00000',
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 round pixels ==========
class Demo extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('truck', 'assets/sprites/astorm-truck.png');
        this.load.image('bik', 'assets/sprites/bikkuriman.png');
        this.load.image('squad', 'assets/sprites/bsquadron1.png');
        this.load.image('spider', 'assets/pics/spider.png');
        this.load.image('case', 'assets/pics/case.jpg');
        this.load.script('webfont', 'https://ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js');
    }

    create ()
    {
        // this.add.image(400, 300, 'case');
        // this.add.image(200.5, 200.8, 'spider');
        // this.add.text(200.2, 400.9, 'Round Pixels', { fontFamily: 'Arial', fontSize: 96, color: '#ffffff' });
        // this.add.rectangle(500.3, 200.8, 101, 100, 0x00ff00).setOrigin(0);

        /*
        WebFont.load({
            google: {
                families: [ 'VT323' ]
            },
            active: () =>
            {
                // this.add.text(200, 400, 'The face of the\nmoon was in\nshadow.', { fontFamily: 'VT323', fontSize: 32, color: '#ffffff' });
                this.add.text(200, 400, 'phaser with round pixels', { fontFamily: 'VT323', fontSize: 32, color: '#ffffff' });
            }
        });
        */

        this.add.sprite(400, 100, 'truck');
        this.add.sprite(400, 200.4, 'truck');
        this.add.sprite(400.4, 300, 'truck');
        this.add.sprite(400.4, 400.4, 'truck');

        this.add.sprite(200, 100, 'bik');
        this.add.sprite(200, 200.4, 'bik');
        this.add.sprite(200.4, 300, 'bik');
        this.add.sprite(200, 400.4, 'bik');

        this.add.sprite(600, 80, 'squad').setScale(2);
        this.add.sprite(600, 200.4, 'squad').setScale(2);
        this.add.sprite(600.4, 320, 'squad').setScale(2);
        this.add.sprite(600.4, 440.4, 'squad').setScale(2);

        this.add.rectangle(0, 500, 800, 100, 0x00ff00).setOrigin(0).setAlpha(0.2);

        this.input.on('pointerdown', pointer => {

            if (pointer.y > 500)
            {
                this.cameras.main.roundPixels = !this.cameras.main.roundPixels;

                console.log('camera roundPixels', this.cameras.main.roundPixels);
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
    backgroundColor: '#00007d',
    scene: Demo
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 rp test ==========
class Demo extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('truck', 'assets/sprites/astorm-truck.png');
    }

    create ()
    {
        this.input.on('pointerdown', () => {

            this.cameras.main.roundPixels = !this.cameras.main.roundPixels;

        });

        this.add.text(10, 10, 'Mobile Pipeline', { font: 'bold 32px Arial', fill: '#ffffff' });
        this.add.text(10.8, 50.3, 'Mobile Pipeline', { font: 'bold 32px Arial', fill: '#ffffff' });

        const a = this.add.sprite(0, 200, 'truck');

        this.tweens.add({
            targets: a,
            x: 800,
            duration: 5000,
            ease: 'linear',
            yoyo: true,
            repeat: -1
        });

        this.add.sprite(400, 300, 'truck');
        this.add.sprite(400.5, 400, 'truck');
        this.add.sprite(400.85, 500.2, 'truck');
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    // pixelArt: true,
    backgroundColor: '#00007d',
    scene: Demo
};

const game = new Phaser.Game(config);


// ========== [bugs] 0000 rt mem ==========
class Scene extends Phaser.Scene {
    create() {
        this.dynamicTextures = [];

        const add_button = this.add.text(100, 100, 'add').setInteractive();
        const clear_button = this.add.text(200, 100, 'destroy').setInteractive()

        add_button.on('pointerdown', this.addRenderTextures, this);
        clear_button.on('pointerdown', this.removeRenderTextures, this)
    }

    addRenderTextures() {
        console.log("Adding render textures");

        for (let i = 0; i < 20; i++) {
            const dt = this.textures.addDynamicTexture(`key${i}`, 1000, 1000);
            this.dynamicTextures.push(dt);
        }
    }

    removeRenderTextures() {
        console.log("Removing render textures", this.dynamicTextures.length);

        while (this.dynamicTextures.length > 0) {
            const dt = this.dynamicTextures.pop();
            dt.destroy();
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    scene: Scene
};

const game = new Phaser.Game(config);


// ========== [bugs] 4337 drag destroy ==========
var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        create: create
    }
};

var game = new Phaser.Game(config);

function create()
{
    this.input.addPointer();

    var circ = this.add.circle(300, 200, 96, 0xffff00);

    circ.setInteractive();

    this.input.setDraggable(circ);

    circ.on('drag', function (p, x, y) {

        circ.x = x;
        circ.y = y;

    });

    var testRect = this.add.rectangle(400, 0, 128, 128, 0x00ffff);

    this.tweens.add({
        targets: testRect,
        angle: 360,
        repeat: -1,
        duration: 2000
    });

    var killRect = this.add.rectangle(0, 0, 128, 128, 0xff0000).setOrigin(0, 0);

    killRect.setInteractive();

    killRect.once('pointerdown', function () {

        circ.destroy();

    });

    this.input.keyboard.once('keydown_A', function () {

        circ.destroy();

    });

    this.input.keyboard.once('keydown-A', function () {

        circ.destroy();

    });
}


// ========== [bugs] 4391 tilemap off ==========
var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    pixelArt: true,
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('blocks', 'assets/bugs/BlockMap-extruded.png');
    this.load.spritesheet('smileys', 'assets/bugs/SmileyMap.png', { frameWidth: 26, frameHeight: 26 });
}

function create ()
{
    var data = [[0, 0, 0], [0, 0, 0], [9, 9, 9]];

    var map = this.make.tilemap({ data, tileWidth: 16, tileHeight: 16 });

    var tileset = map.addTilesetImage('blocks', null, 16, 16, 1, 2);

    // var tileset = map.addTilesetImage('blocks', null, 16, 16, 0, 0);

    // map.createLayer(0, tileset, 0, 0);

    map.createStaticLayer(0, tileset, 0, 0);

    var player = this.add.sprite(0, 0.5, 'smileys', 0);

    this.cameras.main.startFollow(player);
}


// ========== [bugs] 4644 container ==========
var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        create: create
    }
};

var game = new Phaser.Game(config);

function create ()
{
  // Create a test container
  var parentContainer = this.add.container(0,0);

  // Create a nested container
  var nestedContainer = this.add.container(0,0);

  // Create a child object
  var testObject = this.add.rectangle(0, 0, 20, 20).setOrigin(0);

  // Add object to nested container and this to the parent
  nestedContainer.add(testObject);
  parentContainer.add(nestedContainer);

  // At this point the containter is at 0x0 with a height and width of 20.
  console.log(parentContainer.getBounds());

  parentContainer.setX(100);
  parentContainer.setY(100);

  // Ths container should have moved, but not changed in size.
  console.log(parentContainer.getBounds());
}


// ========== [bugs] 4704 scene time ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super('Example');
    }

    create ()
    {
        this.logTime = true;

        console.log('create', this.time.now);

        this.input.once('pointerdown', () => {
            this.scene.restart();
        });
    }

    update ()
    {
        if (this.logTime)
        {
            console.log('update', this.time.now);
            this.logTime = false;
        }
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


// ========== [bugs] 4793 tween restart ==========
new Phaser.Game({
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create,
        update: update
    }
});

var text, arrow, tween;

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('arrow', 'assets/sprites/arrow.png');
}

function create ()
{
    text = this.add.text(30, 20, '0', { font: '16px Courier', fill: '#00ff00' });

    this.add.image(700, 300, 'arrow').setAlpha(0.5);
    arrow = this.add.image(100, 300, 'arrow');

    tween = this.tweens.add({
        targets: arrow,
        x: 700,
        ease: 'Linear',
        duration: 1000
    });

    setInterval(() => {

        if (tween.state === 25)
        {
            console.log('pending_remove');
            tween.restart();
            console.log(tween.state);
        }
        else
        {
            tween.restart();
        }

    },
    1000);
}

function update ()
{
    text.setText('Progress : ' + tween.progress + '\nState    : ' + tween.state);
}


// ========== [bugs] 4878 audio mute ==========
var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    pixelArt: true,
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.audio('theme', [
        'assets/audio/oedipus_wizball_highscore.ogg',
        'assets/audio/oedipus_wizball_highscore.mp3'
    ]);

    this.load.image('wizball', 'assets/sprites/wizball.png');
}

function create ()
{
    this.add.image(400, 300, 'wizball').setScale(2);

    var music = this.sound.add('theme');

    music.play();

    var st = this.add.text(0, 50, "Tap to start sound - then tap this to toggle mute").setFontSize(24);

    st.setInteractive();

    st.on("pointerup", () => {
        this.sound.mute = !this.sound.mute;
        st.setText('tap to toggle mute. sound.mute = ' + this.sound.mute);
    });
}


// ========== [bugs] 4905 hit area debug ==========
var game = new Phaser.Game({
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
});

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('test', 'assets/sprites/p2.jpg');
    this.load.image('image', 'assets/sprites/32x32.png');
}

function create ()
{
    var image = new Phaser.GameObjects.Sprite(this, 400, 300, 'image');

    image.setInteractive({
      draggable: true,
      hitArea: new Phaser.Geom.Rectangle(10,10,20,20),
      hitAreaCallback: Phaser.Geom.Rectangle.Contains
    });

    this.add.existing(image);
    image.setScale(8, 8);
    // image.setOrigin(0,0);

    this.input.enableDebug(image, 0xffff00);

    // var actualHitArea = this.add.rectangle(image.x + 30, image.y + 30, 60, 60);
    // actualHitArea.setOrigin(0,0);
    // actualHitArea.setStrokeStyle(2, 0x00ff00);

    image.on('drag', function (pointer, dragX, dragY) {
        image.x = dragX;
        image.y = dragY;
    });
    image.on('pointerover', function () {
        this.setTint(0x00ff00);
    });
    image.on('pointerout', function () {
        this.clearTint();
    });

    const image2 = this.add.image(150, 150, 'test') // test image has 200x200 size for example
    image2.setScale(1.7);
    image2.setInteractive(new Phaser.Geom.Circle(160, 120, 80), Phaser.Geom.Circle.Contains);
    this.input.enableDebug(image2);
    image2.on('pointerover', function () {
        this.setTint(0x00ff00);
    });
    image2.on('pointerout', function () {
        this.clearTint();
    });

}


// ========== [bugs] 4910 video oncomplete ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

var vid1, vid2, vid3, vid4;
var debug1, debug2, debug3, debug4;

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    // this.load.video('wormhole', 'assets/video/wormhole.mp4');
    // this.load.video('skull', 'assets/video/skull.mp4');
    // this.load.video('underwater', 'assets/video/underwater.mp4');
    // this.load.video('pumpkins', 'assets/video/pumpkins.mp4');
    // this.load.video('mountains', 'assets/video/mountains.mp4');
    // this.load.video('fireworks', 'assets/video/fireworks.mp4');

    this.load.setCORS('anonymous');
    this.load.setBaseURL('https://labs.phaser.io');

    this.load.video('wormhole', 'assets/video/wormhole.mp4', 'canplaythrough', false);
    this.load.video('skull', 'assets/video/skull.mp4', 'canplaythrough', false);
    this.load.video('underwater', 'assets/video/underwater.mp4', 'canplaythrough', false);
    this.load.video('pumpkins', 'assets/video/pumpkins.mp4', 'canplaythrough', false);
    this.load.video('mountains', 'assets/video/mountains.mp4', 'canplaythrough', false);
    this.load.video('fireworks', 'assets/video/fireworks.mp4', 'canplaythrough', false);
    this.load.video('fireworks2', 'assets/video/fireworks.mp4', 'canplaythrough', false);
    this.load.video('fireworks3', 'assets/video/fireworks.mp4', 'canplaythrough', false);
    this.load.video('fireworks4', 'assets/video/fireworks.mp4', 'canplaythrough', false);

}

function create ()
{
    vid1 = this.add.video(0, 0, 'wormhole').setScale(0.5).setOrigin(0).setAlpha(0.1);
    vid2 = this.add.video(400, 0, 'skull').setScale(0.5).setOrigin(0).setAlpha(0.1);
    vid3 = this.add.video(0, 300, 'mountains').setScale(0.5).setOrigin(0).setAlpha(0.1);
    vid4 = this.add.video(400, 300, 'pumpkins').setScale(0.5).setOrigin(0).setAlpha(0.1);

    vid1.play(true);
    vid2.play(true);
    vid3.play(true);
    vid4.play(true);

    window.v1 = vid1;
    window.v2 = vid2;
    window.v3 = vid3;
    window.v4 = vid4;

    debug1 = this.add.text(10, 10);
    debug2 = this.add.text(10, 100);
    debug3 = this.add.text(10, 200);
    debug4 = this.add.text(10, 300);
}

function update ()
{
    debug1.setText([
        vid1.video.paused
    ]);

    debug2.setText([
        vid2.video.paused
    ]);

    debug3.setText([
        vid3.video.paused
    ]);

    debug4.setText([
        vid4.video.paused
    ]);


}



// ========== [bugs] 5222 points ==========
class MainScene extends Phaser.Scene {
    constructor() {
      super({ key: 'main' });
    }

    create() {

      const g = this.add.graphics();

      const line = new Phaser.Geom.Line(100, 100, 300, 100);

      g.lineStyle(1, 0xff0000);
      g.strokeLineShape(line);

    //   const points = Phaser.Geom.Line.GetPoints(line, 5);
      const points = Phaser.Geom.Line.GetPoints(line, 0, 64);

      points.forEach(point => {

        this.add.circle(point.x, point.y, 4, 0x00ff00);

      });

      //   this.add.line(0, 0, 100, 100, 300, 100, 0xff0000).setOrigin(0);

    //   this.add.rectangle(100, 100, 5, 5, 0x0000ff);
    //   this.add.rectangle(300, 100, 5, 5, 0x0000ff);

    //   Phaser.Actions.PlaceOnLine(balls, line);

    }

    update() {
    }
  }

  const config = {
    type: Phaser.AUTO,
    width: 640,
    height: 480,
    backgroundColor: '#000000',
    parent: 'game',
    scene: [MainScene]
  }
  const game = new Phaser.Game(config);


// ========== [bugs] 5399 resize mask ==========
class Demo extends Phaser.Scene
{
    constructor ()
    {
        super('demo');
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('logo', 'https://raw.githubusercontent.com/photonstorm/phaser3-typescript-project-template/master/dist/assets/phaser3-logo.png');
        this.load.image('libs', 'https://raw.githubusercontent.com/photonstorm/phaser3-typescript-project-template/master/dist/assets/libs.png');
        this.load.image('mask', 'https://raw.githubusercontent.com/photonstorm/phaser3-examples/master/public/assets/sprites/mask1.png');
    }

    create ()
    {
        const libImage = this.add.image(400, 300, 'libs');

        const logo = this.add.image(400, 300, 'logo');

        let maskSprite = this.make.sprite({ x: 400, y: 300, key: 'mask', add: false });
        let bitmapMask = new Phaser.Display.Masks.BitmapMask(this, maskSprite);
        logo.setMask(bitmapMask);
    }
}

const config = {
    type: Phaser.WEBGL,
    backgroundColor: '#125555',
    width: 800,
    height: 600,
    pixelArt: true,
    scale: {
      mode: Phaser.Scale.ScaleModes.RESIZE,
    },
    scene: Demo
};

const game = new Phaser.Game(config);


// ========== [bugs] 5420 plugin ==========
const frag = `\
#ifdef GL_FRAGMENT_PRECISION_HIGH
#define highmedp highp
#else
#define highmedp mediump
#endif
precision highmedp float;
// Scene buffer
uniform sampler2D uMainSampler;
varying vec2 outTexCoord;
// Effect parameters
uniform float intensity;
void main (void) {
  vec4 front = texture2D(uMainSampler, outTexCoord);
  float gray = dot(front.rgb, vec3(0.299, 0.587, 0.114));
  gl_FragColor = mix(front, vec4(gray, gray, gray, front.a), intensity);
}\
`;

class GrayScalePostFxPipeline extends Phaser.Renderer.WebGL.Pipelines.PostFXPipeline {
    constructor(game) {
        super({
            game: game,
            renderTarget: true,
            fragShader: frag,
            uniforms: [
                'uMainSampler',
                'intensity'
            ]
        });

        this._intensity = 1;
    }

    onPreRender() {
        this.set1f('intensity', this._intensity);
    }

    // intensity
    get intensity() {
        return this._intensity;
    }

    set intensity(value) {
        this._intensity = Clamp(value, 0, 1);
    }

    setIntensity(value) {
        this.intensity = value;
        return this;
    }
}

class GrayScalePipelinePlugin extends Phaser.Plugins.BasePlugin {

    constructor(pluginManager) {
        super(pluginManager);
    }

    start() {

        console.log('plugin start');

        var eventEmitter = this.game.events;

        eventEmitter.on('destroy', this.destroy, this);

        this.game.renderer.pipelines.addPostPipeline('rexGrayScalePostFx', GrayScalePostFxPipeline);
    }
}

class Demo extends Phaser.Scene {
    constructor() {
        super({
            key: 'examples'
        })
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bob', 'assets/sprites/apple.png');
    }

    create() {
        this.add.sprite(200, 200, 'bob');
        this.add.sprite(400, 200, 'bob');
        this.add.sprite(600, 200, 'bob');

        this.cameras.main.setPostPipeline(GrayScalePostFxPipeline);
    }
}

var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Demo,
    plugins: {
        global: [{
            key: 'rexGrayScalePipeline',
            plugin: GrayScalePipelinePlugin,
            start: true
        }]
    }
};

var game = new Phaser.Game(config);


// ========== [bugs] 5423 rt to shader ==========
function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('apple', 'assets/sprites/apple.png');
    this.load.image('metal', 'assets/textures/alien-metal.jpg');
    this.load.glsl('bundle', 'assets/shaders/bundle.glsl.js');
}

function create()
{
    const rt = this.add.renderTexture(0, 0, 512, 512).setVisible(false);

    rt.fill(0x00066, 1, 0, 0, 512, 512);

    for (var i = 0; i < 64; i++)
    {
        rt.draw('apple', Phaser.Math.Between(50, 462), Phaser.Math.Between(50, 462));
    }

    rt.saveTexture('rt');

    const shader = this.add.shader('Tunnel', 400, 300, 800, 600, [ 'rt' ]);
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        preload: preload,
        create: create
    }
  };

const game = new Phaser.Game(config);


// ========== [bugs] 5426 rt canvas alpha ==========
var config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    width: 1200,
    height: 600,
    backgroundColor: '#2d2d88',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('bg', 'assets/pics/purple-dots.png');
    this.load.image('nayuki', 'assets/pics/nayuki.png');
}

function create ()
{
    var bob = this.make.image({ key: 'nayuki' }, false).setOrigin(0, 0);

    // var rt = this.add.renderTexture(400, 300, 800, 600).setOrigin(0.5, 0.5);
    var rt = this.add.renderTexture(0, 0, 800, 600);

    // rt.draw('bg', 0, 0);

    // rt.drawFrame('nayuki');

    rt.draw(bob, 0, 0);

    // this.add.image(0, 0, 'nayuki').setOrigin(0, 0);

    // var b = this.add.image(0, 0, 'bg').setOrigin(0, 0).setAlpha(1);

    // this.input.on('pointerdown', () => {

    //     b.visible = !b.visible;

    // });


}


// ========== [bugs] 5429 stroke ==========
var config = {
    width: 800,
    height: 600,
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: {
        create: create
    }
};

var game = new Phaser.Game(config);

function arc (g, x, y, radius, startAngle, endAngle, anticlockwise, overshoot)
{
    if (anticlockwise === undefined) { anticlockwise = false; }
    if (overshoot === undefined) { overshoot = 0; }

    g.commandBuffer.push(
        0,
        x, y, radius, startAngle, endAngle, anticlockwise, overshoot
    );
}

function strokeRoundedRect (g, x, y, width, height, radius)
{
    if (radius === undefined) { radius = 20; }

    var tl = radius;
    var tr = radius;
    var bl = radius;
    var br = radius;

    var maxRadius = Math.min(width, height) / 2;

    if (typeof radius !== 'number')
    {
        tl = Phaser.Utils.Objects.GetFastValue(radius, 'tl', 20);
        tr = Phaser.Utils.Objects.GetFastValue(radius, 'tr', 20);
        bl = Phaser.Utils.Objects.GetFastValue(radius, 'bl', 20);
        br = Phaser.Utils.Objects.GetFastValue(radius, 'br', 20);
    }

    tl = Math.min(tl, maxRadius);
    tr = Math.min(tr, maxRadius);
    bl = Math.min(bl, maxRadius);
    br = Math.min(br, maxRadius);

    g.beginPath();
    // g.moveTo(x + tl, y);
    // g.lineTo(x + width - tr, y);
    g.moveTo(480, y);
    // g.moveTo(x + width - tr, y);

    // g.arc(x + width - tr, y + tr, tr, -Phaser.Math.TAU, 0);

    //  The issue is a moveTo that ends on the exact same x as the arc - if they differ, even slightly, it renders fine

    g.commandBuffer.push(
        0,
        x + width - tr, y + tr, tr, -Phaser.Math.TAU, 0, false, 0
    );

    // g.lineTo(x + width, y + height - br);
    // g.moveTo(x + width, y + height - br);
    // g.arc(x + width - br, y + height - br, br, 0, Phaser.Math.TAU);
    // g.lineTo(x + bl, y + height);
    // g.moveTo(x + bl, y + height);
    // g.arc(x + bl, y + height - bl, bl, Phaser.Math.TAU, Math.PI);
    // g.lineTo(x, y + tl);
    // g.moveTo(x, y + tl);
    // g.arc(x + tl, y + tl, tl, -Math.PI, -Phaser.Math.TAU);
    g.strokePath();
}

function create ()
{
    this.add.text(500, 32, 'v16');

    var graphics = this.add.graphics();

    graphics.lineStyle(6, 0xffff00, 1);
    graphics.strokeRoundedRect(200, 140, 300, 100);

    // strokeRoundedRect(graphics, 200, 140, 300, 100);
}


// ========== [bugs] 5441 poly bounds ==========
class Test extends Phaser.Scene
{
    create ()
    {
        var redPoly = this.add.polygon(100,100, [[-20,-20], [20, -20], [20, 20], [-20,20]]).setStrokeStyle(1, 0xff0000);

        var greenPoly = this.add.polygon(100,100, [[0,0], [40, 0], [40, 40], [0,40]]).setStrokeStyle(1, 0x00ff00);

            // console.log("Red:", redPoly)
            // console.log("Green:", greenPoly)

        console.log("Red Polygon bounds:", redPoly.getBounds());
        console.log("Green Polygon bounds:", greenPoly.getBounds());

        var p1 = new Phaser.Geom.Polygon([[-20,-20], [20, -20], [20, 20], [-20,20]]);
        var b1 = Phaser.Geom.Polygon.GetAABB(p1);

        console.log(b1);

    }
}

var game = new Phaser.Game({
    width: 800,
    height: 600,
    type: Phaser.AUTO,
    parent: 'phaser-example',
    backgroundColor: "#242424",
    scene: Test
});


// ========== [bugs] 5445 rt snapshot ==========
class Test extends Phaser.Scene {

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('image0', 'assets/pics/ra-einstein.png');
        this.load.image('image1', 'assets/sprites/mushroom2.png');
    }

    create ()
    {
        this.add.tileSprite(400, 300, 800, 600, 'image1');

        const text = this.add.text(10, 10, "Hello!", {
			fontSize: "48px"
		});

		const renderTextrure = this.add.renderTexture(10, 100, 300, 300);

        renderTextrure.draw(text);

        this.input.once('pointerdown', () => {

            this.sys.renderer.snapshot(img => {
                img.style.position = "fixed";
                img.style.left = window.innerWidth / 2 - 350 + "px";
                img.style.top = window.innerHeight / 2 - 150 + "px";
                img.style.border = "solid 1px red";
                document.body.appendChild(img);
            });

            /*
            renderTextrure.snapshot(img => {
                img.style.position = "fixed";
                img.style.left = window.innerWidth / 2 - 350 + "px";
                img.style.top = window.innerHeight / 2 - 150 + "px";
                img.style.border = "solid 1px red";
                document.body.appendChild(img);
            });
            */

        });
	}
}

var game = new Phaser.Game({
    width: 800,
    height: 600,
    type: Phaser.AUTO,
    parent: 'phaser-example',
    backgroundColor: "#242424",
    scene: Test
});


// ========== [bugs] 5452 light fill ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('mushroom', 'assets/particles/glass.png');
    }

    create ()
    {
        this.add.image(200, 300, 'mushroom').setPipeline("Light2D");
        this.add.image(400, 300, 'mushroom').setTint(0xff00ff).setPipeline("Light2D");
        this.add.image(600, 300, 'mushroom').setTintFill(0xff00ff).setPipeline("Light2D");

        this.lights.enable()
        this.lights.setAmbientColor("#0x999999")

        this.lights.addLight(200, 300, 1000, undefined, 2)
        this.lights.addLight(400, 300, 1000, undefined, 2)
        this.lights.addLight(600, 300, 1000, undefined, 2)
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    scene: [ Example ]
};

const game = new Phaser.Game(config);


// ========== [bugs] 5454 tween play ==========
new Phaser.Game({
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
});

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('arrow', 'assets/sprites/arrow.png');
}

function create ()
{
    this.add.image(700, 300, 'arrow').setAlpha(0.5);

    const arrow = this.add.image(100, 300, 'arrow');

    const tween = this.tweens.add({
      targets: arrow,
      x: 600,
      duration: 1000,
      loop: -1
    });

    tween.play();
}


// ========== [bugs] 5456 memory ==========
class Scene1 extends Phaser.Scene {
    constructor() {
        super("scene1");
    }

    preload() {
        for (let i = 1; i<= 500; i++) {
            // this.load.image('apple' + i, 'assets/sprites/apple.png')
            this.load.image('apple' + i, 'assets/pics/uv-grid.jpg')
        }
    }

    create() {

        this.add.text(100, 100, 'Scene 1', { color: '#00ff00', align: 'left' });

        for (let i = 1; i <= 32; i++)
        {
            let x = Phaser.Math.Between(0, 800);
            let y = Phaser.Math.Between(0, 600);

            this.add.image(x, y, 'apple' + i);
        }

        this.input.once('pointerdown', () => {

            for (let i = 1; i<= 500; i++)
            {
                this.textures.remove('apple' + i)
            }

            this.scene.start('scene2');

        });
    }
}

class Scene2 extends Phaser.Scene {
    constructor() {
        super("scene2");
    }

    create() {

        this.add.text(100, 100, 'Textures Cleared', { color: '#00ff00', align: 'left' });

        this.input.once('pointerdown', () => {

            this.scene.start('scene3');

        });

    }
}

class Scene3 extends Phaser.Scene {
    constructor() {
        super("scene3");
    }

    create() {

        this.add.text(100, 100, 'Click to start', { color: '#00ff00', align: 'left' });

        this.input.once('pointerdown', () => {

            this.scene.start('scene1');

        });

    }
}

var gameConfig = {
    type: Phaser.CANVAS,
    scale: {
        width: 800,
        height: 600
    },
    parent: 'phaser-example',
    antialias: true,
    mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    scene: [Scene3, Scene1, Scene2]
}

new Phaser.Game(gameConfig);


// ========== [bugs] 5464 scene restart ==========
function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('apple', 'assets/sprites/apple.png');
    this.load.image('image1', 'assets/sprites/mushroom2.png');
}

function create()
{
    this.add.tileSprite(400, 300, 800, 600, 'apple');

    let x = Phaser.Math.Between(100, 400);

    this.add.text(x, 100, 'Phaser', { fontFamily: 'Arial', fontSize: 64, color: '#00ff00' });

    this.add.text(x, 200, 'Phaser', { fontFamily: 'Arial', fontSize: 64, color: '#00ff00' });

    this.add.text(x, 300, 'Phaser', { fontFamily: 'Arial', fontSize: 64, color: '#00ff00' });

    this.input.once('pointerdown', () => {

        this.scene.restart();

        console.log('restarted');

    });
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        preload: preload,
        create: create
    }
  };

const game = new Phaser.Game(config);


// ========== [bugs] 5464 text ==========
function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('apple', 'assets/sprites/apple.png');
}

function create()
{
    this.add.text(100, 100, 'Phaser', { fontFamily: 'Arial', fontSize: 64, color: '#00ff00' });

    let t = this.add.text(100, 200, 'Phaser', { fontFamily: 'Arial', fontSize: 64, color: '#00ff00' });

    this.add.text(100, 300, 'Phaser', { fontFamily: 'Arial', fontSize: 64, color: '#00ff00' });

    this.input.once('pointerdown', () => {

        t.destroy();

    });
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        preload: preload,
        create: create
    }
  };

const game = new Phaser.Game(config);


// ========== [bugs] 5476 light depth ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super('Example');
        this.character = null;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('logo', 'assets/sprites/phaser2.png')
        this.load.image('particle', 'assets/particles/yellow.png')
    }

    create ()
    {
        this.lights.enable()
        this.lights.setAmbientColor(0x000000)

        this.cursorKeys = this.input.keyboard.createCursorKeys()

        this.light = this.lights.addLight(0, 0, 300, 0xffffff, 3)
        this.character = this.add.image(500, 600, 'particle')

        const image = this.add.image(500, 500, 'logo')

        this.add.image(500, 300, 'particle')

        image.setDepth(image.y).setPipeline('Light2D')
    }

    update ()
    {
        if (this.light && this.character)
        {
            const { x, y } = this.character
            this.light.setPosition(x, y)
        }

        if (this.character)
        {
            if (this.cursorKeys)
            {
                if (this.cursorKeys.down.isDown) 	this.character.y += 3
                if (this.cursorKeys.up.isDown) 		this.character.y -= 3
                if (this.cursorKeys.left.isDown) 	this.character.x -= 3
                if (this.cursorKeys.right.isDown) this.character.x += 3
            }
            this.character.setDepth(this.character.y)
        }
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


// ========== [bugs] 5478 display none ==========
var config = {
    type: Phaser.AUTO,
    scale: {
        mode: Phaser.Scale.RESIZE,
      width: 800,
      height: 600
    },
    parent: 'phaser-example',
    physics: {
      default: "arcade",
      arcade: {
        gravity: { y: 200 }
      }
    },
    scene: {
      preload: preload,
      create: create
    }
  };

  var game = new Phaser.Game(config);

  function preload() {
    this.load.image("sky", "assets/skies/space3.png");
    this.load.image("logo", "assets/sprites/phaser3-logo.png");
    this.load.image("red", "assets/particles/red.png");
  }

  function create() {
    this.add.image(400, 300, "sky");

    var particles = this.add.particles("red");

    var emitter = particles.createEmitter({
      speed: 100,
      scale: { start: 1, end: 0 },
      blendMode: "ADD"
    });

    var logo = this.physics.add.image(400, 100, "logo");

    logo.setVelocity(100, 200);
    logo.setBounce(1, 1);
    logo.setCollideWorldBounds(true);

    emitter.startFollow(logo);

}

    let button = document.createElement('button');
    button.textContent = 'Toggle';
    document.body.appendChild(button);

let isHidden = false;
  const div = document.getElementById('phaser-example');
  button.addEventListener("click", () => {
    isHidden = !isHidden;
    div.style.display = isHidden ? "block" : "none";
  });


// ========== [bugs] 5483 layer input ==========
class Example extends Phaser.Scene {
    constructor() {
      super();
    }

    preload() {
      this.load.image(
        "elephant", "assets/sprites/elephant.png"
      );
    }

    create() {
      const elephant1 = this.add.sprite(100, 100, "elephant");
      const elephant2 = this.add.sprite(130, 120, "elephant");
      elephant1.depth = 2;
      elephant1.setInteractive({
        pixelPerfect: false,
        useHandCursor: true
      });
      elephant2.depth = 3;
      elephant2.setInteractive({
        pixelPerfect: false,
        useHandCursor: true
      });
      elephant1.on('pointerdown', function (){
        alert("elephant 1");
      });
      elephant2.on('pointerdown', function (){
        alert("elephant 2");
      });

      const layer = this.add.layer();

      // remove the line below and the alerts work as expected
      layer.add([elephant1, elephant2]);
    }
  }

  const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: "#2d2d2d",
    parent: "phaser-example",
    scene: Example
  };

  const game = new Phaser.Game(config);


// ========== [bugs] 5489 container input ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#010101',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('buttonBG', 'assets/sprites/button-bg.png');
    this.load.image('buttonText', 'assets/sprites/button-text.png');
}

function create ()
{
    var bg = this.add.image(0, 0, 'buttonBG');
    var bg2 = this.add.image(200, 400, 'buttonBG');
    var text = this.add.image(0, 0, 'buttonText');

    bg.setInteractive({ draggable: true });
    bg2.setInteractive({ draggable: true });

    var container = this.add.container(400, 100, [ bg, text ]);

    bg2.on('pointerdown', function () {

        console.log('Clicked button 2');

    });

    bg.on('pointerdown', function () {

        console.log('Clicked button');

    });

    bg.on('pointerover', function () {

        this.setTint(0xff44ff);

    });

    bg.on('pointerout', function () {

        this.clearTint();

    });

    console.log('bg', bg.displayList);
    console.log('bg2', bg2.displayList);

    var graphics = this.add.graphics();

    graphics.width = 1024 * 16;
    graphics.height = 1024 * 16;

    graphics.setInteractive({
        draggable: true
    });
}


// ========== [bugs] 5493 spine blue ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super({
            pack: {
                files: [
                    { type: 'scenePlugin', key: 'SpinePlugin', url: 'plugins/3.8.95/SpinePluginDebug.js', sceneKey: 'spine' }
                ]
            }
        });
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('logo', 'assets/sprites/phaser.png');

        this.load.setPath('assets/spine/3.8/demos/');

        this.load.spine('set1', 'demos.json', [ 'atlas1.atlas' ], true);
    }

    create ()
    {
        this.add.image(0, 0, 'logo').setOrigin(0);

        this.add.ellipse(130, 200, 96, 128, 0xffffff);

        // this.add.image(300, 0, 'logo').setOrigin(0);

        this.add.spine(460, 600, 'set1.spineboy', 'idle', true);

        this.add.image(500, 0, 'logo').setOrigin(0);
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 5494 iso cull ==========
var config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

var controls;
var layer;
var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('tiles', 'assets/tilemaps/iso/iso-64x64-outside.png');
}


function fillLayer() {
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        layer.putTileAt(0, i, j);
      }
    }
  }

function create ()
{
    var map = this.make.tilemap({ tileWidth: 64, tileHeight: 64  });
    map.orientation = 1;

    var tileset1 = map.addTilesetImage('iso-64x64-outside', 'tiles');

    layer = map.createBlankLayer('ground', tileset1);

    // layer.setSkipCull(true);

    console.log(layer);

    var cursors = this.input.keyboard.createCursorKeys();

    // this.cameras.main.setScroll(-340, -100);

    fillLayer();

    var controlConfig = {
        camera: this.cameras.main,
        left: cursors.left,
        right: cursors.right,
        up: cursors.up,
        down: cursors.down,
        acceleration: 0.04,
        drag: 0.0005,
        maxSpeed: 0.7
    };

    controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);
}

function update (time, delta)
{
    controls.update(delta);
}


// ========== [bugs] 5501 bitmap text ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('desyrel', 'assets/fonts/bitmap/desyrel.png', 'assets/fonts/bitmap/desyrel.xml');
        this.load.bitmapFont('lato', 'assets/fonts/bitmap/lato_0.png', 'assets/fonts/bitmap/lato.xml');
    }

    create ()
    {
        const t1 = this.add.bitmapText(0, 0, 'desyrel', 'The desyrel font');
        const t2 = this.add.bitmapText(0, 100, 'lato', 'The lato font');

        console.log(t1);
        console.log(t2);
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: [ Example ]
};

const game = new Phaser.Game(config);


// ========== [bugs] 5507 always enabled ==========
var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        create: create
    }
};

var game = new Phaser.Game(config);

function create()
{
    //  Test 1

    /*
    var invisibleRect = this.add.rectangle(400, 300, 300, 300, 0x00ff00);
    var rect = this.add.rectangle(400, 300, 256, 256, 0x0000ff);
    var text = this.add.text(128, 128, "0").setFontSize(28);
    var count = 0;

    invisibleRect.name = 'invis';
    invisibleRect.setInteractive();
    invisibleRect.input.alwaysEnabled = true;

    invisibleRect.on('pointerdown', function () {
        count++;
        text.text = count.toString();
    });

    rect.name = 'rect';
    rect.setInteractive();

    invisibleRect.alpha = 0;

    // invisibleRect.setDepth(0);
    rect.setDepth(-1);
    */

    //  Test 2
    var invisibleRect = this.add.rectangle(400, 300, 300, 300, 0x00ff00);
    var rect = this.add.rectangle(400, 300, 256, 256, 0x0000ff).setAlpha(0.5);
    var rect2 = this.add.rectangle(350, 300, 256, 256, 0xff0000).setAlpha(0.5);
    var text = this.add.text(128, 128, "0").setFontSize(28);
    var count = 0;

    invisibleRect.name = 'invis';
    invisibleRect.setInteractive();
    invisibleRect.input.alwaysEnabled = true;

    invisibleRect.on('pointerdown', function () {
        count++;
        text.text = count.toString();
    });

    rect.name = 'rect1';
    rect.setInteractive();

    rect2.name = "rect2"
    rect2.setInteractive();

    invisibleRect.alpha = 0;
    // invisibleRect.alpha = 0.3;

    invisibleRect.setDepth(3);
    rect.setDepth(2);
    rect2.setDepth(1);

    console.log(this.input);
}


// ========== [bugs] 5508 input ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#010101',
    parent: 'phaser-example',
    scene: {
    preload: preload,
    create: create
    }
    };
    var game = new Phaser.Game(config);
    function preload () {
    this.load.image('lemming', 'assets/sprites/lemming.png');
    }
    function create () {
    // if you comment this line, pointerdown will work as expected
    const dropArea = this.add.sprite(400, 320, 'lemming').setInteractive({dropZone: true});
    const container = this.add.container(400, 300);
    const sprite0 = this.add.sprite(0, 0, 'lemming');
    container.add(sprite0).setSize(64, 64)
    .setInteractive()
    .on('pointerdown', () => console.log('I will never happen :-('));;
    }


// ========== [bugs] 5509 rt tint ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brain', 'assets/sprites/beer.png');
    }

    create ()
    {
        const rt = this.add.renderTexture(200, 300, 256, 256);

        const sprite = this.add.image(400, 300, 'brain');

        sprite.setTint(0xff0000);

        rt.fill(0x00ff00);

        rt.draw('brain', 0, 0, 1, 0xff0000);
        rt.draw(sprite, 128, 128);
    }
}

new Phaser.Game({
  width: 800,
  height: 600,
  type: Phaser.WEBGL,
  parent: 'phaser-example',
  scene: Example
});


// ========== [bugs] 5522 lights ==========
var config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};


var game = new Phaser.Game(config);

var tilesprite;

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('brick', ['assets/normal-maps/brick.jpg', 'assets/normal-maps/brick_n.png']);
}

function create ()
{
    tilesprite = this.add.tileSprite(400, 300, 800, 600, 'brick').setPipeline('Light2D');

    this.lights.enable();
    this.lights.setAmbientColor(0x808080);

    var spotlight = this.lights.addLight(400, 300, 280).setIntensity(3);

    this.input.on('pointermove', function (pointer) {

        spotlight.x = pointer.x;
        spotlight.y = pointer.y;

    });

    var i = 0;

    this.input.on('pointerdown', (pointer) => {

        if (i === 1) {
            //this.lights.enable();
            this.lights.active = true;
            i = 0;
        } else {
            //this.lights.disable();
            this.lights.active = false;
            i = 1;
        }
    });
}

function update ()
{
    tilesprite.tilePositionX += 0.3;
    tilesprite.tilePositionY += 0.6;
}


// ========== [bugs] 5538 dom input ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super('Example');
    }

    create ()
    {
        let textbutton = this.add.text(50, 50, "Text", { font: '64px Courier' });

        textbutton.setInteractive();

        let x = 0;

        textbutton.on('pointerup', () => {
            console.log('clicked text object');
            this.add.text(100, 100 + 50 * x, "inserted", { font: '64px Courier' });
            x++;
        });

        var div = document.createElement('div');
        div.setAttribute("style", "color: white; font: 48px Arial;");
        div.innerText = "DOM Element";

        let el = this.add.dom(500, 80, div);

        el.addListener('click');

        el.on('click', (event) => {

            console.log('clicked dom thingy');

            el.destroy();

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example,
    dom: {
        createContainer: true
    }
};

const game = new Phaser.Game(config);


// ========== [bugs] 5538 ios input ==========
class Example extends Phaser.Scene {
    constructor() {
        super({ key: 'Example' });
    }
    create() {
        let textbutton = this.add.text(50, 50, "Text", { font: '64px Courier' });
        textbutton.setInteractive();
        let self = this;
        let x = 0;
        textbutton.on('pointerup', function (event) {
            self.add.text(100, 100 + 50 * x, "inserted", { font: '64px Courier' });
            x++;
            // el.destroy()    //does not cause the issue either
        });
        var div = document.createElement('div');
        div.setAttribute("style", "color: white; font: 48px Arial;");
        div.innerText = "DOM Element";
        let el = this.add.dom(500, 80, div);
        //after the following event handler is called, the event handler for "textbutton" above does not get called any further
        div.addEventListener('pointerup', function (event) {
            textbutton.text = 'boom';
            el.destroy();
            // div.remove() //causes the same issue
        });
        // el.destroy()  //if "el" is destroyed outside of event handler, the issue does not arise
    }
}
const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#220000',
    parent: 'phaser-example',
    scene: [Example],
    dom: {
        createContainer: true
    },
};
const game = new Phaser.Game(config);


// ========== [bugs] 5563 fbo ==========
class MyGame extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('logo', 'assets/sprites/phaser2.png');
    }

    create ()
    {
        this.logo = this.add.image(200, 200, 'logo');
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: MyGame,
    scale: {
        mode: Phaser.Scale.RESIZE
    }
};

const game = new Phaser.Game(config);


// ========== [bugs] 5570 mesh ==========
var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
  this.load.image('powerups', 'assets/obj/powerups.png');
  this.load.obj('skull', 'assets/obj/skull.obj');
}

function create ()
{
    const mesh = this.add.mesh(400, 300, 'powerups');

    mesh.addVerticesFromObj('skull', 0.1);

    mesh.panZ(7);
    mesh.modelRotation.y += 0.5;

    this.debug = this.add.graphics().setScrollFactor(0);

    this.input.keyboard.on('keydown-D', () => {

        if (mesh.debugCallback)
        {
            mesh.setDebug();
        }
        else
        {
            mesh.setDebug(this.debug);
        }

    });

    const rotateRate = 1;
    const panRate = 1;
    const zoomRate = 4;

    this.input.on('pointermove', pointer => {

        if (!pointer.isDown)
        {
            return;
        }

        if (!pointer.event.shiftKey)
        {
            mesh.modelRotation.y += pointer.velocity.x * (rotateRate / 800);
            mesh.modelRotation.x += pointer.velocity.y * (rotateRate / 600);
        }
        else
        {
            mesh.panX(pointer.velocity.x * (panRate / 800));
            mesh.panY(pointer.velocity.y * (panRate / 600));
        }

    });

    this.input.on('wheel', (pointer, over, deltaX, deltaY, deltaZ) => {

        mesh.panZ(deltaY * (zoomRate / 600));

    });

    this.mesh = mesh;

    const cursors = this.input.keyboard.createCursorKeys();

    const controlConfig = {
        camera: this.cameras.main,
        left: cursors.left,
        right: cursors.right,
        up: cursors.up,
        down: cursors.down,
        zoomIn: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Q),
        zoomOut: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E),
        acceleration: 0.06,
        drag: 0.0005,
        maxSpeed: 1.0
    };

    this.controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);

    this.t = this.add.text(10, 10).setScrollFactor(0);

    window.cam = this.cameras.main;
}

function update (time, delta)
{
    this.controls.update(delta);

    this.debug.clear();
    this.debug.lineStyle(1, 0x00ff00);

    this.t.text = this.mesh.totalRendered;
}


// ========== [bugs] 5571 line to line ==========
function create()
{
    const line1 = new Phaser.Geom.Line(100, 100, 200, 200);
    const line2 = new Phaser.Geom.Line(300, 100, 300, 300);

    const result = Phaser.Geom.Intersects.GetLineToLine(line1, line2);

    console.log(result);
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        create: create
    }
  };

const game = new Phaser.Game(config);


// ========== [bugs] 5572 ff audio ==========
var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.audio('sfx', [ 'assets/audio/stage_sfx2.mp3' ]);
}

function create ()
{
    var sound1 = this.sound.add('sfx');

    sound1.play();
}


// ========== [bugs] 5576 destroy group ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.spritesheet('invader2', 'assets/tests/invaders/invader2.png', { frameWidth: 44, frameHeight: 32 });
}

function create ()
{
    var invaders = this.add.group([
        { key: 'invader2', frame: 0, repeat: 10, setXY: { x: 32, y: 148, stepX: 52 } },
        { key: 'invader2', frame: 0, repeat: 10, setXY: { x: 32, y: 148 + 48, stepX: 52 } }
    ]);

    invaders.runChildUpdate = true;

    Phaser.Actions.IncX(invaders.getChildren(), 100);
    Phaser.Actions.SetTint(invaders.getChildren(), 0x00ff00);

    this.input.once('pointerdown', () => {

        console.log('Group destroyed');

        invaders.destroy();

    });
}


// ========== [bugs] 5592 pointer move ==========
class Demo extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        this.input.on('pointermove', () => {
            console.log('move');
        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 400,
    height: 300,
    scene: Demo,
    backgroundColor: 0x444444
};

const game = new Phaser.Game(config);


// ========== [bugs] 5596 spine canvas ==========
let spineboy
let container

class Example extends Phaser.Scene
{
    constructor ()
    {
        super({
            pack: {
                files: [
                    { type: 'scenePlugin', key: 'SpinePlugin', url: 'plugins/3.8.95/SpinePluginDebug.js', sceneKey: 'spine' }
                ]
            }
        });
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('logo', 'assets/sprites/phaser.png');
        this.load.setPath('assets/spine/3.8/demos/');
        this.load.spine('set1', 'demos.json', [ 'atlas1.atlas' ], true);
    }

    create ()
    {
        this.add.image(0, 0, 'logo').setOrigin(0);
        container = this.add.spineContainer()
        spineboy = this.add.spine(400, 600, 'set1.spineboy', 'idle', true);
        container.add(spineboy)

        container.setScale(0.5)
    }

    update(time, delta)
    {
        this.cameras.main.setZoom(Math.sin(time / 1000));
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 5603 rt mac os ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('wheel', 'assets/pics/large-color-wheel.png');
    }

    create ()
    {
        this.add.image(400, 300, 'wheel');

        // this.texture = this.textures.addDynamicTexture('test', 800, 600);

        this.texture = this.add.renderTexture(400, 300, 100, 100);
    }

    update ()
    {
        this.texture.beginDraw();
        this.texture.endDraw();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 5608 hex tile ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('tiles', 'assets/tilemaps/iso/tilesets/hex-tiles.png');
        this.load.tilemapTiledJSON('map', 'assets/tilemaps/hex/10x10-test.json');
    }

    create ()
    {
        const map = this.add.tilemap('map');

        const tileset = map.addTilesetImage('hex-tiles', 'tiles');

        const layer = map.createLayer('Tile Layer 1', tileset);

        // layer.setScale(2.8, 1.4);

        const cursors = this.input.keyboard.createCursorKeys();

        const controlConfig = {
            camera: this.cameras.main,
            left: cursors.left,
            right: cursors.right,
            up: cursors.up,
            down: cursors.down,
            zoomIn: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Q),
            zoomOut: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E),
            acceleration: 0.02,
            drag: 0.0005,
            maxSpeed: 0.7
        };

        this.controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);

        const cols = [
            0xff0000,
            0x00ff00,
            0x0000ff,
            0xff00ff,
            0xffff00,
            0x00ffff
        ];

        let c = 0;

        this.input.on('pointerdown', pointer => {

            const tile = layer.getTileAtWorldXY(pointer.worldX, pointer.worldY);

            if (tile)
            {
                tile.tint = cols[c];

                c++;

                if (c === cols.length)
                {
                    c = 0;
                }
            }

        });
    }

    update (time, delta)
    {
        this.controls.update(delta);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 5617 debug 1 ==========
class Example extends Phaser.Scene
{
    info;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/sprites');

        this.load.image('blockAP');
        this.load.image('blockBP');
        this.load.image('blockANP');
        this.load.image('blockBNP');
        this.load.image('blockANM');
        this.load.image('blockBNM');
    }

    create ()
    {
        let colliderSet = false;

        const setVelocity = (body, v) =>
        {
            if (colliderSet)
            {
                body.setVelocityY(v);
            }
            else
            {
                this.info.setColor('#ff0000');
            }
        };

        this.physics.world.setBounds(0, 0, 800 + 256, 600);

        //  Test 1

        const test1A = this.physics.add.image(80, 500, 'blockAP').setCollideWorldBounds().setInteractive();
        const test1B = this.physics.add.image(80, 150, 'blockBP').setCollideWorldBounds().setInteractive();

        test1A.setBounce(0.5);
        test1B.setBounce(0.5);
        test1A.setCircle(32);
        test1B.setCircle(32);

        test1A.on('pointerdown', () =>
        {
            setVelocity(test1A, -200);
        });

        test1B.on('pointerdown', () =>
        {
            setVelocity(test1B, 200);
        });

        //  Test 2

        const test2A = this.physics.add.image(208, 500, 'blockANP').setCollideWorldBounds().setInteractive();
        const test2B = this.physics.add.image(208, 150, 'blockBNP').setCollideWorldBounds().setInteractive();

        test2A.setBounce(0.5);
        test2B.setBounce(0.5);
        test2A.setPushable(false);
        test2B.setPushable(false);
        test2A.setCircle(32);
        test2B.setCircle(32);

        test2A.on('pointerdown', () =>
        {
            setVelocity(test2A, -200);
        });

        test2B.on('pointerdown', () =>
        {
            setVelocity(test2B, 200);
        });

        //  Test 3

        const test3A = this.physics.add.image(336, 500, 'blockAP').setCollideWorldBounds().setInteractive();
        const test3B = this.physics.add.image(336, 150, 'blockBNP').setCollideWorldBounds().setInteractive();

        test3A.setBounce(0.5);
        test3B.setBounce(0.5);
        test3B.setPushable(false);
        test3A.setCircle(32);
        test3B.setCircle(32);

        test3A.on('pointerdown', () =>
        {
            setVelocity(test3A, -200);
        });

        test3B.on('pointerdown', () =>
        {
            setVelocity(test3B, 200);
        });

        //  Test 4

        const test4A = this.physics.add.image(464, 500, 'blockANP').setCollideWorldBounds().setInteractive();
        const test4B = this.physics.add.image(464, 150, 'blockBP').setCollideWorldBounds().setInteractive();

        test4A.setBounce(0.5);
        test4B.setBounce(0.5);
        test4A.setPushable(false);
        test4A.setCircle(32);
        test4B.setCircle(32);

        test4A.on('pointerdown', () =>
        {
            setVelocity(test4A, -200);
        });

        test4B.on('pointerdown', () =>
        {
            setVelocity(test4B, 200);
        });

        //  Test 5

        const test5A = this.physics.add.image(592, 500, 'blockAP').setCollideWorldBounds().setInteractive();
        const test5B = this.physics.add.image(592, 150, 'blockBNM').setCollideWorldBounds().setInteractive();

        test5A.setBounce(0.5);
        test5B.setBounce(0.5);
        test5B.setImmovable(true);
        test5A.setCircle(32);
        test5B.setCircle(32);

        test5A.on('pointerdown', () =>
        {
            setVelocity(test5A, -200);
        });

        test5B.on('pointerdown', () =>
        {
            setVelocity(test5B, 200);
        });

        //  Test 6

        const test6A = this.physics.add.image(720, 500, 'blockANP').setCollideWorldBounds().setInteractive();
        const test6B = this.physics.add.image(720, 150, 'blockBNM').setCollideWorldBounds().setInteractive();

        test6A.setBounce(0.5);
        test6B.setBounce(0.5);
        test6A.setPushable(false);
        test6B.setImmovable(true);
        test6A.setCircle(32);
        test6B.setCircle(32);

        test6A.on('pointerdown', () =>
        {
            setVelocity(test6A, -200);
        });

        test6B.on('pointerdown', () =>
        {
            setVelocity(test6B, 200);
        });

        //  Test 7

        const test7A = this.physics.add.image(848, 500, 'blockANM').setCollideWorldBounds().setInteractive();
        const test7B = this.physics.add.image(848, 150, 'blockBP').setCollideWorldBounds().setInteractive();

        test7A.setBounce(0.5);
        test7B.setBounce(0.5);
        test7A.setImmovable(true);
        test7B.setPushable(true);
        test7A.setCircle(32);
        test7B.setCircle(32);

        test7A.on('pointerdown', () =>
        {
            setVelocity(test7A, -200);
        });

        test7B.on('pointerdown', () =>
        {
            setVelocity(test7B, 200);
        });

        //  Test 8

        const test8A = this.physics.add.image(976, 500, 'blockANM').setCollideWorldBounds().setInteractive();
        const test8B = this.physics.add.image(976, 150, 'blockBNP').setCollideWorldBounds().setInteractive();

        test8A.setBounce(0.5);
        test8B.setBounce(0.5);
        test8A.setImmovable(true);
        test8B.setPushable(false);
        test8A.setCircle(32);
        test8B.setCircle(32);

        test8A.on('pointerdown', () =>
        {
            setVelocity(test8A, -200);
        });

        test8B.on('pointerdown', () =>
        {
            setVelocity(test8B, 200);
        });

        //  Runner

        this.info = this.add.text(16, 16, 'Click the collider first:');

        const atob = this.add.text(280, 16, 'A to B').setInteractive();
        const btoa = this.add.text(400, 16, 'B to A').setInteractive();

        atob.once('pointerdown', () =>
        {

            atob.setColor('#ffff00');
            btoa.setAlpha(0.2);
            colliderSet = true;

            this.physics.add.collider(test1A, test1B);
            this.physics.add.collider(test2A, test2B);
            this.physics.add.collider(test3A, test3B);
            this.physics.add.collider(test4A, test4B);
            this.physics.add.collider(test5A, test5B);
            this.physics.add.collider(test6A, test6B);
            this.physics.add.collider(test7A, test7B);
            this.physics.add.collider(test8A, test8B);

        });

        btoa.once('pointerdown', () =>
        {

            btoa.setColor('#ffff00');
            atob.setAlpha(0.2);
            colliderSet = true;

            this.physics.add.collider(test1B, test1A);
            this.physics.add.collider(test2B, test2A);
            this.physics.add.collider(test3B, test3A);
            this.physics.add.collider(test4B, test4A);
            this.physics.add.collider(test5B, test5A);
            this.physics.add.collider(test6B, test6A);
            this.physics.add.collider(test7B, test7A);
            this.physics.add.collider(test8B, test8A);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800 + 256,
    height: 600,
    parent: 'phaser-example',
    backgroundColor: '#2d2d2d',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: true
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 5617 debug 2 ==========
class Example extends Phaser.Scene
{
    info;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/sprites');

        this.load.image('blockAP');
        this.load.image('blockBP');
        this.load.image('blockANP');
        this.load.image('blockBNP');
        this.load.image('blockANM');
        this.load.image('blockBNM');
    }

    create ()
    {
        let colliderSet = false;

        const setVelocity = (body, v) =>
        {
            if (colliderSet)
            {
                body.setVelocityY(v);
            }
            else
            {
                this.info.setColor('#ff0000');
            }
        };

        this.physics.world.setBounds(0, 0, 800 + 256, 600);

        //  Test 1

        const test1A = this.physics.add.image(80, 500, 'blockAP').setCollideWorldBounds().setInteractive();
        const test1B = this.physics.add.image(80, 150, 'blockBP').setCollideWorldBounds().setInteractive();

        test1A.setBounce(0.5);
        test1B.setBounce(0.5);
        test1A.setCircle(32);
        // test1B.setCircle(32);

        test1A.on('pointerdown', () =>
        {
            setVelocity(test1A, -200);
        });

        test1B.on('pointerdown', () =>
        {
            setVelocity(test1B, 200);
        });

        //  Test 2

        const test2A = this.physics.add.image(208, 500, 'blockANP').setCollideWorldBounds().setInteractive();
        const test2B = this.physics.add.image(208, 150, 'blockBNP').setCollideWorldBounds().setInteractive();

        test2A.setBounce(0.5);
        test2B.setBounce(0.5);
        test2A.setPushable(false);
        test2B.setPushable(false);
        test2A.setCircle(32);
        // test2B.setCircle(32);

        test2A.on('pointerdown', () =>
        {
            setVelocity(test2A, -200);
        });

        test2B.on('pointerdown', () =>
        {
            setVelocity(test2B, 200);
        });

        //  Test 3

        const test3A = this.physics.add.image(336, 500, 'blockAP').setCollideWorldBounds().setInteractive();
        const test3B = this.physics.add.image(336, 150, 'blockBNP').setCollideWorldBounds().setInteractive();

        test3A.setBounce(0.5);
        test3B.setBounce(0.5);
        test3B.setPushable(false);
        test3A.setCircle(32);
        // test3B.setCircle(32);

        test3A.on('pointerdown', () =>
        {
            setVelocity(test3A, -200);
        });

        test3B.on('pointerdown', () =>
        {
            setVelocity(test3B, 200);
        });

        //  Test 4

        const test4A = this.physics.add.image(464, 500, 'blockANP').setCollideWorldBounds().setInteractive();
        const test4B = this.physics.add.image(464, 150, 'blockBP').setCollideWorldBounds().setInteractive();

        test4A.setBounce(0.5);
        test4B.setBounce(0.5);
        test4A.setPushable(false);
        test4A.setCircle(32);
        // test4B.setCircle(32);

        test4A.on('pointerdown', () =>
        {
            setVelocity(test4A, -200);
        });

        test4B.on('pointerdown', () =>
        {
            setVelocity(test4B, 200);
        });

        //  Test 5

        const test5A = this.physics.add.image(592, 500, 'blockAP').setCollideWorldBounds().setInteractive();
        const test5B = this.physics.add.image(592, 150, 'blockBNM').setCollideWorldBounds().setInteractive();

        test5A.setBounce(0.5);
        test5B.setBounce(0.5);
        test5B.setImmovable(true);
        test5A.setCircle(32);
        // test5B.setCircle(32);

        test5A.on('pointerdown', () =>
        {
            setVelocity(test5A, -200);
        });

        test5B.on('pointerdown', () =>
        {
            setVelocity(test5B, 200);
        });

        //  Test 6

        const test6A = this.physics.add.image(720, 500, 'blockANP').setCollideWorldBounds().setInteractive();
        const test6B = this.physics.add.image(720, 150, 'blockBNM').setCollideWorldBounds().setInteractive();

        test6A.setBounce(0.5);
        test6B.setBounce(0.5);
        test6A.setPushable(false);
        test6B.setImmovable(true);
        test6A.setCircle(32);
        // test6B.setCircle(32);

        test6A.on('pointerdown', () =>
        {
            setVelocity(test6A, -200);
        });

        test6B.on('pointerdown', () =>
        {
            setVelocity(test6B, 200);
        });

        //  Test 7

        const test7A = this.physics.add.image(848, 500, 'blockANM').setCollideWorldBounds().setInteractive();
        const test7B = this.physics.add.image(848, 150, 'blockBP').setCollideWorldBounds().setInteractive();

        test7A.setBounce(0.5);
        test7B.setBounce(0.5);
        test7A.setImmovable(true);
        test7B.setPushable(true);
        test7A.setCircle(32);
        // test7B.setCircle(32);

        test7A.on('pointerdown', () =>
        {
            setVelocity(test7A, -200);
        });

        test7B.on('pointerdown', () =>
        {
            setVelocity(test7B, 200);
        });

        //  Test 8

        const test8A = this.physics.add.image(976, 500, 'blockANM').setCollideWorldBounds().setInteractive();
        const test8B = this.physics.add.image(976, 150, 'blockBNP').setCollideWorldBounds().setInteractive();

        test8A.setBounce(0.5);
        test8B.setBounce(0.5);
        test8A.setImmovable(true);
        test8B.setPushable(false);
        test8A.setCircle(32);
        // test8B.setCircle(32);

        test8A.on('pointerdown', () =>
        {
            setVelocity(test8A, -200);
        });

        test8B.on('pointerdown', () =>
        {
            setVelocity(test8B, 200);
        });

        //  Runner

        this.info = this.add.text(16, 16, 'Click the collider first:');

        const atob = this.add.text(280, 16, 'A to B').setInteractive();
        const btoa = this.add.text(400, 16, 'B to A').setInteractive();

        atob.once('pointerdown', () =>
        {

            atob.setColor('#ffff00');
            btoa.setAlpha(0.2);
            colliderSet = true;

            this.physics.add.collider(test1A, test1B);
            this.physics.add.collider(test2A, test2B);
            this.physics.add.collider(test3A, test3B);
            this.physics.add.collider(test4A, test4B);
            this.physics.add.collider(test5A, test5B);
            this.physics.add.collider(test6A, test6B);
            this.physics.add.collider(test7A, test7B);
            this.physics.add.collider(test8A, test8B);

        });

        btoa.once('pointerdown', () =>
        {

            btoa.setColor('#ffff00');
            atob.setAlpha(0.2);
            colliderSet = true;

            this.physics.add.collider(test1B, test1A);
            this.physics.add.collider(test2B, test2A);
            this.physics.add.collider(test3B, test3A);
            this.physics.add.collider(test4B, test4A);
            this.physics.add.collider(test5B, test5A);
            this.physics.add.collider(test6B, test6A);
            this.physics.add.collider(test7B, test7A);
            this.physics.add.collider(test8B, test8A);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800 + 256,
    height: 600,
    parent: 'phaser-example',
    backgroundColor: '#2d2d2d',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: true
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 5617 push circle ==========
var config = {
    type: Phaser.AUTO,
    width: 864,
    height: 632,
    parent: 'phaser-example',
    backgroundColor: '#2d2d2d',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: true
        }
    },
    scene: {
        preload: preload,
        create: create,
        update: update,
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.setPath('assets/sprites');
    this.load.image('blockANP');
    this.load.image('blockBNP');
    this.load.image('blockAP');
    this.load.image('blockBP');
}

var cursors
var active

function create ()
{
    this.physics.world.setBounds(0, 0, 864, 632);

    cursors = this.input.keyboard.createCursorKeys();

    var left = this.physics.add.image(200, 196-16, 'blockANP').setCollideWorldBounds().setInteractive();
    var right = this.physics.add.image(600, 196-16, 'blockBNP').setCollideWorldBounds().setInteractive();
    var leftRect = this.physics.add.image(400, 196-16, 'blockANP').setCollideWorldBounds().setInteractive();

    var t = this.add.text(10, 10, 'Click to take control');

    window.left = left;
    window.right = right;
    window.rect = leftRect;

    // left.setBounce(0.5);
    // right.setBounce(0.5);

    // If either one of these are a circle they will get pushed.

    left.setCircle(32);
    right.setCircle(32);

    active = left;

    left.on('pointerdown', () => {

        active = left;
        t.setText('Moving left circle');

    });

    right.on('pointerdown', () => {

        active = right;
        t.setText('Moving right circle');

    });

    leftRect.on('pointerdown', () => {

        active = leftRect;
        t.setText('Moving leftRect');

    });

    // left.setPushable(false);
    // right.setPushable(false);
    // leftRect.setPushable(false);

    if (left.body.pushable)
    {
        left.setTexture('blockAP');
    }

    if (right.body.pushable)
    {
        right.setTexture('blockBP');
    }

    if (leftRect.body.pushable)
    {
        leftRect.setTexture('blockAP');
    }

    this.physics.add.collider(left, right);
    this.physics.add.collider(leftRect, right);
}

function update ()
{
    if (cursors.left.isDown)
    {
        active.setVelocityX(-160);
    }
    else if (cursors.right.isDown)
    {
        active.setVelocityX(160);
    }
    else if (cursors.up.isDown)
    {
        active.setVelocityY(-160);
    }
    else if (cursors.down.isDown)
    {
        active.setVelocityY(160);
    }
    else {
        active.setVelocity(0)
    }
}


// ========== [bugs] 5617 pushable false bodies ==========
class Example extends Phaser.Scene {
    preload() {
        this.load.setPath('assets/sprites');
        this.load.image('blockANP');
        this.load.image('blockBNP');
    }

    create() {
        this.physics.world.setBounds(0, 0, 864, 632);

        this.cursors = this.input.keyboard.createCursorKeys();

        this.left = this.physics.add.image(500, 196 - 16, 'blockANP').setCollideWorldBounds().setInteractive();
        this.right = this.physics.add.image(600, 196 - 16, 'blockBNP').setCollideWorldBounds().setInteractive();

        this.left.setBounce(0.5);
        this.right.setBounce(0.5);

        // If either one of these are a circle they will get pushed.

        this.left.setCircle(32);
        this.right.setCircle(32);

        this.left.setPushable(false);
        this.right.setPushable(false);

        this.physics.add.collider(this.left, this.right);
    }


    update() {
        if (this.cursors.left.isDown) {
            this.left.setVelocityX(-160);
        }
        else if (this.cursors.right.isDown) {
            this.left.setVelocityX(160);
        }
        else if (this.cursors.up.isDown) {
            this.left.setVelocityY(-160);
        }
        else if (this.cursors.down.isDown) {
            this.left.setVelocityY(160);
        }
        else {
            this.left.setVelocity(0)
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: true
        }
    },
};

const game = new Phaser.Game(config);


// ========== [bugs] 5627 spine mask ==========
var config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d66',
    scene: {
        preload: preload,
        create: create,
        update: update,
        pack: {
            files: [
                { type: 'scenePlugin', key: 'SpinePlugin', url: 'plugins/3.8.95/SpinePluginDebug.js', sceneKey: 'spine' }
            ]
        }
    }
};

var controls;

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('logo', 'assets/sprites/phaser.png');

    this.load.setPath('assets/spine/3.8/spineboy');

    this.load.spine('boy', 'spineboy-pro.json', 'spineboy-pro.atlas', true);

    this.load.setPath('assets/spine/3.8/coin');

    this.load.spine('coin', 'coin-pro.json', 'coin-pro.atlas');
}

function create ()
{
    const spineContainer = this.add.spineContainer(200, 400);

    const spineBoy = this.add.spine(0, 50, 'boy', 'walk', true).setScale(0.5);
    spineContainer.add(spineBoy)

    //add mask to spineContainer
    spineContainer.maskShape = this.add.graphics()
    .fillStyle(0x7fff00, 0.2) //for debugging purposes
    .setVisible(true) //set true for debugging purposes
    .setDepth(5)
    .fillRect(
      Math.ceil(100),
      Math.ceil(100),
      Math.ceil(300),
      Math.ceil(300)
    )
    const mask = new Phaser.Display.Masks.GeometryMask(this, spineContainer.maskShape)
    spineContainer.setMask(mask)

    // this.add.image(0, 0, 'logo');

    const coin = this.add.spine(200, 300, 'coin', 'rotate', true).setScale(0.3);

    var cursors = this.input.keyboard.createCursorKeys();

    var controlConfig = {
        camera: this.cameras.main,
        left: cursors.left,
        right: cursors.right,
        up: cursors.up,
        down: cursors.down,
        acceleration: 0.06,
        drag: 0.0005,
        maxSpeed: 1.0
    };

    controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);
}

function update (time, delta)
{
    controls.update(delta);
}


// ========== [bugs] 5667 ios blend ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('background', 'assets/bugs/background.png');
        this.load.multiatlas('spin_wave', 'assets/bugs/e_spinwave.json', 'assets/bugs');
    }

    create ()
    {
        this.add.sprite(320, 180, 'background');

        this.anims.create({
            key: "spin",
            frames: this.anims.generateFrameNames('spin_wave', {
                start: 0,
                end: 31,
                zeroPad: 3,
                prefix: 'e_spinwave_',
                suffix: '.png'
            }),
            frameRate: 15,
            yoyo: false,
            repeat: -1
        });

        let spinWave = this.add.sprite(320, 180).play('spin');

        spinWave.setBlendMode(Phaser.BlendModes.ADD);
    }
}

const config = {
	type: Phaser.WEBGL,
	width: 640,
	height: 360,
	pixelArt: true,
    parent: 'phaser-example',
	scene: Example
}

const game = new Phaser.Game(config);


// ========== [bugs] 5680 anim delay ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('zombie', 'assets/animations/zombie.png', 'assets/animations/zombie.json');
    }

    create ()
    {
        this.anims.create({
            key: 'walk',
            frames: this.anims.generateFrameNames('zombie', { prefix: 'walk_', end: 8, zeroPad: 3 }),
            repeat: -1,
            frameRate: 8,
            repeatDelay: 1000,
            delay: 3000,
            showBeforeDelay: true
        });

        this.anims.create({ key: 'death', frames: this.anims.generateFrameNames('zombie', { prefix: 'Death_', end: 5, zeroPad: 3 }), frameRate: 12 });

        const rob = this.add.sprite(400, 560, 'zombie').setOrigin(0.5, 1).play('walk');

        this.input.once('pointerdown', function () {
            rob.play('death');
        }, this);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: [ Example ]
};

const game = new Phaser.Game(config);


// ========== [bugs] 5699 rend list ==========
const game = new Phaser.Game({
    parent: "phaser-example",
    width: 800,
    height: 600,
    scene: {
      create: create,
    }
  })

  function create() {
    const rect1 = this.add.rectangle(400, 300, 800, 600, 0xff0000).setInteractive();
    const rect2 = this.add.rectangle(400, 300, 200, 100, 0x00ff00).setInteractive();

    this.input.setDraggable(rect2);

    rect2.on("drag", function(pointer, dragX, dragY) {
      rect2.x = Phaser.Math.Clamp(dragX, 200, 600);
      rect2.y = Phaser.Math.Clamp(dragY, 100, 400);
    });
  }


// ========== [bugs] 5707 rt beyond canvas ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('uv', 'assets/pics/uv-grid-4096-ian-maclachlan.png');
    }

    create ()
    {
        /*
        this.add.image(400, 300, 'uv');

        this.renderer.snapshot(image => {

            document.body.appendChild(image);

        });
        */

        const texture = this.textures.addDynamicTexture('test', 4096, 4096);

        texture.stamp('uv', null, 2048, 2048);

        texture.snapshot(image => {

            document.body.appendChild(image);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 5720 fill ==========
function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('apple', 'assets/sprites/apple.png');
}

function create()
{
    this.add.text(10, 10, 'Phaser', { fontFamily: 'Arial', fontSize: 64, color: '#00ff00' });

    this.add.circle(200, 300, 100, 0x6666ff);
    this.add.rectangle(300, 300, 64, 128, 0x6666ff);
    var t1 = this.add.isobox(150, 500, 200, 400, 0x00b9f2, 0x016fce, 0x028fdf);
    var t3 = this.add.isotriangle(640, 500, 100, 100, false, 0x8dcb0e, 0x3f8403, 0x63a505);
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        preload: preload,
        create: create
    }
  };

const game = new Phaser.Game(config);


// ========== [bugs] 5774 canvas ==========
/* global colors, Phaser */

class Example extends Phaser.Scene {
  init() {
    const { pixelArt, roundPixels } = this.game.config;
    console.info("pixelArt", pixelArt);
    console.info("roundPixels", roundPixels);
    console.assert(
      pixelArt === false,
      "pixelArt should be true not %s",
      pixelArt
    );
    console.assert(
      roundPixels === true,
      "roundPixels should be true not %s",
      roundPixels
    );
  }

  preload() {
    this.load.image("pic", "assets/pics/baal-loader.png");
    this.load.image("spaceman", "assets/sprites/exocet_spaceman.png");
    this.load.spritesheet("spritesheet", "assets/sprites/dude.png", {
      frameWidth: 32,
      frameHeight: 48
    });
  }

  create() {
    const img1 = this.add.image(0, 0, "pic").setOrigin(0, 0);
    const img2 = this.add.image(0, 0, "spaceman").setOrigin(0, 0);
    const img3 = this.add.image(0, 0, "spritesheet", 4).setOrigin(0, 0);

    console.log(this.cameras.main);

    this.tweens.add({
      targets: [img1, img2, img3],
      props: { x: 1, y: 1 },
      repeat: -1,
      yoyo: true
    });
  }
}

const config = {
  type: Phaser.CANVAS,
  roundPixels: true,
  scene: [Example]
};

new Phaser.Game(config);


// ========== [bugs] 5781 iso tile ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('tiles', 'assets/tilemaps/iso/tilesets/isometric-sandbox-sheet.png');
        this.load.tilemapTiledJSON('map', 'assets/tilemaps/iso/tilemaps/sandbox.json');
    }

    create ()
    {
        const map = this.add.tilemap('map');

        const tileset = map.addTilesetImage('isometric-sandbox-sheet', 'tiles');

        const layer = map.createLayer('Tile Layer 1', tileset);

        // layer.setScale(4, 4);

        const cursors = this.input.keyboard.createCursorKeys();

        this.cameras.main.centerOn(0, 150);

        const controlConfig = {
            camera: this.cameras.main,
            left: cursors.left,
            right: cursors.right,
            up: cursors.up,
            down: cursors.down,
            zoomIn: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Q),
            zoomOut: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E),
            acceleration: 0.02,
            drag: 0.0005,
            maxSpeed: 0.7
        };

        this.controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);

        this.input.on('pointerdown', pointer => {

            // const tile = layer.getTileAtWorldXY(pointer.worldX, pointer.worldY);

            // const x = pointer.worldX;
            // const y = pointer.worldY;

            // const tileXY = layer.worldToTileXY(pointer.worldX, pointer.worldY, true);

            // const tile = layer.getTileAt(tileXY.x, tileXY.y);

            const tile = layer.getIsoTileAtWorldXY(pointer.worldX, pointer.worldY, false);

            if (tile)
            {
                tile.tint = 0xff0000;
            }

            // const tileX = layer.worldToTileX(x, true);
            // const tileY = layer.worldToTileX(y, true);
            // console.log(tileXY, tileX, tileY);
            // console.log(tileXY);

        });
    }

    update (time, delta)
    {
        this.controls.update(delta);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 5802 geom post ==========
const fragShader = `
#define SHADER_NAME TEST

precision mediump float;

varying vec2 outTexCoord;
uniform sampler2D uMainSampler;

void main(){
    // do nothing
    gl_FragColor =  texture2D(uMainSampler, outTexCoord);
}
`;

 class TestPostFxPipeline extends Phaser.Renderer.WebGL.Pipelines.PostFXPipeline{
    constructor(game) {
        super({
            game,
            // renderTarget: true,
            fragShader,
            uniforms: ['uMainSampler'],
        });
    }
}

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        const text = this.add.text(20, 20, 'please click! post-fx pipeline: off').setFontSize(16);

        const graphics = this.add.graphics();

        graphics.fillStyle(0x00ff00).fillCircle(70, 100, 50);

        const arc = this.add.arc(120, 100, 50).setFillStyle(0xff0000, 1.0);

        arc.setMask(graphics.createGeometryMask());

        this.input.once('pointerdown', () => {

            text.text = 'post-fx pipeline: on';

            // this.cameras.main.setPostPipeline(TestPostFxPipeline);
            this.cameras.main.postFX.addPixelate(4);

        });
    }
}

const config = {
  width: 800,
  height: 600,
  scene: Example,
  parent: 'phaser-example',
  pipeline: [TestPostFxPipeline],
};

const game = new Phaser.Game(config);


// ========== [bugs] 5803 update list ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#010101',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.atlas('walker', 'assets/animations/walker.png', 'assets/animations/walker.json');
}

function create ()
{
    const animConfig = {
        key: 'walk',
        frames: 'walker',
        frameRate: 60,
        repeat: -1
    };

    this.anims.create(animConfig);

    const sprite = this.add.sprite(0, 0, 'walker', 'frame_0000');

    // const sprite = new Phaser.GameObjects.Sprite(this, 0, 0, 'walker', 'frame_0000');

    sprite.play('walk');

    sprite.destroy();

    // var container = this.add.container(400, 300);

    // container.add(sprite);

    console.log(this);
}


// ========== [bugs] 5818 container update ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#010101',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.atlas('walker', 'assets/animations/walker.png', 'assets/animations/walker.json');
}

function create ()
{
    const animConfig = {
        key: 'walk',
        frames: 'walker',
        frameRate: 60,
        repeat: -1
    };

    this.anims.create(animConfig);

    // const sprite = this.add.sprite(0, 0, 'walker', 'frame_0000');

    const sprite = new Phaser.GameObjects.Sprite(this, 0, 0, 'walker', 'frame_0000');

    sprite.play('walk');

    // sprite.destroy();

    var container = this.add.container(400, 300);

    container.add(sprite);

    container.destroy();

    console.log(this);
}


// ========== [bugs] 5830 rtl ==========
function create ()
{
    // RTL without padding
    this.add.text(
        400, 250,
        'יא פרו...',
        {
            fixedWidth: 300, fixedHeight: 80,
            backgroundColor: '#333333',
            rtl: true
        }
    );

    // RTL with lett/right padding
    this.add.text(
        400, 350,
        'יא פרו...',
        {
            fixedWidth: 300, fixedHeight: 80,
            padding: {
                left: 30, right: 30
            },
            backgroundColor: '#333300',
            rtl: true
        }
    );
}

var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: {
        create: create
    }
};

var game = new Phaser.Game(config);


// ========== [bugs] 5846 container move ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#010101',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.atlas('walker', 'assets/animations/walker.png', 'assets/animations/walker.json');
}

function create ()
{
    const animConfig = {
        key: 'walk',
        frames: 'walker',
        frameRate: 60,
        repeat: -1
    };

    this.anims.create(animConfig);

    const sprite = this.add.sprite(0, 0, 'walker', 'frame_0000');

    sprite.play('walk');

    var container1 = this.add.container(400, 300);
    var container2 = this.add.container(400, 300);

    container1.add(sprite);
    container2.add(sprite);

    sprite.destroy();

    container1.destroy();
    container2.destroy();

    console.log(this);
}


// ========== [bugs] 5847 step particles ==========
class Demo extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create()
    {
        let follow = this.add.rectangle(0, 100, 400, 20, 0xff0000);

        this.add.tween({
            targets: follow,
            duration: 10000,
            x: this.scale.width,
            yoyo: true,
            repeat: -1
        });

        var stepConfig = {
            frame: 'blue',
            x: { start: -160, end: 200, steps: 8 },
            y: 10,
            speedY: 200,
            lifespan: 4000,
            scale: 0.5,
            quantity: 8,
            frequency: 250,
        }

        this.add.particles('flares').createEmitter(stepConfig).startFollow(follow);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    scene: Demo
};

const game = new Phaser.Game(config);


// ========== [bugs] 5867 pointer out ==========
class Demo extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        this.input.topOnly = false;

        this.add.zone(400, 300, 800, 600).setInteractive();
        this.add.zone(400, 300, 800, 600).setInteractive();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Demo,
    backgroundColor: 0x444444
};

const game = new Phaser.Game(config);


// ========== [bugs] 5873 video ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.video('tokyo', 'assets/bugs/tokyo.mp4', true);
}

function create ()
{
    var vid = this.add.video(400, 300, 'tokyo');

    vid.play();
}


// ========== [bugs] 5883 layer camera ==========
class Demo extends Phaser.Scene {
    constructor() {
        super({
            key: 'examples'
        })
    }

    preload() {
    }

    create() {
        var print = this.add.text(0, 0, '');

        var layer = this.add.layer();
        this.cameras.main.ignore(layer);

        var circle0 = this.add.circle(400, 300, 50).setStrokeStyle(3, 0x0000ff)
            .setInteractive()
            .on('pointerdown', function() {
                print.text += 'Click circle0\n';
            })

        layer.add(circle0)

        var point = this.add.circle(400, 300, 10, 0xff0000);
    }
}

var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Demo,
    backgroundColor: 0x444444
};

var game = new Phaser.Game(config);


// ========== [bugs] 5884 bounds ==========
var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('bg', 'assets/skies/background1.png');
}

function create ()
{
    this.add.image(400, 300, 'bg');


    var r4 = this.add.rectangle(200, 400, 148, 148, 0xff6699);
r4.setInteractive();
  r4.on('pointerover', () => {
    r4.setFillStyle(0x9966ff);
  })
    r4.on('pointerout', () => {
    r4.setFillStyle(0xff6699);
  })


}

setTimeout(() => {
  document.body.prepend(document.createElement("INPUT"))
}, 4000);


// ========== [bugs] 5924 ios ==========
class Demo extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');   
        this.load.multiatlas('megaset', 'assets/loader-tests/texture-packer-multi-atlas.json', 'assets/loader-tests/');
    }

    create()
    {
        var atlasTexture = this.textures.get('megaset');

        var frames = atlasTexture.getFrameNames();

        for (var i = 0; i < frames.length; i++)
        {
            var x = Phaser.Math.Between(0, 1024);
            var y = Phaser.Math.Between(100, 768);

            let image = this.add.image(x, y, 'megaset', frames[i]);

            this.add.tween({
                targets: image,
                x: x + Phaser.Math.Between(-100, 100),
                y: y + Phaser.Math.Between(-100, 100),
                yoyo: true,
                repeat: -1
            });
        }

        this.add.text(32, 32, 'iOS ' + this.renderer.maxTextures).setDepth(1000);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Demo
};

const game = new Phaser.Game(config);


// ========== [bugs] 5939 snapshot fringe ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
		const text = this.add.text(0, 0, "0123ABC", {
			fontSize: "180px",
			fontStyle: "900",
		});

        //  DT test
        const texture = this.textures.addDynamicTexture('text', text.width, text.height);
        //texture.fill(0x000000, 0.0001);
        texture.draw(text);

        //  Issue 5939 example:
        // this.add.rectangle(0, 300, 800, 400, 0xf7f5f5).setOrigin(0);
        // const texture = this.add.renderTexture(0, 300, text.width, text.height).setOrigin(0, 0);
        // texture.draw(text);

        texture.snapshot(image => {

            const div = document.createElement('div');
            div.style = 'background: white';
            div.appendChild(image);
            document.body.appendChild(div);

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


// ========== [bugs] 5952 game config ==========
var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scale: {
        width: 400,
        height: 300
    },
    scene: {
        create: create
    }
};

var game = new Phaser.Game(config);

function create ()
{
    var srcA = {
        a: {
            c: 100
        }
    }

    var srcB = {
        b: {

        }
    }

    var value = Phaser.Utils.Objects.GetValue(srcA, 'a.b.c', 66, srcB)

    console.log(value)

    this.add.text(200, 200, 'hello: ' + value);
}


// ========== [bugs] 5970 scale mode ==========
new Phaser.Game({
    scale: {
      mode: Phaser.Scale.FIT,
      width: 800,
      height: 600
    },
    callbacks: {
      postBoot: function (game) {
        console.assert(
          game.scale.scaleMode === Phaser.Scale.FIT,
          "Expected scaleMode %s but got %s",
          Phaser.Scale.FIT,
          game.scale.scaleMode
        );
      }
    }
  });


// ========== [bugs] 5974 headless ==========
class MyScene extends Phaser.Scene
{
    constructor()
    {
        super('MyScene');
    }

    create ()
    {
        console.log('MyScene.create');
    }
}

class Demo extends Phaser.Scene
{
    constructor()
    {
        super('Demo');
    }

    create ()
    {
        console.log('Demo.create');

        this.time.delayedCall(500, () => {

            console.log('Add');

            this.scene.add('MyScene', MyScene, true);

        });
    }
}

const config = {
    type: Phaser.HEADLESS,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    scene: Demo
};

const game = new Phaser.Game(config);


// ========== [bugs] 5976 shape mask ==========
class Scene extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/barbarian-loading.png');
    }

    create()
    {
        // const shape = this.add.rectangle(400, 300, 300, 200, 0xff0000);
        // const shape = this.add.circle(400, 300, 120, 0xff0000);
        const shape = this.add.isobox(400, 300, 80, 80, 0x00b9f2, 0x016fce, 0x028fdf);

        const mask = shape.createBitmapMask();

        const pic = this.add.image(400, 300, 'pic');

        pic.mask = mask;

    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Scene
}

new Phaser.Game(config);


// ========== [bugs] 5986 tween ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: {
        create: create
    }
};

var game = new Phaser.Game(config);
var tween = null;
var tweenAlive = false;

function create ()
{
    var box = this.add.rectangle(100, 100, 100, 100, 0xff0000);
    var reference = this.add.rectangle(100, 210, 100, 100, 0xff0000);
    var boxWidthText = this.add.text(200, 100, "BOX SCALE X: " + box.scaleX);

    this.input.on(Phaser.Input.Events.POINTER_DOWN, function () {
        if (tween) {
            tween.stop(0);
            tween = null;
            boxWidthText.setText("BOX SCALE X: " + box.scaleX);

        } else {
            tween = this.tweens.add({
                targets: box,
                scaleX: 0.25,
                paused: false,
                yoyo: true,
                repeat: -1
            });
        }

    }, this);

    this.add.text(20, 20, 'Click to start/stop scale tween');
}


// ========== [bugs] 6000 rt resize ==========
const parent = 'phaser-example';
const config = {
  canvasStyle: 'width: 100%; height: 100%',
  scale: {
    mode: Phaser.Scale.RESIZE,
    parent,
    resizeInterval: 50,
  },
  backgroundColor: '#adadad',
  disableContextMenu: true,
  parent,
  _width: 1024, _height: 1024,
  type: Phaser.WEBGL,
  scene: {
    preload,
    create,
    update,
  },
};
const game = new Phaser.Game(config);

const CANVAS_WIDTH = 512;
const CANVAS_HEIGHT = CANVAS_WIDTH;

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('box', 'assets/sprites/crate.png');
    this.load.image('grid', 'assets/pics/uv-grid.jpg');
}

function create() {

    // Zoom into the top-left corner which has our canvas.
  this.cameras.main.setOrigin(0, 0);

//   this.add.image(0, 0, 'grid').setOrigin(0, 0);

  const rt = this.add.renderTexture(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    rt.fill(0xff0000, 1);
    rt.draw('grid', 0, 0);

  const edgeBrush = this.add.circle(-1_000, -1_000, 20, 0xff0000).setOrigin(0.5, 0.5);

  rt.draw(edgeBrush, 0, 0);
  rt.draw(edgeBrush, CANVAS_WIDTH, 0);
  rt.draw(edgeBrush, 0, CANVAS_HEIGHT);
  rt.draw(edgeBrush, CANVAS_WIDTH, CANVAS_HEIGHT);

  var b = this.add.image(0, 0, 'box').setVisible(false);

  // Events
  this.input.on('pointerdown', (pointer) => {
    // const {x, y} = normalizePoint(pointer, this.scale.canvasBounds);

    if (pointer.which === 3 || pointer.button === 2)
    {
        rt.clear();
    }
    else
    {
        rt.draw(b, pointer.worldX, pointer.worldY);
    }

}, this);

//   this.input.on('pointermove', (pointer) => {
//     if (pointer.isDown) {
//       const {x, y} = normalizePoint(pointer, this.scale.canvasBounds);
//       rt.draw('box', x, y);
//     //   rt.draw(brush, x, y);
//     }
//   }, this);
}

function update(time, delta) {
  const {width, height} = this.scale.canvasBounds;
  // Zoom the camera so that rt spans the full width and height.
  // This would zoom the width and height separately, but that feature
  // was only added in 3.50, so in order to make this example work in 3.24.1,
  // we keep the canvas width and height identical.
  this.cameras.main.setZoom(
    width / CANVAS_WIDTH
  );
}

/** Given a pointer event, returns an x/y coord normalized to CANVAS_WIDTH x CANVAS_HEIGHT. */
function normalizePoint(pointer, canvasBounds) {
  const {width, height} = canvasBounds;
  return {x: pointer.x / width * CANVAS_WIDTH, y: pointer.y / height * CANVAS_HEIGHT};
}


// ========== [bugs] 6001 json datakey ==========
const data = {
    test1: {
        files: [
            {
                type: 'image',
                key: 'beer',
                url: 'assets/sprites/beer.png'
            },
            {
                type: 'image',
                key: 'donut',
                url: 'assets/sprites/donut.png'
            },
        ]
    },
    test2: {
        files: [
            {
                type: 'image',
                key: 'ginger',
                url: 'assets/sprites/gingerbread.png'
            },
            {
                type: 'image',
                key: 'hotdog',
                url: 'assets/sprites/hotdog.png'
            },
        ]
    }
}

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        // this.load.pack('pack', data);
        this.load.pack('pack', data, 'test1');
        // this.load.json('bob', data, 'test2');
    }

    create ()
    {
        // console.log(this.cache.json.get('bob'));

        this.add.image(400, 300, 'beer');
        // this.add.image(400, 300, 'hotdog');
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6005 tween play ==========
var config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.spritesheet('fish', 'assets/sprites/fish-136x80.png', { frameWidth: 136, frameHeight: 80 });
}

function create ()
{
    var image1 = this.add.image(0, 80, 'fish', 0);

    var tween = this.tweens.add({
        targets: image1,
        props: {
            x: { value: 700, duration: 4000, flipX: true },
            y: { value: 500, duration: 8000,  },
        },
        ease: 'Sine.easeInOut',
        yoyo: true,
        repeat: -1,
        paused: true
    });

    tween.play();
}


// ========== [bugs] 6006 input over ==========
var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('eye', 'assets/pics/lance-overdose-loader-eye.png');
}

function create ()
{
    var sprite = this.add.sprite(800, 300, 'eye').setInteractive();

    sprite.on('pointerover', function (event) {

        this.setTint(0xff0000);

    });

    sprite.on('pointerout', function (event) {

        this.clearTint();

    });

    this.input.on('gameout', () => {

        sprite.setTint(0x00ff00);

    });
}


// ========== [bugs] 6009 tween update to ==========
var config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

var arrow;
var tween;
var text;

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('arrow', 'assets/sprites/arrow.png');
}

function create ()
{
    text = this.add.text(30, 20, '0', { font: '16px Courier', fill: '#00ff00' });

    arrow = this.add.image(400, 300, 'arrow');

    tween = this.tweens.add({
        targets: arrow,
        x: 600,
        y: 300,
        ease: 'Sine.easeIn',
        duration: 2000,
        paused: true
    });

    this.input.on('pointerdown', function () {

        tween.updateTo('x', this.input.x, true);
        tween.updateTo('y', this.input.y, true);

        tween.play();

    },this);
}

function update ()
{
    arrow.rotation = Math.atan2(this.input.y - arrow.y, this.input.x - arrow.x);

    if (tween.isPlaying())
    {
        text.setText('Progress: ' + tween.progress);
    }
    else
    {
        text.setText('Click to start');
    }
}


// ========== [bugs] 6016 kill tweens nested ==========
var config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('block', 'assets/sprites/50x50.png');
    this.load.spritesheet('fish', 'assets/sprites/fish-136x80.png', { frameWidth: 136, frameHeight: 80 });
}

function create ()
{
    var c = 0;
    var blocks = [];

    for (var i = 0; i < 108; i++)
    {
        var block = this.add.image(0, 0, 'block').setScale(0.3);

        blocks.push(block);

        this.tweens.add({
            targets: block,
            scaleX: 1,
            scaleY: 1,
            ease: 'Sine.easeInOut',
            duration: 300,
            delay: c * 50,
            repeat: -1,
            yoyo: true
        });

        c++;

        if (c % 12 === 0)
        {
            c = 0;
        }
    }

    Phaser.Actions.GridAlign(blocks, {
        width: 12,
        height: 10,
        cellWidth: 60,
        cellHeight: 60,
        x: 70,
        y: 60
    });

    var image1 = this.add.image(0, 80, 'fish', 0);

    this.tweens.add({
        targets: image1,
        props: {
            x: { value: 700, duration: 4000, flipX: true },
            y: { value: 500, duration: 8000,  },
        },
        ease: 'Sine.easeInOut',
        yoyo: true,
        repeat: -1
    });

    var image2 = this.add.image(400, 80, 'fish', 1);

    this.tweens.add({
        targets: image2,
        props: {
            x: { value: 500, duration: 2000, flipX: true },
            y: { value: 500, duration: 10000,  },
        },
        ease: 'Sine.easeInOut',
        yoyo: true,
        repeat: -1
    });

    var image3 = this.add.image(800, 200, 'fish', 2).setFlipX(true);

    this.tweens.add({
        targets: image3,
        props: {
            x: { value: 70, flipX: true },
            y: { value: 250 },
        },
        duration: 3000,
        ease: 'Power1',
        yoyo: true,
        repeat: -1
    });

    var image4 = this.add.image(100, 550, 'fish', 2).setScale(0.75);

    this.tweens.add({
        targets: image4,
        props: {
            x: { value: 700, duration: 2000, flipX: true },
            y: { value: 50, duration: 15000,  },
        },
        ease: 'Sine.easeInOut',
        yoyo: true,
        repeat: -1
    });

    this.input.once('pointerdown', () => {

        this.tweens.killTweensOf([ image1, blocks, image4 ]);

    });
}


// ========== [bugs] 6022 spine atlas ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super({
            pack: {
                files: [
                    { type: 'scenePlugin', key: 'SpinePlugin', url: 'plugins/3.8.95/SpinePluginDebug.js', sceneKey: 'spine' }
                ]
            }
        });
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/spine/3.8/coin');
        this.load.spine('coin1', 'coin-pro.json', 'coin-pro.atlas');

        this.load.setPath('assets/spine/3.8/coin2');
        this.load.spine('coin2', 'coin-pro.json', 'coin-pro.atlas');
    }

    create ()
    {
        this.add.spine(300, 300, 'coin1', 'animation', true);
        this.add.spine(600, 300, 'coin2', 'animation', true);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6027 pointer leftButtonReleased returns wrong value ==========
class Example extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/gradient29.png');
        this.load.image('char', 'assets/pics/nayuki.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.add.text(16, 16, 'Drag the Sprite').setFontSize(24).setShadow(1, 1);

        const sprite = this.add.sprite(400, 300, 'char');

        sprite.setInteractive({ draggable: true });

        sprite.on('drag', (pointer, dragX, dragY) => sprite.setPosition(dragX, dragY));
        sprite.on('dragend', this.onSceneDragEndHandler);
    }

    onSceneDragEndHandler(pointer, gameObject)
    {
        console.log(pointer.leftButtonReleased(), pointer.rightButtonReleased());
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6033 retina graphics ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        const DPR = window.devicePixelRatio;
        // const DPR = 2;
        const { width, height } = this.scale
        const overlayFade = this.add.rectangle(width / 2, height / 2, width, height, 0x000000);
        const help1Mask = this.add.graphics().fillRoundedRect(0, 0, 115*DPR, 38*DPR, 16*DPR).setVisible(false)
        const geoMask = help1Mask.createGeometryMask()
        geoMask.invertAlpha = true
        overlayFade.setMask(geoMask)
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#00ff00',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6040 move scene ==========
class Controller extends Phaser.Scene {

    constructor ()
    {
        super({ key: 'Controller', active: true });
    }

    create ()
    {
        this.input.on('pointerdown', function (pointer) {
            // this.scene.moveBelow('SceneA', 'SceneB');
            // this.scene.moveBelow('SceneB', 'SceneA');
            // this.scene.moveAbove('SceneB', 'SceneA');
            this.scene.moveAbove('SceneA', 'SceneB');
        }, this);
    }
}

class SceneA extends Phaser.Scene {

    constructor ()
    {
        super({ key: 'SceneA', active: true });
    }

    create ()
    {
        this.add.rectangle(340, 300, 64, 64, 0xff33cc);
        this.add.text(340, 300, 'A');
    }
}

class SceneB extends Phaser.Scene {

    constructor ()
    {
        super({ key: 'SceneB', active: true });
    }

    create ()
    {
        this.add.rectangle(380, 300, 64, 64, 0xbbb3cc);
        this.add.text(380, 300, 'B');
    }
}

let config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: [ Controller, SceneA, SceneB ]

    // When left mouse is clicked, SceneA and SceneB will be swapped regardless of the order
};

let game = new Phaser.Game(config);


// ========== [bugs] 6041 drag container ==========
class Example extends Phaser.Scene
{
    constructor () {
        super();
    }

    create () {

        const slider = this.add.container(400, 300);

        const bar = this.add.rectangle(0, 0, 400, 32, 0x9d9d9d);
        const control = this.add.circle(0, 0, 24, 0xff00ff)

        slider.add([ bar, control ]);

        control.setInteractive({ draggable: true });

        control.on('drag', function (pointer, dragX, dragY) {

            control.x = Phaser.Math.Clamp(dragX, -200, 200);
            // console.log(dragX);

        });

        slider.setSize(400, 32);
        slider.setInteractive({ draggable: true });

        slider.on('drag', function (pointer, dragX, dragY) {

            slider.x = dragX;
            slider.y = dragY;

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


// ========== [bugs] 6052 anim in container ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#010101',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.atlas('walker', 'assets/animations/walker.png', 'assets/animations/walker.json');
}

function create ()
{
    const animConfig = {
        key: 'walk',
        frames: 'walker',
        frameRate: 60,
        repeat: -1
    };

    this.anims.create(animConfig);

    const sprite = this.add.sprite(0, 0, 'walker', 'frame_0000');

    // const sprite = new Phaser.GameObjects.Sprite(this, 0, 0, 'walker', 'frame_0000');

    sprite.play('walk');

    var container = this.add.container(400, 300);

    // container.add(sprite);

    console.log(this.sys.updateList)

    this.time.delayedCall(2000, () => { container.add(sprite); console.log(sprite); console.log(this.sys.updateList) });
}


// ========== [bugs] 6057 rt frame ==========
const USE_WEBGL = true; // Change to `true` to see bugs

class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('mario', 'assets/bugs/mario4x4.png');
        this.load.spritesheet('marioss', 'assets/bugs/mario4x4.png', { frameWidth: 128, frameHeight: 128 });
    }

    create ()
    {
        const origin = this.add.renderTexture(0, 0, 256, 256).setIsSpriteTexture(true);

        origin.draw('mario', 0, 0, 1, 0xffffff, true);

        origin.saveTexture('test-texture');

        const sqSize = 128;

        const f1 = origin.texture.add('square-1', 0, 0, 0, sqSize, sqSize);
        const f2 = origin.texture.add('square-2', 0, sqSize, 0, sqSize, sqSize);
        const f3 = origin.texture.add('square-3', 0, 0, sqSize, sqSize, sqSize);
        const f4 = origin.texture.add('square-4', 0, sqSize, sqSize, sqSize, sqSize);

        this.add.text(0, sqSize * 2, 'Original (RT)', {color: '#000', fontSize: 24}).setOrigin(0,0);

        // ----------- Test cases ------------------

        let offset = 256 + 10;
        // `Image`
        this.add.text(offset, sqSize * 2, 'Image', {color: '#000', fontSize: 24}).setOrigin(0,0);
        [
          ['square-1', 0, 0],
          ['square-2', sqSize+1, 0],
          ['square-3', 0, sqSize+1],
          ['square-4', sqSize+1, sqSize+1]
        ].forEach(([frame, x, y])=>{
          this.add.image(offset + x, y, 'test-texture', frame).setOrigin(0,0);
        });

        offset = (256 * 2) + (10 * 2);

        // `Sprite`
        this.add.text(offset, sqSize * 2, 'Sprite', {color: '#000', fontSize: 24}).setOrigin(0,0);
        [
          ['square-1', 0, 0],
          ['square-2', sqSize+1, 0],
          ['square-3', 0, sqSize+1],
          ['square-4', sqSize+1, sqSize+1]
        ].forEach(([frame, x, y])=>{
          this.add.sprite(offset + x, y, 'test-texture', frame).setOrigin(0,0);
        });

        offset = (256 * 3) + (10 * 3);

        // `Blitter`
        this.add.text(offset, sqSize * 2, 'Blitter', {color: '#000', fontSize: 24}).setOrigin(0,0);
        const blitter = this.add.blitter(0, 0, 'test-texture');
        [
          ['square-1', 0, 0],
          ['square-2', sqSize+1, 0],
          ['square-3', 0, sqSize+1],
          ['square-4', sqSize+1, sqSize+1]
        ].forEach(([frame, x, y])=>{
          blitter.create(offset + x, y, frame);
        });

        offset = (256 * 4) + (10 * 4);

        // `RenderTexture`
        this.add.text(offset, sqSize * 2, 'RT.drawFrame',  {color: '#000', fontSize: 24}).setOrigin(0,0);
        const target = this.add.renderTexture(offset, 0, 512, 512).setIsSpriteTexture(true);
        [
            ['square-1', 0, 0],
            ['square-2', sqSize+1, 0],
            ['square-3', 0, sqSize+1],
            ['square-4', sqSize+1, sqSize+1]
        ].forEach(([frame, x, y])=>{
          target.drawFrame('test-texture', frame, x, y);
        });
    }
}

new Phaser.Game({
  width: 1350,
  height: 524,
  type: USE_WEBGL ? Phaser.WEBGL : Phaser.CANVAS,
  backgroundColor: 0xFFFFFF,
  parent: 'phaser-example',
  scene: Example
});


// ========== [bugs] 6074 put tile at hexmap ==========
class Example extends Phaser.Scene
{
    controls;

    preload ()
    {
        this.load.image('tiles', 'assets/tilemaps/iso/tilesets/hexagonal-mini-6x.png');
        this.load.tilemapTiledJSON('map', 'assets/tilemaps/iso/hexagonal-mini-6x.json');
    }

    create ()
    {
        const map = this.make.tilemap({ key: 'map' });
        const tileset = map.addTilesetImage('hexmini-6x', 'tiles');
        const platforms = map.createLayer('Ground', tileset);

        const uiLayer = map.createBlankLayer('beep', tileset);
        uiLayer.putTileAt(2, 2, 2);
        uiLayer.putTileAt(2, 3, 2);

        const cursors = this.input.keyboard.createCursorKeys();

        this.cameras.main.setZoom(2);
        this.cameras.main.centerOn(200, 100);

        const controlConfig = {
            camera: this.cameras.main,
            left: cursors.left,
            right: cursors.right,
            up: cursors.up,
            down: cursors.down,
            acceleration: 0.02,
            drag: 0.0005,
            maxSpeed: 0.7
        };

        this.controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);
    }

    update (time, delta)
    {
        this.controls.update(delta);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6078 scene remove ==========
class ContainerTest extends Phaser.GameObjects.Container {
    constructor(scene, x, y) {
		super(scene, 166, 275);
        console.log("container:constructor");
	}

	addedToScene() {
		super.addedToScene()
		console.log("container:addedToScene");
	}
}

var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#010101',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');

}

function create ()
{
    console.log("create");

    container = this.add.container(400, 300);

    container2 = new ContainerTest(this, 100, 100);
    container.add(container2);

    this.input.keyboard.on("keyup-T", () => {
        console.log("Input detected")
        this.scene.remove();
    })
}


// ========== [bugs] 6091 go duplication ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#010101',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.atlas('walker', 'assets/animations/walker.png', 'assets/animations/walker.json');
}

function create ()
{
    const animConfig = {
        key: 'walk',
        frames: 'walker',
        frameRate: 60,
        repeat: -1
    };

    this.anims.create(animConfig);

    const sprite = this.add.sprite(0, 0, 'walker', 'frame_0000');

    sprite.play('walk');

    var container = this.add.container(400, 300);

    container.add(sprite);

    this.add.existing(sprite);

    console.log(this);
}


// ========== [bugs] 6093 graphics canvas ==========
var config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: {
        create: create
    }
};

var game = new Phaser.Game(config);

function create () {
    var graphics = this.add.graphics();
    graphics.lineStyle(4, 0xff00ff);
    graphics.strokeCircle(0, 0, 60);
    var container = this.add.container(400, 300, [ graphics ]);
}


// ========== [bugs] 6097 render config ==========
var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    transparent: true,
    render: {},
    scene: {
        create: create
    }
};

var game = new Phaser.Game(config);

function create ()
{
    this.add.text(200, 200, 'Phaser 3.60');
}


// ========== [bugs] 6120 post fx ==========
const frag = `\
#ifdef GL_FRAGMENT_PRECISION_HIGH
#define highmedp highp
#else
#define highmedp mediump
#endif
precision highmedp float;
// Scene buffer
uniform sampler2D uMainSampler;
varying vec2 outTexCoord;
// Effect parameters
uniform float intensity;
void main (void) {
  vec4 front = texture2D(uMainSampler, outTexCoord);
  float gray = dot(front.rgb, vec3(0.299, 0.587, 0.114));
  gl_FragColor = mix(front, vec4(gray, gray, gray, front.a), intensity);
}\
`;

  class GrayScalePostFxPipeline extends Phaser.Renderer.WebGL.Pipelines.PostFXPipeline {
    constructor(game) {
      super({
        game: game,
        renderTarget: true,
        fragShader: frag,
        // uniforms: [
        //   'uMainSampler',
        //   'intensity'
        // ]
      });

      this._intensity = 1;
    }

    onPreRender() {
      this.set1f('intensity', this._intensity);
    }

    // intensity
    get intensity() {
      return this._intensity;
    }

    set intensity(value) {
      this._intensity = Clamp(value, 0, 1);
    }

    setIntensity(value) {
      this.intensity = value;
      return this;
    }
  }

  class GrayScalePipelinePlugin extends Phaser.Plugins.BasePlugin {

    constructor(pluginManager) {
      super(pluginManager);
    }

    start() {

      console.log('plugin start');

      var eventEmitter = this.game.events;

      eventEmitter.on('destroy', this.destroy, this);

      this.game.renderer.pipelines.addPostPipeline('rexGrayScalePostFx', GrayScalePostFxPipeline);
    }
  }

  class Demo extends Phaser.Scene {
    constructor() {
      super({
        key: 'examples'
      })
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
      this.load.image('bob', 'assets/sprites/apple.png');
    }

    create() {
        this.add.sprite(100, 100, 'bob'); // Disappear in ios 15.4
        const obj1 = this.add.sprite(110, 110, 'bob');
        obj1.setPostPipeline(GrayScalePostFxPipeline);
        this.add.sprite(120, 120, 'bob');

    }
  }

  var config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Demo,
    plugins: {
      global: [{
        key: 'rexGrayScalePipeline',
        plugin: GrayScalePipelinePlugin,
        start: true
      }]
    }
  };

  var game = new Phaser.Game(config);


// ========== [bugs] 6121 rtl ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        const str1 = "این یک آزمایش است.";

        // Few sentences with punctuation and numerals.
        const str2 = "۱ آزمایش. 2 آزمایش، سه آزمایش & Foo آزمایش!";

        // Needs implicit bidi marks to display correctly.
        const str3 = "آزمایش برای Foo Ltd. و Bar Inc. باشد که آزموده شود.";

        // Implicit bidi marks added; "Foo Ltd.&lrm; و Bar Inc.&lrm;"
        const str4 = "آزمایش برای Foo Ltd.‎ و Bar Inc.‎ باشد که آزموده شود.";

        this.add.text(10, 10, 'Normal?!');

        const t1 = this.add.text(700, 100, str1, { fontFamily: 'Arial', fontSize: 32, color: '#000000', rtl: true });
        this.add.text(700, 200, str2, { fontFamily: 'Arial', fontSize: 32, color: '#000000', rtl: true });
        this.add.text(700, 300, str3, { fontFamily: 'Arial', fontSize: 32, color: '#000000', rtl: true });
        this.add.text(700, 400, str4, { fontFamily: 'Arial', fontSize: 32, color: '#000000', rtl: true });

        let i = 0;

        this.input.on('pointerdown', () => {

            i++;

            t1.setText(`${str1} ${i}`);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    backgroundColor: '#efefef',
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6123 interactive load ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: {
        init: init,
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function init ()
{
    console.log('init -------------');
}

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    console.log('preload -------------');

    const rect = this.add.rectangle(400, 300, 200, 100, 0xff0000);

    rect.setInteractive();

    rect.on('pointerdown', () => {

        console.log('clicked');

    });

    this.load.setBaseURL('https://labs.phaser.io');
    this.load.setPath('assets/sprites/');

    this.load.image('atari130xe');
    this.load.image('atari400');
    this.load.image('atari800');
    this.load.image('atari800xl');
    this.load.image('128x128');
    this.load.image('128x128-v2');
    this.load.image('a');
    this.load.image('advanced_wars_land');
    this.load.image('advanced_wars_tank');
    this.load.image('amiga-cursor');
    this.load.image('aqua_ball');
    this.load.image('arrow');
    this.load.image('arrows');
    this.load.image('asteroids_ship');
    this.load.image('asteroids_ship_white');
    this.load.image('asuna_by_vali233');
    this.load.image('atari1200xl');
    this.load.image('b');
    this.load.image('baddie_cat_1');
    this.load.image('balls');
    this.load.image('beball1');
    this.load.image('bikkuriman');
    this.load.image('block');
    this.load.image('blue_ball');
    this.load.image('bluebar');
    this.load.image('bluemetal_32x32x4');
    this.load.image('bobs-by-cleathley');
    this.load.image('bsquadron1');
    this.load.image('bsquadron2');
    this.load.image('bsquadron3');
    this.load.image('budbrain_chick');
    this.load.image('bullet');
    this.load.image('bunny');
    this.load.image('cakewalk');
    this.load.image('car');
    this.load.image('carrot');
    this.load.image('centroid');
    this.load.image('chain');
    this.load.image('checkerboard');
    this.load.image('chick');
    this.load.image('chunk');
    this.load.image('clown');
    this.load.image('coin');
    this.load.image('cokecan');
    this.load.image('columns-blue');
    this.load.image('columns-orange');
    this.load.image('columns-red');
    this.load.image('copy-that-floppy');
    this.load.image('crate');
    this.load.image('crate32');
    this.load.image('cursor-rotate');
    this.load.image('darkwing_crazy');
    this.load.image('default');
    this.load.image('diamond');
    this.load.image('dragcircle');
    this.load.image('drawcursor');
    this.load.image('dude');
    this.load.image('eggplant');
    this.load.image('elephant');
    this.load.image('enemy-bullet');
    this.load.image('exocet_spaceman');
    this.load.image('explosion');
    this.load.image('eyes');
    this.load.image('firstaid');
    this.load.image('fish-136x80');
    this.load.image('flectrum');
    this.load.image('flectrum2');
    this.load.image('fork');
    this.load.image('fruitnveg32wh37');
    this.load.image('fruitnveg64wh37');
    this.load.image('fuji');
    this.load.image('gameboy_seize_color_40x60');
    this.load.image('gem');
    this.load.image('gem-blue-16x16x4');
    this.load.image('gem-green-16x16x4');
    this.load.image('gem-red-16x16x4');
    this.load.image('ghost');
    this.load.image('green_ball');
    this.load.image('healthbar');
    this.load.image('helix');
    this.load.image('hello');
    this.load.image('hotdog');
    this.load.image('humstar');
    this.load.image('ilkke');
    this.load.image('interference_ball_48x48');
    this.load.image('interference_tunnel');
    this.load.image('jets');
    this.load.image('kirito_by_vali233');
    this.load.image('lemming');
    this.load.image('longarrow');
    this.load.image('longarrow-down');
    this.load.image('longarrow-white');
    this.load.image('longarrow2');
    this.load.image('loop');
    this.load.image('maggot');
    this.load.image('magnify-glass-inside');
    this.load.image('magnify-glass-outside');
    this.load.image('mask1');
    this.load.image('mask2');
    this.load.image('master');
    this.load.image('melon');
    this.load.image('metalface78x92');
    this.load.image('metalslug_monster39x40');
    this.load.image('metalslug_mummy37x45');
    this.load.image('mine');
    this.load.image('mouse_jim_sachs');
    this.load.image('mushroom');
    this.load.image('mushroom2');
    this.load.image('onion');
    this.load.image('orange-cat1');
    this.load.image('orange-cat2');
    this.load.image('orb-blue');
    this.load.image('orb-green');
    this.load.image('orb-red');
    this.load.image('oz_pov_melting_disk');
    this.load.image('pacman_by_oz_28x28');
    this.load.image('palm-tree-left');
    this.load.image('palm-tree-right');
    this.load.image('pangball');
    this.load.image('parsec');
    this.load.image('particle1');
    this.load.image('pepper');
    this.load.image('phaser');
    this.load.image('phaser-dude');
    this.load.image('phaser-large');
    this.load.image('phaser-ship');
    this.load.image('phaser_tiny');
    this.load.image('phaser1');
    this.load.image('phaser2');
    this.load.image('phaser3-logo-alpha');
    this.load.image('pineapple');
    this.load.image('plane');
    this.load.image('platform');
    this.load.image('player');
    this.load.image('purple_ball');
    this.load.image('ra_dont_crack_under_pressure');
    this.load.image('rain');
    this.load.image('red_ball');
    this.load.image('rgblaser');
    this.load.image('saw');
    this.load.image('shinyball');
    this.load.image('ship');
    this.load.image('shmup-baddie');
    this.load.image('shmup-baddie-bullet');
    this.load.image('shmup-baddie2');
    this.load.image('shmup-baddie3');
    this.load.image('shmup-boom');
    this.load.image('shmup-bullet');
    this.load.image('shmup-ship');
    this.load.image('shmup-ship2');
    this.load.image('skull');
    this.load.image('slime');
    this.load.image('slimeeyes');
    this.load.image('snake');
    this.load.image('snowflake-pixel');
    this.load.image('snowflakes');
    this.load.image('snowflakes_large');
    this.load.image('sonic');
    this.load.image('sonic_havok_sanity');
    this.load.image('soundtracker');
    this.load.image('space-baddie');
    this.load.image('space-baddie-purple');
    this.load.image('spaceman');
    this.load.image('speakers');
    this.load.image('spikedball');
    this.load.image('spinObj_01');
    this.load.image('spinObj_02');
    this.load.image('spinObj_03');
    this.load.image('spinObj_04');
    this.load.image('spinObj_05');
    this.load.image('spinObj_06');
    this.load.image('spinObj_07');
    this.load.image('spinObj_08');
    this.load.image('splat');
    this.load.image('steelbox');
    this.load.image('stormlord-dragon96x64');
    this.load.image('strip1');
    this.load.image('strip2');
    this.load.image('tetrisblock1');
    this.load.image('tetrisblock2');
    this.load.image('tetrisblock3');
    this.load.image('thrust_ship');
    this.load.image('thrust_ship2');
    this.load.image('tinycar');
    this.load.image('tomato');
    this.load.image('treasure_trap');
    this.load.image('tree-european');
    this.load.image('ufo');
    this.load.image('ukko-fujilogy-texture-64x64');
    this.load.image('vu');
    this.load.image('wabbit');
    this.load.image('wasp');
    this.load.image('wizball');
    this.load.image('x2kship');
    this.load.image('xenon2_bomb');
    this.load.image('xenon2_ship');
    this.load.image('yellow_ball');
    this.load.image('zelda-hearts');
    this.load.image('zelda-life');

    this.load.on('filecomplete', (key) => {
        console.log('Loaded', key);
    });
}

function create ()
{
    console.log('create -------------');

    var keys = this.textures.getTextureKeys();

    for (var i = 0; i < keys.length; i++)
    {
        var x = Phaser.Math.Between(0, 800);
        var y = Phaser.Math.Between(0, 600);

        this.add.image(x, y, keys[i]);
    }
}


// ========== [bugs] 6126 physics light ==========
var config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 150 }
        }
    },
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('brick', ['assets/normal-maps/brick.jpg', 'assets/normal-maps/brick_n.png']);
    this.load.image('phaser', 'assets/sprites/block.png');
}

function create ()
{
    var brick = this.add.sprite(0, 0, 'brick');
    brick.setOrigin(0);
    brick.setPipeline('Light2D');

    var light = this.lights.addLight(400, 200, 100).setIntensity(4);

    // light.angle = 0;
    // light.scaleX = 1;
    // light.scaleY = 1;
    // light.displayOriginX = 0.5;
    // light.displayOriginY = 0.5;

    this.physics.world.enable(light);

    light.body.setVelocity(200, 160);
    light.body.setBounce(1, 1);
    light.body.setCollideWorldBounds(true);

    console.log(light);

    this.lights.enable().setAmbientColor(0x555555);

    var logo = this.physics.add.image(300, 100, 'phaser');
    logo.setVelocity(-100, 160);
    logo.setBounce(1, 1);
    logo.setCollideWorldBounds(true);
}


// ========== [bugs] 6133 zone angle ==========
var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('fork', 'assets/sprites/fork.png');
}

function create ()
{
    //  So we can see our zone
    var r2 = this.add.rectangle(400, 300, 300, 150, 0x9966ff).setAngle(40);

    var fork = this.add.image(1024, 600, 'fork').setOrigin(0.5, 0).setAngle(-20);

    var zone1 = this.add.zone(400, 300).setSize(300, 150).setAngle(40).setInteractive();

    this.input.on('gameobjectdown', function (pointer, gameObject) {

        fork.x = pointer.x;
        fork.y = pointer.y;

    });
}


// ========== [bugs] 6169 tween pause ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('block', 'assets/sprites/block.png');
}

function create ()
{
    var marker = this.add.image(100, 300, 'block').setAlpha(0.3);
    var image = this.add.image(100, 300, 'block');

    var tween = this.tweens.add({
        targets: image,
        x: 700,
        duration: 6000,
        ease: 'Power2'
    });

    tween.pause();

    this.input.once('pointerdown', () => {

        tween.resume();

    });
}


// ========== [bugs] 6173 kill tweens of ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('block', 'assets/sprites/block.png');
}

function create ()
{
    var marker = this.add.image(100, 300, 'block').setAlpha(0.3);
    var image = this.add.image(100, 300, 'block');

    var tween = this.tweens.add({
        targets: image,
        x: 700,
        delay: 1000,
        duration: 6000,
        ease: 'Power2'
    });

    // doesnt stop tween
    this.tweens.killTweensOf(image);

    this.input.on('pointerdown', ()=>{
        // does stop tween
        this.tweens.killTweensOf(image);
    });
}


// ========== [bugs] 6178 matter polygon ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        this.matter.world.setBounds(0, 0, 800, 600);
        this.matter.add.mouseSpring({ stiffness: 0.1 });

        const verts = [
          { x: 50, y: 0 },
          { x: 100, y: 60 },
          { x: 0, y: 75 }
        ];

        //  This will work properly because the vertices are
        //  centered around 0x0

        const body = this.matter.add.fromVertices(300, 300, verts);

        const poly = this.add.polygon(body.position.x, body.position.y, verts, 0x8d8d8d);

        //  Tell the Game Object to use the existing body, don't create a new one
        this.matter.add.gameObject(poly, body, false);

        //  In this case the verts are not centered, so we cannot
        //  use them to create the Polygon from. Instead we create
        //  the body first and use _those_ verts to create the Polygon

        const verts2 = [
            { x: 0, y: -50 },
            { x: 50, y: 10 },
            { x: -50, y: 25 }
        ];

        const body2 = this.matter.add.fromVertices(500, 300, verts2);

        const polyVerts = [];

        const bx = body2.position.x;
        const by = body2.position.y;

        const cx = body2.centerOffset.x;
        const cy = body2.centerOffset.y;

        body2.vertices.forEach(vert => {
            polyVerts.push({ x: vert.x - bx + cx, y: vert.y - by + cy });
        });

        const poly2 = this.add.polygon(bx, by, polyVerts, 0x8d8d8d);

        //  Account for the fact that in this set of verts, the
        //  origin isn't the center
        poly2.setDisplayOrigin(cx, cy);

        this.matter.add.gameObject(poly2, body2, false);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example,
    physics: {
        default: 'matter',
        matter: {
            gravity: { y: 0 },
            debug: {

                showAngleIndicator: true,
                angleColor: 0xe81153,

                showVelocity: true,
                velocityColor: 0x00aeef,

                showCollisions: true,
                collisionColor: 0xf5950c,

                showBody: true,
                showInternalEdges: true,

                showPositions: true,
                positionSize: 4,
                positionColor: 0xe042da,

                showJoint: true,
                jointColor: 0xe0e042,
                jointLineOpacity: 1,
                jointLineThickness: 2,

                pinSize: 4,
                pinColor: 0x42e0e0,

                springColor: 0xe042e0,

                anchorColor: 0xefefef,
                anchorSize: 4,

                showConvexHulls: true,
                hullColor: 0xd703d0
            }
        }
    }
};

const game = new Phaser.Game(config);


// ========== [bugs] 6180 cam zoom snapshot ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('uv', 'assets/pics/uv-grid-4096-ian-maclachlan.png');
    }

    create ()
    {
        this.add.image(2048, 2048, 'uv');

        this.cameras.main.setZoom(0.75);
        this.cameras.main.setScroll(2000, 1024);

        this.renderer.snapshotArea(0, 0, 256, 256, image => {

            document.body.appendChild(image);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6187 word wrap ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        var messages = [ 'Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet', 'Test 1', 'Test 2', 'Test 3' ];

        var textStyle = {
            wordWrap: { width: 385, useAdvancedWrap: true }
        };

        var text = this.add.text(0, 0, '', textStyle);

        text.setText(messages.join('\n'));
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6188 map copy ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('tiles', 'assets/tilemaps/tiles/kenny_ground_64x64.png');
        this.load.tilemapTiledJSON('map', 'assets/tilemaps/maps/copy-test.json');
    }

    create ()
    {
        const map = this.add.tilemap('map');

        const tileset = map.addTilesetImage('ground', 'tiles');

        const layer = map.createLayer('Tile Layer 1', tileset);

        this.input.once('pointerdown', pointer => {

// When trying to copy more then half the map tilemap.copy() does not work as expected. It works in one direction but not the other.
// If the map is 5x5 and you want to move columns 2-5 to the left one it works fine. If you want to move columns 1-4 to the right one it just replicates column 1 over and over.
// This happens when you pass the half way point on a map. So on an 11x11 moving tiles 1-5 to over to column 6 works perfectly fine. Moving columns 1-6 over to column 5 is when it starts to mess up.

            //  Map is 12x12

            //  Works
            // map.copy(0, 0, 6, 12, 6, 0);

            map.copy(0, 0, 26, 3, 3, 4);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6253 tween restart ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: {
        init: init,
        preload: preload,
        create: create
    }
};

var game = new Phaser.Game(config);

function init ()
{
    this.input.once('pointerdown', () => {

        console.log('restarting');

        this.scene.restart();

    });
}

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.image('block', 'assets/sprites/block.png');
}

function create ()
{
    var image = this.add.image(100, 300, 'block');

    var tween = this.tweens.add({
        delay: 100,
        targets: image,
        x: 700
    });

    console.log(tween);
}


// ========== [bugs] 6268 layer destroy ==========
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    pixelArt: true,
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

var controls;

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.tilemapTiledJSON('map1', 'assets/tilemaps/maps/super-mario.json');
    this.load.image('tiles1', 'assets/tilemaps/tiles/super-mario.png');

    this.load.tilemapTiledJSON('map3', 'assets/tilemaps/maps/super-mario-3.json');
    this.load.image('tiles3', 'assets/tilemaps/tiles/super-mario-3.png');
}

function create ()
{
    var map1 = this.make.tilemap({ key: 'map1' });
    var tileset1 = map1.addTilesetImage('SuperMarioBros-World1-1', 'tiles1');
    var layer1 = map1.createLayer('World1', tileset1, 0, 0);

    var map2 = this.add.tilemap('map3');
    var tileset2 = map2.addTilesetImage('SuperMarioBrosMap1-3_bank.png', 'tiles3');
    var layer2 = map2.createLayer('ShoeBox Tile Grab', tileset2, 700, 300);

    var cursors = this.input.keyboard.createCursorKeys();

    var controlConfig = {
        camera: this.cameras.main,
        left: cursors.left,
        right: cursors.right,
        speed: 0.5
    };

    controls = new Phaser.Cameras.Controls.FixedKeyControl(controlConfig);

    this.cameras.main.setBounds(0, 0, layer2.x + layer2.width + 600, 0);

    this.input.once('pointerdown', () => {

        map1.destroyLayer(layer1);

    });
}

function update (time, delta)
{
    controls.update(delta);
}


// ========== [bugs] 6282 scene restart ==========
class ButtonComponent extends Phaser.GameObjects.Container {
    constructor(config) {
        super(config.scene);
        this.config = config;
        this.spawnButton();
    }
    spawnButton(){

        this.x = this.config.x;
        this.y = this.config.y;

        this.background = this.scene.add.image(0,0,this.config.background);

        this.background.setInteractive();

        this.background.on('pointerdown',this.onPush, this);
        this.background.on('pointerup', this.onPull, this);
        this.background.on('pointerout', this.onOut, this);

        this.text = this.scene.add.text(0,0,'test',{
            fontSize: 120 * this.scene.game.scaleHeight * 3,
            fontFamily: 'Tahoma',
            padding: 10,
            lineSpacing: 20,
            align: 'center',
            fill: '#ffffff',
            wordWrap: {
                width: this.background.displayWidth - 10,
            }
        });

        this.firstScale = this.background.scale;

        this.add(this.background);
        this.add(this.text);
        this.scene.add.existing(this);
    }

    destroy(fromScene){
        super.destroy(fromScene);
    }

    onPush(){
        this.tweenObject('push');
    }

    onPull() {
        if (typeof this.config.onPush === "function") {
            this.config.onPush();
            //this.scene.scene.start('Game');
        }
        this.tweenObject('pull');
    }

    onOut() {
        this.tweenObject('pull');
    }

    tweenObject(status) {
        const pressure = (status === "push" ? 0.9 : 1);
        if (typeof this.text !== "undefined") {
            this.config.scene.tweens.add({
                targets: this.text,
                scale: this.firstScale * pressure,
                ease: 'Linear',
                duration: 100,
            });
        }
        this.scene.tweens.add({
            targets: this.background,
            scale: this.firstScale * pressure,
            ease: 'Linear',
            duration: 100,
        });
    }
}

class Boot extends Phaser.Scene
{
    constructor ()
    {
        super('Boot');
    }

    create ()
    {
        console.log('Boot.create');

        this.scene.start('Preloader');
    }
}

class Preloader extends Phaser.Scene
{
    constructor ()
    {
        super('Preloader');
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/gradient21.png');
        this.load.image('logo', 'assets/sprites/phaser3-logo.png');
        this.load.image('button', 'assets/sprites/button-bg.png');
        this.load.image('blade', 'assets/sprites/blade.png');
    }

    create ()
    {
        console.log('Preloader.create');

        this.scene.start('Title');
    }
}

class Title extends Phaser.Scene
{
    constructor ()
    {
        super('Title');
    }

    create ()
    {
        console.log('Title.create');

        this.add.image(400, 300, 'bg');
        const logo = this.add.image(400, -200, 'logo');

        this.tweens.add({
            targets: logo,
            y: 200,
            ease: 'Bounce.out'
        });

        // const button = this.add.image(400, 400, 'button');

        // button.setInteractive();

        // button.once('pointerdown', () => {

        //     this.scene.start('Game');

        // });

        const button = new ButtonComponent({
            scene: this,
            x:400, y:400,
            background: 'button',
            onPush:this.goToGameScene.bind(this)
        });
    }

    goToGameScene() {
        this.scene.start('Game');
    }
}

class Game extends Phaser.Scene
{
    constructor ()
    {
        super('Game');
    }

    create ()
    {
        console.log('Game.create');

        this.add.image(400, 300, 'bg');
        const blade = this.add.image(400, 300, 'blade');

        this.tweens.add({
            targets: blade,
            angle: 360,
            repeat: -1,
            ease: 'linear'
        });

        blade.setInteractive();

        blade.once('pointerdown', () => {

            this.scene.start('Title');

        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d6d',
    scene: [ Boot, Preloader, Title, Game ]
};

const game = new Phaser.Game(config);


// ========== [bugs] 6283 ios16 ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        const d = this.add.text(32, 32, 'Click It: 0');
        let c = 0;

        this.input.on('pointerdown', () => {

            c++;

            d.setText('Click It: ' + c);
        })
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


// ========== [bugs] 6293 physics ==========
var config = {
  type: Phaser.AUTO,
  width: 1500,
  height: 500,
  parent: 'phaser-example',
  physics: {
    default: "arcade",
    arcade: {
        fixedStep: false,
        useTree: false,
      //debug: true,
      debugShowBody: true
    }
  },
  scene: {
    preload: preload,
    create: create,
    update: update
  }
};

var game = new Phaser.Game(config);

var speed = 250;
var ship;
const W = 10000;
const H = 1000;

function preload() {
  this.load.image('ship', 'assets/sprites/thrust_ship.png');
}

function create() {
  this.cameras.main.setBounds( 0, 0, W, H );
  bg = this.add.tileSprite( W/2, H/2, W, H, 'ship' );
  bg.alpha = 0.3;
  ship = this.physics.add.image(200, 120, 'ship');
  ship.scale = 5;
  ship.setVelocity( speed * 2, 0 );

	ship2 = this.add.sprite(200, 300, 'ship');
  ship2.scale = 5;
}

let lastX = 0;
function update( timeMS, dt ) {
  //const dX = Math.abs( ship.x - lastX );
  //console.log( `dX = ${ dX.toFixed( 2 ) }, FPS = ${ this.game.loop.actualFps.toFixed( 4 ) }` );
  //lastX = ship.x;

  const speedAccel = 2.0;
  //const dir = this.input.activePointer.x > config.width/2 ? 1 : -1;
  //ship.setVelocity( speed * speedAccel, 0 );
  if ( ship.x > config.width ) ship.x = 0;

  ship2.x += 0.25025 * speedAccel * dt;
  if ( ship2.x > config.width ) ship2.x = 0;

  //this.cameras.main.centerOn( ship.x, ship.y );
}


// ========== [bugs] 6305 POINTER_UP_OUTSIDE ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('block', 'assets/sprites/block.png');
    }

    create ()
    {
        this.input.on(Phaser.Input.Events.POINTER_UP_OUTSIDE, () => console.info('phaser pointer up outside'));
        this.input.on(Phaser.Input.Events.POINTER_UP, () => console.info('phaser pointer up inside'));

        this.add.text(this.scale.width / 2, this.scale.height / 2, 'This is a test Phaser game', { align: 'center', color: '#ffffff', fontSize: '32px', fontFamily: 'Arial' }).setOrigin(0.5);

        this.game.canvas.addEventListener('mousedown', () => console.log('mouse down on canvas'));

        const block = this.physics.add.image(400, 100, 'block')
            .setVelocity(100, 200)
            .setBounce(1, 1)
            .setCollideWorldBounds(true);

        this.input.setDraggable(block.setInteractive());

        this.input.on('dragstart', (pointer, obj) =>
        {
            obj.body.moves = false;
        });

        this.input.on('drag', (pointer, obj, dragX, dragY) =>
        {
            obj.setPosition(dragX, dragY);
        });

        this.input.on('dragend', (pointer, obj) =>
        {
            obj.body.moves = true;
        });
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
            debug: true,
            gravity: { y: 200 }
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);
window.addEventListener('mouseup', () => console.info('mouse up on window'));

// ========== [bugs] 6327 aseprite ==========
class Demo extends Phaser.Scene {
	constructor() {
		super({})
	}

	preload() {
		this.load.aseprite("player", "assets/tests/player.png", "assets/tests/player.json")
		this.load.image("player-sheet", "assets/tests/player.png")
	}

	create() {
		// Animated sprite from Aseprite
		this.anims.createFromAseprite("player")
		const player = new Phaser.GameObjects.Container(this)
		const sprite = this.add.sprite(20, 20, "player")
		player.add(sprite)
		this.add.existing(player)
		sprite.play({ key: "PLAYER_IDLE_D", repeat: -1 })

		// Basic sprite for comparison
		const spritesheet = new Phaser.GameObjects.Sprite(this, 80, 10, "player-sheet").setOrigin(0, 0)
		this.add.existing(spritesheet)
	}

	update() {}
}

const zoom = 3

var config = {
	type: Phaser.AUTO,
	parent: "game",
	backgroundColor: "#000000",
	width: 960 / zoom,
	height: 540 / zoom,
	pixelArt: true,
	scale: {
		parent: "phaser-example",
		zoom: zoom,
	},
	scene: Demo,
}

new Phaser.Game(config)


// ========== [bugs] 6362 spine atlas ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super({
            pack: {
                files: [
                    { type: 'scenePlugin', key: 'SpinePlugin', url: 'plugins/3.8.95/SpinePluginDebug.js', sceneKey: 'spine' }
                ]
            }
        });
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('logo', 'assets/sprites/phaser2.png');

        this.load.setPath('assets/spine/3.8/demos/');

        this.load.spine('set1', 'demos.json', [ 'atlas1.atlas' ], true);
    }

    create ()
    {
        this.add.image(32, 32, 'logo').setOrigin(0);

        this.input.once('pointerdown', () => {

            this.make.spine({
                x: 600,
                y: 600,
                key: 'set1.spineboy'
            }, true);

        });

        window.setTimeout(() => {

            this.make.spine({
                x: 400,
                y: 600,
                key: 'set1.spineboy'
            }, false);

        }, 1000);
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6367 text ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        this.add.text(10, 10, 'Hello World');
        this.add.text(10, 100, 'Hello World');
        this.add.text(10, 200, 'Hello World');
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

let game = new Phaser.Game(config);


// ========== [bugs] 6371 particles global space ==========
class ParticlesSquare extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('flare', 'assets/particles/white-flare.png');
    }

    create ()
    {
        let particles = this.add.particles(300, 300, "flare", {
            lifespan: 1500,
            alpha: { start: 0, end: 1 },
            scale: 0.2,
            quantity: 20,
            emitting: false,
        })

        // emit zone position is in local emitter space (as expected)
        let emitZone = new Phaser.Geom.Circle(0, 0, 300)
        particles.addEmitZone({
            source: emitZone,
            type: "random",
            quantity: -1,
        })

        // deathZone position is in global space
        let deathZone = new Phaser.Geom.Circle(0, 0, 200)
        // you need to manually calculate the offset to put it in the right place
        // let deathZone = new Phaser.Geom.Circle(particles.x, particles.y, 100)
        particles.addDeathZone({
            source: deathZone,
            type: "onEnter",
        })

        particles.start(1500)

    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: ParticlesSquare
};

const game = new Phaser.Game(config);


// ========== [bugs] 6380 spine ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super({
            pack: {
                files: [
                    { type: 'scenePlugin', key: 'SpinePlugin', url: 'plugins/3.8.95/SpinePluginDebug.js', sceneKey: 'spine' }
                ]
            }
        });
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('logo', 'assets/sprites/phaser.png');

        this.load.setPath('assets/spine/3.8/demos/');

        this.load.spine('set1', 'demos.json', [ 'atlas1.atlas' ], true);
    }

    create ()
    {
        let boy1 = this.add.spine(120, 400, 'set1.spineboy', 'idle', true).setScale(0.5);
        boy1.drawDebug = true;

        let boy2 = this.add.spine(400, 400, 'set1.spineboy', 'idle', true).setScale(0.5);

        let image1 = this.add.image(200, 450, 'logo').setOrigin(0);

        let container = this.add.container();

        container.add([ boy1, boy2, image1 ]);

        boy2.visible = false;
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6407 post fx mask ==========
class Demo extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pic', 'assets/pics/neotokyo-ai.jpg');
        this.load.image('logo', 'assets/sprites/phaser2.png');
        this.load.image('card', 'assets/pics/slug.png');
    }

    create ()
    {
        const m1 = this.make.graphics();
        m1.fillCircle(200, 300, 200);
        m1.fillCircle(600, 300, 200);
        const mask1 = m1.createGeometryMask();

        const a = this.add.image(400, 300, 'pic');
        const b = this.add.image(600, 300, 'logo');
        const c = this.add.image(200, 300, 'card');

        a.setMask(mask1);

        // const area1 = this.textures.addDynamicTexture('area1', 128, 128);
        // area1.fill(0x00ff00);
        // area1.drawFrame('card');
        // this.add.sprite(650, 100, 'area1');

        // a.preFX.addPixelate(4);
        // a.preFX.addBarrel(4);
        // a.postFX.addBarrel(4.0);
        // b.preFX.addBarrel(0.5);
        // b.postFX.addBarrel(0.5);
        // b.postFX.addPixelate(4);
        // c.postFX.addBarrel(0.5);
        // c.preFX.addBarrel(0.5);

        //  pre + pre + cam post = works
        //  post + pre + cam post = pre invisible
        //  pre + post + cam post = cam post fails
        //  post + pre + post + cam post = everything fails after first post (but cam post works)

        const m = this.make.graphics();
        // m.fillRectShape(new Phaser.Geom.Rectangle(50, 150, 700, 300));
        m.fillCircle(400, 300, 300);
        const mask = m.createGeometryMask();

        //  depth buffer true + camera mask and camera postFX = normal sprites work, postfx ones invisible
        //  depth buffer false + camera mask and camera postFX = mask ignored, fx works
        //  depth buffer false + sprite mask and sprite postFX = works
        //  depth buffer false + camera mask and sprite postFX = works
        //  depth buffer false + sprite mask and camera postFX = mask ignored, fx works
        //  depth buffer true + sprite mask and camera postFX = all works
        //  depth buffer true + sprite mask and sprite postFX = sprite invisible
        //  depth buffer true + camera mask and sprite postFX = sprite invisible
        //  depth buffer true + sprite postFX, camera empty = sprite works

        // mask.invertAlpha = true;

        this.cameras.main.setMask(mask);
        // this.cameras.main.postFX.addPixelate(4);
        // this.cameras.main.postFX.addGradient();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    scene: Demo
};

const game = new Phaser.Game(config);


// ========== [bugs] 6411 rt resize ==========
class Demo extends Phaser.Scene {
    constructor() {
        super({
            key: 'examples'
        })
    }

    preload() {
        this.load.image('mushroom', 'assets/sprites/mushroom2.png');
    }

    create() {
        var rt = this.add.renderTexture(400, 300, 64, 64);
        rt
            .resize(128, 128)
            .drawFrame('mushroom', undefined, 0, 0)
            .drawFrame('mushroom', undefined, 0, 64)
            .drawFrame('mushroom', undefined, 64, 0)
            .drawFrame('mushroom', undefined, 64, 64)
    }
}

var config = {
    type: Phaser.AUTO,
    scale: {
        parent: 'phaser-example',
        width: 800,
        height: 600,
    },
    scene: Demo
};

var game = new Phaser.Game(config);


// ========== [bugs] 6425 particles ==========
class ParticlesSquare extends Phaser.Scene
{
    preload()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image("smokeTest", "assets/particles/smoke0.png");
    }

    create()
    {
        const mainCam = this.cameras.main;
        const width = 1600;
        const height = 1200;

        mainCam.setBackgroundColor("#FFFFFF");
        mainCam.setZoom(0.50);
        mainCam.centerOn(width/2,height/2)

        for (let x = 0; x < width; x +=100)
        {
            for (let y = 0; y < height; y += 200)
            {
                this.add.particles(0, 0, "smokeTest", {
                    x,
                    y,
                    lifespan: { min: 3000, max: 5000 },
                    speed: { min: 5, max: 25 },
                    angle: { min: 270 - 10, max: 270 + 10 },
                    timeScale: 0.35,
                    gravityX: -2,
                    gravityY: -5,
                    scale: {
                        start: 0.33,
                        end: 1.2,
                        ease: Phaser.Math.Easing.Cubic.In
                    },
                    rotate: { min: 0, max: 360 },
                    alpha: { start: 0.6, end: 0 },
                    quantity: 1,
                    tint: [0x000000, 0x141414, 0x292929, 0x2e2e2e],
                    frequency: 25,
                    // blendMode: Phaser.BlendModes.NORMAL,
                    // particleBringToTop: true,
                });

            }
        }

    }
}
const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: ParticlesSquare
};

const game = new Phaser.Game(config);


// ========== [bugs] 6434 aseprite ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.path = 'assets/bugs/';

        this.load.aseprite('Head', 'MainChrHead.png', 'MainChrHead.json');
        this.load.aseprite('Body', 'MainChr.png', 'MainChr.json');
    }

    create ()
    {
        this.add.sprite(100, 100, 'Head', '0').setScale(4);
        this.add.sprite(300, 100, 'Body', '0').setScale(4);

        // console.log(this.cache.json.get('Head'));
        // console.log(this.cache.json.get('Body'));

        const BodyTags = this.anims.createFromAseprite("Body");
        const HeadTags = this.anims.createFromAseprite("Head");

        // console.log(BodyTags[0].frames[0], HeadTags[0].frames[0]);
        // console.log(BodyTags, HeadTags);

        // const tags = this.anims.createFromAseprite('paladin');
        // console.log(tags);

        // const step = this.anims.createFromAseprite('paladin', 'step');
        // const delay = this.anims.createFromAseprite('paladin', 'Delay');
        // const release = this.anims.createFromAseprite('paladin', 'release');

        // console.log(step);
        // console.log(delay);
        // console.log(release);

        // const sprite = this.add.sprite(500, 300).play({ key: 'step', repeat: -1 }).setScale(6);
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


// ========== [bugs] 6440 clear fx ==========
class Demo extends Phaser.Scene {
    constructor() {
        super({
            key: 'examples'
        })
    }

    preload() {
    }

    create() {
        var gameObject0 = CreateGameObject(this, 200, 300)

        var gameObject1 = CreateGameObject(this, 400, 300)
        gameObject1.preFX.addPixelate(10);
        gameObject1.preFX.clear();

        var gameObject2 = CreateGameObject(this, 600, 300)
        gameObject2.postFX.addPixelate(10);
        gameObject2.postFX.clear();

    }
}

var CreateGameObject = function (scene, x, y) {
    return scene.add.text(x, y, 'Phaser3\nPhaser3\nPhaser3\nPhaser3', {
        fontSize: 25,
    })
}

var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: [Demo]
};

var game = new Phaser.Game(config);


// ========== [bugs] 6503 resize fx ==========
class GameScene extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bomb', 'assets/sprites/bombcolor.png');
    }

    create ()
    {
        const bomb1 = this.add.image(200, 200, 'bomb');
        const bomb2 = this.add.image(500, 200, 'bomb');
        const bomb3 = this.add.image(800, 200, 'bomb');

        bomb1.preFX.addGlow(0x0000ff);

        bomb3.postFX.addGlow(0x00ff00);
    }
}

new Phaser.Game({
    type: Phaser.AUTO,
    scale: {
        mode: Phaser.Scale.RESIZE,
        parent: 'phaser-example',
        width: '100%',
        height: '100%'
    },
    scene: GameScene,
    parent: 'phaser-example'
});


// ========== [bugs] 6515 particle multi ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.path = 'assets/atlas/';
        this.load.multiatlas('megaset', 'tp3-multi-atlas.json');
    }

    create ()
    {
        // Good - This frame from the 1st atlas would be displayed correctly
        this.add.image(40, 60, 'megaset', 'diamond')
        // Good - This frame from the 2nd atlas would be displayed correctly
        this.add.image(80, 60, 'megaset', 'gem')

        // Good - These particles of a frame from the 1st atlas would be displayed correctly
        this.add.particles(40, 200, 'megaset', { frame: 'diamond' });
        // Bad - These particles of a frame from the 2nd atlas would be displayed incorrectly
        this.add.particles(80, 200, 'megaset', { frame: 'gem' });
    }
}

new Phaser.Game({
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    scene: Example,
    parent: 'phaser-example'
});


// ========== [bugs] 6527 mask resize 2 ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('mask', 'assets/tests/masks/chrome-mask.png');
        this.load.image('pic', 'assets/pics/brilliance-jim-sachs.png');
    }

    create ()
    {
        const rt = this.make.sprite({
            x: 400,
            y: 300,
            key: 'mask',
            add: false
        });

        const mask = rt.createBitmapMask();

        const pic = this.add.image(400, 300, 'pic');

        pic.setMask(mask);

        console.log(mask);

        window['renderer'] = this.renderer;
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: '100%',
    height: '100%',
    scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6527 mask resize ==========

class Demo extends Phaser.Scene {
    constructor() {
        super({
            key: 'examples'
        })
    }

    preload() {
    }

    create() {
        var layer = this.add.layer();
        for (var i = 0; i < 8; i++) {
            var gameObject = this.add.rectangle(0, 0, 1, 1, 0x888888)
                .setStrokeStyle(2, 0xFFFFFF)
                .setOrigin(0)
            layer.add(gameObject);
        }
        this.myLayer = layer;

        CreateCanvasTexture(this, 'mask');
        var maskImage = this.add.image(0, 0, 'mask').setOrigin(0);
        layer.setMask(maskImage.createBitmapMask());
    }

    update(time, delta) {
        ResizeGameObjects(this.myLayer.getAll());
    }
}

var CreateCanvasTexture = function (scene, key) {
    var texture = scene.textures.createCanvas('mask', 2048, 2048);
    var canvas = texture.getCanvas();
    var context = texture.getContext();
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.rect(0, 0, canvas.width, canvas.height);
    context.fillStyle = 'rgba(255,0,0,0.2)';
    context.fill();
    texture.refresh();
}

var ResizeGameObjects = function (gameObjects) {
    var scene = gameObjects[0].scene;
    var { width, height } = scene.scale.displaySize;
    if ((scene.savedWidth === width) && (scene.savedHeight === height)) {
        return;
    }
    scene.savedWidth = width;
    scene.savedHeight = height;

    var cellWidth = width / gameObjects.length;
    gameObjects.forEach(function (gameObject, i) {
        gameObject.setSize(cellWidth - 2, cellWidth - 2)
        gameObject.setPosition(i * cellWidth, 0);
    })
}

var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    scene: [Demo]
};

var game = new Phaser.Game(config);


// ========== [bugs] 6586 plane rendering size ==========
class ParticlesSquare extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('knight', 'assets/animations/knight.png', 'assets/animations/knight.json');
    }

    create ()
    {
        this.anims.create({
            key: 'idle',
            frames: this.anims.generateFrameNames('knight', { prefix: 'idle/frame', start: 0, end: 5, zeroPad: 4 }),
            frameRate: 8,
            repeat: -1
        });

        this.anims.create({
            key: 'attack',
            frames: this.anims.generateFrameNames('knight', { prefix: 'attack_A/frame', start: 0, end: 13, zeroPad: 4 }),
            frameRate: 8,
            repeat: -1
        });

        var sprite = this.add.sprite(300, 300, 'knight', 'idle/frame0000')
        var plane = this.add.plane(500, 300, 'knight', 'idle/frame0000', 79, 63)

        this.debug = this.add.graphics();
        plane.setDebug(this.debug);

        this.input.on('pointerdown', function ()
        {
            sprite.play('attack');
            plane.play('attack');
        })
    }

    update ()
    {
        this.debug.clear();
        this.debug.lineStyle(1, 0x00ff00, 0.5);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: ParticlesSquare
};

const game = new Phaser.Game(config);


// ========== [bugs] 6604 line width ==========
class Example extends Phaser.Scene
{

    create ()
    {
        const line = this.add.line(400, 300, 0, 0, 256, 0, 0xff0000);

        line.setLineWidth(32, 64);
    }

}

const config = {
    type: Phaser.CANVAS,
    // type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6614 atlas prefix ==========
class Example extends Phaser.Scene {
    FilePackObject = {
        test1: {
            prefix: "superCoolPrefix-",
            files: [
                {
                    type: "image",
                    key: "taikodrummaster",
                    url: "assets/pics/taikodrummaster.jpg",
                },
                {
                    type: "multiatlas",
                    key: "megaset",
                    url: "assets/atlas/tp3-multi-atlas.json",
                    path: "assets/atlas",
                },
            ],
        },
    };

    preload() {
        // this.load.setPrefix("superCoolPrefix-");
        // this.load.image("taikodrummaster", 'assets/pics/taikodrummaster.jpg');
        // this.load.multiatlas("megaset", 'assets/atlas/tp3-multi-atlas.json', 'assets/atlas');
        // this.load.atlas("megaset", 'assets/atlas/megaset-0.png', 'assets/atlas/megaset-0.json');
        this.load.pack("pack1", this.FilePackObject);
    }

    create() {
        console.log(this.textures.list);

        this.add.image(400, 300, "superCoolPrefix-taikodrummaster");

        this.add.image(0, 0, "superCoolPrefix-megaset", "contra1").setOrigin(0);

        // this.add.image(0, 0, "megaset", "contra1").setOrigin(0);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    scene: Example,
    parent: "phaser-example",
};

const game = new Phaser.Game(config);


// ========== [bugs] 6615 rt fill ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const rt = this.add.renderTexture(0, 0, 200, 200).setOrigin(0);

        rt.fill(0x00ff00, 1, 0, 0, 200, 200);

        rt.fill(0xff0000, 1, 0, 0, 50, 50);

        this.add.rectangle(0, 200, 200, 200, 0xffff00).setOrigin(0);

        // rt.drawFrame('mushroom',undefined, 0, 0, 1, 0xff0000)
    }

}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6616 rt stamp ==========
class Game extends Phaser.Scene {
    constructor() {
        super({
            key: 'Game'
        })
    }

    // preload() {
    //     this.load.image('mushroom', 'assets/sprites/mushroom.png');
    // }

    create() {

        var rt = this.add.renderTexture(400, 300, 200, 200);

        rt.stamp('__WHITE', undefined, 0, 0, {scale: 10});
    }
}

var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scale: {
        // mode: Phaser.Scale.FIT,
        // autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    backgroundColor: '#0a0067',
    scene: Game,

};

var game = new Phaser.Game(config);


// ========== [bugs] 6631 bitmapfont kerning ==========
class Example extends Phaser.Scene
{

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.bitmapFont('title', 'https://raw.githubusercontent.com/monteiz/phaser-3-example/main/title.png', 'https://raw.githubusercontent.com/monteiz/phaser-3-example/main/title.fnt');
        this.load.bitmapFont('shortStack', 'assets/fonts/bitmap/shortStack.png', 'assets/fonts/bitmap/shortStack.fnt');

        this.fonts = ['iceicebaby', 'atari-smooth', 'azo-fire', 'carrier_command', 'vermin', 'chiller', 'clarendon', 'desyrel-pink', 'gem', 'gothic', 'hyperdrive', 'topaz-fill']

        for (let i = 0; i < this.fonts.length; i++)
        {
            this.load.bitmapFont(this.fonts[i], 'assets/fonts/bitmap/' + this.fonts[i] + '.png', 'assets/fonts/bitmap/' + this.fonts[i] + '.xml');
        }
    }
    
    create ()
    {
        const fontSize = 40;
        this.add.dynamicBitmapText(10, 10, 'title', 'YOU CAN WAIT!').setFontSize(fontSize);
        this.add.dynamicBitmapText(10, 10 + fontSize, 'shortStack', 'YOU CAN WIN!').setFontSize(fontSize);

        for (let i = 0; i < this.fonts.length; i++)
        {
            this.add.dynamicBitmapText(10, 50 + ((i+1) * fontSize), this.fonts[i], 'YOU CAN WAIT!').setFontSize(fontSize);
        }
    }

}

const config = {
    // type: Phaser.CANVAS,
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6671 get tiles within shape ==========
class Example extends Phaser.Scene
{
    controls;

    preload ()
    {
        this.load.image('tiles', 'assets/tilemaps/iso/iso-64x64-outline.png');
        this.load.image('tiles2', 'assets/tilemaps/iso/iso-64x64-building.png');
        this.load.tilemapTiledJSON('map', 'assets/tilemaps/iso/isorpg.json');
    }

    create ()
    {
        this.overlappingTiles = [];
        this.map = this.add.tilemap('map');

        const tileset1 = this.map.addTilesetImage('iso-64x64-outside', 'tiles');
        const tileset2 = this.map.addTilesetImage('iso-64x64-building', 'tiles2');

        this.layer1 = this.map.createLayer('Tile Layer 1', [ tileset1, tileset2 ]);

        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 } });

        this.radius = 64;
        this.circle = new Phaser.Geom.Circle(400, 300, this.radius);
        this.rectangle = new Phaser.Geom.Rectangle(0, 0, this.radius * 2, this.radius * 2);
        const cursors = this.input.keyboard.createCursorKeys();

        // this.layer1.setScale(2, 2);
        // this.cameras.main.setZoom(2);

        const controlConfig = {
            camera: this.cameras.main,
            left: cursors.left,
            right: cursors.right,
            up: cursors.up,
            down: cursors.down,
            acceleration: 0.04,
            drag: 0.0005,
            maxSpeed: 0.7
        };

        this.controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);
        this.input.on('pointermove', this.updateCircle, this);

        this.text = this.add.text(16, 16, '', {
            font: '16px Arial',
            backgroundColor: '#000000',
            fill: '#ffffff'
        });
        this.text.setScrollFactor(0);
        console.log(this.text);
    }

    updateCircle ()
    {
        const point = this.input.activePointer.positionToCamera(this.cameras.main);

        this.overlappingTiles.forEach((tile) => { tile.tint = 0xffffff; });
        this.overlappingTiles = [];

        this.circle.setPosition(point.x, point.y);
        this.rectangle.setPosition(point.x - this.radius, point.y - this.radius);
        this.graphics.clear();
        this.graphics.strokeCircleShape(this.circle);
        this.graphics.strokeRectShape(this.rectangle);

        var tiles = this.layer1.getTilesWithinShape(this.circle);
        // var tiles = this.layer1.getTilesWithinShape(this.rectangle);
        tiles.forEach(tile =>
        {
            this.overlappingTiles.push(tile);
        });

        this.overlappingTiles.forEach((tile) => { tile.tint = 0xff0000; });
    }

    update (time, delta)
    {
        this.controls.update(delta);

        const worldPoint = this.input.activePointer.positionToCamera(this.cameras.main);

        const message = [ `Mouse Position: ${worldPoint.x}, ${worldPoint.y}` ];

        const tile = this.map.getTileAtWorldXY(worldPoint.x, worldPoint.y);
        if (tile)
        {
            message.push(`Tile Center Position: ${tile.getCenterX()}, ${tile.getCenterY()}`);
            message.push(`Tile Bounds: ${tile.getLeft()}, ${tile.getTop()} -> ${tile.getRight()}, ${tile.getBottom()}`);
        }

        this.text.setText(message);

        // this.updateCircle(worldPoint);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6674 resize ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        // 1198 = ok horizontal
        // 865 = bad vertical

        // 1209 - bad horizontal
        // 867  - bad vertical

        // 1210 = good horizontal
        // 870 = good vertical

        /*
            872 = good vertical
            902 = good vertical
            1028



            903 = bad vertical!
            947 = bad vertical!
            1031 = bad vertical

            1213 = bad horizontal
            1220 - good horizontal
            1026 good h
            1041 bad h


        */




        // this.scale.displaySize.setSnap(1, 1);

        this.load.image('tiles', 'assets/tilemaps/tiles/catastrophi_tiles_16.png');
        this.load.tilemapCSV('map', 'assets/tilemaps/csv/catastrophi_level2.csv');
    }

    create ()
    {
        const map = this.make.tilemap({ key: 'map', tileWidth: 16, tileHeight: 16 });
        const tileset = map.addTilesetImage('tiles');
        const layer = map.createLayer(0, tileset, 0, 0);

        // this.cameras.main.roundPixels = true;
        // Visual test to make sure tiles don't bleed while scrolling at certain speeds
    }

    update (time, delta)
    {
        this.cameras.main.scrollX = (200 + Math.cos(time / 1000) * 200);
        this.cameras.main.scrollY = (100 + Math.sin(time / 1000) * 500);
    }
}

const config = {
    type: Phaser.WEBGL,
    scale: { mode: Phaser.Scale.RESIZE, autoRound: false }, // <--- Just add this to reproduce
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    pixelArt: true, // <--- These do not improve bleeding
    roundPixels: true, // <--- These do not improve bleeding
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6677 bloom ==========
class GameScene extends Phaser.Scene {

	preload() {
  	this.load.image('bomb', 'assets/sprites/bombcolor.png');
  }

  create() {
    const bomb = this.add.image(200, 200, 'bomb')
    bomb.postFX.addBloom(0xffffff, 2, 2, 2, 2);


    this.input.on('wheel', (pointer, gameobjects, dx, dy, dz) => {
      this.scale.resize(this.scale.gameSize.width + dy, this.scale.gameSize.height + dy);
    });
  }
}

new Phaser.Game({
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  scene: [GameScene],
  parent: 'phaser-example'
});


// ========== [bugs] 6681 fx frame ==========
class Demo extends Phaser.Scene {

    preload() {

        this.load.image('mushroom', 'https://raw.githubusercontent.com/rexrainbow/phaser3-rex-notes/master/assets/images/mushroom.png');
        this.load.image('classroom', 'https://raw.githubusercontent.com/rexrainbow/phaser3-rex-notes/master/assets/images/backgrounds/classroom.png');
    }

    create() {

        this.add.image(400, 300, 'classroom')

        var gameObject = this.add.image(400, 200, 'mushroom')

        this.gameObject = gameObject;
    }

    update() {

      if (this.effect) {
        this.gameObject.postFX.remove(this.effect);
        this.effect = undefined;
      } else {
        this.effect = this.gameObject.postFX.addShadow(10, -10, 0.006, 1, 0xff0000, 10)
      }
    }
}

var config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scale: {
        // mode: Phaser.Scale.FIT,
        // autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    scene: Demo
};

var game = new Phaser.Game(config);


// ========== [bugs] 6682 dyn can ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const t = this.textures.addDynamicTexture('area1', 128, 128).fill(0x00ff00);

        console.log(t);

        this.add.image(100, 100, 'area1').setOrigin(0);
    }
}

const config = {
    width: 800,
    height: 600,
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6691 trim tile ==========
class Example extends Phaser.Scene {
    preload() {
        this.load.path = 'assets/atlas/trimsheet/';
        this.load.atlas('testanims', 'trimsheet.png', 'trimsheet.json');
    }

    create() {
        const t1 = this.textures.addSpriteSheetFromAtlas('boom1', {
            atlas: 'testanims',
            frame: 'explosion-notrim',
            frameWidth: 64,
            frameHeight: 64,
            endFrame: 23
        });

        for (let i = 0; i < 10; i++) this.add.image(32 + 65 * i, 200, 'boom1', i);

        const map = this.make.tilemap({ data: [[0, 1, 2, 3, 4], [5, 6, 7, 8, 9]], tileWidth: 64, tileHeight: 64 });

        const tiles = map.addTilesetImage('boom1');

        const layer = map.createLayer(0, tiles, 0, 0);

        console.log(tiles);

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


// ========== [bugs] 6702 audio loop ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.audio('theme', [
            'assets/audio/kyobi/wavs/nextLevel.wav'
        ]);
    }

    create ()
    {
        this.add.text(32, 32, 'Click to start music', { fill: '#ffffff' });

        this.sound.pauseOnBlur = false;

        this.input.once('pointerdown', () => {

            const music = this.sound.add('theme');

            music.play({ loop: true });

            this.add.text(32, 64, '5 seconds until loop', { fill: '#ffffff' });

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


// ========== [bugs] 6716 setCrop ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload () 
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('map', 'assets/tests/camera/earthbound-scarab.png');
        this.load.image('map2', 'assets/tests/camera/earthbound-scarab.png');
        this.load.image('ship', 'assets/sprites/shmup-ship2.png');
    }

    create () 
    {
        // Set world bounds
        this.matter.world.setBounds(0, 0, 800, 600);

        this.background = this.add.image(0, 0, "map2").setOrigin(0,0);

        //  Add a minimap
        this.minimap = this.add.image(20, 20, "map").setOrigin(0,0);
        this.minimap.frame.setCutSize(64, 64);

        //  Add a player ship and camera follow
        this.player = this.matter.add.sprite(512, 512, 'ship')
            .setFixedRotation()
            .setFrictionAir(0.05)
            .setMass(30);
            
        this.cursors = this.input.keyboard.createCursorKeys();
    }

    update () 
    {
        if (this.cursors.left.isDown)
        {
            this.player.thrustBack(0.1);
            this.player.flipX = true;
        }
        else if (this.cursors.right.isDown)
        {
            this.player.thrust(0.1);
            this.player.flipX = false;
        }
        if (this.cursors.up.isDown)
        {
            this.player.thrustLeft(0.1);
        }
        else if (this.cursors.down.isDown)
        {
            this.player.thrustRight(0.1);
        }

        this.minimap.frame.setCutPosition(this.player.x, this.player.y);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    pixelArt: true,
    physics: {
        default: 'matter',
        matter: {
            gravity: {
                x: 0,
                y: 0
            },
            enableSleeping: true
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6717 bitmap text maxWidth ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.fonts = [ 'iceicebaby', 'atari-smooth', 'azo-fire', 'carrier_command', 'vermin', 'chiller', 'clarendon', 'desyrel-pink', 'gem', 'gothic', 'hyperdrive', 'topaz-fill' ]

        for (let i = 0; i < this.fonts.length; i++)
        {
            this.load.bitmapFont(this.fonts[ i ], 'assets/fonts/bitmap/' + this.fonts[ i ] + '.png', 'assets/fonts/bitmap/' + this.fonts[ i ] + '.xml');
        }
    }

    create ()
    {
        this.add.text(10, 10, 'Enter your name:', { font: '32px Courier', fill: '#ffffff' });

        const currentText = [];
        const textEntry = this.add.bitmapText(10, 50, 'gem')
            .setFontSize(20)
            .setMaxWidth(200);

        this.input.keyboard.on('keydown', event =>
        {
            if (event.keyCode === 8 && textEntry.text.length > 0)
            {
                textEntry.text = textEntry.text.substr(0, textEntry.text.length - 1);
            }
            else if (event.keyCode === 32 || (event.keyCode >= 48 && event.keyCode <= 90))
            {
                textEntry.text += event.key;
                // textEntry.setText([...currentText, event.code].join("") );
            }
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


// ========== [bugs] 6724 layer ==========
class Example2 extends Phaser.Scene
{
    constructor ()
    {
        super('example2');
    }

    create ()
    {
        this.add.text(10, 10, 'Layer 2', { font: '16px Courier', fill: '#00ff00' });

        this.input.once('pointerdown', () => {

            this.scene.start('example1');

        });
    }
}

class Example extends Phaser.Scene
{
    constructor ()
    {
        super('example1');
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('spaceman', 'assets/sprites/exocet_spaceman.png');
    }

    create ()
    {
        this.add.text(10, 10, 'Scene 1', { font: '16px Courier', fill: '#00ff00' });

        this.add.sprite(400, 300, 'spaceman');

        const bob = this.add.container();

        bob.add(this.add.sprite(500, 400, 'spaceman'));
        bob.add(this.add.sprite(550, 500, 'spaceman'));

        const spaceman = this.add.sprite(150, 300, 'spaceman');

        const layer = this.add.layer();

        layer.add([ spaceman ]);

        this.input.once('pointerdown', () => {

            this.scene.start('example2');

        });

        console.log(this.children);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    parent: 'phaser-example',
    scene: [ Example, Example2 ]
};

const game = new Phaser.Game(config);


// ========== [bugs] 6754 disabled button pollRate ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('eye', 'assets/pics/lance-overdose-loader-eye.png');
    }

    create ()
    {
        const sprite = this.add.sprite(400, 300, 'eye').setInteractive({ cursor: 'pointer' });

        sprite.on('pointerdown', function (pointer)
        {
            this.input.disable(sprite);
            this.input.manager.resetCursor(sprite.input);
            sprite.clearTint();
        }, this);

        sprite.on('pointerover', function (pointer)
        {
            this.setTint(0xff0000);
        });

        sprite.on('pointerout', function (pointer)
        {
            this.clearTint();
        });

        sprite.on('pointerup', function (pointer)
        {
            this.clearTint();
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6764 group collisions ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('blockA', 'assets/sprites/blockA.png');
        this.load.image('blockB', 'assets/sprites/blockB.png');
        this.load.image('blockC', 'assets/sprites/blockC.png');
    }

    create ()
    {
        const blockA = this.add.sprite(200, 300, 'blockA');
        const blockB = this.add.sprite(400, 300, 'blockB');
        const blockC = this.add.sprite(600, 300, 'blockC');

        const group1 = this.physics.add.group();
        const group2 = this.physics.add.group();

        group1.add(blockA);
        group2.add(blockB);
        group2.add(blockC);

        // Uncomment the lines below to enable the collisions
        // const everything = 2147483647;
        // group1.collisionMask = everything;
        // group2.collisionMask = everything;

        const category1 = this.physics.nextCategory();
        const category2 = this.physics.nextCategory();

        blockA.body.setCollisionCategory(category1);
        blockA.body.addCollidesWith(category2);

        blockB.body.setCollisionCategory(category2);
        blockB.body.addCollidesWith(category1);

        blockC.body.setCollisionCategory(category2);
        blockC.body.addCollidesWith(category1);

        function decimalToBinary (decimal)
        {
            return decimal.toString(2);
        }

        console.log(group1.collisionMask, group2.collisionMask);
        console.log(blockA.body.collisionMask, blockA.body.collisionCategory, decimalToBinary(blockA.body.collisionMask), decimalToBinary(blockB.body.collisionCategory), (blockA.body.collisionMask & blockB.body.collisionCategory) !== 0);
        console.log(blockB.body.collisionMask, blockB.body.collisionCategory, decimalToBinary(blockB.body.collisionMask), decimalToBinary(blockA.body.collisionCategory), (blockB.body.collisionMask & blockA.body.collisionCategory) !== 0);
        console.log(blockC.body.collisionMask, blockC.body.collisionCategory, decimalToBinary(blockC.body.collisionMask), decimalToBinary(blockA.body.collisionCategory), (blockC.body.collisionMask & blockA.body.collisionCategory) !== 0);

        this.physics.add.collider(group1, group2);

        this.input.once('pointerdown', () =>
        {
            blockA.body.setVelocityX(200);
        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    background: '#2d2d2d',
    // pixelArt: true,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: true
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6769 mask resize ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('ayu', 'assets/pics/ayu.png');
    }

    create ()
    {
        this.scale.resize(800, 600);

        const sprite = this.add.sprite(400, 300, 'ayu');

        const rt = this.make.renderTexture({x: 0, y: 0, width: 800, height: 600, add: false}).setOrigin(0.0);

        const mask = new Phaser.Display.Masks.BitmapMask(this, rt);

        console.log(this.renderer);

        rt.fill(0x000000, 1);

        this.input.on('pointerdown', pointer => {
            sprite.setMask(mask);
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 200,
    height: 150,
    backgroundColor: '#0a440a',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 6773 onActive Tweens fire twice ==========
class Example extends Phaser.Scene
{
	constructor()
	{
		super();
	}

	preload ()
	{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
		this.load.atlas('assets', 'assets/atlas/tweenparts.png', 'assets/atlas/tweenparts.json');
	}

	create ()
	{
		const onActive = function (tween, targets)
		{
			console.count(`onActive ${targets[ 0 ].name}`);
		};

		this.tweens.chain({
			loop: 1,
			onActive: function () { console.log('🔗 onActive Chain 🔗') },
			onLoop: function () { console.log('🔗 onLoop Chain 🔗') },
			tweens: [
				{ targets: { name: 'A', value: 0 }, value: 1, onActive },
				{ targets: { name: 'B', value: 0 }, value: 1, onActive },
				{ targets: { name: 'C', value: 0 }, value: 1, onActive },
			]
		});
	}
}

const config = {
	type: Phaser.AUTO,
	width: 800,
	height: 600,
	backgroundColor: '#2d2d2d',
	parent: 'phaser-example',
	scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6788 line text ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.add.line(100, 100, 100, 100, 400, 300, 0x00ff00);
        
        this.add.text(100, 100, 'Hello World', { fontFamily: 'Arial', fontSize: 32, color: '#00ff00' });

        this.add.line(400, 300, 100, 100, -200, 150, 0x00ff00);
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


// ========== [bugs] 6790 createfromobjects position ==========
class Example extends Phaser.Scene
{
    controls;

    preload ()
    {
        this.load.image('tiles', 'assets/tilemaps/iso/iso-64x64-outside.png');
        this.load.tilemapTiledJSON('map', 'assets/tilemaps/iso/iso6790.json');
    }

    create ()
    {
        // setup tilemap
        const map = this.add.tilemap('map');
        const tileset = map.addTilesetImage('tileset', 'tiles');
        map.createLayer('Calque 1', tileset);

        this.cameras.main.setZoom(1);
        this.cameras.main.centerOn(200, 100);
        
        const tileLayer = map.layers[0];

        /** Suggested Calculation **/
        // if (map.orientation === 3) {
        let realWidth = 0, realHeight = 0;
        if (tileLayer.staggerAxis === 'y') {
            const triangleHeight = (tileLayer.tileHeight - tileLayer.hexSideLength) / 2;
            realWidth = tileLayer.tileWidth * ( tileLayer.width + 0.5);                
            realHeight = tileLayer.height * (tileLayer.hexSideLength + triangleHeight) + triangleHeight;
        } else {
            const triangleWidth = (tileLayer.tileWidth - tileLayer.hexSideLength) / 2;
            realWidth =  tileLayer.width * (tileLayer.hexSideLength + triangleWidth) + triangleWidth;
            realHeight = tileLayer.tileHeight * ( tileLayer.height + 0.5);
        }
        // }


        // add debug text
        const text = this.add.text(10, 10, [     
            `Orientation: ${tileLayer.orientation}`,
            `Stagger Axis: ${tileLayer.staggerAxis}`,
            `Stagger Index: ${tileLayer.staggerIndex}`,
            '',
            `Width: ${map.width}`,
            `TileWidth: ${map.tileWidth}`,
            `Width in pixels (Red): ${map.widthInPixels}`,
            `Correct Width (Green): ${realWidth}`,
            '',
            `Height: ${map.height}`,
            `TileHeight: ${map.tileHeight}`,
            `Height in pixels (Red): ${map.heightInPixels}`,
            `Correct Height (Green): ${realHeight}`,
        ]);
        text.setShadow(2, 2, '#000000', 1);
        

        // draw rectangle of the wrong size using widthInPixels & heightInPixels
        this.add.rectangle(0, 0, map.widthInPixels, map.heightInPixels, 0xff0000, 0.2).setOrigin(0,0);
        
        // draw rectangle of the correct size
        this.add.rectangle(0, 0, realWidth, realHeight, 0x00ff00, 0.2).setOrigin(0,0);

    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#1d1d1d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6792 direct control platforms ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('dude', 'src/games/firstgame/assets/dude.png', { frameWidth: 32, frameHeight: 48 });
        this.load.atlas('tiles', 'assets/sets/platformer.png', 'assets/sets/platformer.json');
        this.load.image('bg', 'assets/sets/background.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const water = this.physics.add.staticGroup();

        for (let i = 0; i < 6; i++)
        {
            water.create(i * 128, 552, 'tiles', '17');
        }

        const ground = this.physics.add.staticGroup();

        ground.create(64, 536, 'tiles', '6');
        ground.create(64, 536-128, 'tiles', '6');
        ground.create(64, 536-256, 'tiles', '6');
        ground.create(64, 536-384, 'tiles', '3');
        ground.create(736, 536, 'tiles', '1');

        this.add.image(740, 440, 'tiles', 'sign2');

        const platform1 = this.physics.add.image(600, 128, 'tiles', 'platform1').setScale(0.5).setDirectControl().setImmovable();
        const platform2 = this.physics.add.image(700, 270, 'tiles', 'platform1').setScale(0.5).setDirectControl().setImmovable();
        const platform3 = this.physics.add.image(200, 400, 'tiles', 'platform1').setScale(0.5).setDirectControl().setImmovable();

        this.physics.world.setBounds(0, -400, 800, 1000);

        this.player = this.physics.add.sprite(64, 64, 'dude').setBounce(0.2).setCollideWorldBounds(true);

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

        this.tweens.add({
            targets: platform1,
            x: 200,
            duration: 4000,
            yoyo: true,
            repeat: -1
        });

        this.tweens.add({
            targets: platform2,
            x: 250,
            duration: 3000,
            yoyo: true,
            repeat: -1
        });

        this.tweens.add({
            targets: platform3,
            x: 550,
            y: 450,
            duration: 2500,
            yoyo: true,
            repeat: -1
        });

        this.cursors = this.input.keyboard.createCursorKeys();

        this.physics.add.collider(this.player, ground);
        this.physics.add.collider(this.player, [ platform1, platform2, platform3 ]);
        this.physics.add.collider(this.player, water, () => this.player.setPosition(64, 64));
    }

    update ()
    {
        if (this.cursors.left.isDown)
        {
            this.player.setVelocityX(-160);

            this.player.anims.play('left', true);
        }
        else if (this.cursors.right.isDown)
        {
            this.player.setVelocityX(160);

            this.player.anims.play('right', true);
        }
        else
        {
            this.player.setVelocityX(0);

            this.player.anims.play('turn');
        }

        if (this.cursors.up.isDown && this.player.body.touching.down)
        {
            this.player.setVelocityY(-330);
        }
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 500 },
            // debug: true
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6794 blur resize ==========
class GameScene extends Phaser.Scene {

	preload() {
  }
  
  create() {
 		const poly = new Phaser.Geom.Polygon();
    poly.setTo([ new Phaser.Math.Vector2(200, 100), new Phaser.Math.Vector2(350, 100), new Phaser.Math.Vector2(375, 200), new Phaser.Math.Vector2(150, 200) ]);
    const graphics = this.add.graphics();
    graphics.postFX.addBlur();
		const blackOverlay = this.add.graphics();
    blackOverlay.fillStyle(0x000000, 1);
    blackOverlay.fillRect(0,0, 1000,1000);
      

    graphics.lineStyle(5, 0xFFFFFF);
    graphics.fillStyle(0xFFFFFF);
    graphics.fillPoints(poly.points, true);
       
    let mask = new Phaser.Display.Masks.BitmapMask(this, graphics);
    mask.invertAlpha = true;
    blackOverlay.setMask(mask);
  }
}

new Phaser.Game({
  type: Phaser.WEBGL,
  width: 800,
  height: 600,
  scene: [GameScene],
  parent: 'phaser-example',
  scale: {
    mode: Phaser.Scale.RESIZE,
  },
});

// ========== [bugs] 6796 context lost handler ==========
class Example extends Phaser.Scene {
    preload() {
        this.load.image('eye', 'assets/pics/lance-overdose-loader-eye.png');
    }

    create() {
        const gl = this.game.context;
        const renderer = this.game.renderer;

        var contextLost = function (event) 
        {
            console.log('custom context lost event here');
        };

        renderer.setContextHandlers(contextLost)

        const sprite = this.add.sprite(400, 300, 'eye').setInteractive();

        sprite.on('pointerdown', function (pointer) {
            gl.getExtension("WEBGL_lose_context").loseContext();
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 6796 context restored handler ==========
class Example extends Phaser.Scene {
    preload() {
        this.load.image('eye', 'assets/pics/lance-overdose-loader-eye.png');
    }

    create() {
        const gl = this.game.context;
        const renderer = this.game.renderer;

        var contextRestored = function (event) 
        {
            console.log('custom context restored event here');
        };

        renderer.setContextHandlers(undefined, contextRestored)

        const sprite = this.add.sprite(400, 300, 'eye').setInteractive();

        sprite.on('pointerdown', function (pointer) {
            gl.getExtension("WEBGL_lose_context").restoreContext();
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 6806 dynamic texture ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('banner', 'assets/atlas/banners.png', 'assets/atlas/banners.json');
        this.load.image('bubble', 'assets/particles/bubble.png');
        this.load.image('birdie', 'assets/pics/birdy.png');
    }

    create ()
    {
        const graphics = this.add.graphics();
        graphics.lineStyle(1, 0xff0000);

        const scale = 0.2;
        const birdie1 = this.add.sprite(0, 0, 'birdie')
            .setScale(scale)
            .setOrigin(0, 0);

        const glowController = birdie1.preFX.addGlow(0xffff00, 4, 0, false, 0.1, 32);
        // const blurController = birdie1.preFX.addBlur();
        // const barrelController = birdie1.preFX.addBarrel(2);
        // const bloomController = birdie1.preFX.addBloom(0xffffff, 1, 1, 2, 1.2);
        // const cmController = birdie1.preFX.addColorMatrix().night();
        // const displacementController = birdie1.preFX.addDisplacement('distort', -0.03, -0.03);
        // const gradientController = birdie1.preFX.addGradient(0x0000ff, 0x00ff00, 0);
        // const pixelateController = birdie1.preFX.addPixelate(5);
        // const shadowController = birdie1.preFX.addShadow(0, 0, 0.006, 2, 0x999999, 10);
        // const vignetteController = birdie1.preFX.addVignette(0.5, 0.5, 0.3, 0.5);
        // const shineController = birdie1.postFX.addShine(1, .2, 5);
        // console.log(glowController);
        
        const texture1 = this.textures.addDynamicTexture("birdie_glow1", 800, 600); //500, 334
        texture1.draw(birdie1, 0, 0);

        const texture2 = this.textures.addDynamicTexture("birdie_glow2", birdie1.width * scale, birdie1.height * scale);
        texture2.stamp('birdie_glow1', null, 400, 300);

        const clone1 = this.add.sprite(100, 100, "birdie_glow1").setOrigin(0);
        const bounds1 = clone1.getBounds();
        graphics.strokeRectShape(bounds1);

        const clone2 = this.add.sprite(400, 300, "birdie_glow2")
        const bounds2 = clone2.getBounds();
        graphics.strokeRectShape(bounds2);

        birdie1.destroy();
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    background: '#2d2d2d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6807 bitmapText setMaxWidth ==========
class Example extends Phaser.Scene
{
    preload() {
        this.load.bitmapFont('gothic', 'https://labs.phaser.io/assets/fonts/bitmap/gothic.png', 'https://labs.phaser.io/assets/fonts/bitmap/gothic.xml');
    }

    create() {
        this.graphics = this.add.graphics({ x: 0, y: 0, fillStyle: { color: 0xff00ff, alpha: 1 } });
        // Text
        this.text = this.add.text(100, 100, 'Hello Phaser', { fontFamily: 'Arial Black', fontSize: 32 });
        this.text.style.setWordWrapWidth(30);

        // Bitmap Text 
        const bitmapText = this.add.bitmapText(100, 400, 'gothic', 'Hello Phaser', 32);
        bitmapText.setMaxWidth(30);
        this.bounds2 = bitmapText.getTextBounds(true);
    }

    update ()
    {
        this.graphics.clear();

        this.graphics.lineStyle(1, 0xff0000, 1);
        this.graphics.strokeRectShape(this.text.getBounds());

        this.graphics.fillRect(this.bounds2.global.x, this.bounds2.global.y, this.bounds2.global.width, this.bounds2.global.height);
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


// ========== [bugs] 6812 timeline ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('timeline', 'assets/atlas/timeline.png', 'assets/atlas/timeline.json');
        this.load.image('bg', 'assets/skies/spookysky.jpg');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.thread = this.add.graphics();

        this.spider = this.add.sprite(400, 100, 'timeline', 'spider');

        const timeline = this.add.timeline([
            {
                at: 2000,
                tween: {
                    targets: this.spider,
                    y: 400,
                    ease: 'bounce.out',
                    duration: 5000,
                    onComplete: () => {
                        console.log("Tween completed");
                    }
                }
            },
            {
                at: 4000,
                tween: {
                    targets: this.spider,
                    x: 200,
                    angle: 30,
                    ease: 'sine.out',
                    duration: 1000,
                    yoyo: true,
                    repeat: -1,
                    repeatDelay: 2000
                }
            },
            {
                at: 6000,
                tween: {
                    targets: this.spider,
                    x: 600,
                    angle: -30,
                    ease: 'sine.out',
                    duration: 1000,
                    yoyo: true,
                    repeat: -1,
                    repeatDelay: 2000
                }
            }
        ]);

        timeline.play();

        this.time.delayedCall(3000, () => {
            timeline.destroy();
            console.log("Timeline destroyed");
        })
    }

    update ()
    {
        this.thread.clear();
        this.thread.lineStyle(1, 0xffffff, 0.7);
        this.thread.lineBetween(400, 0, this.spider.x, this.spider.y);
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

// ========== [bugs] 6814 mesh ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('ayu', 'assets/pics/ayu.png');
    }

    create ()
    {
        var cnt = 10;

        for(var i = 0; i < cnt; i++) {
            for(var j = 0; j < cnt; j++) {        
                const mesh = this.add.mesh(50 + i * 100, 50 + j  * 100, 'ayu');
                Phaser.Geom.Mesh.GenerateGridVerts({
                    mesh,
                    widthSegments: 10
                });
                mesh.hideCCW = false;
                mesh.panZ(20);
            }
        }
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1000,
    height: 800,
    backgroundColor: '#0a440a',
    parent: 'phaser-example',
    scene: Example,
    batchSize: 512,
};

let game = new Phaser.Game(config);

// ========== [bugs] 6816 glow post fx ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bomb', 'assets/sprites/bombcolor.png');
    }

    create ()
    {
        const bomb1 = this.add.sprite(200, 300, 'bomb');
        bomb1.setInteractive({ useHandCursor: true });

        bomb1.on('pointerover', () =>
        {
            bomb1.postFX.addGlow(0xffffff, 32);
        });
        bomb1.on('pointerout', () =>
        {
            bomb1.postFX.clear();
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6820 disableInteractive ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('eye', 'assets/pics/lance-overdose-loader-eye.png');
    }

    create ()
    {
        this.input.topOnly = false;
        
        for (var i = 0; i < 2; i++)
        {
            const sprite = this.add.sprite(400, 300, 'eye')
                .setInteractive({ draggable: true })
                .on('dragend', function ()
                {
                    console.log('sprite', sprite.id);
                    this.disableInteractive();
                });
            sprite.id = i;
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 6822 mesh null currentbatch ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('https://labs.phaser.io/assets/obj/racing/');
        this.load.obj('roadStart', 'roadStartPositions.obj', 'roadStartPositions.mtl');
    }

    create ()
    {
        this.add.rectangle(50, 50, 50, 50, 0xff0000, 0.25).setPipeline('Light2D');

        const track = this.add.mesh(400, 300);

        track.setPipeline('Light2D');

        const rot90 = Phaser.Math.DegToRad(90);
        const rot180 = Phaser.Math.DegToRad(180);

        track.addVerticesFromObj('roadStart', 1, 0, 0, 0, rot90, rot180);

        track.setRotation(Math.random());
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#0a440a',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);

// ========== [bugs] 6823 spacing ==========
class Example extends Phaser.Scene
{
    controls;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.tilemapTiledJSON('map', 'assets/tilemaps/maps/desert.json');
        // this.load.spritesheet('Desert', 'assets/tilemaps/tiles/tmw_desert_spacing.png', {frameWidth:32, frameHeight:32, spacing:1 , margin: 1});
        this.load.image('Desert', 'assets/tilemaps/tiles/tmw_desert_spacing.png');
        this.load.image('drawtiles-spaced', 'assets/tilemaps/tiles/drawtiles-spaced.png');
    }

    create ()
    {
        // 1 - Tilesets loaded from Tiled will having the spacing properties already set

        const map = this.make.tilemap({ key: 'map' });
        // console.log('addTilesetImage desert');
        // const tiles = map.addTilesetImage('Desert');
        const tiles = map.addTilesetImage('Desert', null, 32, 32, 1, 1);
        // console.log('create layer');
        // const layer = map.createLayer(0, 'Desert', 0, 0);
        const layer = map.createLayer(0, tiles, 0, 0);
        layer.setScrollFactor(0.5);
        layer.setAlpha(0.75);


        // 2 - Tilesets loaded outside of a Tiled JSON file will need the spacing properties set (if
        // your tileset has a margin or padding)

        const level = [
            [ 2, 2, 2, 2 ],
            [ 2, 2, 2, 2 ],
            [ 2, 2, 2, 2 ],
            [ 2, 2, 2, 2 ]
        ];
        const map2 = this.make.tilemap({ tileWidth: 32, tileHeight: 32, data: level });

        // addTilesetImage Parameters:
        //  tilesetName, key, tileWidth, tileHeight, tileMargin, tileSpacing
        const tiles2 = map2.addTilesetImage('drawtiles-spaced', null, 32, 32, 1, 2);

        const layer2 = map2.createLayer(0, tiles2, 200, 200);
        layer2.setScale(2);


        const cursors = this.input.keyboard.createCursorKeys();
        const controlConfig = {
            camera: this.cameras.main,
            left: cursors.left,
            right: cursors.right,
            up: cursors.up,
            down: cursors.down,
            speed: 0.5
        };
        this.controls = new Phaser.Cameras.Controls.FixedKeyControl(controlConfig);
    }

    update (time, delta)
    {
        this.controls.update(delta);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 6829 iOS audio bug ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.audio('theme', [
            'assets/audio/oedipus_wizball_highscore.ogg',
            'assets/audio/oedipus_wizball_highscore.mp3'
        ]);

        this.load.image('wizball', 'assets/sprites/wizball.png');
    }

    create ()
    {
        this.add.image(400, 300, 'wizball').setScale(4);

        const music = this.sound.add('theme');

        console.log(music);
        console.log('play?', music.play());

        this.sound.pauseOnBlur = true;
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


// ========== [bugs] 6831 Normal Map Rotation ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        for (let i = 0; i < 8; i++)
        {
            this.load.image('skull' + i, [ 'assets/tests/lights/skull.png', 'assets/tests/lights/skull-n.png' ]);
        }
    }

    create ()
    {
        this.centreX = 400;
        this.centreY = 300;
        this.centreRotation = 0;

        this.skulls = [];
        this.turretMountPoints = {
            1: { x: -100, y: -200 },
            2: { x: 100, y: -200 },
            3: { x: -100, y: -100 },
            4: { x: 100, y: -100 },
            5: { x: -100, y: 50 },
            6: { x: 100, y: 50 },
            7: { x: -100, y: 0 },
            8: { x: 100, y: 0 },
        };

        for (let i = 0; i < 8; i++)
        {
            // const randomX = Phaser.Math.Between(1, 9) * 0.1;
            // const randomY = Phaser.Math.Between(2, 8) * 0.1;
            // const randomAngle = Phaser.Math.Between(0, 180);
            const texture = 'skull' + i;
            const skull = this.add.sprite(this.centreX, this.centreY, 'skull0')
                .setPipeline('Light2D');

            // console.log(skull.getPipelineName());
            this.skulls.push(skull);
        }

        // var lightManager = this.sys.lights;

        this.lights.enable();
        this.lights.setAmbientColor(0x808080);

        // const spotlight = this.lights.addLight(400, 300, 280).setIntensity(3);
        const spotlight = this.lights.addLight(500, -500, 10000, "0xffffff", 3);

        // this.input.on('pointermove', pointer =>
        // {

        //     spotlight.x = pointer.x;
        //     spotlight.y = pointer.y;

        // });
    }

    update ()
    {
        if (this.skulls.length === 0) return;

        for (let index = 0; index < this.skulls.length; index++)
        {
            const offset = this.turretMountPoints[ index + 1 ];
            const skull = this.skulls[ index ];

            const rotatedX =
                this.centreX +
                offset.x * Math.cos(this.centreRotation) -
                offset.y * Math.sin(this.centreRotation);
            const rotatedY =
                this.centreY +
                offset.x * Math.sin(this.centreRotation) +
                offset.y * Math.cos(this.centreRotation);


            const pointer = this.input.mousePointer;
            const dx = pointer.worldX - skull.x;
            const dy = pointer.worldY - skull.y;

            const angle = Math.atan2(dy, dx); // ANGLE IN RADS

            // Finally we set the rotation of the turret to point at mouse
            skull.setPosition(rotatedX, rotatedY);
            skull.setRotation(angle + Math.PI / 2);
        }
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


// ========== [bugs] 6833 different input behavior ==========
class Example extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('char', 'assets/pics/nayuki.png');
    }

    create ()
    {
        const sprite = this.add.sprite(400, 300, 'char');

        sprite.setInteractive();

        this.input.on(Phaser.Input.Events.POINTER_DOWN, () => {
            console.log('SCENE POINTER_DOWN');
        });

        this.input.on(Phaser.Input.Events.POINTER_UP, () => {
            console.log('SCENE POINTER_UP');
        });

        sprite.on(Phaser.Input.Events.POINTER_DOWN, () => {
            console.log('>>>> SPRITE POINTER_DOWN');
        });

        sprite.on(Phaser.Input.Events.POINTER_UP, () => {
            console.log('>>>> SPRITE POINTER_UP');
            sprite.input.enabled = false;
            console.log(sprite.input.enabled);
            this.time.delayedCall(1000, () => {
                sprite.input.enabled = true;
                console.log("------------------------")
            });
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6836 postFX Wipe ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('pyramid', 'assets/sprites/pyramid.png');
        this.load.image('bg', 'assets/skies/space4.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.pyramid = this.add.image(400, 300, 'pyramid');
        this.fx = this.pyramid.postFX.addWipe(0.1, 1, 1);

        this.fadeOutPyramid();
    }

    fadeInPyramid()
    {
        this.fx.progress = 0;
        this.fx.reveal = true;
        
        this.tweens.add({
            targets: this.fx,
            progress: 1,
            duration: 2000,
            callbackScope: this,
            onComplete: () => {
                this.fadeOutPyramid();
            }
        });
    }

    fadeOutPyramid()
    {
        this.fx.progress = 0;
        this.fx.reveal = false;

        this.tweens.add({
            targets: this.fx,
            progress: 1,
            duration: 2000,
            callbackScope: this,
            onComplete: () => {
                this.fadeInPyramid();
            }
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#0a0067',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [bugs] 6837 scaleManager ios ==========
class Example extends Phaser.Scene
{
    constructor()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    }

    create ()
    {
        var print = this.add.text(0, 0, '');

        this.scale.on('orientationchange', function (orientation)
        {
            var s = [ orientation ];
            if (orientation === Phaser.Scale.PORTRAIT)
            {
                s.push('PORTRAIT PRIMARY')
            }
            else if (orientation === Phaser.Scale.PORTRAIT_SECONDARY)
            {
                s.push('PORTRAIT SECONDARY')
            }
            else if (orientation === Phaser.Scale.LANDSCAPE)
            {
                s.push('LANDSCAPE PRIMARY')
            }
            else if (orientation === Phaser.Scale.LANDSCAPE_SECONDARY)
            {
                s.push('LANDSCAPE SECONDARY')
            } else
            {
                s.push('??')
            }

            print.text = s.join('\n')
        });

        print.text = this.scale.orientation;
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6844 timeline destroy errors ==========
class Example extends Phaser.Scene
{
    timelines = []
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('timeline', 'https://labs.phaser.io/assets/atlas/timeline.png', 'https://labs.phaser.io/assets/atlas/timeline.json');
    }

    create ()
    {
        const timeline = this.createTimeline();
        timeline.play()
        setTimeout(() => {if (timeline.isPlaying()) timeline.destroy()},100)
        setTimeout(() => {if (timeline.isPlaying()) timeline.destroy()},2300) // this causes the error

    }

    createTimeline(){
        
        return this.add.timeline([
            {
                at: 1000,
                tween: {
                    targets: this.add.sprite(400, 700, 'timeline', 'tombstone'),
                    y: 400,
                    duration: 1000,
                    ease: 'Power2'
                }
            }
        ]);

    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#020286',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 6850 drag multiple cameras ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.r = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('apple', 'assets/sprites/apple.png');
        this.load.glsl('bundle', 'assets/shaders/bundle.glsl.js');
    }

    create ()
    {
        const texture = this.textures.addDynamicTexture('shaderTexture', 512, 512);

        this.apples = [];

        for (let i = 0; i < 64; i++)
        {
            const x = Phaser.Math.Between(25, 487);
            const y = Phaser.Math.Between(25, 487);

            this.apples.push({ x, y });
        }

        this.texture = texture;

        this.add.shader('Tunnel', 400, 300, 800, 600, [ 'shaderTexture' ]);
    }

    update ()
    {
        this.texture.fill(0x000066);

        this.apples.forEach(apple => {

            this.texture.stamp('apple', null, apple.x, apple.y, { rotation: this.r });

        });

        this.texture.clear(0, 0, 100, 100);
        this.r += 0.1;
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


// ========== [bugs] 6853 clear rectangle 2 ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.r = 0;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('apple', 'assets/sprites/apple.png');
        this.load.glsl('bundle', 'assets/shaders/bundle.glsl.js');
    }

    create ()
    {
        const texture = this.textures.addDynamicTexture('shaderTexture', 512, 512);

        this.apples = [];

        for (let i = 0; i < 64; i++)
        {
            const x = Phaser.Math.Between(25, 487);
            const y = Phaser.Math.Between(25, 487);

            this.apples.push({ x, y });
        }

        this.texture = texture;

        this.add.shader('Tunnel', 400, 300, 800, 600, [ 'shaderTexture' ]);
    }

    update ()
    {
        this.texture.fill(0x000066);

        this.apples.forEach(apple => {

            this.texture.stamp('apple', null, apple.x, apple.y, { rotation: this.r });

        });

        this.texture.clear(0, 0, 100, 100);
        this.r += 0.1;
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


// ========== [bugs] 6853 clear rectangle ==========
class Example extends Phaser.Scene
{
    bitmaptext;
    rt;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('banner', 'assets/atlas/banners.png', 'assets/atlas/banners.json');
    }

    create ()
    {
        const GetRandom = Phaser.Utils.Array.GetRandom;

        //  Create our Dynamic Texture which is 512x512 in size
        const banner = this.textures.addDynamicTexture('playerBanner', 512, 512);

        //  Draw a flag to our texture
        banner.stamp('banner', 'flag_02_green', 256, 256);

        //  Now add the finished banner texture to a Sprite
        this.add.sprite(400, 300, 'playerBanner');

        banner.clear(100, 100, 100, 100);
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


// ========== [bugs] 6854 postFxPipeline type ==========
class TestPostFX extends Phaser.Renderer.WebGL.Pipelines.PostFXPipeline {
}

class Example extends Phaser.Scene
{
    create()
    {
        console.log('create');
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example,
    pipeline: TestPostFX
};

const game = new Phaser.Game(config);


// ========== [bugs] 6856 spine prefx memory leak ==========
class Example extends Phaser.Scene
{
    constructor()
    {
        super({
            pack: {
                files: [
                    {
                        type: 'scenePlugin',
                        key: 'SpinePlugin',
                        url: 'plugins/3.8.95/SpinePluginDebug.js',
                        sceneKey: 'spine'
                    }
                ]
            }
        });
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.setPath('assets/spine/3.8/owl/');
        this.load.spine('owl', 'owl-pro.json', 'owl-pro.atlas', true);
    }

    create ()
    {
        this.add.spine(400, 500, 'owl', 'idle', true).setScale(0.7);
        this.counter = this.add.text(10, 10, "", { fontSize: 32 })
            .setOrigin(0)
            .setInteractive()
            .on('pointerdown', () =>
            {
                this.counter.preFX.addColorMatrix()
            });
    }

    update ()
    {
        this.counter.setText(
            "glAttribLocationWrappers:" + this.renderer.glAttribLocationWrappers.length
        );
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


// ========== [bugs] 6857 tilesprite dimensions ==========
class Example extends Phaser.Scene
{
    iter = 0;
    image1;
    image0;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('image0', 'assets/pics/ra-einstein.png');
        this.load.image('image1', 'assets/sprites/mushroom2.png');
    }

    create ()
    {
        this.image0 = this.add.tileSprite(400, 300, 500, 500, 'image0');

        // this.image0.setAngle(25);
        // this.image0.setScale(0.5);

        this.image1 = this.add.tileSprite(400, 300, 0, 384, 'image1');
    }

    update ()
    {
        // this.image0.tilePositionX = Math.cos(this.iter) * 400;
        // this.image0.tilePositionY = Math.sin(this.iter) * 400;
        // this.image1.tilePositionX = Math.cos(-this.iter) * 400;
        // this.image1.tilePositionY = Math.sin(-this.iter) * 400;
        // this.iter += 0.01;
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


// ========== [bugs] 6860 bitmaptext line wrap ==========
const text = `
the end is never | the end is never | the end is never A 
the end is never | the end is never | the end is never B
the end is never | the end is never | the end is never C
the end is never | the end is never | the end is never D`

const text2 = `first line overlaps with itself 
 second line ends with a space
third line not wrapped as it should be`

const text3 = `first line overlaps with itself
second line ends with a space \n sssssssssssssssssssssssssssssssssssssssssssssssss
third line not wrapped as it should be`;

class Example extends Phaser.Scene {
    preload() {
        this.load.bitmapFont('shortStack', 'assets/fonts/bitmap/shortStack.png', 'assets/fonts/bitmap/shortStack.xml');
        this.load.bitmapFont("atari", "assets/fonts/bitmap/atari-smooth.png", "assets/fonts/bitmap/atari-smooth.xml");
    }

    create() {
        this.add.bitmapText(0, 300, 'shortStack', text, 16).setMaxWidth(400);
        this.add.bitmapText(50, 50, 'atari', text3, 20).setMaxWidth(300);

        const rect = this.add.rectangle(50, 50, 300, 200).setOrigin(0);
        rect.setStrokeStyle(2, 0x1a65ac);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example,
};

const game = new Phaser.Game(config);


// ========== [bugs] 6862 iOS autocenter inconsistent ==========
var gameContainerSizeDebug;

class MainScene extends Phaser.Scene {

    constructor() {
        super({ key: "MainScene" });
    }

    create() {
        
        gameContainerSizeDebug = this.add.graphics({ 
            lineStyle: { width: 1, color: 0xffffff, alpha: 1 }, 
            fillStyle: { color: 0xff0000, alpha: 0 } 
        }).strokeRect(0, 0, 144, 256).strokeCircle(144 / 2, 256 / 2, 42).beginPath().moveTo(0, 0).lineTo(144, 256).strokePath().beginPath().moveTo(144, 0).lineTo(0, 256).strokePath().beginPath().moveTo(-1024, 256/2).lineTo(1024,256/2).strokePath().beginPath().moveTo(144/2, -1024).lineTo(144/2,1024).strokePath();

    }
}

const config = {
    type: Phaser.AUTO,
    width: 144,
    height: 256,
    backgroundColor: '#333',
    pixelArt: true,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        zoom: 1,
    },
    scene: [ MainScene ]
};

const game = new Phaser.Game(config)

// http://bs-local.com:8080/mobile.html?src=src\bugs\6862%20iOS%20autocenter%20inconsistent.js
// https://phaser.io/sandbox/A3KSEgq7

// ========== [bugs] 6871 arcade body size ==========
class Example extends Phaser.Scene
{
    element;
    player;
    cursors;

    preload ()
    {
        this.load.image('block', 'assets/sprites/crate32.png');
        this.load.html('body', 'assets/html/arcade-body.html');
    }

    create ()
    {
        // var data = this.cache.html.get('body');
        const domElement = this.add.dom(400, 0).createFromCache('body')
            .setOrigin(0);
        this.physics.add.existing(domElement, false);

        this.cursors = this.input.keyboard.createCursorKeys();
        this.element = this.add.dom(300, 200, 'div', 'font-size: 96px', '💩')
            .setOrigin(0);

        this.physics.add.existing(this.element, false);

        this.element.body.setCollideWorldBounds(true);

        const element = this.add.dom(100, 100, 'div', 'font-size: 96px; background-color: #FFFFFF', '💩').setOrigin(0);

        this.physics.add.existing(element, false);

        element.body.setCollideWorldBounds(true)
        // .setSize(element.width, element.height);
        // console.log(element.displayWidth, element.displayHeight);

        const box = this.physics.add.image(100, 100, 'block');
    }

    update ()
    {
        return;
        this.element.body.setVelocity(0);

        if (this.cursors.left.isDown)
        {
            this.element.body.setVelocityX(-300);
        }
        else if (this.cursors.right.isDown)
        {
            this.element.body.setVelocityX(300);
        }

        if (this.cursors.up.isDown)
        {
            this.element.body.setVelocityY(-300);
        }
        else if (this.cursors.down.isDown)
        {
            this.element.body.setVelocityY(300);
        }
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    backgroundColor: '#0072bc',
    scale: {
        mode: Phaser.Scale.ScaleModes.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    width: 600,
    height: 450,
    dom: {
        createContainer: true
    },
    physics: {
        default: 'arcade',
        arcade: {
            debug: true
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 6874 rp ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        // this.load.image('bg', 'assets/pics/checker.png');
        this.load.image('bg', 'assets/skies/spookysky.jpg');
    }

    create ()
    {
        // this.add.image(0, 0, 'bg').setOrigin(0, 0).setDisplaySize(256, 256);

        // this.add.image(1, 1, 'bg').setOrigin(0, 0).setDisplaySize(256, 256);

        // this.add.image(140, 140, 'bg').setDisplaySize(257, 257);
        // this.add.image(140+257, 140, 'bg').setDisplaySize(257, 257);
        // this.add.image(140+257+257, 140, 'bg').setDisplaySize(257, 257);
        //   this.add.image(201, 300, 'bg').setDisplaySize(101, 101);

        //  49 x 249 (3.80)
        //  50 x 249 (dev)

        const p1 = this.add.image(100, 100, 'bg').setDisplaySize(101, 101);

        this.add.image(251.32, 103, 'bg').setDisplaySize(101, 101);

        this.add.image(401, 123, 'bg').setOrigin(0, 0).setDisplaySize(101, 101);


        // const p2 = this.add.image(201, 100, 'bg').setDisplaySize(101, 101);

        // console.log/(p1.x, p1.y, 'pic2', p2.x, p2.y);
        // console.log(p1.getBounds()); // x: 49.5, y: 249.5, wh: 101 (3.80 and dev)

    }
}

const config = {
    type: Phaser.WEBGL,
    backgroundColor: "00dd00",
    parent: 'phaser-example',
    scene: Example,
    roundPixels: true,
    width: 800,
    height: 600
};

const game = new Phaser.Game(config);

// ========== [bugs] 6878 zoom ==========
class Example extends Phaser.Scene {
    preload() {
        this.load.image('bg', 'assets/pics/uv-grid-diag.png');
        this.load.image('ship', 'assets/sprites/phaser-ship.png');
    }

    create() {
        this.cameras.main.setBounds(0, 0, 1024 * 4, 1024 * 4);
        for (let y = 0; y < 4; y++) {
            for (let x = 0; x < 4; x++) {
                this.add.image(1024 * x, 1024 * y, 'bg').setOrigin(0);
            }
        }
        this.player = this.add.image(1000, 1024, 'ship');
        
        this.cameras.main.startFollow(this.player, false);
        this.cameras.main.setDeadzone(5, 5);
        this.cameras.main.setZoom(5);
        this.tweens.add({
            targets: this.player,
            x: 1300,
            yoyo: true,
            duration: 300 * 200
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

// ========== [bugs] 6879 fx rp ==========
class Example extends Phaser.Scene {

    preload() {
        this.load.image('bg', 'assets/pics/debug-grid-1920x1920.png');
        this.load.image('square', 'assets/sprites/32x32-white.png');
    }

    create() {

        this.add.image(0, 0, 'bg').setOrigin(0);

        let fx = false;

        for (let x = 2; x < 8; x += 2) {
            for (let y = 2; y < 8; y += 2) {

                const s = this.add.image(32 * x, 32 * y, 'square').setOrigin(0);

                if (fx)
                {
                    const gradient = s.preFX.addGradient();
                    gradient.color1 = 0x00ff00;
                    gradient.color2 = 0x0000ff;
                }

                fx = !fx;
            }
        }

        // this.cameras.main.roundPixels = false;

        this.tweens.add({
            targets: this.cameras.main,
            scrollX: 50,
            scrollY: 50,
            duration: 5000,
            yoyo: true,
            repeat: -1,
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

// ========== [bugs] 6885 leave fullscreen ==========
class GameScene extends Phaser.Scene {

    preload() {
        this.load.spritesheet('fullscreen', 'https://labs.phaser.io/assets/ui/fullscreen.png', { frameWidth: 64, frameHeight: 64 });
    }

    create() {
        const button = this.add.image(100, 100, 'fullscreen', 0).setInteractive();
        button.on('pointerup', () => {
            if (this.scale.isFullscreen) {
                button.setFrame(0);
            } else {
                button.setFrame(1);
            }
            this.scale.toggleFullscreen();
        });

        this.scale.on(Phaser.Scale.Events.ENTER_FULLSCREEN, () => console.log('enter fullscreen'));
        this.scale.on(Phaser.Scale.Events.LEAVE_FULLSCREEN, () => console.log('leave fullscreen'));
    }

}
const game = new Phaser.Game({
    type: Phaser.AUTO,
    backgroundColor: 0xaaaaaa,
    scene: [GameScene]
});

// ========== [bugs] 6892 matter pause ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('ball', 'https://labs.phaser.io/assets/sprites/pangball.png');
    }

    create ()
    {
        this.matter.world.setBounds(0, 0, 800, 600, 32, true, true, false, true);

        for (let i = 0; i < 64; i++)
        {
            const ball = this.matter.add.image(Phaser.Math.Between(100, 700), Phaser.Math.Between(-600, 0), 'ball');
            ball.setCircle();
            ball.setFriction(0.005);
            ball.setBounce(1);
        }

let p = false;
     this.input.keyboard.on("keydown-SPACE", (event) => {

      p = !p;

      if (! p) {
        this.matter.resume();
      } else {
        this.matter.pause();
      }
    });
    this.input.keyboard.addCapture("SPACE");
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#1d1d1d',
    parent: 'phaser-example',
    physics: {
        default: 'matter',
        matter: {
            enableSleeping: true
            
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 6893 scene before plugins ==========
class TestPlugin extends Phaser.Plugins.BasePlugin
{

    constructor(pluginManager)
    {
        super(pluginManager);
    }

    wibble ()
    {
        console.log('hello');
    }

}

class Example extends Phaser.Scene
{
    constructor()
    {
        super({
            key: "example"
        });
    }

    preload ()
    {
        this.load.image('elephant', 'assets/sprites/elephant.png');
    }

    create ()
    {
        console.log('create');
        this.test.wibble();
    }
}

var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#1d1d1d',
    parent: 'phaser-example',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [ Example ],
    plugins: {
        global: [
            { key: 'TestPlugin', plugin: TestPlugin, start: false, mapping: 'test' }
        ]
    },
};

var game = new Phaser.Game(config);

// ========== [bugs] 6910 listeners increasing ==========
class Example extends Phaser.Scene
{
    constructor()
    {
        super({
            key: "example"
        });
    }

    preload ()
    {
        this.load.image('button', 'assets/sprites/button-bg.png');
    }

    create ()
    {
        this.button_click_index = 0;
        this.buttons = [];

        const button1 = this.add.image(400, 100, 'button')
            .setScale(0.5)
            .setInteractive({ draggable: true })
            .addListener('pointerdown', () => 
            {
                this.button_click_index = 0;
                console.log(this.button_click_index);
            })
            .addListener('drag',
                (_pointer, _dragX, dragY) =>
                {
                    this.drag(_pointer,
                        _dragX,
                        dragY)
                });
        this.buttons.push(button1);

        const button2 = this.add.image(400, 200, 'button')
            .setScale(0.5)
            .setInteractive({ draggable: true })
            .addListener('pointerdown', () => 
            {
                this.button_click_index = 0;
                console.log(this.button_click_index);
            })
            .addListener('drag', (
                _pointer,
                _dragX,
                dragY) =>
            {
                this.drag(_pointer,
                    _dragX,
                    dragY)
            });

        this.buttons.push(button2);
    }

    drag (_pointer, _dragX, dragY)
    {
        for (let i = 0; i < this.buttons.length; i++)
        {
            this.buttons[ i ].setY(dragY + i * 200);
        }
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#1d1d1d',
    parent: 'phaser-example',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [ Example ]
};

const game = new Phaser.Game(config);

// ========== [bugs] 6962 grid outline style ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const g1 = this.add.grid(100, 100, 128, 96, 32, 32, 0x057605);

        const g2 = this.add.grid(300, 340, 512, 256, 64, 64, 0x00b9f2, 1, 0xffffff, 1);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#1d1d1d',
    parent: 'phaser-example',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 6972 ignore destroy ==========
class Example extends Phaser.Scene
{
    offset;
    graphics;
    bob;

    preload ()
    {
        this.load.atlas('atlas', 'assets/atlas/megaset-2.png', 'assets/atlas/megaset-2.json');
    }

    create ()
    {
        this.testimage = this.add.image(400, 300, 'atlas', 'hello');
        this.testimage.ignoreDestroy = true; // comment out this line and the code works

        this.time.delayedCall(1000, ()=> this.scene.stop())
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


// ========== [bugs] 6979 undefined color value ==========
class Example extends Phaser.Scene
{
    constructor()
    {
        super({
            key: "example"
        });
    }

    create ()
    {
        let interpValue = 0.5;
        const colorA = Phaser.Display.Color.IntegerToColor(0x000000); //Black
        const colorB = Phaser.Display.Color.IntegerToColor(0xFFFFFF); //White
        const colorObject = Phaser.Display.Color.Interpolate.ColorWithColor(colorA, colorB, 1, interpValue);
        console.log(colorObject);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#1d1d1d',
    parent: 'phaser-example',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [ Example ]
};

const game = new Phaser.Game(config);

// ========== [bugs] 6980 spine scene rendering ==========
class Example extends Phaser.Scene
{
    constructor()
    {
        super({
            pack: {
                files: [
                    { type: 'scenePlugin', key: 'SpinePlugin', url: 'plugins/spine4.1/SpinePluginDebug.js', sceneKey: 'spine1' }
                ]
            },
            key: "example"
        });
    }

    preload ()
    {
        this.load.image('logo', 'assets/sprites/phaser.png');
        this.load.atlas('atlas', 'assets/atlas/megaset-2.png', 'assets/atlas/megaset-2.json');

        this.load.setPath('assets/spine/4.1/demos/');

        this.load.spine('set1', 'demos.json', [ 'atlas1.atlas', 'atlas2.atlas', 'heroes.atlas' ], true);
    }

    create ()
    {
        // this.cameras.main.setBackgroundColor(0xffffff);
        this.add.image(300,300, "atlas", "frame");
        this.testSpine = this.add.spine(400, 500, 'set1.alien').setScale(0.5);

        this.time.delayedCall(2000, () => 
        {
            // this.testSpine.destroy();
            this.scene.start("test");
        });
    }
}

class Test extends Phaser.Scene
{
    constructor()
    {
        super({
            pack: {
                files: [
                    { type: 'scenePlugin', key: 'SpinePlugin', url: 'plugins/spine4.1/SpinePluginDebug.js', sceneKey: 'spine2' }
                ]
            },
            key: "test"
        });
    }

    create ()
    {
        this.cameras.main.setBackgroundColor(0x111111);
        
        this.add.image(300,300, "atlas", "frame");
        this.testSpine2 = this.add.spine(400, 500, 'set1.spineboy', 'idle', true);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#1d1d1d',
    parent: 'phaser-example',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [ Example, Test ]
};

const game = new Phaser.Game(config);

// ========== [bugs] 6986 cursor does not change ==========
class Example extends Phaser.Scene
{
    constructor() { super('example') }

    create ()
    {
        this.scene.launch('test');
    }
}

class Test extends Phaser.Scene
{
    constructor() { super('test') }

    preload ()
    {
        this.load.image('ball', 'assets/sprites/pangball.png');
    }

    create ()
    {
        this.input.setPollOnMove();
        
        console.log('Test Scene');
        const ball = this.add.image(400, 300, 'ball');
        ball.setInteractive({ useHandCursor: true });
        ball.on('pointerdown', () =>
        {
            // this.scale.canvas.style.cursor = 'default'; // I had to manually change the cursor.
            this.scene.sleep();
            // this.scene.stop();
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#1d1d1d',
    parent: 'phaser-example',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [Example, Test]
};

const game = new Phaser.Game(config);

// ========== [bugs] 6990 tiled image collection ==========
class Example extends Phaser.Scene
{
    controls;

    preload ()
    {
        this.load.image('tiles', 'assets/tilemaps/tiles/dangerous-kiss-x2.png');
        this.load.tilemapTiledJSON('map2', 'assets/tilemaps/maps/dangerous-kiss.json');

        this.load.tilemapTiledJSON('map', 'assets/tilemaps/maps/image-collection.json');
        this.load.image('advanced_wars_tank', 'assets/sprites/advanced_wars_tank.png');
        this.load.image('alienbusters', 'assets/sprites/alienbusters.png');
        this.load.image('aqua_ball', 'assets/sprites/aqua_ball.png');
        this.load.image('arrow', 'assets/sprites/arrow.png');
        this.load.image('car90', 'assets/sprites/car90.png');
        this.load.image('car-yellow', 'assets/sprites/car-yellow.png');
        this.load.image('columns-red', 'assets/sprites/columns-red.png');
    }

    create ()
    {
        const map = this.make.tilemap({ key: 'map' });

        // The map was created with 8x8 tiles, but we want to load it with a 2x high resolution tileset
        map.setBaseTileSize(8, 8);

        const tilesetCollections = [];

        map.imageCollections.forEach((collection) =>
        {
            collection.images.forEach((img) =>
            {
                let tmpname = img.image;
                tmpname = tmpname.replace('../../sprites/', '').replace('.png', '');

                const tileset = map.addTilesetImage(img.image, tmpname);
                tilesetCollections.push(tileset);
            });
        })

        const layer = map.createLayer('MapLayer', tilesetCollections, 0, 0);

        const debugWindow = this.add.graphics();
        map.renderDebug(debugWindow);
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


// ========== [bugs] 6992 tilemap calculation ==========
    class Example extends Phaser.Scene
{
    controls;

    preload ()
    {
        this.load.image('tiles', 'assets/tilemaps/iso/tilesets/tileset.png');
        this.load.tilemapTiledJSON('map', 'assets/tilemaps/iso/hexagonal.json');
    }

    create ()
    {
        // setup tilemap
        const map = this.add.tilemap('map');
        const tileset = map.addTilesetImage('tileset', 'tiles');
        map.createLayer('Calque 1', tileset);

        this.cameras.main.setZoom(1);
        this.cameras.main.centerOn(200, 100);
        
        const tileLayer = map.layers[0];

        /** Suggested Calculation **/
        // if (map.orientation === 3) {
        let realWidth = 0, realHeight = 0;
        if (tileLayer.staggerAxis === 'y') {
            const triangleHeight = (tileLayer.tileHeight - tileLayer.hexSideLength) / 2;
            realWidth = tileLayer.tileWidth * ( tileLayer.width + 0.5);                
            realHeight = tileLayer.height * (tileLayer.hexSideLength + triangleHeight) + triangleHeight;
        } else {
            const triangleWidth = (tileLayer.tileWidth - tileLayer.hexSideLength) / 2;
            realWidth =  tileLayer.width * (tileLayer.hexSideLength + triangleWidth) + triangleWidth;
            realHeight = tileLayer.tileHeight * ( tileLayer.height + 0.5);
        }
        // }


        // add debug text
        const text = this.add.text(10, 10, [     
            `Orientation: ${tileLayer.orientation}`,
            `Stagger Axis: ${tileLayer.staggerAxis}`,
            `Stagger Index: ${tileLayer.staggerIndex}`,
            '',
            `Width: ${map.width}`,
            `TileWidth: ${map.tileWidth}`,
            `Width in pixels (Red): ${map.widthInPixels}`,
            `Correct Width (Green): ${realWidth}`,
            '',
            `Height: ${map.height}`,
            `TileHeight: ${map.tileHeight}`,
            `Height in pixels (Red): ${map.heightInPixels}`,
            `Correct Height (Green): ${realHeight}`,
        ]);
        text.setShadow(2, 2, '#000000', 1);
        

        // draw rectangle of the wrong size using widthInPixels & heightInPixels
        this.add.rectangle(0, 0, map.widthInPixels, map.heightInPixels, 0xff0000, 0.2).setOrigin(0,0);
        
        // draw rectangle of the correct size
        this.add.rectangle(0, 0, realWidth, realHeight, 0x00ff00, 0.2).setOrigin(0,0);

    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#1d1d1d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6995 prefx rectangle ==========
    class Example extends Phaser.Scene
{
    offset;
    graphics;
    bob;

    preload ()
    {
        this.load.atlas('atlas', 'assets/atlas/megaset-2.png', 'assets/atlas/megaset-2.json');
    }

    create ()
    {
        let text = this.add.text( 512, 325, 'TEST TEXT', { fontFamily: 'Arial', fontSize: 48, color: '#808080' } );
        text.preFX?.addShine();

        this.add.rectangle( 512, 640, 800, 20, 0xffffff, 0.2 );
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: '#1d1d1d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 6996 crop wrong math ==========
class Example extends Phaser.Scene
{
    offset;
    graphics;
    bob;

    preload ()
    {
        this.load.atlas('atlas', 'assets/atlas/megaset-2.png', 'assets/atlas/megaset-2.json');
    }

    create ()
    {
        this.add.image(400, 300, 'atlas', 'hello').setAlpha(0.3);

        this.graphics = this.add.graphics();

        this.bob = this.add.image(400, 300, 'atlas', 'hello');

        const cropWidth = 200;
        const cropHeight = 100;

        this.bob.setCrop(20, 20, cropWidth, cropHeight);

        this.offset = this.bob.getTopLeft();

        this.input.on('pointermove', pointer =>
        {

            this.bob.setCrop(
                (pointer.x - this.offset.x) - cropWidth / 2,
                (pointer.y - this.offset.y) - cropHeight / 2,
                cropWidth,
                cropHeight
            );
        });
    }

    update ()
    {
        this.graphics.clear();
        this.graphics.lineStyle(1, 0x00ff00);
        this.graphics.strokeRect(this.offset.x + this.bob._crop.x, this.offset.y + this.bob._crop.y, this.bob._crop.width, this.bob._crop.height);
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


// ========== [bugs] 7001 scale matter gameobject ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('blue', 'assets/sprites/columns-blue.png');
    }

    create ()
    {
        this.matter.world.setBounds().disableGravity();

        //  By default it will create a rectangular body the size of the texture
        const rect = this.matter.add.image(200, 50, 'blue');

        //  Just make the body move around and bounce
        rect.setVelocity(3, 1);
        rect.setAngularVelocity(0.01);
        rect.setBounce(1);
        rect.setFriction(0, 0, 0);

        rect.setInteractive();

        rect.once('pointerup', () =>
        {
            rect.scale = 2;
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#1b1464',
    parent: 'phaser-example',
    physics: {
        default: 'matter',
        matter: {
            debug: true
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 7002 wordwrap ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const longString = 'This is very long text that should wrap to another line but when letter spacing is applied, the wrapping doesn\'t get adjusted.';
        const style = {
            align: 'center',
            color: '#ffffff',
            wordWrap: {
                width: 250,
                // useAdvancedWrap: true
            }
        };

        // add a rect behind the text to show where the bounds should be
        const rect = this.add.rectangle(this.scale.width / 4, this.scale.height / 4, 250, 250, 0xffffff, 0).setStrokeStyle(2, 0xff0000);
        this.text = this.add.text(rect.x, rect.y, longString, style).setOrigin(0.5);
        rect.setSize(250, this.text.height);

        // add a rect behind the text to show where the bounds should be
        const rectForLetterSpacing = this.add.rectangle(this.scale.width / 4 * 3, this.scale.height / 4, 250, 250, 0xffffff, 0).setStrokeStyle(2, 0xff0000);
        this.textWithLetterSpacing = this.add.text(rectForLetterSpacing.x, rectForLetterSpacing.y, longString, style).setOrigin(0.5)
            .setLetterSpacing(10); // note: letter spacing is missing from the style config
        rectForLetterSpacing.setSize(250, this.textWithLetterSpacing.height);

        // add a rect behind the text to show where the bounds should be
        const rectForLetterSpacingNeg = this.add.rectangle(this.scale.width / 4, this.scale.height / 4 * 3, 250, 250, 0xffffff, 0).setStrokeStyle(2, 0xff0000);
        this.textWithLetterSpacingNeg = this.add.text(rectForLetterSpacingNeg.x, rectForLetterSpacingNeg.y, longString, style).setOrigin(0.5)
            .setLetterSpacing(-2); // note: letter spacing is missing from the style config
        rectForLetterSpacingNeg.setSize(250, this.textWithLetterSpacingNeg.height);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 7003 kill tweens error ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const i = this.add.rectangle(500, 500, 100, 100, 0xff0000);

        // doing it this way doesn't cause the error
        // this.add.tween({ targets: i, duration: 1000, props: { scale: 0.5 }, onComplete: () => this.tweens.killTweensOf(i) });

        // doing it this way does cause the error
        // this.add.tween({ targets: i, duration: 1000, props: { scale: 0.5 } }).once(Phaser.Tweens.Events.TWEEN_COMPLETE, () => this.tweens.killTweensOf(i));
        this.add.tween({ targets: i, duration: 1000, props: { scale: 0.5 } }).once(Phaser.Tweens.Events.TWEEN_COMPLETE, () => this.tweens.killAll());
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 7005 array tween target ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        this.add.circle(0, 0, 100, 0xff0000);
        this.add.rectangle(this.scale.width, 0, 100, 100, 0x00ff00);
        this.add.ellipse(0, this.scale.height, 100, 100, 0x00ff00);
        this.add.star(this.scale.width, this.scale.height, 5, 25, 100, 0x00ff00);

        this.tweens.add({ targets: this.children.list, duration: 1000, props: { x: this.scale.width / 2, y: this.scale.height / 2 } })
            .on(Phaser.Tweens.Events.TWEEN_START, () => console.log('added on start listener'));

        // add another item afterwards
        const t = this.add.text(0, 0, 'Test Text', { align: 'center' }).setOrigin(0.5);
        console.log('add item');

        // move it so that it's within the original lists count
        this.children.moveTo(t, 1);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 7006 particle death zones ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const rect1 = new Phaser.Geom.Rectangle(100, 50, 100, 100);
        const rect2 = new Phaser.Geom.Rectangle(200, 350, 400, 200);
        const rect3 = new Phaser.Geom.Rectangle(550, 150, 200, 100);

        const emitter = this.add.particles(400, 100, 'flares', {
            frame: [ 'red', 'green', 'blue' ],
            speed: 300,
            gravityY: 400,
            lifespan: 4000,
            scale: 0.4,
            blendMode: 'ADD',
            deathZone: [ rect1, rect2, rect3 ]
        });

        this.input.on('pointerdown', pointer => {

            emitter.setPosition(pointer.worldX, pointer.worldY);

        });

        const graphics = this.add.graphics();

        graphics.lineStyle(1, 0x00ff00, 1);

        graphics.strokeRectShape(rect1);
        graphics.strokeRectShape(rect2);
        graphics.strokeRectShape(rect3);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 7007 tweenchain onstart ==========
class Example extends Phaser.Scene
{
    create() {
        this.objToTween = this.add.circle(this.scale.width / 2,this.scale.height / 2,50,0xff0000);
    
        const chain = this.tweens.chain({
          tweens: [
            { targets: this.objToTween, duration: 500, props: { alpha: 0 } },
            { targets: this.objToTween, duration: 500, props: { alpha: 1 } },
            { targets: this.objToTween, duration: 500, props: { alpha: 0 } },
            { targets: this.objToTween, duration: 500, props: { alpha: 1 } },
          ],
          onStart: () => console.log('chain start!')
        });
    
        chain.on(Phaser.Tweens.Events.TWEEN_START, () => console.log('added on start listener')); // I assume this should work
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


// ========== [bugs] 7008 tweens persist destroyed ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.objToTween1 = this.add.circle(this.scale.width / 4, this.scale.height / 2, 50, 0xff0000);

        const persistTweenWithoutCompleteDelay = this.add.tween({ targets: this.objToTween1, duration: 500, props: { scale: 0 }, yoyo: true, persist: true });
        persistTweenWithoutCompleteDelay.name = 'noDelay';

        persistTweenWithoutCompleteDelay.on(Phaser.Tweens.Events.TWEEN_COMPLETE, () =>
        {
            this.time.delayedCall(500, () =>
            {
                persistTweenWithoutCompleteDelay.play();
            });
        });

        this.objToTween2 = this.add.circle(this.scale.width / 4 * 3, this.scale.height / 2, 50, 0xff0000);

        const persistTweenWithCompleteDelay = this.add.tween({ targets: this.objToTween2, duration: 500, props: { scale: 0 }, yoyo: true, persist: true, completeDelay: 500 });
        persistTweenWithCompleteDelay.name = 'withDelay';

        persistTweenWithCompleteDelay.on(Phaser.Tweens.Events.TWEEN_COMPLETE, () =>
        {
            this.time.delayedCall(500, () =>
            {
                persistTweenWithCompleteDelay.play();
            });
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


// ========== [bugs] 7011 getfirst ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const array = [
            { name: 'Alice', visible: true },
            { name: 'Bob', visible: false },
            { name: 'Charlie', visible: true },
            { name: 'Dave', visible: false },
            { name: 'Eve', visible: true }
        ];
        const property = 'visible';
        const value = false;

        const getFirst = Phaser.Utils.Array.GetFirst(array, property, value, 0);
        console.log(getFirst);
        const getLast = Phaser.Utils.Array.GetFirst(array, property, value, -1);
        console.log(getLast);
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


// ========== [bugs] 7018 aseprite framerate ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.path = 'assets/animations/aseprite/';

        this.load.aseprite('paladin', 'paladin.png', 'paladin.json');
    }

    create ()
    {
        const tags = this.anims.createFromAseprite('paladin');

        const sprite = this.add.sprite(500, 300).play({
            key: 'Magnum Break',
            repeat: -1,
            frameRate: 4
        }).setScale(6);

        for (let i = 0; i < tags.length; i++)
        {
            const label = this.add.text(32, 32 + (i * 16), tags[ i ].key, { color: '#00ff00' });

            label.setInteractive();
        }

        this.input.on('gameobjectdown', (pointer, obj) =>
        {
            // const frameRate = Phaser.Math.RND.between(0,1) ? 4 : undefined;
            
            sprite.play({
                key: obj.text,
                repeat: -1,
                // frameRate: frameRate
            });

        });

        this.input.on('gameobjectover', (pointer, obj) =>
        {

            obj.setColor('#ff00ff');

        });

        this.input.on('gameobjectout', (pointer, obj) =>
        {

            obj.setColor('#00ff00');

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

// ========== [bugs] 7021 multiatlas tileset ==========
class Example extends Phaser.Scene
{

    preload ()
    {
        // this.load.setPath('assets/loader-tests/');
        // this.load.multiatlas('megaset', 'texture-packer-multi-atlas.json');

        this.load.multiatlas('megaset', 'assets/loader-tests/texture-packer-multi-atlas.json', 'assets/loader-tests/');
    }

    create ()
    {
        const atlasTexture = this.textures.get('megaset');
        const frames = atlasTexture.getFrameNames();
        const firstFrame = this.textures.getFrame('megaset', frames[20]);

        const rows = 1024;
        const cols = 768;
        const tileSize = 256;

        this.tileMap = this.make.tilemap({ tileWidth: tileSize, tileHeight: firstFrame.height, width: rows, height: cols });

        const tileset = this.tileMap.addTilesetImage('megaset');

        const layer = this.tileMap.createBlankLayer('layer1', tileset);
        layer.forEachTile(tile => {
            const randomIndex = Math.floor(Math.random() * frames.length);
            tile.index = randomIndex;
        });

        console.log(this.tileMap.tilesets);

        // for (let i = 0; i < frames.length; i++)
        // {
        //     const x = Phaser.Math.Between(0, 1024);
        //     const y = Phaser.Math.Between(0, 768);

        //     this.add.image(x, y, 'megaset', frames[ i ]);
        // }
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 7027 limit expand scale mode ==========
const width = 1080;
const height = 1920;

class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();
        // draw a red rectangle with outline only the size of the game
        graphics.lineStyle(20, 0xff0000);
        graphics.strokeRect(0, 0, width, height);
        
        // draw a blue circle at all four corners of the game
        graphics.fillStyle(0x0000ff);
        graphics.fillCircle(0, 0, 50);
        graphics.fillCircle(width, 0, 50);
        graphics.fillCircle(0, height, 50);
        graphics.fillCircle(width, height, 50);

    }
}

const config = {
    type: Phaser.AUTO,
    backgroundColor: '#2dab2d',
    scale: {
        parent: 'phaser-example',
        mode: Phaser.Scale.EXPAND,
        // mode: Phaser.Scale.FIT,
        // mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: width,
        height: height,
        max: {
            width: 4000,
            height: 100,
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 7028 drag gameobject ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('bg', 'assets/skies/gradient13.png');
        this.load.atlas('rocket', 'assets/animations/rocket.png', 'assets/animations/rocket.json');
    }

    create ()
    {
        // const r0 = this.add.rectangle(this.scale.width * .75, this.scale.height * 0.75, 100, 100, 0xff0000).setInteractive({ draggable: true })
        //     .on(Phaser.Input.Events.GAMEOBJECT_DRAG, (pointer, x, y) =>
        //     {
        //         r0.setPosition(x, y);
        //         console.log(x, y);
        //     })

        //     .on(Phaser.Input.Events.GAMEOBJECT_DRAG_END, (pointer, x, y) =>
        //     {
        //         r0.setPosition(x, y); // this does not work as expected
        //         console.log(x, y);

        //         const localX = r0.x + x;
        //         const localY = r0.y + y;
        //         console.log(r0.x, r0.y, x, y);
        //         r0.setPosition(localX, localY); // this does not work either
        //     });

        // const r1 = this.add.rectangle(this.scale.width * .75 + 150, this.scale.height * 0.75, 100, 100, 0xff0000).setInteractive({ draggable: true })
        //     .on(Phaser.Input.Events.GAMEOBJECT_DRAG, (pointer, x, y) =>
        //     {
        //         r1.setPosition(x, y);
        //         console.log(x, y);
        //     })
        //     .on(Phaser.Input.Events.GAMEOBJECT_DRAG_END, (pointer, x, y) =>
        //     {
        //         r1.setPosition(x, y); // this does not work as expected
        //         console.log(x, y);

        //         const localX = r1.x + x;
        //         const localY = r1.y + y;
        //         console.log(localX, localY);
        //         r1.setPosition(localX, localY); // this does not work either
        //     });

        const c = this.add.container(250, 250);
        const r2 = this.add.rectangle(0, 0, 100, 100, 0xff0000).setInteractive({ draggable: true })
            .on(Phaser.Input.Events.GAMEOBJECT_DRAG, (pointer, x, y) =>
            {
                r2.setPosition(x, y);
                console.log(x, y);
            })
            .on(Phaser.Input.Events.GAMEOBJECT_DRAG_END, (pointer, x, y) =>
            {
                // r2.setPosition(x, y); // this does not work as expected
                // console.log(x, y);

                const localX = r2.x + x;
                const localY = r2.y + y;
                console.log(localX, localY);
                r2.setPosition(localX, localY); // this does not work either
            });

        const r3 = this.add.rectangle(150, 0, 100, 100, 0xff0000).setInteractive({ draggable: true })
            .on(Phaser.Input.Events.GAMEOBJECT_DRAG, (pointer, x, y) =>
            {
                r3.setPosition(x, y);
                console.log(x, y);
            })
            .on(Phaser.Input.Events.GAMEOBJECT_DRAG_END, (pointer, x, y) =>
            {
                // r3.setPosition(x, y); // this does not work as expected
                // console.log(x, y);

                const localX = r3.x + x;
                const localY = r3.y + y;
                console.log(localX, localY);
                r3.setPosition(localX, localY); // this does not work either
            });

        c.add([ r2, r3 ]);
    }

    createText ()
    {
        this.text = this.add.text(16, 16, '', {
            font: '16px Arial',
            backgroundColor: '#000000',
            fill: '#ffffff'
        });
    }

    updateText (x, y)
    {
        const result = {
            x: this.rocket.x + x,
            y: this.rocket.y + y,
        }
        const message = [ `Rocket: ${this.rocket.x}, ${this.rocket.y}` ];
        message.push(`Display Origin: ${this.rocket.displayOriginX}, ${this.rocket.displayOriginY}`);
        message.push(`Mouse Position: ${this.rocket.input.localX}, ${this.rocket.input.localY}`);
        message.push(`Expected RESULT: ${result.x}, ${result.y}`);

        this.text.setText(message);
    }

    // update (time, delta)
    // {
    //     const worldPoint = this.input.activePointer.positionToCamera(this.cameras.main);

    //     const message = [ `Mouse Position: ${this.rocket.input.localX}, ${this.rocket.input.localY}` ];

    //     this.text.setText(message);

    //     // this.updateCircle(worldPoint);
    // }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    pixelArt: true,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 7029 webgl grid ==========
class Example extends Phaser.Scene 
{
    constructor()
    {
        super();
    }

    create ()
    {
        const grid = this.add.grid(200, 200, 200, 200, 40, 40, 0xff00ff, 0.2, 0xff0000);
        grid.lineWidth = 10; // Only works on CANVAS
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 7034 arcade physics categories ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.image('mine', 'assets/sprites/mine.png');
        this.load.image('arrow', 'assets/sprites/arrow.png');
    }

    create ()
    {
        this.physics.world.setBounds(0, 0, 800, 600);

        // --- 1) Define Categories (bitmask values) ---
        this.categories = {
            playerMelee: 1,  // 2^0 -> 0b0001
            playerRanged: 2,  // 2^1 -> 0b0010
            enemyMelee: 4,  // 2^2 -> 0b0100
            enemyRanged: 8   // 2^3 -> 0b1000
        };

        // --- 2) Create Four Groups ---
        this.playerMeleeGroup = this.physics.add.group();
        this.playerRangedGroup = this.physics.add.group();

        this.playerMeleeGroup.setCollisionCategory(this.categories.playerMelee);
        this.playerMeleeGroup.setCollidesWith([ this.categories.playerMelee, this.categories.playerRanged ]);
        
        this.playerRangedGroup.setCollisionCategory(this.categories.playerRanged);
        this.playerRangedGroup.setCollidesWith([ this.categories.playerMelee, this.categories.playerRanged ]);

        // --- 3) Add Some Containers, One for Each Type ---
        // Player Melee
        this.playerMelee1 = this.createUnit(
            100, 300, 0x00ff00, "playerMelee1",
            this.categories.playerMelee,
            [ this.categories.playerMelee, this.categories.playerRanged ],
            this.playerMeleeGroup
        );
        // Player Ranged
        this.playerRanged1 = this.createUnit(
            200, 300, 0x008800, "playerRanged1",
            this.categories.playerRanged,
            [ this.categories.playerMelee, this.categories.playerRanged ],
            this.playerRangedGroup
        );
        // -- Player Melee <-> Player Ranged (friendly collisions) --
        this.physics.add.collider(
            this.playerMeleeGroup,
            this.playerRangedGroup,
            this.handleFriendlyCollision,
            undefined,
            this
        );

        // --- 5) DEMO: Remove Collision After 6s ---
        this.time.addEvent({
            delay: 6000,
            callback: () =>
            {
                // e.g. Player Ranged no longer collides with player Melee
                console.log('remove ranged collision from melee');
                this.playerRanged1.body.removeCollidesWith(this.categories.playerMelee);
                // console.log('remove player Melee');
                // this.playerMelee1.body.removeCollidesWith(this.categories.playerRanged);

            },
            callbackScope: this
        });

        // --- 6) Drag Behavior (optional) ---
        // Make containers draggable
        this.input.setDraggable([
            this.playerMelee1,
            this.playerRanged1,
        ]);

        this.input.on('dragstart', (pointer, obj) =>
        {
            console.log("dragstart on", obj.name);
            // Stop velocity if you don't want it fighting the drag
            obj.body.setVelocity(0, 0);
        });

        this.input.on('drag', (pointer, obj, dragX, dragY) =>
        {
            obj.setPosition(dragX, dragY);
        });

        this.input.on('dragend', (pointer, obj) =>
        {
            console.log("dragend on", obj.name);
            // Re-enable velocity if desired
            // obj.body.setVelocityX(50);
        });

        // this.removeCollisions();
    }

    removeCollisions () 
    {
        console.log('remove player Ranged');
        this.playerRanged1.body.removeCollidesWith(this.categories.playerMelee);
        console.log('remove player Melee');
        this.playerMelee1.body.removeCollidesWith(this.categories.playerRanged);
    }

    // --- Create a container with a rectangle, apply physics, etc. ---
    createUnit (x, y, color, name, collisionCat, collidesWithCats, group, velocityX = 50)
    {
        const container = this.add.container(x, y);
        container.setName(name);
        container.setSize(50, 50);

        // Make an internal rectangle to visualize it
        const rect = this.add.rectangle(0, 0, 50, 50, color);
        container.add(rect);

        // check if `name` includes the string 'melee'
        // if so, add a mine sprite to the container
        const sprite = this.add.image(0, 0, name.includes('Melee') ? 'mine' : 'arrow');
        container.add(sprite);

        // For input + dragging
        container.setSize(50, 50);
        container.setInteractive();

        // Add Arcade Physics
        this.physics.world.enable(container);
        container.body.setCollideWorldBounds(true);
        container.body.setVelocityX(velocityX);

        // Assign categories
        container.body.setCollisionCategory(collisionCat);
        container.body.setCollidesWith(collidesWithCats);

        // Add to the correct group
        group.add(container);

        return container;
    }

    // --- Collision Callbacks ---
    handleFriendlyCollision (go1, go2)
    {
        console.log("Friendly collision between:", go1.name, "and", go2.name);
    }

    handleOpponentCollision (go1, go2)
    {
        console.log("Opponent collision between:", go1.name, "and", go2.name);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    pixelArt: true,
    physics: {
        default: "arcade",
        arcade: {
            gravity: { y: 0 },
            debug: true
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 7045 error stopping scene ==========
class Example extends Phaser.Scene 
{
    constructor()
    {
        super();
    }

    preload()
    {
        this.load.image('block', 'assets/sprites/block.png');
    }

    create() {
        this.add.text(20, 20, "Will stop scene in ⏱ 1 s …")

        const i1 = this.add.image(160, 160, "block");
        const i2 = this.add.image(160, 260, "block");
        const i3 = this.add.image(160, 360, "block");

        i2.on("destroy", () => {
            i1.destroy();
        });

        this.time.delayedCall(1000, () => { this.scene.stop() })
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 7048 tween persist ==========
class Example extends Phaser.Scene 
{
    constructor()
    {
        super();
    }

    preload()
    {
        this.load.image('block', 'assets/sprites/block.png');
    }

    create()
    {
        var marker = this.add.image(100, 300, 'block').setAlpha(0.3);
        var image = this.add.image(100, 300, 'block');

        var tween = this.tweens.chain({
            // paused: true,
            persist: true,
            tweens: [{
                targets: image,
                x: 700,
                delay: 1000,
                duration: 6000,
                ease: 'Power2'
            }]
        });

        var toggle = false;
        this.input.on('pointerdown', function () 
        {
            if (toggle) {
                tween.stop();
            } else {
                tween.play();
            }
            toggle = !toggle;
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 7051 rendering text ==========
class MainScene extends Phaser.Scene
{

    constructor()
    {
        super({ key: "MainScene" });
    }

    preload ()
    {
        this.load.image('mushroom', 'assets/sprites/mushroom2.png');
        this.load.image('block', 'assets/sprites/block.png');
    }

    create ()
    {
        // render out the player health bar
        const playerMonsterName = this.add.text(30, 20, 'IGUANIGNITE', {
            color: '#7E3D3F',
            fontSize: '32px',
        });
        this.add.container(556, 318, [
            this.add.image(0, 0, BATTLE_ASSET_KEYS.HEALTH_BAR_BACKGROUND).setOrigin(0),
            playerMonsterName,
            this.add.text(30, 55, 'HP', { // this line
                color: '#FF6505',
                fontSize: '24px',
                fontStyle: 'italic',
            }),
            this.add.text(playerMonsterName.width + 35, 23, 'L5', {
                color: '#ED474B',
                fontSize: '28px',
            }),
            this.add
                .text(443, 80, '25/25', {
                    color: '#7E3D3F',
                    fontSize: '16px',
                })
                .setOrigin(1, 0),
        ]);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    backgroundColor: 0xFFFFFF,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [ MainScene ]
};

const game = new Phaser.Game(config);

// ========== [bugs] 7054 immovable circle ==========
class MainScene extends Phaser.Scene
{

    constructor()
    {
        super({ key: "MainScene" });
    }

    preload ()
    {
        this.load.image('mushroom', 'assets/sprites/mushroom2.png');
        this.load.image('block', 'assets/sprites/block.png');
    }

    create ()
    {
        const mushroom = this.physics.add.image(200, 350, 'mushroom')
            .setCircle(30)
            .setImmovable(true);

        const block = this.physics.add.image(500, 300, 'block')
            .setVelocity(-100, 0)
            .setBounce(1)
            .setCollideWorldBounds(true);

        this.physics.add.collider(mushroom, block);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    physics: {
        default: 'arcade',
        arcade: {
            debug: true,
        }
    },
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [ MainScene ]
};

const game = new Phaser.Game(config);

// ========== [bugs] 7057 scalemanager android ==========
class Example extends Phaser.Scene
{

    constructor()
    {
        super({ key: "Example" });
    }

    preload ()
    {
        this.load.image("earth", "assets/pics/ayu.png");
    }

    create ()
    {
        this.earth = this.add.image(this.scale.width * 0.5, this.scale.height * 0.5, "earth");

        this.text = this.add.text(10, 10, '', { font: '16px Courier', fill: '#ffffff' });

        this.scale.on('resize', this.resize, this);
    }

    resize (gameSize, baseSize, displaySize, previousWidth, previousHeight)
    {
        const width = gameSize.width;
        const height = gameSize.height;

        this.cameras.resize(width, height);
    }

    update (time)
    {

        // cover window size
        const w = this.scale.width;
        const h = this.scale.height;

        this.earth.setPosition(w * 0.5, h * 0.5);
        this.earth.setDisplaySize(w, h);

        this.text.setText([
            `width: ${this.scale.width}`,
            `height: ${this.scale.height}`,
            `parentSize.width: ${this.scale.parentSize.width}`,
            `parentSize.height: ${this.scale.parentSize.height}`,
        ]);
    }

}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    pixelArt: true,
    scale: {
        // mode: Phaser.Scale.RESIZE,
        mode: Phaser.Scale.ScaleModes.RESIZE,
        // autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: Example
};

const game = new Phaser.Game(config);

// ========== [bugs] 7059 camera rendering ==========
class MainScene extends Phaser.Scene
{

    constructor()
    {
        super({ key: "MainScene" });
    }

    init() {
        this.cameras.main.setSize(400, 300).setName('1').setBackgroundColor(0xff0000);

        this.cameras.add(400, 0, 400, 300).setName('2').setBackgroundColor(0x00ffff);
        this.cameras.add(0, 300, 400, 300).setName('3').setBackgroundColor(0x0000ff);
        this.cameras.add(400, 300, 400, 300).setName('4').setBackgroundColor(0xffff00);
    }

    preload() {
        this.load.image("earth", "assets/pics/ayu.png");

        this.load.scripts('inspector', [
            'https://cdn.jsdelivr.net/npm/tweakpane@3.1.0',
            'https://cdn.jsdelivr.net/npm/phaser-plugin-inspector@2.4.1',
        ]);
    }

    create ()
    {
        this.earth = this.add.image(200, 150, "earth");
        // const gui = new dat.GUI();
        // for (let i = 0; i < this.cameras.cameras.length; i++)
        // {
        //     const camera = this.cameras.cameras[ i ];
        //     gui.add(camera, 'alpha', 0.1, 1).step(0.1);
        // }
    }

    update (time)
    {
        this.earth.rotation += 0.005;
        this.earth.y = this.earth.y + Math.sin(time / 1000 * 2)
    }

}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    pixelArt: true,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [ MainScene ]
};

const game = new Phaser.Game(config);

// ========== [bugs] 7063 particle emitter custom moveTo ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/gradient26.png');
        this.load.image('ball', 'assets/demoscene/green_ball.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        let x = 400;
        let y = 570;

        this.input.on('pointermove', pointer => {
            x = pointer.worldX;
            y = pointer.worldY;
        });

        const balls = this.add.particles(0, 0, 'ball', {
            x: { min: 300, max: 500 },
            y: 0,
            advance: 2000,
            moveToX: {
                onEmit: () => {
                    return x;
                },
                onUpdate: () => {
                    return x;
                }
            },
            moveToY: {
                onEmit: () => {
                    return y;
                },
                onUpdate: () => {
                    return y;
                }
            },
            lifespan: 2000,
            sortProperty: 'lifeT',
            sortOrderAsc: true
        });
        // Workaround:
        // balls.moveTo = true;

        const text = this.add.text();

        this.events.on('update', () => {
            text.text = `moveTo: ${balls.moveToX}, ${balls.moveToY}`
        })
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

// ========== [bugs] 7070 frame duration ignored ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.path = 'assets/animations/aseprite/';

        // this.load.aseprite('paladin', 'paladin.png', 'paladin.json');
        this.load.spritesheet('boom', 'assets/sprites/explosion.png', { frameWidth: 64, frameHeight: 64, endFrame: 23 });
    }

    create ()
    {
        const durationArray = [ 10, 20, 30, 40 ]

        const frames = this.anims.generateFrameNames("boom", { start: 0, end: 23 })

        for (let i = 0; i < frames.length; i++)
        {
            frames[ i ].duration = 10 + (i * 10);
        }

        this.game.anims.create({ key: "test", frames: frames })
        const sprite = this.add.sprite(400, 300, "boom").play({ key: "test" }) // will run at 24 FPS, ignore durationArray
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

// ========== [bugs] 7077 rtl texts ==========
class MainScene extends Phaser.Scene
{

    constructor()
    {
        super({ key: "MainScene" });
    }

    create ()
    {
        const rtlText1 = this.add.text(200, 100, 'Text 1', { rtl: true });
        rtlText1.destroy();

        const regularText2 = this.add.text(200, 200, 'Text 2', { rtl: false }); // In Chrome / Edge, Text 2 would not be shown!

        const regularText3 = this.add.text(200, 300, 'Text 3', { rtl: false }); // In Chrome / Edge, Text 2 would not be shown!
        
        const regularText4 = this.add.text(200, 400, 'Text 4', { rtl: false }); // In Chrome / Edge, Text 2 would not be shown!
        
        const regularText5 = this.add.text(200, 500, 'Text 5', { rtl: true }); // In Chrome / Edge, Text 2 would not be shown!
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    pixelArt: true,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [ MainScene ]
};

const game = new Phaser.Game(config);

// ========== [bugs] 7093 tween chain delay ==========
/* global colors, Phaser */

class Example extends Phaser.Scene
{

  preload ()
  {
    this.load.image('mySprite', 'https://labs.phaser.io/assets/particles/red.png');
  }

  create ()
  {
    // const sprite = this.add.image(400, 300, 'mySprite');

    // this.tweens.chain({
    //   delay: 1,
    //   tweens: [
    //     {
    //       targets: sprite,
    //       x: 500
    //     }
    //   ]
    // });

    this.objToTween = this.add.circle(this.scale.width / 2, this.scale.height / 2, 50, 0xff0000);

    const chain = this.tweens.chain({
      delay: 1,
      tweens: [
        { targets: this.objToTween, duration: 500, props: { alpha: 0 } },
        { targets: this.objToTween, duration: 500, props: { alpha: 1 } },
        { targets: this.objToTween, duration: 500, props: { alpha: 0 } },
        { targets: this.objToTween, duration: 500, props: { alpha: 1 } },
      ],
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

new Phaser.Game(config);


// ========== [bugs] 7142 color matrix ==========
// const fx = myGameObject.postFx.addColorMatrix();
// scene.tweens.addCounter({
//     from: 0,
//     to: 1,
//     duration: 100,
//     onUpdate: (tween) => fx.brightness(tween.getValue()),
//     onComplete: () => obj.postFX.remove(fx), // `fx as any` would work just fine
// });

class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('egg', 'assets/sprites/bombstar.png');
    }

    create ()
    {
        this.add.sprite(200, 300, 'egg');

        const bomb = this.add.sprite(600, 300, 'egg');

        const fx = bomb.postFX.addColorMatrix();

        const tween = this.tweens.addCounter({
            from: 0,
            to: 360,
            duration: 1000,
            // loop: -1,
            onUpdate: () =>
            {
                fx.hue(tween.getValue());
            },
            onComplete: () => bomb.postFX.remove(fx)
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d66',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] 7147 timeline events ==========
class Example extends Phaser.Scene
{

    create ()
    {
        const timeline = this.add.timeline();

        for (let i = 0; i < 50; i++)
        {
            timeline.add({
                at: i * 20,
                once: true, // comment out to get to fin
                run: () => console.log(i * 20)
            });
        }

        // timeline.add({
        //     at: 1000,
        //     run: () => console.log('fin')
        // });

        timeline.play();
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d66',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] matter attractor ==========
// const { Physics } = require("phaser");

class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('sun', 'assets/tests/space/sun.png');
        this.load.image('alien', 'assets/sprites/space-baddie.png');
    }

    create ()
    {
        //  You can enable the Attractors plugin either via the game config (see above), or explicitly in code:
        // this.matter.enableAttractorPlugin();

        this.matter.world.setBounds();

        this.aliens = this.matter.add.imageStack('alien', null, 0, 500, 50, 2, 0, 0, {
            mass: 1,
            ignorePointer: true
        });

        this.sun = this.matter.add.image(400, 200, 'sun', null, {
            shape: {
                type: 'circle',
                radius: 64
            },
            attractors: [
                (bodyA, bodyB) => ({
                    x: (bodyA.position.x - bodyB.position.x) * 0.000001,
                    y: (bodyA.position.y - bodyB.position.y) * 0.000001
                })
            ]
        });

        this.matter.add.mouseSpring();
    }

    update ()
    {
        const bodies = this.aliens.bodies;
        const force = { x: 0, y: -0.00001 };

        for (let i = 0; i < bodies.length; i++) 
        {
            // Phaser.Physics.Matter.Matter.Body.applyForce(bodies[i], bodies[i].position, force);
        }
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    physics: {
        default: 'matter',
        matter: {
            gravity: {
                scale: 0
            },
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] matter wrap bounds ==========
class Example extends Phaser.Scene
{
    create ()
    {
        //  Let's create a bunch of random shaped objects and add them to the world
        for (let i = 0; i < 48; i++)
        {
            const x = Phaser.Math.Between(100, 700);
            const y = Phaser.Math.Between(100, 500);

            const wrapBounds = {
                min: {
                    x: 0,
                    y: 0
                },
                max: {
                    x: 800,
                    y: 600
                }
            };

            if (Math.random() < 0.7)
            {
                const sides = Phaser.Math.Between(3, 14);
                const radius = Phaser.Math.Between(8, 50);

                this.matter.add.polygon(x, y, sides, radius, { restitution: 0.9, wrapBounds: wrapBounds });
            }
            else
            {
                const width = Phaser.Math.Between(16, 128);
                const height = Phaser.Math.Between(8, 64);

                this.matter.add.rectangle(x, y, width, height, { restitution: 0.9, wrapBounds: wrapBounds });
            }
        }

        this.matter.add.mouseSpring();
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    physics: {
        default: 'matter',
        matter: {
            gravity: {
                x: 0.05,
                y: 0.1
            },
            debug: true
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [bugs] polygon rays ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        const border = new Phaser.Geom.Polygon([ 0, 0, 800, 0, 800, 600, 0, 600, 0, 0 ]);

        const shape1 = new Phaser.Geom.Polygon([ 100, 150, 120, 50, 200, 80, 140, 210, 100, 150 ]);
        const shape2 = new Phaser.Geom.Polygon([ 100, 200, 120, 250, 60, 300, 100, 200 ]);
        const shape3 = new Phaser.Geom.Polygon([ 200, 260, 220, 150, 300, 200, 350, 320, 200, 260 ]);
        const shape4 = new Phaser.Geom.Polygon([ 340, 60, 360, 40, 370, 70, 340, 60 ]);
        const shape5 = new Phaser.Geom.Polygon([ 450, 190, 560, 170, 540, 270, 430, 290, 450, 190 ]);
        const shape6 = new Phaser.Geom.Polygon([ 400, 95, 580, 50, 480, 150, 400, 95 ]);
        const shape7 = new Phaser.Geom.Polygon([ 100, 150, 120, 50, 200, 80, 140, 210, 100, 150 ]);
        const shape8 = new Phaser.Geom.Polygon([ 100, 200, 120, 250, 60, 300, 100, 200 ]);
        const shape9 = new Phaser.Geom.Polygon([ 200, 260, 220, 150, 300, 200, 350, 320, 200, 260 ]);
        const shape10 = new Phaser.Geom.Polygon([ 340, 60, 360, 40, 370, 70, 340, 60 ]);
        const shape11 = new Phaser.Geom.Polygon([ 450, 190, 560, 170, 540, 270, 430, 290, 450, 190 ]);
        const shape12 = new Phaser.Geom.Polygon([ 400, 95, 580, 50, 480, 150, 400, 95 ]);

        Phaser.Geom.Polygon.Translate(shape2, 0, 150);
        Phaser.Geom.Polygon.Translate(shape5, 50, 0);
        Phaser.Geom.Polygon.Translate(shape7, 550, 200);
        Phaser.Geom.Polygon.Translate(shape8, 300, 200);
        Phaser.Geom.Polygon.Translate(shape9, 280, 170);
        Phaser.Geom.Polygon.Translate(shape10, 140, 480);
        Phaser.Geom.Polygon.Translate(shape11, -300, 270);
        Phaser.Geom.Polygon.Translate(shape12, 200, -30);

        // const shapes = [ border, shape1, shape2, shape3, shape4, shape5, shape6, shape7, shape8, shape9, shape10, shape11, shape12 ];

        const shapes = [ shape1 ];

        const ray = new Phaser.Geom.Line(400, 300, 400, 300);

        const debug = this.add.graphics();

        const draw = (pointer) => {

            const intersects = Phaser.Geom.Intersects.GetRaysFromPointToPolygon(pointer.worldX, pointer.worldY, shapes);

            // console.log(intersects);

            debug.clear();

            //  Draw the intersections

            debug.lineStyle(1, 0xff0000);
            debug.fillStyle(0xff0000);

            intersects.forEach(line => {

                ray.setTo(pointer.worldX, pointer.worldY, line.x, line.y);

                debug.strokeLineShape(ray);
                debug.fillCircle(line.x, line.y, 4);

            });

            //  Draw all shapes

            debug.lineStyle(1, 0x00ff00);

            shapes.forEach(shape => {

                debug.strokePoints(shape.points);

            });

        };

        this.input.on('pointerdown', (pointer) => {

            const intersects = Phaser.Geom.Intersects.GetRaysFromPointToPolygon(pointer.worldX, pointer.worldY, shapes);

            console.log(pointer.worldX, pointer.worldY, intersects);

        });

        draw({ worldX: 140, worldY: 96 });
        // draw({ worldX: 450, worldY: 200 });
        // draw({ worldX: 400, worldY: 200 });

        this.input.on('pointermove', pointer => draw(pointer));

        /*
        const line1 = new Phaser.Geom.Line(140, 128, 140, 129);

        debug.lineStyle(4, 0xff0000);
        debug.strokeLineShape(line1);

        const line2 = new Phaser.Geom.Line(140, 210, 100, 150);

        debug.lineStyle(1, 0x00ff00);
        debug.strokeLineShape(line2);

        const c = Phaser.Geom.Intersects.GetLineToLine(line1, line2, true);

        console.log('direct test');
        console.log(c);
        */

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

let game = new Phaser.Game(config);


