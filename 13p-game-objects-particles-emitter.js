// ========== [game objects > particle emitter] add emit zone ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/darkstone.png');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const shape1 = new Phaser.Geom.Circle(0, 0, 160);
        const shape2 = new Phaser.Geom.Ellipse(0, 0, 500, 150);
        const shape3 = new Phaser.Geom.Rectangle(-150, -150, 300, 300);
        const shape4 = new Phaser.Geom.Line(-150, -150, 150, 150);
        const shape5 = new Phaser.Geom.Triangle.BuildEquilateral(0, -140, 300);

        const emitter = this.add.particles(400, 300, 'flares', {
            frame: { frames: [ 'red', 'green', 'blue', 'white', 'yellow' ], cycle: true },
            blendMode: 'ADD',
            lifespan: 500,
            quantity: 4,
            scale: { start: 0.5, end: 0.1 }
        });

        emitter.addEmitZone({ type: 'edge', source: shape1, quantity: 64, total: 1 });
        emitter.addEmitZone({ type: 'edge', source: shape2, quantity: 64, total: 1 });
        emitter.addEmitZone({ type: 'edge', source: shape3, quantity: 64, total: 1 });
        emitter.addEmitZone({ type: 'edge', source: shape4, quantity: 64, total: 1 });
        emitter.addEmitZone({ type: 'edge', source: shape5, quantity: 64, total: 1 });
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


// ========== [game objects > particle emitter] bring to top ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('blocks', 'assets/sprites/blocks.png', 'assets/sprites/blocks.json');
    }

    create ()
    {
        const emitter = this.add.particles(100, 300, 'blocks', {
            frame: 'redmonster',
            lifespan: 5000,
            angle: { min: -30, max: 30 },
            speed: 150,
            frequency: 200
        });

        const text = this.add.text(10, 10, 'Click to change. bringToTop: true');

        this.input.on('pointerdown', () => {

            if (emitter.particleBringToTop)
            {
                emitter.particleBringToTop = false;
            }
            else
            {
                emitter.particleBringToTop = true;
            }

            text.setText(`Click to change. bringToTop: ${emitter.particleBringToTop}`);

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


// ========== [game objects > particle emitter] change emitter tint ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brush', 'assets/sprites/brush2.png');
    }

    create ()
    {
        this.hsv = Phaser.Display.Color.HSVColorWheel();
        this.i = 0;

        this.emitter = this.add.particles(400, 100, 'brush', {
            speedX: 200,
            lifespan: 2000,
            tint: this.hsv[0].color,
        });

        this.tweens.add({
            targets: this.emitter,
            particleY: 400,
            speedX: -200,
            duration: 1500,
            ease: 'sine.inout',
            yoyo: true,
            repeat: -1
        });
    }

    update ()
    {
        this.i++;

        if (this.i === 360)
        {
            this.i = 0;
        }

        this.emitter.particleTint = this.hsv[this.i].color;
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


// ========== [game objects > particle emitter] custom callback ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/tweens/sky.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        let pointerX = 400;
        let pointerY = 300;

        this.input.on('pointerdown', pointer => {
            pointerX = pointer.worldX;
            pointerY = pointer.worldY;
        });

        this.add.particles(0, 0, 'match3', {
            x: () => {
                return pointerX;
            },
            y: () => {
                return pointerY;
            },
            frame: 'Match3_Icon_09',
            speed: 200,
            lifespan: 2000,
            gravityY: 200,
            scale: 0.5
        });

        this.add.text(10, 10, 'Click to set emission coordinates');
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


// ========== [game objects > particle emitter] direct value ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('star', 'assets/demoscene/star3.png');
    }

    create ()
    {
        this.add.particles(400, 200, 'star', {
            speed: 100,
            lifespan: 3000,
            gravityY: 200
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


// ========== [game objects > particle emitter] emit at pointer ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/tweens/sky.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const emitter = this.add.particles(0, 0, 'match3', {
            frame: [ 'Match3_Icon_30', 'Match3_Icon_29' ],
            lifespan: 4000,
            speed: { min: 200, max: 350 },
            scale: { start: 0.4, end: 0 },
            rotate: { start: 0, end: 360 },
            gravityY: 200,
            emitting: false
        });

        this.input.on('pointerdown', pointer => {

            emitter.emitParticleAt(pointer.worldX, pointer.worldY, 4);

        });

        this.add.text(10, 10, 'Click to emit particles at pointer');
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


// ========== [game objects > particle emitter] emit zone loop ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/darkstone.png');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        let loops = 0;

        const text = this.add.text(400, 300, '0', { font: '64px Courier', fill: '#fff' }).setOrigin(0.5);

        const emitter = this.add.particles(400, 300, 'flares', {
            frame: 'red',
            blendMode: 'ADD',
            lifespan: 1000,
            frequency: 16,
            scale: { start: 0.8, end: 0.1 },
            stopAfter: 32
        });

        emitter.on('complete', () => {

            loops++;

            text.setText(loops);

            emitter.start();

        });

        emitter.addEmitZone({
            type: 'edge',
            source: new Phaser.Geom.Circle(0, 0, 160),
            quantity: 32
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


// ========== [game objects > particle emitter] emitter alpha ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/pics/checker.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const emitter = this.add.particles(400, 300, 'match3', {
            frame: 'Match3_Icon_12',
            angle: { min: 240, max: 300 },
            speed: { min: 200, max: 300 },
            lifespan: 3000,
            scale: { start: 1, end: 0.25 },
            gravityY: 200
        });

        this.tweens.add({
            targets: emitter,
            alpha: 0,
            yoyo: true,
            repeat: -1,
            duration: 1000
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


// ========== [game objects > particle emitter] emitter duration ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/darkstone.png');
        this.load.image('flare', 'assets/particles/white-flare.png');
        this.load.image('fox', 'assets/pics/card3.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const card = this.add.image(400, 300, 'fox').setInteractive();

        const emitZone1 = { type: 'edge', source: card.getBounds(), quantity: 42 };

        const emitter = this.add.particles(0, 0, 'flare', {
            speed: 24,
            lifespan: 1500,
            quantity: 10,
            scale: { start: 0.4, end: 0 },
            emitZone: emitZone1,
            duration: 500,
            emitting: false
        });

        card.on('pointerover', () => {

            emitter.start(2000);

        });

        this.add.text(10, 10, 'Mouse over the card');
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


// ========== [game objects > particle emitter] emitter events ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/darkstone.png');
        this.load.image('flare', 'assets/particles/white-flare.png');
        this.load.image('fox', 'assets/pics/card3.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const card = this.add.image(400, 300, 'fox').setInteractive();

        const emitter = this.add.particles(0, 0, 'flare', {
            speed: 24,
            lifespan: 1500,
            quantity: 10,
            scale: { start: 0.4, end: 0 },
            emitting: false,
            emitZone: { type: 'edge', source: card.getBounds(), quantity: 42 },
            duration: 500
        });

        this.add.text(10, 10, 'Mouse over the card');

        const list = this.add.text(10, 60);

        card.on('pointerover', () => {

            list.text = '';

            emitter.start(2000);

        });

        emitter.on('start', () => {
            list.text = list.text.concat('START\n');
        });

        emitter.on('stop', () => {
            list.text = list.text.concat('STOP\n');
        });

        emitter.on('complete', () => {
            list.text = list.text.concat('COMPLETE\n');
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


// ========== [game objects > particle emitter] emitter zone total ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/darkstone.png');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const shape1 = new Phaser.Geom.Circle(0, 0, 160);
        const shape2 = new Phaser.Geom.Ellipse(0, 0, 500, 150);
        const shape3 = new Phaser.Geom.Rectangle(-150, -150, 300, 300);
        const shape4 = new Phaser.Geom.Line(-150, -150, 150, 150);
        const shape5 = new Phaser.Geom.Triangle.BuildEquilateral(0, -140, 300);

        const emitter = this.add.particles(400, 300, 'flares', {
            frame: { frames: [ 'red', 'green', 'blue' ], cycle: true },
            blendMode: 'ADD',
            lifespan: 500,
            scale: { start: 0.5, end: 0.1 }
        });

        emitter.addEmitZone({ type: 'edge', source: shape1, quantity: 32, total: 64 });
        emitter.addEmitZone({ type: 'edge', source: shape2, quantity: 32, total: 64 });
        emitter.addEmitZone({ type: 'edge', source: shape3, quantity: 32, total: 64 });
        emitter.addEmitZone({ type: 'edge', source: shape4, quantity: 32, total: 64 });
        emitter.addEmitZone({ type: 'edge', source: shape5, quantity: 32, total: 64 });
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


// ========== [game objects > particle emitter] explode emitter ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const emitter = this.add.particles(400, 250, 'flares', {
            frame: [ 'red', 'yellow', 'green' ],
            lifespan: 4000,
            speed: { min: 150, max: 250 },
            scale: { start: 0.8, end: 0 },
            gravityY: 150,
            blendMode: 'ADD',
            emitting: false
        });

        this.input.on('pointerdown', pointer => {

            emitter.explode(16);

        });

        this.add.text(10, 10, 'Click to explode emit particles');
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


// ========== [game objects > particle emitter] fire effects ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const flame = this.add.particles(150, 550, 'flares',
        {
            frame: 'white',
            color: [ 0xfacc22, 0xf89800, 0xf83600, 0x9f0404 ],
            colorEase: 'quad.out',
            lifespan: 2400,
            angle: { min: -100, max: -80 },
            scale: { start: 0.70, end: 0, ease: 'sine.out' },
            speed: 100,
            advance: 2000,
            blendMode: 'ADD'
        });

        const wisp = this.add.particles(400, 550, 'flares',
        {
            frame: 'white',
            color: [ 0x96e0da, 0x937ef3 ],
            colorEase: 'quart.out',
            lifespan: 1500,
            angle: { min: -100, max: -80 },
            scale: { start: 1, end: 0, ease: 'sine.in' },
            speed: { min: 250, max: 350 },
            advance: 2000,
            blendMode: 'ADD'
        });

        const smokey = this.add.particles(650, 550, 'flares',
        {
            frame: 'white',
            color: [ 0x040d61, 0xfacc22, 0xf89800, 0xf83600, 0x9f0404, 0x4b4a4f, 0x353438, 0x040404 ],
            lifespan: 1500,
            angle: { min: -100, max: -80 },
            scale: 0.75,
            speed: { min: 200, max: 300 },
            advance: 2000,
            blendMode: 'ADD'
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


// ========== [game objects > particle emitter] get emitter bounds ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('bubbles', 'assets/particles/bubbles.png', 'assets/particles/bubbles.json');
    }

    create ()
    {
        this.emitter = this.add.particles(400, 400, 'bubbles', {
            frame: [ 'bluebubble', 'redbubble', 'greenbubble', 'silverbubble' ],
            scale: { min: 0.1, max: 0.5 },
            speed: { min: 20, max: 40 },
            alpha: { start: 1, end: 0 },
            lifespan: 2000,
            frequency: 50,
            gravityY: -90,
            particleBringToTop: false
        });

        this.g = this.add.graphics();

        this.bounds = this.emitter.getBounds(10, 6000);
    }

    update ()
    {
        this.g.clear();
        this.g.lineStyle(1, 0x00ff00);

        //  The current emitter bounds
        const vb = this.emitter.getBounds();

        this.g.strokeRectShape(vb);

        if (Phaser.Geom.Rectangle.ContainsRect(this.bounds, vb))
        {
            this.g.lineStyle(1, 0xffff00);
        }
        else
        {
            this.g.lineStyle(1, 0xff0000);
        }

        //  The pre-calculated emitter bounds
        this.g.strokeRectShape(this.bounds);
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


// ========== [game objects > particle emitter] get particle bounds ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('jellies', 'assets/atlas/jellies.png', 'assets/atlas/jellies.json');
    }

    create ()
    {
        this.emitter = this.add.particles(0, 0, 'jellies', {
            frame: [ 'WithShadow/Jelly5', 'WithShadow/Jelly2', 'WithShadow/Jelly4' ],
            scale: { start: 1, end: 0 },
            rotate: { start: 0, end: 360 },
            speed: { min: 200, max: 250 },
            lifespan: 2000,
            emitting: false
        });

        this.input.on('pointerdown', () =>
        {
            this.emitter.emitParticleAt(400, 300);
        });

        this.graphics = this.add.graphics();

        this.add.text(16, 16, 'Click to release a particle');
    }

    update ()
    {
        this.graphics.clear();

        this.graphics.lineStyle(1, 0x00ff00);

        this.emitter.forEachAlive(particle => {

            this.graphics.strokeRectShape(particle.getBounds());

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter] gravity processor ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/darkstone.png');
        this.load.image('spark', 'assets/particles/elec3.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const emitter = this.add.particles(0, 0, 'spark', {
            scale: 0.5,
            lifespan: 10000,
            gravityY: -50,
            frequency: 20,
            maxVelocityX: 200,
            maxVelocityY: 200,
            blendMode: 'ADD'
        });

        const shape1 = new Phaser.Geom.Rectangle(0, 600, 800, 128);

        emitter.addEmitZone({ type: 'random', source: shape1 });

        emitter.createGravityWell({
            x: 400,
            y: 150,
            power: 4.2,
            epsilon: 250,
            gravity: 100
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


// ========== [game objects > particle emitter] hold particle ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/gradient26.png');
        this.load.image('ball', 'assets/demoscene/green_ball.png');
        this.load.image('platform', 'assets/particles/platform.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.add.image(-100, 500, 'platform').setOrigin(0, 0);
        this.add.image(412, 500, 'platform').setOrigin(0, 0);

        this.add.particles(0, -32, 'ball', {
            x: { min: 0, max: 800 },
            gravityY: 200,
            lifespan: 2235,
            hold: 2000,
            sortProperty: 'lifeT',
            sortOrderAsc: true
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


// ========== [game objects > particle emitter] interpolation ease ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('red', 'assets/particles/red.png');
        this.load.image('green', 'assets/particles/green.png');
        this.load.image('blue', 'assets/particles/blue.png');
    }

    create ()
    {
        let i = 0;

        this.linear = this.add.particles(0, 100, 'red', {
            x: { values: [ 50, 500, 200, 800 ], interpolation: 'linear' },
            lifespan: 2500,
            gravityY: 120,
            speed: 16,
            scale: 0.65,
            blendMode: 'ADD'
        });

        this.bezier = this.add.particles(0, 100, 'green', {
            x: { values: [ 50, 500, 200, 800 ], interpolation: 'bezier' },
            lifespan: 2500,
            gravityY: 120,
            speed: 16,
            scale: 0.65,
            emitting: false,
            blendMode: 'ADD'
        });

        this.catmull = this.add.particles(0, 100, 'blue', {
            x: { values: [ 50, 500, 200, 800 ], interpolation: 'catmull' },
            lifespan: 2500,
            gravityY: 120,
            speed: 16,
            scale: 0.65,
            emitting: false,
            blendMode: 'ADD'
        });

        this.add.text(10, 10, 'Click to change interpolation type');

        const type = this.add.text(10, 40, 'x pos interpolation: linear');

        this.input.on('pointerdown', () => {

            i++;

            if (i === 1)
            {
                this.linear.emitting = false;
                this.bezier.emitting = true;
                type.setText('x pos interpolation: bezier');
            }
            else if (i === 2)
            {
                this.bezier.emitting = false;
                this.catmull.emitting = true;
                type.setText('x pos interpolation: catmull rom');
            }
            else if (i === 3)
            {
                this.catmull.emitting = false;
                this.linear.emitting = true;
                type.setText('x pos interpolation: linear');
                i = 0;
            }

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


// ========== [game objects > particle emitter] min max ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/sky2.png');
        this.load.image('rain', 'assets/sprites/rain.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.add.particles(0, 100, 'rain', {
            x: { min: 100, max: 640 },
            quantity: 2,
            lifespan: 2500,
            gravityY: 200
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


// ========== [game objects > particle emitter] move to dynamic ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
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

        this.add.particles(0, 0, 'ball', {
            x: { min: 300, max: 500 },
            y: -32,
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


// ========== [game objects > particle emitter] move to ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/gradient26.png');
        this.load.image('ball', 'assets/demoscene/green_ball.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.add.particles(0, 0, 'ball', {
            x: { min: 300, max: 500 },
            y: -32,
            advance: 2000,
            moveToX: 400,
            moveToY: 570,
            lifespan: 2000,
            sortProperty: 'lifeT',
            sortOrderAsc: true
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


// ========== [game objects > particle emitter] multiple death zones ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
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


// ========== [game objects > particle emitter] onEmit and onUpdate ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/tweens/sky.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        let pointerX = 400;
        let pointerY = 300;

        this.input.on('pointermove', pointer => {
            pointerX = pointer.worldX;
            pointerY = pointer.worldY;
        });

        this.add.particles(0, 0, 'match3', {
            frame: 'Match3_Icon_23',
            x: {
                onEmit: (particle, key, t, value) => {
                    return pointerX;
                },
                onUpdate: (particle, key, t, value) => {
                    return value;
                }
            },
            y: {
                onEmit: (particle, key, t, value) => {
                    return pointerY;
                },
                onUpdate: (particle, key, t, value) => {
                    //  add to the y value based on particles remaining life
                    //  this creates the effect of gravity, without using gravity
                    return value + (t * 10);
                }
            },
            scale: { start: 0.5, end: 0 },
            speed: 200,
            lifespan: 2000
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


// ========== [game objects > particle emitter] particle bounds ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const rect = new Phaser.Geom.Rectangle(100, 100, 600, 400);

        this.add.particles(400, 250, 'flares', {
            frame: [ 'red', 'yellow', 'green' ],
            lifespan: 4000,
            speed: { min: 150, max: 250 },
            scale: { start: 0.4, end: 0 },
            gravityY: 150,
            bounce: 0.8,
            bounds: rect,
            blendMode: 'ADD'
        });

        const graphics = this.add.graphics();

        graphics.lineStyle(1, 0x00ff00);
        graphics.strokeRectShape(rect);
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


// ========== [game objects > particle emitter] particle overlap ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('bubbles', 'assets/particles/bubbles.png', 'assets/particles/bubbles.json');
    }

    create ()
    {
        this.emitter = this.add.particles(100, 30, 'bubbles', {
            frame: [ 'bluebubble', 'redbubble', 'greenbubble', 'silverbubble' ],
            scale: { min: 0.25, max: 1 },
            rotate: { start: 0, end: 360 },
            speed: { min: 50, max: 100 },
            lifespan: 6000,
            frequency: 50,
            gravityY: 90
        });

        this.tweens.add({
            targets: this.emitter,
            particleX: 700,
            yoyo: true,
            repeat: -1,
            ease: 'sine.inout',
            duration: 1500
        });

        this.rect = new Phaser.Geom.Rectangle(400, 500, 64, 64);

        this.input.on('pointermove', pointer => {

            Phaser.Geom.Rectangle.CenterOn(this.rect, pointer.worldX, pointer.worldY);

        });

        this.graphics = this.add.graphics();
    }

    update ()
    {
        this.graphics.clear();
        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeRectShape(this.rect);

        const particles = this.emitter.overlap(this.rect);

        particles.forEach(particle => {
            particle.kill();
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter] particle physics body overlap ==========
class Bullet extends Phaser.Physics.Arcade.Sprite
{
    constructor (scene, x, y)
    {
        super(scene, x, y, 'bullet');
    }

    fire (x, y)
    {
        this.body.reset(x, y);

        this.setActive(true);
        this.setVisible(true);

        this.setVelocityY(-600);
    }

    kill ()
    {
        this.setActive(false);
        this.setVisible(false);
    }

    preUpdate (time, delta)
    {
        super.preUpdate(time, delta);

        if (this.y <= -32)
        {
            this.kill();
        }
    }
}

class Bullets extends Phaser.Physics.Arcade.Group
{
    constructor (scene)
    {
        super(scene.physics.world, scene);

        this.createMultiple({
            frameQuantity: 30,
            key: 'bullet',
            active: false,
            visible: false,
            classType: Bullet
        });
    }

    fireBullet (x, y)
    {
        let bullet = this.getFirstDead(false);

        if (bullet)
        {
            bullet.fire(x, y);
        }
    }
}

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.bullets;
        this.emitter;
        this.explode;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/space3.png');
        this.load.image('bullet', 'assets/sprites/bullets/bullet7.png');
        this.load.image('ship', 'assets/sprites/bsquadron1.png');
        this.load.atlas('bubbles', 'assets/particles/bubbles.png', 'assets/particles/bubbles.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.emitter = this.add.particles(0, 0, 'bubbles', {
            x: 100,
            y: 30,
            frame: [ 'bluebubble', 'redbubble', 'greenbubble', 'silverbubble' ],
            scale: { min: 0.25, max: 1 },
            rotate: { start: 0, end: 360 },
            speed: { min: 50, max: 100 },
            lifespan: 6000,
            frequency: 100,
            blendMode: 'ADD',
            gravityY: 110
        });

        this.explode = this.add.particles(0, 0, 'bubbles', {
            frame: 'elec1',
            angle: { start: 0, end: 360, steps: 32 },
            lifespan: 1500,
            speed: 400,
            quantity: 32,
            scale: { start: 0.5, end: 0 },
            emitting: false
        });

        this.tweens.add({
            targets: this.emitter,
            particleX: 700,
            yoyo: true,
            repeat: -1,
            ease: 'sine.inout',
            duration: 1500
        });

        this.bullets = new Bullets(this);

        const ship = this.add.image(400, 550, 'ship');

        this.input.on('pointermove', (pointer) => {

            ship.x = pointer.worldX;

        });

        this.input.on('pointerdown', (pointer) => {

            this.bullets.fireBullet(ship.x, ship.y);

        });

        this.add.text(16, 16, 'Click to shoot');
    }

    update ()
    {
        const bullets = this.bullets.getChildren();

        bullets.forEach(bullet => {

            if (bullet.active)
            {
                const particles = this.emitter.overlap(bullet.body);

                if (particles.length > 0)
                {
                    particles.forEach(particle => {

                        this.explode.emitParticleAt(particle.x, particle.y);

                        particle.kill();

                    });

                    bullet.kill();
                }
            }

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    parent: 'phaser-example',
    physics: {
        default: 'arcade',
        arcade: {
            debug: false,
            gravity: { y: 0 }
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter] random array ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/darkstone.png');
        this.load.image('platform', 'assets/particles/platform.png');
        this.load.image('pipe', 'assets/particles/pipe.png');
        this.load.image('slime', 'assets/particles/slime.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.add.image(-100, 0, 'platform').setOrigin(0, 0);
        this.add.image(412, 0, 'platform').setOrigin(0, 0);

        //  This emitter will randomly emit a particle from one of the x coordinates in the given array
        //  which just so happen to align perfectly with the pipe sprites we positioned below
        this.add.particles(0, 150, 'slime', {
            x: [ 62, 162, 262, 538, 638, 738 ],
            lifespan: 2500,
            gravityY: 200,
            frequency: 80,
            scale: { min: 0.6, max: 1.1 },
            blendMode: 'ADD'
        });

        this.add.image(30, 10, 'pipe').setOrigin(0, 0);
        this.add.image(130, 10, 'pipe').setOrigin(0, 0);
        this.add.image(230, 10, 'pipe').setOrigin(0, 0);

        this.add.image(506, 10, 'pipe').setOrigin(0, 0);
        this.add.image(606, 10, 'pipe').setOrigin(0, 0);
        this.add.image(706, 10, 'pipe').setOrigin(0, 0);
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


// ========== [game objects > particle emitter] random object ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/darkstone.png');
        this.load.image('platform', 'assets/particles/platform.png');
        this.load.image('slime', 'assets/particles/slime.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        //  Picks a random value between the first and second array elements
        this.add.particles(0, 0, 'slime', {
            x: { random: [ 80, 720 ] },
            lifespan: 2500,
            gravityY: 200,
            frequency: 80,
            scale: { min: 0.6, max: 1.1 },
            blendMode: 'ADD'
        });

        this.add.image(-100, 0, 'platform').setOrigin(0, 0);
        this.add.image(412, 0, 'platform').setOrigin(0, 0);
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


// ========== [game objects > particle emitter] random tint ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brush', 'assets/sprites/brush1.png');
    }

    create ()
    {
        const hsv = Phaser.Display.Color.HSVColorWheel();

        const tint = hsv.map(entry => entry.color);

        const emitter = this.add.particles(400, 100, 'brush', {
            speedX: 200,
            lifespan: 2000,
            tint
        });

        this.tweens.add({
            targets: emitter,
            particleY: 400,
            speedX: -200,
            duration: 1500,
            ease: 'sine.inout',
            yoyo: true,
            repeat: -1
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


// ========== [game objects > particle emitter] set emitter zone by instance ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/darkstone.png');
        this.load.image('flare', 'assets/particles/white-flare.png');
        this.load.image('fox', 'assets/pics/card3.png');
        this.load.image('lizard', 'assets/pics/card2.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const card1 = this.add.image(225, 300, 'fox').setInteractive();
        const card2 = this.add.image(575, 300, 'lizard').setInteractive();

        const zone1 = new Phaser.GameObjects.Particles.Zones.EdgeZone(card1.getBounds(), 42);
        const zone2 = new Phaser.GameObjects.Particles.Zones.EdgeZone(card2.getBounds(), 42);

        const emitter = this.add.particles(0, 0, 'flare', {
            speed: 24,
            lifespan: 1500,
            quantity: 5,
            scale: { start: 0.4, end: 0 },
            advance: 2000,
            emitZone: [ zone1, zone2 ]
        });

        card1.on('pointerover', () => {

            emitter.setEmitZone(zone1);
            emitter.fastForward(2000);

        });

        card2.on('pointerover', () => {

            emitter.setEmitZone(zone2);
            emitter.fastForward(2000);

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


// ========== [game objects > particle emitter] set emitter zone ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/darkstone.png');
        this.load.image('flare', 'assets/particles/white-flare.png');
        this.load.image('slug', 'assets/pics/card1.png');
        this.load.image('fox', 'assets/pics/card3.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const card1 = this.add.image(225, 300, 'slug').setInteractive();
        const card2 = this.add.image(575, 300, 'fox').setInteractive();

        const emitZone1 = { type: 'edge', source: card1.getBounds(), quantity: 42 };
        const emitZone2 = { type: 'edge', source: card2.getBounds(), quantity: 42 };

        const emitter = this.add.particles(0, 0, 'flare', {
            speed: 24,
            lifespan: 1500,
            quantity: 5,
            scale: { start: 0.4, end: 0 },
            advance: 2000,
            emitZone: [ emitZone1, emitZone2 ]
        });

        card1.on('pointerover', () => {

            emitter.setEmitZone(0);
            emitter.fastForward(2000);

        });

        card2.on('pointerover', () => {

            emitter.setEmitZone(1);
            emitter.fastForward(2000);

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


// ========== [game objects > particle emitter] sort order ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('blocks', 'assets/sprites/blocks.png', 'assets/sprites/blocks.json');
    }

    create ()
    {
        const emitter = this.add.particles(100, 300, 'blocks', {
            frame: 'redmonster',
            lifespan: 5000,
            angle: { min: -20, max: 20 },
            speed: 150,
            frequency: 200
        });

        emitter.sortProperty = 'x';
        emitter.sortOrderAsc = true;

        const text = this.add.text(10, 10, 'Click to change. sortOrderAsc: true');

        this.input.on('pointerdown', () => {

            if (emitter.sortOrderAsc)
            {
                emitter.sortOrderAsc = false;
            }
            else
            {
                emitter.sortOrderAsc = true;
            }

            text.setText(`Click to change. sortOrderAsc: ${emitter.sortOrderAsc}`);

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


// ========== [game objects > particle emitter] start end ease ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('track', 'assets/particles/racetrack-bend.png');
        this.load.image('car', 'assets/sprites/car-red.png');
    }

    create ()
    {
        this.add.image(450, 300, 'track').setScale(0.8);

        this.add.particles(0, 0, 'car', {
            x: { start: 200, end: 850, ease: 'sine.in' },
            y: { start: 600, end: 100, ease: 'sine.out' },
            rotate: { start: 0, end: 90, ease: 'quad.in' },
            lifespan: 2200,
            frequency: 550
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#0c5e03',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter] start end random ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/normal-maps/stones.png');
        this.load.image('gem', 'assets/normal-maps/gem2.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.add.particles(0, 570, 'gem', {
            x: { start: 0, end: 750, random: true },
            scale: 0.5,
            lifespan: 2500,
            gravityY: -200,
            quantity: 2,
            sortProperty: 'y',
            sortOrderAsc: false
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


// ========== [game objects > particle emitter] start end ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/tweens/sky.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.add.particles(0, 0, 'match3', {
            frame: 'Match3_Icon_04',
            scale: { start: 0.3, end: 0 },
            x: { min: 100, max: 700 },
            y: { start: 100, end: 500, ease: 'bounce.out' },
            lifespan: 2000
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


// ========== [game objects > particle emitter] stepped emitter with yoyo ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/tweens/sky.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.add.particles(0, 100, 'match3', {
            x: { start: 100, end: 640, steps: 16, yoyo: true },
            frame: 'Match3_Icon_19',
            lifespan: 3000,
            gravityY: 200,
            scale: 0.15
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


// ========== [game objects > particle emitter] stepped emitter ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/tweens/sky.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.add.particles(0, 100, 'match3', {
            x: { start: 100, end: 640, steps: 16 },
            frame: 'Match3_Icon_17',
            lifespan: 3000,
            gravityY: 200,
            scale: 0.15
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


// ========== [game objects > particle emitter] stop after ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/tweens/sky.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const emitter = this.add.particles(0, 0, 'match3', {
            frame: 'Match3_Icon_28',
            x: { start: 700, end: -64, ease: 'sine.in' },
            y: { start: 600, end: -64 },
            lifespan: 1500,
            frequency: 150,
            emitting: false,
            stopAfter: 6, //  This emitter will release 6 particles and then stop
            scale: 0.5
        });

        this.add.text(400, 32, 'Click to release 6 particles', { font: '22px Arial', fill: '#ffffff' }).setOrigin(0.5);

        this.input.on('pointerdown', () => {

            emitter.start();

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


// ========== [game objects > particle emitter] tween alpha ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/tweens/sky.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const emitter = this.add.particles(400, 100, 'match3', {
            frame: 'Match3_Icon_25',
            speedX: { min: -300, max: 300 },
            speedY: { min: -300, max: 300 },
            lifespan: 2000,
            alpha: 1,
            scale: 0.5
        });

        this.tweens.add({
            targets: emitter,
            alpha: 0,
            y: 500,
            duration: 1500,
            ease: 'sine.inout',
            yoyo: true,
            repeat: -1,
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


// ========== [game objects > particle emitter] tween speed x ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/tweens/sky.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const emitter = this.add.particles(400, 100, 'match3', {
            frame: 'Match3_Icon_01',
            speedX: 200,
            lifespan: 2000,
            alpha: { start: 1, end: 0 },
            gravityY: 200,
            scale: 0.5
        });

        this.tweens.add({
            targets: emitter,
            speedX: -200,
            duration: 1500,
            ease: 'sine.inout',
            yoyo: true,
            repeat: -1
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


// ========== [game objects > particle emitter] tween speed y ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/tweens/sky.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const emitter = this.add.particles(100, 300, 'match3', {
            frame: 'Match3_Icon_01',
            speedY: 200,
            lifespan: 2000,
            alpha: { start: 1, end: 0 },
            gravityX: 400,
            scale: 0.5
        });

        this.tweens.add({
            targets: emitter,
            speedY: -100,
            duration: 500,
            ease: 'sine.inout',
            yoyo: true,
            repeat: -1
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


// ========== [game objects > particle emitter] tween speed ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/tweens/sky.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const emitter = this.add.particles(400, 300, 'match3', {
            frame: 'Match3_Icon_32',
            speed: 20,
            lifespan: 2000,
            scale: 0.3
        });

        this.tweens.add({
            targets: emitter,
            speed: 200,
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
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter] tween xy ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/tweens/sky.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const emitter = this.add.particles(100, 200, 'match3', {
            frame: 'Match3_Icon_30',
            speed: 120,
            lifespan: 2000,
            scale: 0.3,
            alpha: { start: 1, end: 0 }
        });

        this.tweens.add({
            targets: emitter,
            x: 700,
            duration: 2500,
            ease: 'sine.inout',
            yoyo: true,
            repeat: -1
        });

        this.tweens.add({
            targets: emitter,
            y: 400,
            duration: 1000,
            ease: 'sine.inout',
            yoyo: true,
            repeat: -1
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


// ========== [game objects > particle emitter] view bounds ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('bubbles', 'assets/particles/bubbles.png', 'assets/particles/bubbles.json');
    }

    create ()
    {
        this.emitters = [];

        this.graphics = this.add.graphics();

        //  Our camera just for the help text
        const textCam = this.cameras.add(0, 0, 800, 600);

        let f = 1;
        const frames = [ 'bluebubble', 'redbubble', 'greenbubble', 'silverbubble' ];

        const emitter = this.createEmitter(400, 300, frames[0]);

        this.emitters.push(emitter);

        for (let i = 0; i < 64; i++)
        {
            const x = Phaser.Math.Between(-1900, 1900);
            const y = Phaser.Math.Between(-1900, 1900);

            const emitter = this.createEmitter(x, y, frames[f]);

            this.emitters.push(emitter);

            f++;

            if (f === frames.length)
            {
                f = 0;
            }
        }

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
            maxSpeed: 1.0
        };

        this.controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);

        const help = this.add.text(10, 10, 'Cursors to move camera. Q and E to zoom.').setScrollFactor(0);

        this.info = this.add.text(10, 40, '').setScrollFactor(0);

        this.cameras.main.ignore([ help, this.info ]);

        textCam.ignore([ this.graphics, ...this.emitters ]);
    }

    createEmitter (x, y, frame)
    {
        const emitter = this.add.particles(x, y, 'bubbles', {
            frame,
            scale: { min: 0.1, max: 0.5 },
            speed: { min: 20, max: 40 },
            alpha: { start: 1, end: 0 },
            lifespan: 2000,
            frequency: 50,
            gravityY: -90,
            particleBringToTop: false
        });

        emitter.viewBounds = emitter.getBounds(10, 6000);

        return emitter;
    }

    update (time, delta)
    {
        this.controls.update(delta);

        this.graphics.clear();
        this.graphics.fillStyle(0x2d2d6d);
        this.graphics.fillRect(-2000, -2000, 4000, 4000);

        this.graphics.lineStyle(1, 0x00ff00);

        var visible = 0;
        var offscreen = 0;
        var cam = this.cameras.main;
        var camBounds = cam.worldView;

        this.emitters.forEach(emitter => {

            this.graphics.strokeRectShape(emitter.viewBounds);

            if (Phaser.Geom.Intersects.RectangleToRectangle(emitter.viewBounds, camBounds))
            {
                visible++;
            }
            else
            {
                offscreen++;
            }

        });

        this.info.setText([
            `Particle Emitters: Rendering: ${visible} - Culled: ${offscreen}`,
            '',
            `Camera x: ${cam.scrollX} y: ${cam.scrollY}`
        ]);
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



// ========== [game objects > particle emitter > _wip] acceleration ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: { frames: [ 'red', 'blue', 'green', 'yellow' ], cycle: true },
            x: 64,
            y: { start: 500, end: 100, steps: 16 },
            lifespan: 4000,
            accelerationX: 200,
            scale: 0.4,
            frequency: 100
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] angled emitter ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: 'blue',
            x: 200,
            y: 300,
            lifespan: 2000,
            speed: { min: 400, max: 600 },
            angle: 330,
            gravityY: 300,
            scale: { start: 0.4, end: 0 },
            quantity: 2,
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.CANVAS,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] animated particles ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('gems', 'assets/tests/columns/gems.png', 'assets/tests/columns/gems.json');
    }

    create ()
    {
        this.anims.create({ key: 'diamond', frames: this.anims.generateFrameNames('gems', { prefix: 'diamond_', end: 15, zeroPad: 4 }), repeat: -1 });
        this.anims.create({ key: 'prism', frames: this.anims.generateFrameNames('gems', { prefix: 'prism_', end: 6, zeroPad: 4 }), repeat: -1 });
        this.anims.create({ key: 'ruby', frames: this.anims.generateFrameNames('gems', { prefix: 'ruby_', end: 6, zeroPad: 4 }), repeat: -1 });
        this.anims.create({ key: 'square', frames: this.anims.generateFrameNames('gems', { prefix: 'square_', end: 14, zeroPad: 4 }), repeat: -1 });

        const particles = this.add.particles('gems');

        const emitter = particles.createEmitter({
            anim: [ 'diamond', 'prism', 'square', 'ruby' ],
            x: 100,
            y: 100,
            speed: 100,
            lifespan: 6000,
            scale: { start: 0.3, end: 1 },
            gravityY: 80
        });

        this.tweens.add({
            targets: emitter,
            x: 700,
            yoyo: true,
            repeat: -1,
            duration: 2000,
            ease: 'sine.inout'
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


// ========== [game objects > particle emitter > _wip] animation ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('gems', 'assets/tests/columns/gems.png', 'assets/tests/columns/gems.json');
    }

    create ()
    {
        this.anims.create({ key: 'diamond', frames: this.anims.generateFrameNames('gems', { prefix: 'diamond_', end: 15, zeroPad: 4 }), repeat: -1 });
        this.anims.create({ key: 'prism', frames: this.anims.generateFrameNames('gems', { prefix: 'prism_', end: 6, zeroPad: 4 }), repeat: -1 });
        this.anims.create({ key: 'ruby', frames: this.anims.generateFrameNames('gems', { prefix: 'ruby_', end: 6, zeroPad: 4 }), repeat: -1 });
        this.anims.create({ key: 'square', frames: this.anims.generateFrameNames('gems', { prefix: 'square_', end: 14, zeroPad: 4 }), repeat: -1 });

        const particles = this.add.particles('gems');

        const emitter = particles.createEmitter({
            anim: { anims: [ 'prism', 'square' ], cycle: true },
            x: 64,
            y: { start: 500, end: 100, steps: 8 },
            lifespan: 4000,
            accelerationX: 200,
            frequency: 100
        });

        console.log(particles);
        console.log(emitter);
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


// ========== [game objects > particle emitter > _wip] camera test ==========
class Example extends Phaser.Scene
{
    shakeCamera;
    flashCamera;
    fadeCamera;
    spark1 = null;
    spark0 = null;
    whiteSmoke = null;
    fire = null;
    darkSmoke = null;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('dark-smoke', 'assets/particles/smoke-puff.png');
        this.load.image('white-smoke', 'assets/particles/smoke0.png');
        this.load.image('fire', 'assets/particles/muzzleflash3.png');
        this.load.image('spark0', 'assets/particles/blue.png');
        this.load.image('spark1', 'assets/particles/red.png');
    }

    create ()
    {
        this.cameras.main.setViewport(5, 5, 390, 290);
        this.fadeCamera = this.cameras.add(405, 5, 390, 290);
        this.flashCamera = this.cameras.add(5, 305, 390, 290);
        this.shakeCamera = this.cameras.add(405, 305, 390, 290);

        this.fadeCamera.fade(1000);

        this.spark0 = this.add.particles('spark0').createEmitter({
            x: 400,
            y: 300,
            speed: { min: -500, max: 500 },
            angle: { min: -120, max: -60},
            scale: { min: 0.05, max: 0},
            alpha: { min: 1, max: 0},
            gravityY: 500,
            lifespan: 1
        });
        this.spark0.reserve(1000);

        this.spark1 = this.add.particles('spark1').createEmitter({
            x: 400,
            y: 300,
            speed: { min: -100, max: 100 },
            angle: { min: -120, max: -60},
            scale: { start: 0, end: 0.4},
            alpha: { start: 1, end: 0},
            blendMode: 'SCREEN',
            gravityY: 500,
            lifespan: 1000
        });
        this.spark1.reserve(1000);

        this.fire = this.add.particles('fire').createEmitter({
            x: 400,
            y: 300,
            speed: { min: 100, max: 200 },
            angle: { min: -85, max: -95},
            scale: { start: 0, end: 1},
            alpha: { start: 1, end: 0},
            blendMode: 'SCREEN',
            lifespan: 1000
        });
        this.fire.reserve(1000);

        this.whiteSmoke = this.add.particles('white-smoke').createEmitter({
            x: 400,
            y: 300,
            speed: { min: 20, max: 100 },
            angle: { min: 0, max: 360},
            scale: { start: 1, end: 0},
            alpha: { start: 0, end: 0.5},
            lifespan: 2000

            // active: false
        });
        this.whiteSmoke.reserve(1000);

        this.darkSmoke = this.add.particles('dark-smoke').createEmitter({
            x: 400,
            y: 300,
            speed: { min: 20, max: 100 },
            angle: { min: 0, max: 360},
            scale: { start: 1, end: 0},
            alpha: { start: 0, end: 0.1},
            blendMode: 'SCREEN',
            lifespan: 2000

            // active: false
        });
        this.darkSmoke.reserve(1000);

        this.fire.onParticleDeath(particle =>
        {
            this.darkSmoke.setPosition(particle.x, particle.y);
            this.whiteSmoke.setPosition(particle.x, particle.y);
            this.darkSmoke.emitParticle();
            this.whiteSmoke.emitParticle();
        });

        this.input.on('pointermove', pointer =>
        {
            this.darkSmoke.setPosition(pointer.x, pointer.y);
            this.fire.setPosition(pointer.x, pointer.y);
        });
    }

    update ()
    {
        this.spark0.x = this.fire.x;
        this.spark0.y = this.fire.y;
        this.spark1.x = this.fire.x;
        this.spark1.y = this.fire.y;

        this.flashCamera.flash(1000);
        this.shakeCamera.shake(1000);

        if (this.fadeCamera._fadeAlpha >= 1.0)
        {
            this.fadeCamera._fadeAlpha = 0.0;
            this.fadeCamera.fade(1000);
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


// ========== [game objects > particle emitter > _wip] change emitter order ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('veg', 'assets/sprites/fruitnveg64wh37.png', { frameWidth: 64, frameHeight: 64 });
    }

    create ()
    {
        const particles = this.add.particles('veg');

        //  The emitters created first are placed at the bottom of the display list, just like sprites and other game objects

        const cherries = particles.createEmitter({
            frame: 0,
            x: 400,
            y: 300,
            speed: 100,
            frequency: 150,
            lifespan: 2000
        });

        const orange = particles.createEmitter({
            frame: 1,
            x: 400,
            y: 300,
            speed: 100,
            frequency: 150,
            lifespan: 2000
        });

        const turnip = particles.createEmitter({
            frame: 2,
            x: 400,
            y: 300,
            speed: 100,
            frequency: 150,
            lifespan: 2000
        });

        this.input.once('pointerdown', pointer =>
        {

            //  Move the cherries to the top of the display list
            particles.emitters.bringToTop(cherries);

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] christmas tree ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const tree = new Phaser.Geom.Triangle.BuildEquilateral(0, -250, 400);
        const trunk = new Phaser.Geom.Rectangle(0, 0, 80, 140);
        const baubles = new Phaser.Geom.Line(0, 0, 170, 60);
        const baubles2 = new Phaser.Geom.Line(0, 0, 310, 70);

        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: 'green',
            x: 400, y: 300,
            speed: 0,
            lifespan: 2000,
            delay: 500,
            quantity: 48,
            frequency: 2000,
            scale: { start: 0.4, end: 0.1 },
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: tree, quantity: 48 }
        });

        particles.createEmitter({
            frame: 'blue',
            x: 360, y: 420,
            speed: 0,
            lifespan: 500,
            delay: 500,
            frequency: 0,
            quantity: 1,
            scale: 0.2,
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: trunk, quantity: 48 }
        });

        particles.createEmitter({
            frame: 'red',
            x: 400, y: 300,
            lifespan: 500,
            quantity: 1,
            frequency: 200,
            scale: 0.6,
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: tree, quantity: 12 }
        });

        particles.createEmitter({
            frame: { frames: [ 'red', 'yellow', 'blue' ], cycle: true },
            x: 340, y: 200,
            lifespan: 200,
            quantity: 1,
            frequency: 50,
            scale: 0.4,
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: baubles, quantity: 10 }
        });

        particles.createEmitter({
            frame: { frames: [ 'red', 'yellow', 'blue' ], cycle: true },
            x: 280, y: 300,
            lifespan: 200,
            quantity: 1,
            frequency: 50,
            scale: 0.4,
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: baubles2, quantity: 16 }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] collide emitter bounds sides ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        const emitter = particles.createEmitter({
            frame: [ 'red', 'green' ],
            x: 400,
            y: 400,
            lifespan: 4000,
            angle: { min: 225, max: 315 },
            speed: { min: 300, max: 500 },
            scale: { start: 0.6, end: 0 },
            gravityY: 300,
            bounce: 0.9,
            bounds: { x: 250, y: 0, w: 350, h: 0 },
            collideTop: false,
            collideBottom: false,
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] create emitter from config 2 ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('spark', 'assets/particles/blue.png');
    }

    create ()
    {
        const particles = this.add.particles('spark');

        const emitter = particles.createEmitter({
            x: 600,
            y: 100,
            angle: { min: 140, max: 180 },
            speed: 400,
            gravityY: 200,
            lifespan: { min: 1000, max: 2000 },
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] create emitter from config 3 ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('spark', 'assets/particles/blue.png');
    }

    create ()
    {
        const particles = this.add.particles('spark');

        const emitter = particles.createEmitter({
            x: 400,
            y: 300,
            angle: { min: 180, max: 360 },
            speed: 400,
            gravityY: 350,
            lifespan: 4000,
            quantity: 6,
            scale: { start: 0.1, end: 1 },
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] create emitter from config 4 ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('megaset', 'assets/atlas/megaset-0.png', 'assets/atlas/megaset-0.json');
    }

    create ()
    {
        this.add.particles('megaset', [
            {
                frame: 'red_ball',
                x: 400,
                y: 590,
                angle: { min: 180, max: 360 },
                speed: 200,
                gravityY: -350,
                lifespan: 3000,
                quantity: 4,
                scale: { min: 0.1, max: 1 }
            },
            {
                frame: 'yellow_ball',
                x: 400,
                y: 590,
                angle: { min: 180, max: 360 },
                speed: 300,
                gravityY: -350,
                lifespan: 3000,
                quantity: 4,
                scale: { min: 0.1, max: 1 }
            },
            {
                frame: 'blue_ball',
                x: 400,
                y: 590,
                angle: { min: 180, max: 360 },
                speed: 400,
                gravityY: -350,
                lifespan: 3000,
                quantity: 4,
                scale: { min: 0.1, max: 1 }
            }
        ]);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] create emitter from config 5 ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('megaset', 'assets/atlas/megaset-0.png', 'assets/atlas/megaset-0.json');
        this.load.image('mask2', 'assets/particles/glass.png');
    }

    create ()
    {
        const a = this.add.particles('mask2', null, {
            x: 200,
            y: 590,
            angle: { min: 180, max: 360 },
            speed: 200,
            gravityY: -350,
            quantity: 1,
            scale: { min: 0.1, max: 1 }
        });

        const m = this.make.particles({
            key: 'mask2',
            add: true,
            emitters: [
                {
                    x: 600,
                    y: 590,
                    angle: { min: 180, max: 360 },
                    speed: 200,
                    gravityY: -350,
                    scale: { min: 0.1, max: 1 }
                }
            ]
        });
    }
}

const config = {
    type: Phaser.CANVAS,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] create emitter from config ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        //  Create an emitter by passing in a config object directly to the Particle Manager

        const emitter = particles.createEmitter({
            frame: [ 'red', 'blue', 'green', 'yellow' ],
            x: 400,
            y: 300,
            speed: 200,
            lifespan: 3000,
            blendMode: 'ADD'
        });

        //  You can also call 'fromJSON' with the same config object:

        /*
        var emitter = particles.createEmitter();

        emitter.fromJSON({
            frame: [ 'red', 'blue', 'green', 'yellow' ],
            x: 400,
            y: 300,
            speed: 200,
            lifespan: 3000,
            blendMode: 'ADD'
        });
        */

        //  Both the above are the same as doing the following:
        //  (except using a config object is faster and more efficient)

        /*
        var emitter = particles.createEmitter();

        emitter.setFrame([ 'red', 'blue', 'green', 'yellow' ]);
        emitter.setPosition(400, 300);
        emitter.setSpeed(200);
        emitter.setLifespan(3000);
        emitter.setBlendMode('ADD');
        */
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] create emitter from JSON ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
        this.load.json('emitter', 'assets/particles/emitter.json'); // see './particle editor.js'
    }

    create ()
    {
        const particles = this.add.particles('flares');

        particles.createEmitter(this.cache.json.get('emitter'));

    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] create emitter ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('spark', 'assets/particles/blue.png');
    }

    create ()
    {
        //  First create a particle manager
        //  A single manager can be responsible for multiple emitters
        //  The manager also controls which particle texture is used by _all_ emitter
        const particles = this.add.particles('spark');

        const emitter = particles.createEmitter();

        emitter.setPosition(400, 300);
        emitter.setSpeed(200);
        emitter.setBlendMode(Phaser.BlendModes.ADD);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] custom particles ==========
class AnimatedParticle extends Phaser.GameObjects.Particles.Particle
{
    constructor (emitter)
    {
        super(emitter);

        this.t = 0;
        this.i = 0;
    }

    update (delta, step, processors)
    {
        var result = super.update(delta, step, processors);

        this.t += delta;

        if (this.t >= anim.msPerFrame)
        {
            this.i++;

            if (this.i > 17)
            {
                this.i = 0;
            }

            this.frame = anim.frames[this.i].frame;

            this.t -= anim.msPerFrame;
        }

        return result;
    }
}

let config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

let anim;

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.spritesheet('mummy', 'assets/animations/mummy37x45.png', { frameWidth: 37, frameHeight: 45 });
}

function create ()
{
    let config = {
        key: 'walk',
        frames: this.anims.generateFrameNumbers('mummy'),
        frameRate: 18,
        repeat: -1
    };

    anim = this.anims.create(config);

    let particles = this.add.particles('mummy');

    let emitter = particles.createEmitter({
        x: 100,
        y: 100,
        frame: 0,
        quantity: 1,
        frequency: 200,
        angle: { min: 0, max: 30 },
        speed: 200,
        gravityY: 100,
        lifespan: { min: 1000, max: 2000 },
        particleClass: AnimatedParticle
    });
}


// ========== [game objects > particle emitter > _wip] death zone custom ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const rect1 = new Phaser.Geom.Rectangle(100, 50, 100, 100);
        const rect2 = new Phaser.Geom.Rectangle(200, 350, 400, 200);
        const rect3 = new Phaser.Geom.Rectangle(550, 150, 200, 100);

        const rectangles = {
            contains: function (x, y)
            {
                return Phaser.Geom.Rectangle.Contains(rect1, x, y) ||
                       Phaser.Geom.Rectangle.Contains(rect2, x, y) ||
                       Phaser.Geom.Rectangle.Contains(rect3, x, y);
            }
        };

        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: [ 'red', 'green', 'blue' ],
            x: 400,
            y: 100,
            speed: 300,
            gravityY: 400,
            lifespan: 4000,
            scale: 0.4,
            blendMode: 'ADD',
            deathZone: { type: 'onEnter', source: rectangles }
        });

        const graphics = this.add.graphics();

        graphics.lineStyle(1, 0x00ff00, 1);

        graphics.strokeRectShape(rect1);
        graphics.strokeRectShape(rect2);
        graphics.strokeRectShape(rect3);

    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] death zone follow mouse ==========
class Example extends Phaser.Scene
{
    zone;
    graphics;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const emitZone = new Phaser.Geom.Rectangle(0, 0, 800, 600);

        //  Any particles that enter this shape will be killed instantly
        this.deathZone = new Phaser.Geom.Circle(0, 0, 48);

        const particles = this.add.particles('flares');

        const emitter = particles.createEmitter({
            frame: [ 'red', 'green', 'blue' ],
            speed: { min: -20, max: 20 },
            lifespan: 10000,
            quantity: 2,
            scale: { min: 0.1, max: 0.4 },
            alpha: { start: 1, end: 0 },
            blendMode: 'ADD',
            emitZone: { source: emitZone },
            deathZone: { type: 'onEnter', source: this.deathZone }
        });

        const zone = emitter.deathZones[0].source;

        this.graphics = this.add.graphics();

        this.input.on('pointermove', pointer =>
        {
            zone.x = pointer.worldX;
            zone.y = pointer.worldY;
        });

        this.zone = zone;
    }

    update ()
    {
        this.graphics.clear();

        this.graphics.lineStyle(1, 0x00ff00, 1);

        this.graphics.strokeCircleShape(this.zone);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] death zone from arcade body ==========
class Example extends Phaser.Scene
{
    block;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
        this.load.image('block', 'assets/sprites/block.png');
    }

    create ()
    {
        const source = {
            contains: (x, y) => this.block.body.hitTest(x, y)
        };

        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: [ 'red', 'green', 'blue' ],
            x: 400,
            y: 100,
            speed: 300,
            gravityY: 400,
            lifespan: 4000,
            scale: 0.4,
            blendMode: 'ADD',
            deathZone: { type: 'onEnter', source: source }
        });

        this.block = this.physics.add.image(400, 100, 'block');

        this.block.setGravity(0, 200);
        this.block.setVelocity(100, 200);
        this.block.setBounce(1, 1);
        this.block.setCollideWorldBounds(true);

    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    physics: { default: 'arcade' },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] death zone on enter ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        //  Any particles that enter this shape will be killed instantly
        const rect = new Phaser.Geom.Rectangle(200, 350, 400, 200);

        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: [ 'red', 'green', 'blue' ],
            x: 400,
            y: 100,
            speed: 300,
            gravityY: 400,
            lifespan: 4000,
            scale: 0.4,
            blendMode: 'ADD',
            deathZone: { type: 'onEnter', source: rect }
        });

        const graphics = this.add.graphics();

        graphics.lineStyle(1, 0x00ff00, 1);

        graphics.strokeRectShape(rect);

    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] death zone on leave ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        //  Any particles that leave this shape will be killed instantly
        const circle = new Phaser.Geom.Circle(400, 300, 200);

        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: [ 'red', 'green', 'blue' ],
            x: 400,
            y: 300,
            speed: 300,
            lifespan: 4000,
            scale: 0.4,
            blendMode: 'ADD',
            deathZone: { type: 'onLeave', source: circle }
        });

        const graphics = this.add.graphics();

        graphics.lineStyle(1, 0x00ff00, 1);

        graphics.strokeCircleShape(circle);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] digital rain ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('font', 'assets/fonts/retro/knighthawks-font-filled.png', { frameWidth: 32, frameHeight: 25 });
    }

    create ()
    {
        const codeRain = {
            width: 50,
            height: 40,
            cellWidth: 16,
            cellHeight: 16,
            getPoints: function (quantity)
            {
                const cols = (new Array(codeRain.width)).fill(0);
                const lastCol = cols.length - 1;
                const Between = Phaser.Math.Between;
                const RND = Phaser.Math.RND;
                const points = [];

                for (let i = 0; i < quantity; i++)
                {
                    const col = Between(0, lastCol);
                    let row = (cols[col] += 1);

                    if (RND.frac() < 0.01)
                    {
                        row *= RND.frac();
                    }

                    row %= codeRain.height;
                    row |= 0;

                    points[i] = new Phaser.Math.Vector2(16 * col, 16 * row);
                }

                return points;
            }
        };

        this.add.particles('font').createEmitter({
            alpha: { start: 1, end: 0.25, ease: 'Expo.easeOut' },
            angle: 0,
            blendMode: 'ADD',
            emitZone: { source: codeRain, type: 'edge', quantity: 2000 },
            frame: Phaser.Utils.Array.NumberArray(8, 58),
            frequency: 100,
            lifespan: 6000,
            quantity: 25,
            scale: -0.5,
            tint: 0x0066ff00
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] double acceleration ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: { frames: [ 'red', 'blue', 'green', 'yellow' ], cycle: true },
            x: 400,
            y: { start: 0, end: 632, steps: 32 },
            lifespan: 2000,
            accelerationX: 300,
            scale: 0.5,
            blendMode: 'ADD'
        });

        particles.createEmitter({
            frame: { frames: [ 'red', 'blue', 'green', 'yellow' ], cycle: true },
            x: 400,
            y: { start: 600, end: -32, steps: 32 },
            lifespan: 2000,
            accelerationX: -300,
            scale: 0.5,
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] dynamic emitter config property ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('arrow', 'assets/sprites/arrow.png');
    }

    create ()
    {
        const particles = this.add.particles('arrow');

        let customAngle = 0;

        this.input.on('pointerup', () =>
        {

            customAngle += 90;

        });

        const emitter = particles.createEmitter({
            x: 400,
            y: 300,
            speed: 180,
            lifespan: 3000,
            rotate: { onEmit: function () { return customAngle; } }
        });

        const text = this.add.text(10, 10, 'Click to change particle angle', { font: '16px Courier', fill: '#ffffff' });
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


// ========== [game objects > particle emitter > _wip] edge zone custom ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        let k = 3;

        const rose = {
            getPoints: function (quantity, stepRate)
            {
                if (!stepRate)
                {
                    stepRate = Phaser.Math.PI2 / quantity;
                }

                const input = Phaser.Utils.Array.NumberArrayStep(0, Phaser.Math.PI2, stepRate);

                const output = new Array(input.length);

                for (let i = 0; i < input.length; i++)
                {
                    const angle = input[i];

                    output[i] = new Phaser.Math.Vector2().setToPolar(angle, 200 * Math.cos(k * angle));
                }

                return output;
            }
        };

        const emitter = particles.createEmitter({
            frame: { frames: [ 'green', 'blue' ], cycle: true },
            x: 400,
            y: 300,
            scale: { start: 0.5, end: 0 },
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: rose, quantity: 360 }
        });

        this.input.on('pointerup', () =>
        {
            k++;

            emitter.emitZone.updateSource();
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] edge zone from curve ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const curve = new Phaser.Curves.Spline([ 50, 300, 164, 246, 274, 342, 412, 257, 522, 341, 664, 264 ]);

        const particles = this.add.particles('flares');

        //  Here is a RandomZone by way of comparison
        particles.createEmitter({
            y: -200,
            frame: { frames: [ 'red', 'green', 'blue' ], cycle: true },
            scale: { start: 0.5, end: 0 },
            blendMode: 'ADD',
            emitZone: { type: 'random', source: curve, quantity: 48 }
        });

        //  An EdgeZone without using yoyo
        particles.createEmitter({
            frame: { frames: [ 'red', 'green', 'blue' ], cycle: true },
            scale: { start: 0.5, end: 0 },
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: curve, quantity: 48, yoyo: false }
        });

        //  An EdgeZone with yoyo
        particles.createEmitter({
            y: 200,
            frame: { frames: [ 'red', 'green', 'blue' ], cycle: true },
            scale: { start: 0.5, end: 0 },
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: curve, quantity: 48, yoyo: true }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] edge zone speed ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const shape1 = new Phaser.Geom.Circle(0, 0, 100);
        const shape2 = new Phaser.Geom.Ellipse(0, 0, 500, 150);
        const shape3 = new Phaser.Geom.Rectangle(-150, -150, 300, 300);
        const shape4 = new Phaser.Geom.Line(-150, -150, 150, 150);
        const shape5 = new Phaser.Geom.Triangle(0, -200, 200, 200, -200, 200);

        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: [ 'red', 'yellow', 'green', 'blue' ],
            x: 400, y: 300,
            speed: 90,
            lifespan: 3000,
            quantity: 48,
            frequency: 2000,
            delay: 1000,
            scale: { start: 0.4, end: 0 },
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: shape5, quantity: 48 }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] edge zone ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const shape1 = new Phaser.Geom.Circle(0, 0, 160);
        const shape2 = new Phaser.Geom.Ellipse(0, 0, 500, 150);
        const shape3 = new Phaser.Geom.Rectangle(-150, -150, 300, 300);
        const shape4 = new Phaser.Geom.Line(-150, -150, 150, 150);
        const shape5 = new Phaser.Geom.Triangle.BuildEquilateral(0, -140, 300);
        const shapes = [ shape1, shape2, shape3, shape4, shape5 ];

        let i = 0;

        const particles = this.add.particles('flares');

        const emitter = particles.createEmitter({
            frame: { frames: [ 'red', 'green', 'blue' ], cycle: true },
            x: 400,
            y: 300,
            scale: { start: 0.5, end: 0 },
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: shape1, quantity: 48, yoyo: false }
        });

        this.input.on('pointerdown', pointer =>
        {

            i++;

            if (i === shapes.length)
            {
                i = 0;
            }

            emitter.setEmitZone({ type: 'edge', source: shapes[i], quantity: 48, yoyo: false });

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] electric 2 ==========
class Example extends Phaser.Scene
{
    emitters = [];
    max = 16;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('spark0', 'assets/particles/blue.png');
        this.load.image('spark1', 'assets/particles/yellow.png');
        this.load.spritesheet('dragcircle', 'assets/sprites/dragcircle.png', { frameWidth: 16 });
    }

    create ()
    {
        const tempVec = new Phaser.Math.Vector2();

        const startPoint = new Phaser.Math.Vector2(50, 260);
        const controlPoint1 = new Phaser.Math.Vector2(610, 25);
        const controlPoint2 = new Phaser.Math.Vector2(320, 370);
        const endPoint = new Phaser.Math.Vector2(735, 550);

        const curve = new Phaser.Curves.CubicBezier(startPoint, controlPoint1, controlPoint2, endPoint);

        const spark0 = this.add.particles('spark0');
        const spark1 = this.add.particles('spark1');

        for (let c = 0; c <= this.max; c++)
        {
            const t = curve.getUtoTmapping(c / this.max);
            const p = curve.getPoint(t);
            const tangent = curve.getTangent(t);

            tempVec.copy(tangent).normalizeRightHand().scale(32).add(p);

            // tempVec.copy(tangent).scale(-32).add(p);

            const angle = Phaser.Math.RadToDeg(Phaser.Math.Angle.BetweenPoints(p, tempVec));

            const particles = (c % 2 === 0) ? spark0 : spark1;

            this.emitters.push(particles.createEmitter({
                x: p.x,
                y: p.y,
                angle: angle,
                speed: { min: 100, max: -500 },
                gravityY: 400,
                scale: { start: 0.2, end: 0.0 },
                lifespan: 1000,
                blendMode: 'ADD'
            }));
        }

        const point0 = this.add.image(startPoint.x, startPoint.y, 'dragcircle', 1).setInteractive();
        const point1 = this.add.image(endPoint.x, endPoint.y, 'dragcircle', 1).setInteractive();
        const point2 = this.add.image(controlPoint1.x, controlPoint1.y, 'dragcircle', 2).setInteractive();
        const point3 = this.add.image(controlPoint2.x, controlPoint2.y, 'dragcircle', 2).setInteractive();

        point0.setData('vector', startPoint);
        point1.setData('vector', endPoint);
        point2.setData('vector', controlPoint1);
        point3.setData('vector', controlPoint2);

        point0.setData('isControl', false);
        point1.setData('isControl', false);
        point2.setData('isControl', true);
        point3.setData('isControl', true);

        this.input.setDraggable([ point0, point1, point2, point3 ]);

        this.input.on('dragstart', (pointer, gameObject) =>
        {

            gameObject.setFrame(1);

        });

        this.input.on('drag', (pointer, gameObject, dragX, dragY) =>
        {

            gameObject.x = dragX;
            gameObject.y = dragY;

            gameObject.getData('vector').set(dragX, dragY);

            for (let c = 0; c <= this.max; c++)
            {
                const t = curve.getUtoTmapping(c / this.max);
                const p = curve.getPoint(t);
                const tangent = curve.getTangent(t);

                this.emitters[c].setPosition(p.x, p.y);

                // tempVec.copy(tangent).scale(-32).add(p);
                tempVec.copy(tangent).normalizeRightHand().scale(32).add(p);

                const angle = Phaser.Math.RadToDeg(Phaser.Math.Angle.BetweenPoints(p, tempVec));

                this.emitters[c].setAngle(angle);
            }

        });

        this.input.on('dragEnd', (pointer, gameObject) =>
        {

            if (gameObject.getData('isControl'))
            {
                gameObject.setFrame(2);
            }
            else
            {
                gameObject.setFrame(1);
            }

        });
    }

    update ()
    {
        this.emitters.forEach(emitter =>
        {
            emitter.emitParticle();
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#080808',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] electric ==========
class Example extends Phaser.Scene
{
    emitters = [];
    max = 16;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('spark0', 'assets/particles/blue.png');
        this.load.image('spark1', 'assets/particles/yellow.png');
        this.load.spritesheet('dragcircle', 'assets/sprites/dragcircle.png', { frameWidth: 16 });
    }

    create ()
    {
        const tempVec = new Phaser.Math.Vector2();

        const startPoint = new Phaser.Math.Vector2(50, 260);
        const controlPoint1 = new Phaser.Math.Vector2(610, 25);
        const controlPoint2 = new Phaser.Math.Vector2(320, 370);
        const endPoint = new Phaser.Math.Vector2(735, 550);

        const curve = new Phaser.Curves.CubicBezier(startPoint, controlPoint1, controlPoint2, endPoint);

        const spark0 = this.add.particles('spark0');
        const spark1 = this.add.particles('spark1');

        for (let c = 0; c <= this.max; c++)
        {
            const t = curve.getUtoTmapping(c / this.max);
            const p = curve.getPoint(t);
            const tangent = curve.getTangent(t);

            // tempVec.copy(tangent).normalizeRightHand().scale(-32).add(p);
            tempVec.copy(tangent).scale(-32).add(p);

            const angle = Phaser.Math.RadToDeg(Phaser.Math.Angle.BetweenPoints(p, tempVec));

            const particles = (c % 2 === 0) ? spark0 : spark1;

            this.emitters.push(particles.createEmitter({
                x: p.x,
                y: p.y,
                angle: angle,
                speed: { min: 100, max: -500 },
                gravityY: 200,
                scale: { start: 0.2, end: 0.0 },
                lifespan: 1000,
                blendMode: 'ADD'
            }));
        }

        const point0 = this.add.image(startPoint.x, startPoint.y, 'dragcircle', 1).setInteractive();
        const point1 = this.add.image(endPoint.x, endPoint.y, 'dragcircle', 1).setInteractive();
        const point2 = this.add.image(controlPoint1.x, controlPoint1.y, 'dragcircle', 2).setInteractive();
        const point3 = this.add.image(controlPoint2.x, controlPoint2.y, 'dragcircle', 2).setInteractive();

        point0.setData('vector', startPoint);
        point1.setData('vector', endPoint);
        point2.setData('vector', controlPoint1);
        point3.setData('vector', controlPoint2);

        point0.setData('isControl', false);
        point1.setData('isControl', false);
        point2.setData('isControl', true);
        point3.setData('isControl', true);

        this.input.setDraggable([ point0, point1, point2, point3 ]);

        this.input.on('dragstart', (pointer, gameObject) =>
        {

            gameObject.setFrame(1);

        });

        this.input.on('drag', (pointer, gameObject, dragX, dragY) =>
        {

            gameObject.x = dragX;
            gameObject.y = dragY;

            gameObject.getData('vector').set(dragX, dragY);

            for (let c = 0; c <= this.max; c++)
            {
                const t = curve.getUtoTmapping(c / this.max);
                const p = curve.getPoint(t);
                const tangent = curve.getTangent(t);

                this.emitters[c].setPosition(p.x, p.y);

                tempVec.copy(tangent).scale(-32).add(p);

                // tempVec.copy(tangent).normalizeRightHand().scale(-32).add(p);

                const angle = Phaser.Math.RadToDeg(Phaser.Math.Angle.BetweenPoints(p, tempVec));

                this.emitters[c].setAngle(angle, angle);
            }

        });

        this.input.on('dragend', (pointer, gameObject) =>
        {

            if (gameObject.getData('isControl'))
            {
                gameObject.setFrame(2);
            }
            else
            {
                gameObject.setFrame(1);
            }

        });
    }

    update ()
    {
        this.emitters.forEach(emitter =>
        {
            emitter.emitParticle();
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


// ========== [game objects > particle emitter > _wip] emit from manager ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('explosion', 'assets/particles/explosion.png', 'assets/particles/explosion.json');
    }

    create ()
    {
        const particles = this.add.particles('explosion');

        //  Setting { min: x, max: y } will pick a random value between min and max
        //  Setting { start: x, end: y } will ease between start and end

        particles.createEmitter({
            frame: [ 'smoke-puff', 'cloud', 'smoke-puff' ],
            angle: { min: 240, max: 300 },
            speed: { min: 200, max: 300 },
            quantity: 6,
            lifespan: 2000,
            alpha: { start: 1, end: 0 },
            scale: { start: 1.5, end: 0.5 },
            on: false
        });

        particles.createEmitter({
            frame: 'red',
            angle: { start: 0, end: 360, steps: 32 },
            lifespan: 1000,
            speed: 400,
            quantity: 32,
            scale: { start: 0.3, end: 0 },
            on: false
        });

        particles.createEmitter({
            frame: 'stone',
            angle: { min: 240, max: 300 },
            speed: { min: 400, max: 600 },
            quantity: { min: 2, max: 10 },
            lifespan: 4000,
            alpha: { start: 1, end: 0 },
            scale: { min: 0.05, max: 0.4 },
            rotate: { start: 0, end: 360, ease: 'Back.easeOut' },
            gravityY: 800,
            on: false
        });

        particles.createEmitter({
            frame: 'muzzleflash2',
            lifespan: 200,
            scale: { start: 2, end: 0 },
            rotate: { start: 0, end: 180 },
            on: false
        });

        this.input.on('pointerdown', pointer =>
        {

            particles.emitParticleAt(pointer.x, pointer.y);

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] emit from shape ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('spark', 'assets/particles/blue.png');
    }

    create ()
    {
        const emitter = this.add.particles('spark').createEmitter({
            x: 400,
            y: 300,
            blendMode: 'SCREEN',
            scale: { start: 0.2, end: 0 },
            speed: { min: -100, max: 100 },
            quantity: 50
        });

        const emitZones = [];

        emitZones.push({
            source: new Phaser.Geom.Circle(0, 0, 100),
            type: 'edge',
            quantity: 50
        });
        emitZones.push({
            source: new Phaser.Geom.Ellipse(0, 0, 400, 100),
            type: 'edge',
            quantity: 50
        });
        emitZones.push({
            source: new Phaser.Geom.Rectangle(-150, -150, 300, 300),
            type: 'edge',
            quantity: 50
        });
        emitZones.push({
            source: new Phaser.Geom.Line(-150, -150, 150, 150),
            type: 'edge',
            quantity: 50
        });
        emitZones.push({
            source: new Phaser.Geom.Triangle(0, -200, 200, 200, -200, 200),
            type: 'edge',
            quantity: 50
        });

        let emitZoneIndex = 0;

        this.input.on('pointermove', pointer =>
        {
            emitter.setPosition(pointer.x, pointer.y);
        });

        this.input.on('pointerdown', pointer =>
        {
            emitZoneIndex = (emitZoneIndex + 1) % emitZones.length;
            emitter.setEmitZone(emitZones[emitZoneIndex]);
            emitter.explode();
        });

        emitter.setEmitZone(emitZones[emitZoneIndex]);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] emit from sprites ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('explosion', 'assets/particles/explosion.png', 'assets/particles/explosion.json');
    }

    create ()
    {
        const particles = this.add.particles('explosion');

        //  Setting { min: x, max: y } will pick a random value between min and max
        //  Setting { start: x, end: y } will ease between start and end

        particles.createEmitter({
            frame: [ 'smoke-puff', 'cloud', 'smoke-puff' ],
            angle: { min: 240, max: 300 },
            speed: { min: 200, max: 300 },
            quantity: 6,
            lifespan: 2000,
            alpha: { start: 1, end: 0 },
            scale: { start: 1.5, end: 0.5 },
            on: false
        });

        particles.createEmitter({
            frame: 'red',
            angle: { start: 0, end: 360, steps: 32 },
            lifespan: 1000,
            speed: 400,
            quantity: 32,
            scale: { start: 0.3, end: 0 },
            on: false
        });

        particles.createEmitter({
            frame: 'stone',
            angle: { min: 240, max: 300 },
            speed: { min: 400, max: 600 },
            quantity: { min: 2, max: 10 },
            lifespan: 4000,
            alpha: { start: 1, end: 0 },
            scale: { min: 0.05, max: 0.4 },
            rotate: { start: 0, end: 360, ease: 'Back.easeOut' },
            gravityY: 800,
            on: false
        });

        particles.createEmitter({
            frame: 'muzzleflash2',
            lifespan: 200,
            scale: { start: 2, end: 0 },
            rotate: { start: 0, end: 180 },
            on: false
        });

        this.input.on('pointerdown', pointer =>
        {

            particles.emitParticleAt(pointer.x, pointer.y);

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] emit from texture ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
        this.load.image('logo', 'assets/sprites/phaser2.png');
        this.load.image('space', 'assets/skies/space.jpg');
    }

    create ()
    {
        const textures = this.textures;

        this.add.image(400, 300, 'space');

        const logo = this.add.image(400, 300, 'logo');

        const origin = logo.getTopLeft();

        const logoSource = {
            getRandomPoint: function (vec)
            {
                let x;
                let y;
                let pixel;
                do
                {
                    x = Phaser.Math.Between(0, logo.width - 1);
                    y = Phaser.Math.Between(0, logo.height - 1);
                    pixel = textures.getPixel(x, y, 'logo');
                } while (pixel.alpha < 255);

                return vec.setTo(x + origin.x, y + origin.y);
            }
        };

        const particles = this.add.particles('flares');

        particles.createEmitter({
            x: 0,
            y: 0,
            lifespan: 1000,
            gravityY: 10,
            scale: { start: 0, end: 0.25, ease: 'Quad.easeOut' },
            alpha: { start: 1, end: 0, ease: 'Quad.easeIn' },
            blendMode: 'ADD',
            emitZone: { type: 'random', source: logoSource }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] emitter bounds ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        const rect = new Phaser.Geom.Rectangle(100, 100, 600, 400);

        particles.createEmitter({
            frame: [ 'red', 'yellow', 'green' ],
            x: 400, y: 300,
            lifespan: 4000,
            speed: { min: 100, max: 250 },
            scale: { start: 0.4, end: 0 },
            gravityY: 150,
            bounce: 0.8,
            bounds: rect,
            blendMode: 'ADD'
        });

        particles.createEmitter({
            frame: 'blue',
            lifespan: 1000,
            scale: { start: 0.4, end: 0 },
            emitZone: { type: 'edge', source: rect, quantity: 60 }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] emitter follow sprite ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('megaset', 'assets/atlas/megaset-0.png', 'assets/atlas/megaset-0.json');
    }

    create ()
    {
        const particles = this.add.particles('megaset');

        const sprite = this.physics.add.image(300, 300, 'megaset', 'gem').setVelocity(300, 200).setBounce(1).setCollideWorldBounds(true);

        const sprite2 = this.physics.add.image(200, 200, 'megaset', 'ilkke').setVelocity(-300, -200).setBounce(1).setCollideWorldBounds(true);

        particles.createEmitter({
            frame: 'yellow_ball',
            speed: 100,
            gravity: { x: 0, y: 200 },
            scale: { start: 0.1, end: 1 },
            follow: sprite
        });

        //  You can also follow a sprite like this (rather than setting it in the config)

        const emitter = particles.createEmitter({
            frame: 'red_ball',
            speed: 100,
            gravity: { x: 0, y: 200 },
            scale: { start: 0.1, end: 1 }
        });

        emitter.startFollow(sprite2);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 150 }
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip > emitter2] test 1 ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('blocks', 'assets/sprites/blocks.png', 'assets/sprites/blocks.json');
    }

    create ()
    {
        const emitter = this.add.particles(100, 300, 'blocks', {
            frame: 'redmonster',
            lifespan: 5000,
            angle: { min: -30, max: 30 },
            speed: 150,
            frequency: 200
        });

        const text = this.add.text(10, 10, 'Click to change. bringToTop: true');

        this.input.on('pointerdown', () => {

            if (emitter.particleBringToTop)
            {
                emitter.particleBringToTop = false;
            }
            else
            {
                emitter.particleBringToTop = true;
            }

            text.setText(`Click to change. bringToTop: ${emitter.particleBringToTop}`);

        });

        window.emma = emitter;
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


// ========== [game objects > particle emitter > _wip > emitter2] test anims ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('gems', 'assets/tests/columns/gems.png', 'assets/tests/columns/gems.json');
    }

    create ()
    {
        this.anims.create({ key: 'diamond', frames: this.anims.generateFrameNames('gems', { prefix: 'diamond_', end: 15, zeroPad: 4 }), repeat: -1 });
        this.anims.create({ key: 'prism', frames: this.anims.generateFrameNames('gems', { prefix: 'prism_', end: 6, zeroPad: 4 }), repeat: -1 });
        this.anims.create({ key: 'ruby', frames: this.anims.generateFrameNames('gems', { prefix: 'ruby_', end: 6, zeroPad: 4 }), repeat: -1 });
        this.anims.create({ key: 'square', frames: this.anims.generateFrameNames('gems', { prefix: 'square_', end: 14, zeroPad: 4 }), repeat: -1 });

        const emitter = this.add.particles(400, 100, 'gems', {
            // anim: [ 'diamond', 'prism', 'square', 'ruby' ],
            // anim: 'diamond',
            // anim: { anims: [ 'diamond', 'prism', 'ruby' ], cycle: true, quantity: 100 },
            anim: { anims: { key: 'ruby', randomFrame: true } },
            speed: 100,
            lifespan: 6000,
            gravityY: 120
        });

        console.log(emitter);
        console.log(emitter.anims);

        // this.tweens.add({
        //     targets: emitter,
        //     x: 600,
        //     yoyo: true,
        //     repeat: -1,
        //     duration: 2000,
        //     ease: 'sine.inout'
        // });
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


// ========== [game objects > particle emitter > _wip > emitter2] test color ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const hsv = Phaser.Display.Color.HSVColorWheel();

        const color = hsv.map(entry => entry.color);

        const emitter = this.add.particles(100, 300, 'flares',
        {
            frame: 'white',
            color,
            lifespan: 4000,
            angle: { min: -20, max: 20 },
            speed: 200,
            frequency: 150,
            quantity: 2,
            blendMode: 'ADD'
        });

        window.emma = emitter;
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


// ========== [game objects > particle emitter > _wip > emitter2] test fire color ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const flame = this.add.particles(150, 550, 'flares',
        {
            frame: 'white',
            color: [ 0xfacc22, 0xf89800, 0xf83600, 0x9f0404 ],
            colorEase: 'quad.out',
            lifespan: 2400,
            angle: { min: -100, max: -80 },
            scale: { start: 0.70, end: 0, ease: 'sine.out' },
            speed: 100,
            advance: 2000,
            blendMode: 'ADD'
        });

        const wisp = this.add.particles(400, 550, 'flares',
        {
            frame: 'white',
            color: [ 0x96e0da, 0x937ef3 ],
            colorEase: 'quart.out',
            lifespan: 1500,
            angle: { min: -100, max: -80 },
            scale: { start: 1, end: 0, ease: 'sine.in' },
            speed: { min: 250, max: 350 },
            advance: 2000,
            blendMode: 'ADD'
        });

        const smokey = this.add.particles(650, 550, 'flares',
        {
            frame: 'white',
            color: [ 0x040d61, 0xfacc22, 0xf89800, 0xf83600, 0x9f0404, 0x4b4a4f, 0x353438, 0x040404 ],
            lifespan: 1500,
            angle: { min: -100, max: -80 },
            scale: 0.75,
            speed: { min: 200, max: 300 },
            advance: 2000,
            blendMode: 'ADD'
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


// ========== [game objects > particle emitter > _wip > emitter2] test frames ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('bubbles', 'assets/particles/bubbles.png', 'assets/particles/bubbles.json');
    }

    create ()
    {
        const emitter = this.add.particles(100, 100, 'bubbles', {
            frame: [ 'bluebubble', 'redbubble', 'greenbubble', 'silverbubble' ],
            lifespan: 5000,
            angle: { min: -30, max: 30 },
            speed: 150,
            frequency: 200
        });

        // this.add.particles2('bubbles', {
        //     frame: 'bluebubble',
        //     x: 300,
        //     y: 100,
        //     lifespan: 5000,
        //     angle: { min: -30, max: 30 },
        //     speed: 150,
        //     frequency: 200
        // });

        this.add.particles(300, 400, 'bubbles', {
            frame: { frames: [ 'bluebubble', 'redbubble' ], cycle: true, quantity: 4 },
            lifespan: 5000,
            angle: { min: -30, max: 30 },
            speed: 150,
            frequency: 200
        });

        window.emma = emitter;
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


// ========== [game objects > particle emitter > _wip > emitter2] test processor ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('crate', 'assets/sprites/chunk.png');
    }

    create ()
    {
        const emitter = this.add.particles(0, 64, 'crate', {
            x: { min: 100, max: 700 },
            gravity: 20,
            lifespan: 3000,
            quantity: 8
        });

        const well = emitter.createGravityWell({
            x: 400,
            y: 300,
            power: 2,
            epsilon: 200,
            gravity: 100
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


// ========== [game objects > particle emitter > _wip > emitter2] test set config ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('blocks', 'assets/sprites/blocks.png', 'assets/sprites/blocks.json');
    }

    create ()
    {
        const emitter = this.add.particles(100, 300, 'blocks');

        this.input.once('pointerdown', () => {

            emitter.setConfig({
                frame: 'redmonster',
                lifespan: 5000,
                angle: { min: -30, max: 30 },
                speed: 150,
                frequency: 200
            });

        });

        window.emma = emitter;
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


// ========== [game objects > particle emitter > _wip > emitter2] test set texture ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('blocks', 'assets/sprites/blocks.png', 'assets/sprites/blocks.json');
    }

    create ()
    {
        const emitter = this.add.particles(100, 300);

        emitter.setConfig({
            texture: 'blocks',
            frame: 'redmonster',
            lifespan: 5000,
            angle: { min: -30, max: 30 },
            speed: 150,
            frequency: 200
        });

        const text = this.add.text(10, 10, 'Click to change. bringToTop: true');

        this.input.on('pointerdown', () => {

            if (emitter.particleBringToTop)
            {
                emitter.particleBringToTop = false;
            }
            else
            {
                emitter.particleBringToTop = true;
            }

            text.setText(`Click to change. bringToTop: ${emitter.particleBringToTop}`);

        });

        window.emma = emitter;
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


// ========== [game objects > particle emitter > _wip] explode test ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('spark0', 'assets/particles/blue.png');
        this.load.image('spark1', 'assets/particles/red.png');
    }

    create ()
    {
        const emitter0 = this.add.particles('spark0').createEmitter({
            x: 400,
            y: 300,
            speed: { min: -800, max: 800 },
            angle: { min: 0, max: 360 },
            scale: { start: 0.5, end: 0 },
            blendMode: 'SCREEN',

            // active: false,
            lifespan: 600,
            gravityY: 800
        });

        const emitter1 = this.add.particles('spark1').createEmitter({
            x: 400,
            y: 300,
            speed: { min: -800, max: 800 },
            angle: { min: 0, max: 360 },
            scale: { start: 0.3, end: 0 },
            blendMode: 'SCREEN',

            // active: false,
            lifespan: 300,
            gravityY: 800
        });

        this.input.on('pointerdown', pointer =>
        {
            emitter0.setPosition(pointer.x, pointer.y);
            emitter1.setPosition(pointer.x, pointer.y);
            emitter0.explode();
            emitter1.explode();
        });

    }

    update ()
    {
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



// ========== [game objects > particle emitter > _wip] fire max 10 particles ==========
class Example extends Phaser.Scene
{
    particles;
    fpsText;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('fire', 'assets/particles/muzzleflash3.png');
    }

    create ()
    {
        this.fpsText = this.add.text(10, 10, 'FPS: -- \n-- Particles', {
            font: 'bold 26px Arial',
            fill: '#ffffff'
        });

        this.particles = this.add.particles('fire');

        this.particles.createEmitter({
            alpha: { start: 1, end: 0 },
            scale: { start: 0.5, end: 2.5 },

            // tint: { start: 0xff945e, end: 0xff945e },
            speed: 20,
            accelerationY: -300,
            angle: { min: -85, max: -95 },
            rotate: { min: -180, max: 180 },
            lifespan: { min: 1000, max: 1100 },
            blendMode: 'ADD',
            frequency: 110,
            maxParticles: 10,
            x: 400,
            y: 300
        });
    }

    update (time, delta)
    {
        this.fpsText.setText(`FPS: ${(1000 / delta).toFixed(3)}\n${this.particles.emitters.first.alive.length} Particles`);
    }
}

/**
 * @author    Pavle Goloskokovic <pgoloskokovic@gmail.com> (http://prunegames.com)
 */

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] fireballs ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: 'yellow',
            radial: false,
            x: 100,
            y: { start: 0, end: 560, steps: 256 },
            lifespan: 2000,
            speedX: { min: 200, max: 400 },
            quantity: 4,
            gravityY: -50,
            scale: { start: 0.6, end: 0, ease: 'Power3' },
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] fireworks ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('spark0', 'assets/particles/blue.png');
        this.load.image('spark1', 'assets/particles/red.png');
        this.load.image('logo', 'assets/sprites/phaser2.png');
    }

    create ()
    {
        const p0 = new Phaser.Math.Vector2(200, 500);
        const p1 = new Phaser.Math.Vector2(200, 200);
        const p2 = new Phaser.Math.Vector2(600, 200);
        const p3 = new Phaser.Math.Vector2(600, 500);

        const curve = new Phaser.Curves.CubicBezier(p0, p1, p2, p3);

        const max = 28;
        const points = [];
        const tangents = [];

        for (let c = 0; c <= max; c++)
        {
            const t = curve.getUtoTmapping(c / max);

            points.push(curve.getPoint(t));
            tangents.push(curve.getTangent(t));
        }

        const tempVec = new Phaser.Math.Vector2();

        const spark0 = this.add.particles('spark0');
        const spark1 = this.add.particles('spark1');

        for (let i = 0; i < points.length; i++)
        {
            const p = points[i];

            tempVec.copy(tangents[i]).normalizeRightHand().scale(-32).add(p);

            const angle = Phaser.Math.RadToDeg(Phaser.Math.Angle.BetweenPoints(p, tempVec));

            const particles = (i % 2 === 0) ? spark0 : spark1;

            particles.createEmitter({
                x: tempVec.x,
                y: tempVec.y,
                angle: angle,
                speed: { min: -100, max: 500 },
                gravityY: 200,
                scale: { start: 0.4, end: 0.1 },
                lifespan: 800,
                blendMode: 'SCREEN'
            });
        }

        this.add.image(400, 400, 'logo');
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


// ========== [game objects > particle emitter > _wip] follow sprite ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('sky', 'assets/skies/space3.png');
        this.load.image('logo', 'assets/sprites/phaser3-logo.png');
        this.load.image('red', 'assets/particles/red.png');
    }

    create ()
    {
        this.add.image(400, 300, 'sky');

        const particles = this.add.particles('red');

        const emitter = particles.createEmitter({
            speed: 100,
            scale: { start: 1, end: 0 },
            blendMode: 'ADD'
        });

        const logo = this.physics.add.image(400, 100, 'logo');

        logo.setVelocity(100, 200);
        logo.setBounce(1, 1);
        logo.setCollideWorldBounds(true);

        emitter.startFollow(logo);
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
            gravity: { y: 200 }
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] frame cycle ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('diamonds', 'assets/sprites/diamonds32x24x5.png', { frameWidth: 32, frameHeight: 24 });
    }

    create ()
    {
        const shape1 = new Phaser.Geom.Circle(0, 0, 200);

        const particles = this.add.particles('diamonds');

        particles.createEmitter({
            frame: { frames: [ 0, 1, 2, 3, 4 ], cycle: true, quantity: 32 },

            // _frame: { frames: [ 0, 1, 2, 3, 4 ], cycle: true },
            // _frame: { frames: [ 0, 1 ], cycle: true },
            _frame: { frames: [ 0, 1 ], cycle: true },
            x: 400,
            y: 300,
            frequency: 32,
            lifespan: 400,
            alpha: { start: 1, end: 0 },
            zone: { type: 'edge', source: shape1, quantity: 32 }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] gravity well ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        const well = particles.createGravityWell({
            x: 400,
            y: 300,
            power: 3,
            epsilon: 100,
            gravity: 100
        });

        const emitter = particles.createEmitter({
            frame: [ 'red', 'green' ],
            x: 600,
            y: 400,
            lifespan: 4000,
            speed: 200,
            scale: { start: 0.7, end: 0 },
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] manager transform ==========
class Example extends Phaser.Scene
{
    particles;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        // this.cameras.main.setAlpha(0.4);

        this.particles = this.add.particles('flares');

        this.particles.createEmitter({
            frame: 'blue',
            x: -100,
            y: 0,
            lifespan: 2000,
            speed: { min: 400, max: 600 },
            angle: 330,
            gravityY: 300,
            scale: { start: 0.4, end: 0 },
            quantity: 2,
            blendMode: 'ADD'
        });

        this.particles.createEmitter({
            frame: 'red',
            x: 100,
            y: 0,
            lifespan: 2000,
            speed: { min: 400, max: 600 },
            angle: 330,
            gravityY: 300,
            scale: { start: 0.4, end: 0 },
            quantity: 2,
            blendMode: 'ADD'
        });

        this.particles.setPosition(400, 300);
    }

    update ()
    {
        this.particles.rotation -= 0.01;
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] mouse trail ==========
class Example extends Phaser.Scene
{
    t = 0;
    move = false;
    spark1 = null;
    spark0 = null;
    whiteSmoke = null;
    fire = null;
    darkSmoke = null;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('dark-smoke', 'assets/particles/smoke-puff.png');
        this.load.image('white-smoke', 'assets/particles/smoke0.png');
        this.load.image('fire', 'assets/particles/muzzleflash3.png');
        this.load.image('spark0', 'assets/particles/blue.png');
        this.load.image('spark1', 'assets/particles/red.png');
    }

    create ()
    {

        this.spark0 = this.add.particles('spark0').createEmitter({
            x: 400,
            y: 300,
            speed: { min: -500, max: 500 },
            angle: { min: -120, max: -60 },
            scale: { min: 0.05, max: 0 },
            alpha: { min: 1, max: 0 },
            gravityY: 500,
            lifespan: 1
        });
        this.spark0.reserve(1000);

        this.spark1 = this.add.particles('spark1').createEmitter({
            x: 400,
            y: 300,
            speed: { min: -100, max: 100 },
            angle: { min: -120, max: -60 },
            scale: { start: 0, end: 0.4 },
            alpha: { start: 1, end: 0, ease: 'Expo.easeIn' },
            blendMode: 'SCREEN',
            gravityY: 500,
            lifespan: 1000
        });
        this.spark1.reserve(1000);

        this.fire = this.add.particles('fire').createEmitter({
            x: 400,
            y: 300,
            speed: { min: 100, max: 200 },
            angle: { min: -85, max: -95 },
            scale: { start: 0, end: 1, ease: 'Back.easeOut' },
            alpha: { start: 1, end: 0, ease: 'Quart.easeOut' },
            blendMode: 'SCREEN',
            lifespan: 1000
        });
        this.fire.reserve(1000);

        this.whiteSmoke = this.add.particles('white-smoke').createEmitter({
            x: 400,
            y: 300,
            speed: { min: 20, max: 100 },
            angle: { min: 0, max: 360},
            scale: { start: 1, end: 0},
            alpha: { start: 0, end: 0.5},
            lifespan: 2000

            // active: false
        });
        this.whiteSmoke.reserve(1000);

        this.darkSmoke = this.add.particles('dark-smoke').createEmitter({
            x: 400,
            y: 300,
            speed: { min: 20, max: 100 },
            angle: { min: 0, max: 360},
            scale: { start: 1, end: 0},
            alpha: { start: 0, end: 0.1},
            blendMode: 'ADD',
            lifespan: 2000

            // active: false
        });
        this.darkSmoke.reserve(1000);

        this.fire.onParticleDeath(particle =>
        {
            this.darkSmoke.setPosition(particle.x, particle.y);
            this.whiteSmoke.setPosition(particle.x, particle.y);
            this.darkSmoke.emitParticle();
            this.whiteSmoke.emitParticle();
        });

        this.input.on('pointermove', pointer =>
        {
            this.darkSmoke.setPosition(pointer.x, pointer.y);
            this.fire.setPosition(pointer.x, pointer.y);
        });

    }

    update ()
    {

        this.spark0.x = this.fire.x;
        this.spark0.y = this.fire.y;
        this.spark1.x = this.fire.x;
        this.spark1.y = this.fire.y;
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] move to center ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        const circle = new Phaser.Geom.Circle(400, 300, 530);

        const emitter = particles.createEmitter({
            frame: { frames: [ 'red', 'green', 'blue' ], cycle: true, quantity: 32 * 4 },
            x: 0,
            y: 0,
            moveToX: 400,
            moveToY: 300,
            lifespan: 1000,
            quantity: 4,
            scale: { start: 0.8, end: 0.2 },
            delay: 1000,
            blendMode: 'ADD',
            emitZone: { source: circle, type: 'edge', quantity: 32 }
        });

        console.log(emitter);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] move to ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        const rect = new Phaser.Geom.Rectangle(0, 0, 1600, 100);

        const emitter = particles.createEmitter({
            frame: { frames: [ 'red', 'green', 'blue' ], cycle: true, quantity: 2 },
            x: -400,
            y: -100,
            moveToX: 400,
            moveToY: 600,
            lifespan: 1000,
            scale: 0.5,
            quantity: 4,
            _frequency: 20,
            blendMode: 'ADD',
            emitZone: { source: rect }
        });

        console.log(emitter);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] multiple emitters ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        const emitter1 = particles.createEmitter({
            frame: 'blue',
            x: 400,
            y: 300,
            speed: 200,
            blendMode: 'ADD',
            lifespan: 1000
        });

        const emitter2 = particles.createEmitter({
            frame: 'red',
            x: 400,
            y: 300,
            speed: 200,
            scale: 0.5,
            blendMode: 'ADD',
            lifespan: 2000
        });

        const emitter3 = particles.createEmitter({
            frame: 'yellow',
            x: 400,
            y: 300,
            speed: 200,
            scale: { min: 0, max: 1 },
            blendMode: 'ADD',
            lifespan: 2500
        });

    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] parallax ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('megaset', 'assets/atlas/megaset-0.png', 'assets/atlas/megaset-0.json');
    }

    create ()
    {
        const offscreen = new Phaser.Geom.Rectangle(-400, 0, 400, 600);
        const screen = new Phaser.Geom.Rectangle(-400, 0, 1200, 600);

        this.add.particles('megaset', [
            {
                frame: 'blue_ball',
                emitZone: { source: offscreen },
                deathZone: { source: screen, type: 'onLeave' },
                frequency: 100,
                speedX: { min: 80, max: 120 },
                lifespan: 30000,
                scale: 0.5
            },
            {
                frame: 'red_ball',
                emitZone: { source: offscreen },
                deathZone: { source: screen, type: 'onLeave' },
                frequency: 150,
                speedX: { min: 180, max: 220 },
                lifespan: 30000,
                scale: 0.8
            },
            {
                frame: 'yellow_ball',
                emitZone: { source: offscreen },
                deathZone: { source: screen, type: 'onLeave' },
                frequency: 500,
                quantity: 4,
                speedX: { min: 280, max: 320 },
                lifespan: 30000
            }
        ]);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] particle editor ==========
class Example extends Phaser.Scene
{
    blendModes = {
        NORMAL: Phaser.BlendModes.NORMAL,
        ADD: Phaser.BlendModes.ADD,
        MULTIPLY: Phaser.BlendModes.MULTIPLY,
        SCREEN: Phaser.BlendModes.SCREEN
    };

    eases = [
        'Linear',
        'Quad.easeIn',
        'Cubic.easeIn',
        'Quart.easeIn',
        'Quint.easeIn',
        'Sine.easeIn',
        'Expo.easeIn',
        'Circ.easeIn',
        'Back.easeIn',
        'Bounce.easeIn',
        'Quad.easeOut',
        'Cubic.easeOut',
        'Quart.easeOut',
        'Quint.easeOut',
        'Sine.easeOut',
        'Expo.easeOut',
        'Circ.easeOut',
        'Back.easeOut',
        'Bounce.easeOut',
        'Quad.easeInOut',
        'Cubic.easeInOut',
        'Quart.easeInOut',
        'Quint.easeInOut',
        'Sine.easeInOut',
        'Expo.easeInOut',
        'Circ.easeInOut',
        'Back.easeInOut',
        'Bounce.easeInOut'
    ].sort();

    alphaConfig = {
        start: 1, end: 0, ease: 'Linear'
    };

    scaleConfig = {
        start: 1, end: 0, ease: 'Linear'
    };

    speedConfig = {
        min: 0, max: 200
    };

    angleConfig = {
        min: 0, max: 360
    };

    countText = null;
    move = false;
    emitter = null;
    gui = null;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('spark0', 'assets/particles/blue.png');
        this.load.image('spark1', 'assets/particles/red.png');
    }

    create ()
    {
        if (typeof dat === 'undefined')
        {
            this.add.text(16, 16, 'Please [Launch] this example.');
            return;
        }

        this.gui = new dat.GUI();
        this.emitter = this.add.particles('spark1').createEmitter({
            name: 'sparks',
            x: 400,
            y: 300,
            gravityY: 300,
            speed: this.speedConfig,
            angle: this.angleConfig,
            scale: this.scaleConfig,
            alpha: this.alphaConfig,
            blendMode: 'SCREEN'
        });

        this.gui.add(this.emitter, 'name');
        this.gui.add(this.emitter, 'on');
        this.gui.add(this.emitter, 'blendMode', this.blendModes).name('blend mode').onChange(val => { this.emitter.setBlendMode(Number(val)); });
        this.gui.add(this.angleConfig, 'min', 0, 360, 5).name('angle min').onChange(() => { this.emitter.setAngle(this.angleConfig); });
        this.gui.add(this.angleConfig, 'max', 0, 360, 5).name('angle max').onChange(() => { this.emitter.setAngle(this.angleConfig); });
        this.gui.add({ life: 1000 }, 'life', 100, 5000, 100).onChange(value => { this.emitter.setLifespan(value); });
        this.gui.add({ gravityX: 0 }, 'gravityX', -300, 300, 10).onChange(value => { this.emitter.setGravityX(value); });
        this.gui.add({ gravityY: 300 }, 'gravityY', -300, 300, 10).onChange(value => { this.emitter.setGravityY(value); });
        this.gui.add(this.speedConfig, 'min', 0, 600, 10).name('speed min').onChange(() => { this.emitter.setSpeed(this.speedConfig); });
        this.gui.add(this.speedConfig, 'max', 0, 600, 10).name('speed max').onChange(() => { this.emitter.setSpeed(this.speedConfig); });
        this.gui.add(this.scaleConfig, 'start', 0, 1, 0.1).name('scale start').onChange(() => { this.emitter.setScale(this.scaleConfig); });
        this.gui.add(this.scaleConfig, 'end', 0, 1, 0.1).name('scale end').onChange(() => { this.emitter.setScale(this.scaleConfig); });
        this.gui.add(this.scaleConfig, 'ease', this.eases).name('scale ease').onChange(() => { this.emitter.setScale(this.scaleConfig); });
        this.gui.add(this.alphaConfig, 'start', 0, 1, 0.1).name('alpha start').onChange(() => { this.emitter.setAlpha(this.alphaConfig); });
        this.gui.add(this.alphaConfig, 'end', 0, 1, 0.1).name('alpha end').onChange(() => { this.emitter.setAlpha(this.alphaConfig); });
        this.gui.add(this.alphaConfig, 'ease', this.eases).name('alpha ease').onChange(() => { this.emitter.setAlpha(this.alphaConfig); });
        this.gui.add(this.emitter, 'killAll');
        this.gui.add(this.emitter, 'pause');
        this.gui.add(this.emitter, 'resume');
        this.gui.add({save: this.saveEmitter.bind(this)}, 'save').name('save JSON');

        this.input.on('pointermove', pointer =>
        {
            if (this.move)
            {
                this.emitter.setPosition(pointer.x, pointer.y);
            }
        });

        this.input.on('pointerdown', pointer =>
        {
            this.emitter.setPosition(pointer.x, pointer.y);
            this.move = true;
        });
        this.input.on('pointerup', pointer =>
        {
            this.move = false;
        });

        this.countText = this.add.text(0, 0, 'Alive Particles');
    }

    update ()
    {
        if (!this.countText) { return; }

        this.countText.setText(`Alive Particles: ${this.emitter.getAliveParticleCount()}`);
    }

    saveEmitter ()
    {
        this.load.saveJSON(this.emitter.toJSON(), `${this.emitter.name}.json`);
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


// ========== [game objects > particle emitter > _wip] particle processor ==========
class Example extends Phaser.Scene
{
    SECOND = 1000;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const lowWind = {
            tween: this.tweens.addCounter({
                from: -5,
                to: 5,
                duration: 11 * this.SECOND,
                loop: Phaser.FOREVER,
                ease: 'Sine.easeInOut'
            }),
            processor: {
                active: true,
                update: function (particle)
                {
                    particle.velocityX += lowWind.tween.getValue();
                }
            }
        };

        const highWind = {
            tween: this.tweens.addCounter({
                from: -10,
                to: 10,
                duration: 4 * this.SECOND,
                loop: Phaser.FOREVER,
                ease: 'Sine.easeInOut'
            }),
            processor: {
                active: true,
                update: function (particle)
                {
                    particle.velocityX += highWind.tween.getValue();
                }
            }
        };

        const particles = this.add.particles('flares');

        particles.addGravityWell(lowWind.processor);
        particles.addGravityWell(highWind.processor);

        particles.createEmitter({
            frame: [ 'red', 'yellow' ],
            x: 600,
            y: 400,
            lifespan: 4000,
            speed: 200,
            scale: { start: 0.7, end: 0 },
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] particles on a moving curve ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('dragcircle', 'assets/sprites/dragcircle.png', { frameWidth: 16 });
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const graphics = this.add.graphics();

        const particles = this.add.particles('flares');

        const path = { t: 0, vec: new Phaser.Math.Vector2() };

        const curve = new Phaser.Curves.Spline([
            20, 550,
            260, 450,
            300, 250,
            550, 145,
            745, 256
        ]);

        const emitter = particles.createEmitter({
            frame: 'blue',
            quantity: 48,
            scale: { start: 0.5, end: 0 },
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: curve, quantity: 48 }
        });

        //  Create drag-handles for each point

        for (let i = 0; i < curve.points.length; i++)
        {
            const point = curve.points[i];

            const handle = this.add.image(point.x, point.y, 'dragcircle', 0)
                .setInteractive()
                .setDataEnabled();

            handle.data.set('vector', point);

            this.input.setDraggable(handle);
        }

        this.input.on('dragstart', (pointer, gameObject) =>
        {

            gameObject.setFrame(1);

        });

        this.input.on('drag', (pointer, gameObject, dragX, dragY) =>
        {

            gameObject.x = dragX;
            gameObject.y = dragY;

            gameObject.data.get('vector').set(dragX, dragY);

            emitter.emitZone.updateSource();

        });

        this.input.on('dragend', (pointer, gameObject) =>
        {

            gameObject.setFrame(0);

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] particles on a path ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const path = new Phaser.Curves.Path(400, 300).circleTo(100).moveTo(400, 300).circleTo(100, true, 180);

        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: { frames: [ 'red', 'green', 'blue' ], cycle: true },
            scale: { start: 0.5, end: 0 },
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: path, quantity: 48, yoyo: false }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] quantity limit ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('fish', 'assets/sprites/fish-136x80.png', { frameWidth: 136, frameHeight: 80 });
    }

    create ()
    {
        const particles = this.add.particles('fish');

        const emitter = particles.createEmitter({
            frame: 1,
            x: { min: 0, max: 800 },
            y: 100,
            gravityY: 200,
            lifespan: { min: 1500, max: 3000 },
            maxAliveParticles: 16,
            quantity: 4
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] random emit zone custom ==========
class Example extends Phaser.Scene
{
    circle = new Phaser.Geom.Circle(0, 0, 180);

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        const weightedCircle = {
            getRandomPoint: (vec) =>
            {
                const t = Phaser.Math.PI2 * Math.random();
                const r = Math.pow(Math.random(), -0.1);

                vec.x = this.circle.x + r * Math.cos(t) * this.circle.radius;
                vec.y = this.circle.y + r * Math.sin(t) * this.circle.radius;

                return vec;
            }
        };

        particles.createEmitter({
            frame: 'red',
            x: 400, y: 300,
            lifespan: 2000,
            quantity: 4,
            scale: 0.2,
            alpha: { start: 1, end: 0 },
            blendMode: 'ADD',
            emitZone: { type: 'random', source: weightedCircle }

            // Compare:
            // emitZone: { type: 'random', source: circle }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] random emit zone ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const shape1 = new Phaser.Geom.Circle(0, 0, 180);
        const shape2 = new Phaser.Geom.Circle(0, 0, 200);

        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: 'red',
            x: 400, y: 300,
            lifespan: 2000,
            quantity: 4,
            scale: 0.2,
            alpha: { start: 1, end: 0 },
            blendMode: 'ADD',
            emitZone: { type: 'random', source: shape1 }
        });

        particles.createEmitter({
            frame: 'yellow',
            x: 400, y: 300,
            speed: 0,
            lifespan: 1000,
            quantity: 1,
            scale: { start: 0.4, end: 0 },
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: shape2, quantity: 48, yoyo: false }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] rotating line ==========
class Example extends Phaser.Scene
{
    line;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        this.line = new Phaser.Geom.Line(-200, -200, 200, 200);

        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: [ 'red', 'green', 'yellow', 'blue' ],
            x: 400, y: 300,
            scale: { start: 0.2, end: 0 },
            alpha: { start: 1, end: 0, ease: 'Quartic.easeOut' },
            speed: { min: -20, max: 20 },
            quantity: 32,
            emitZone: { source: this.line },
            blendMode: 'SCREEN'
        });
    }

    update ()
    {
        Phaser.Geom.Line.Rotate(this.line, 0.03);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] scale emitter ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('crate', 'assets/sprites/crate.png');
    }

    create ()
    {
        const particles = this.add.particles('crate');

        const emitter = particles.createEmitter();

        emitter.setPosition(400, 300);
        emitter.setSpeed(200);
        emitter.setLifespan(3000);
        emitter.setScale(0.5);

        /*
        var emitter = particles.createEmitter({
            x: 400, y: 300,
            lifespan: 3000,
            speed: 200,
            quantity: 1,
            scale: 0.5
        });

        //  Overrides the 0.5 scale set in the config object above
        emitter.setScale(2);
        */
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] stepped angle ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: 'red',
            x: 200, y: 150,
            lifespan: 1000,
            angle: { start: 0, end: 360, steps: 32 },
            speed: 200,
            quantity: 16,
            scale: { start: 0.3, end: 0 },
            frequency: 64,
            blendMode: 'ADD'
        });

        particles.createEmitter({
            frame: 'yellow',
            x: 600, y: 150,
            lifespan: 800,
            angle: { start: 360, end: 0, steps: 32 },
            speed: 200,
            quantity: 1,
            scale: { start: 0.8, end: 0 },
            frequency: 40,
            blendMode: 'ADD'
        });

        particles.createEmitter({
            frame: 'blue',
            x: 200, y: 450,
            lifespan: 1000,
            angle: { start: 0, end: 360, steps: 360 },
            speed: 200,
            quantity: 8,
            scale: { start: 0.4, end: 0 },
            blendMode: 'ADD'
        });

        particles.createEmitter({
            frame: 'green',
            x: 600, y: 450,
            lifespan: { min: 600, max: 800 },
            angle: { start: 0, end: 360, steps: 64 },
            speed: 200,
            quantity: 64,
            scale: { start: 0.2, end: 0.1 },
            frequency: 32,
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] stepped lifespan ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: 'red',
            x: 400, y: 300,
            lifespan: { start: 100, end: 2000, steps: 1000 },
            speed: 200,
            quantity: 1,
            scale: 0.4,
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] stepped position and speed ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/ui/undersea-bg.png');
        this.load.spritesheet('fish', 'assets/sprites/fish-136x80.png', { frameWidth: 136, frameHeight: 80 });
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const particles = this.add.particles('fish');

        particles.createEmitter({
            frame: { frames: [ 0, 1, 2 ], cycle: true, quantity: 4 },
            x: -70,
            y: { start: 100, end: 500, steps: 8 },
            lifespan: 5000,
            speedX: { start: 200, end: 400, steps: 8 },
            quantity: 4,
            frequency: 500
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] stepped position ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/ui/undersea-bg.png');
        this.load.spritesheet('fish', 'assets/sprites/fish-136x80.png', { frameWidth: 136, frameHeight: 80 });
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const particles = this.add.particles('fish');

        particles.createEmitter({
            frame: { frames: [ 0, 1, 2 ], cycle: true },
            x: -70,
            y: { start: 100, end: 500, steps: 8 },
            lifespan: 5000,
            speedX: 200,
            frequency: 500
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] stepped speed ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: 'green',
            x: 100,
            y: 300,
            lifespan: 2000,
            speedX: { start: 100, end: 400, steps: 12 },
            speedY: { min: -20, max: 20 },
            scale: { start: 0.7, end: 0.2 },
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] test new ops ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/ui/undersea-bg.png');
        this.load.spritesheet('fish', 'assets/sprites/fish-136x80.png', { frameWidth: 136, frameHeight: 80 });
    }

    create ()
    {
        // this.add.image(400, 300, 'bg');

        const particles = this.add.particles('fish');

        /*
        var emitter = particles.createEmitter({
            frame: 0,
            x: { start: 100, end: 400, randomStart: true },
            y: 300,
            gravityY: [ 10, 20, 30, 40, 50 ],
            active: false
        });
    */

        const emitter = particles.createEmitter({
            frame: [ 0, 1, 2 ],
            x: 300,
            y: 400,
            lifespan: 2000,
            scale: { start: 4, end: 1, random: true },
            alpha: { start: 1, end: 0 },
            particleAngle: { start: 0, end: 360 },
            active: true
        });


        /*
        var emitter = particles.createEmitter({
            frame: 0,
            x: 0,
            y: { start: 100, end: 500, steps: 10 },
            lifespan: 2000,
            speedX: 200
        });

        var emitter2 = particles.createEmitter({
            frame: 1,
            x: 300,
            y: { start: 100, end: 500, steps: 10 },
            lifespan: 2000,
            speedX: 200
        });
    */

        /*
        var emitter = particles.createEmitter({
            frame: 0,
            radial: false,
            x: 200,
            y: 200,
            lifespan: 1000,
            speedY: 200
        });
    */
        console.log(emitter);

        this.input.once('pointerdown', event =>
        {

            emitter.setPosition(400, 200);

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] tint ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: 'white',
            x: 400,
            y: 300,
            speed: 100,
            tint: [ 0xffff00, 0xff0000, 0x00ff00, 0x0000ff ],
            lifespan: 2000,
            frequency: 50,
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] y position range ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: 'blue',
            x: 64,
            y: { min: 100, max: 500 },
            lifespan: 2000,
            speedX: { min: 200, max: 400 },
            scale: { start: 0.4, end: 0 },
            quantity: 4,
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter] add emit zone ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/darkstone.png');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const shape1 = new Phaser.Geom.Circle(0, 0, 160);
        const shape2 = new Phaser.Geom.Ellipse(0, 0, 500, 150);
        const shape3 = new Phaser.Geom.Rectangle(-150, -150, 300, 300);
        const shape4 = new Phaser.Geom.Line(-150, -150, 150, 150);
        const shape5 = new Phaser.Geom.Triangle.BuildEquilateral(0, -140, 300);

        const emitter = this.add.particles(400, 300, 'flares', {
            frame: { frames: [ 'red', 'green', 'blue', 'white', 'yellow' ], cycle: true },
            blendMode: 'ADD',
            lifespan: 500,
            quantity: 4,
            scale: { start: 0.5, end: 0.1 }
        });

        emitter.addEmitZone({ type: 'edge', source: shape1, quantity: 64, total: 1 });
        emitter.addEmitZone({ type: 'edge', source: shape2, quantity: 64, total: 1 });
        emitter.addEmitZone({ type: 'edge', source: shape3, quantity: 64, total: 1 });
        emitter.addEmitZone({ type: 'edge', source: shape4, quantity: 64, total: 1 });
        emitter.addEmitZone({ type: 'edge', source: shape5, quantity: 64, total: 1 });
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


// ========== [game objects > particle emitter] bring to top ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('blocks', 'assets/sprites/blocks.png', 'assets/sprites/blocks.json');
    }

    create ()
    {
        const emitter = this.add.particles(100, 300, 'blocks', {
            frame: 'redmonster',
            lifespan: 5000,
            angle: { min: -30, max: 30 },
            speed: 150,
            frequency: 200
        });

        const text = this.add.text(10, 10, 'Click to change. bringToTop: true');

        this.input.on('pointerdown', () => {

            if (emitter.particleBringToTop)
            {
                emitter.particleBringToTop = false;
            }
            else
            {
                emitter.particleBringToTop = true;
            }

            text.setText(`Click to change. bringToTop: ${emitter.particleBringToTop}`);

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


// ========== [game objects > particle emitter] change emitter tint ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brush', 'assets/sprites/brush2.png');
    }

    create ()
    {
        this.hsv = Phaser.Display.Color.HSVColorWheel();
        this.i = 0;

        this.emitter = this.add.particles(400, 100, 'brush', {
            speedX: 200,
            lifespan: 2000,
            tint: this.hsv[0].color,
        });

        this.tweens.add({
            targets: this.emitter,
            particleY: 400,
            speedX: -200,
            duration: 1500,
            ease: 'sine.inout',
            yoyo: true,
            repeat: -1
        });
    }

    update ()
    {
        this.i++;

        if (this.i === 360)
        {
            this.i = 0;
        }

        this.emitter.particleTint = this.hsv[this.i].color;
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


// ========== [game objects > particle emitter] custom callback ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/tweens/sky.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        let pointerX = 400;
        let pointerY = 300;

        this.input.on('pointerdown', pointer => {
            pointerX = pointer.worldX;
            pointerY = pointer.worldY;
        });

        this.add.particles(0, 0, 'match3', {
            x: () => {
                return pointerX;
            },
            y: () => {
                return pointerY;
            },
            frame: 'Match3_Icon_09',
            speed: 200,
            lifespan: 2000,
            gravityY: 200,
            scale: 0.5
        });

        this.add.text(10, 10, 'Click to set emission coordinates');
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


// ========== [game objects > particle emitter] direct value ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('star', 'assets/demoscene/star3.png');
    }

    create ()
    {
        this.add.particles(400, 200, 'star', {
            speed: 100,
            lifespan: 3000,
            gravityY: 200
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


// ========== [game objects > particle emitter] emit at pointer ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/tweens/sky.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const emitter = this.add.particles(0, 0, 'match3', {
            frame: [ 'Match3_Icon_30', 'Match3_Icon_29' ],
            lifespan: 4000,
            speed: { min: 200, max: 350 },
            scale: { start: 0.4, end: 0 },
            rotate: { start: 0, end: 360 },
            gravityY: 200,
            emitting: false
        });

        this.input.on('pointerdown', pointer => {

            emitter.emitParticleAt(pointer.worldX, pointer.worldY, 4);

        });

        this.add.text(10, 10, 'Click to emit particles at pointer');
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


// ========== [game objects > particle emitter] emit zone loop ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/darkstone.png');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        let loops = 0;

        const text = this.add.text(400, 300, '0', { font: '64px Courier', fill: '#fff' }).setOrigin(0.5);

        const emitter = this.add.particles(400, 300, 'flares', {
            frame: 'red',
            blendMode: 'ADD',
            lifespan: 1000,
            frequency: 16,
            scale: { start: 0.8, end: 0.1 },
            stopAfter: 32
        });

        emitter.on('complete', () => {

            loops++;

            text.setText(loops);

            emitter.start();

        });

        emitter.addEmitZone({
            type: 'edge',
            source: new Phaser.Geom.Circle(0, 0, 160),
            quantity: 32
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


// ========== [game objects > particle emitter] emitter alpha ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/pics/checker.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const emitter = this.add.particles(400, 300, 'match3', {
            frame: 'Match3_Icon_12',
            angle: { min: 240, max: 300 },
            speed: { min: 200, max: 300 },
            lifespan: 3000,
            scale: { start: 1, end: 0.25 },
            gravityY: 200
        });

        this.tweens.add({
            targets: emitter,
            alpha: 0,
            yoyo: true,
            repeat: -1,
            duration: 1000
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


// ========== [game objects > particle emitter] emitter duration ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/darkstone.png');
        this.load.image('flare', 'assets/particles/white-flare.png');
        this.load.image('fox', 'assets/pics/card3.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const card = this.add.image(400, 300, 'fox').setInteractive();

        const emitZone1 = { type: 'edge', source: card.getBounds(), quantity: 42 };

        const emitter = this.add.particles(0, 0, 'flare', {
            speed: 24,
            lifespan: 1500,
            quantity: 10,
            scale: { start: 0.4, end: 0 },
            emitZone: emitZone1,
            duration: 500,
            emitting: false
        });

        card.on('pointerover', () => {

            emitter.start(2000);

        });

        this.add.text(10, 10, 'Mouse over the card');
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


// ========== [game objects > particle emitter] emitter events ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/darkstone.png');
        this.load.image('flare', 'assets/particles/white-flare.png');
        this.load.image('fox', 'assets/pics/card3.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const card = this.add.image(400, 300, 'fox').setInteractive();

        const emitter = this.add.particles(0, 0, 'flare', {
            speed: 24,
            lifespan: 1500,
            quantity: 10,
            scale: { start: 0.4, end: 0 },
            emitting: false,
            emitZone: { type: 'edge', source: card.getBounds(), quantity: 42 },
            duration: 500
        });

        this.add.text(10, 10, 'Mouse over the card');

        const list = this.add.text(10, 60);

        card.on('pointerover', () => {

            list.text = '';

            emitter.start(2000);

        });

        emitter.on('start', () => {
            list.text = list.text.concat('START\n');
        });

        emitter.on('stop', () => {
            list.text = list.text.concat('STOP\n');
        });

        emitter.on('complete', () => {
            list.text = list.text.concat('COMPLETE\n');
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


// ========== [game objects > particle emitter] emitter zone total ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/darkstone.png');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const shape1 = new Phaser.Geom.Circle(0, 0, 160);
        const shape2 = new Phaser.Geom.Ellipse(0, 0, 500, 150);
        const shape3 = new Phaser.Geom.Rectangle(-150, -150, 300, 300);
        const shape4 = new Phaser.Geom.Line(-150, -150, 150, 150);
        const shape5 = new Phaser.Geom.Triangle.BuildEquilateral(0, -140, 300);

        const emitter = this.add.particles(400, 300, 'flares', {
            frame: { frames: [ 'red', 'green', 'blue' ], cycle: true },
            blendMode: 'ADD',
            lifespan: 500,
            scale: { start: 0.5, end: 0.1 }
        });

        emitter.addEmitZone({ type: 'edge', source: shape1, quantity: 32, total: 64 });
        emitter.addEmitZone({ type: 'edge', source: shape2, quantity: 32, total: 64 });
        emitter.addEmitZone({ type: 'edge', source: shape3, quantity: 32, total: 64 });
        emitter.addEmitZone({ type: 'edge', source: shape4, quantity: 32, total: 64 });
        emitter.addEmitZone({ type: 'edge', source: shape5, quantity: 32, total: 64 });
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


// ========== [game objects > particle emitter] explode emitter ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const emitter = this.add.particles(400, 250, 'flares', {
            frame: [ 'red', 'yellow', 'green' ],
            lifespan: 4000,
            speed: { min: 150, max: 250 },
            scale: { start: 0.8, end: 0 },
            gravityY: 150,
            blendMode: 'ADD',
            emitting: false
        });

        this.input.on('pointerdown', pointer => {

            emitter.explode(16);

        });

        this.add.text(10, 10, 'Click to explode emit particles');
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


// ========== [game objects > particle emitter] fire effects ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const flame = this.add.particles(150, 550, 'flares',
        {
            frame: 'white',
            color: [ 0xfacc22, 0xf89800, 0xf83600, 0x9f0404 ],
            colorEase: 'quad.out',
            lifespan: 2400,
            angle: { min: -100, max: -80 },
            scale: { start: 0.70, end: 0, ease: 'sine.out' },
            speed: 100,
            advance: 2000,
            blendMode: 'ADD'
        });

        const wisp = this.add.particles(400, 550, 'flares',
        {
            frame: 'white',
            color: [ 0x96e0da, 0x937ef3 ],
            colorEase: 'quart.out',
            lifespan: 1500,
            angle: { min: -100, max: -80 },
            scale: { start: 1, end: 0, ease: 'sine.in' },
            speed: { min: 250, max: 350 },
            advance: 2000,
            blendMode: 'ADD'
        });

        const smokey = this.add.particles(650, 550, 'flares',
        {
            frame: 'white',
            color: [ 0x040d61, 0xfacc22, 0xf89800, 0xf83600, 0x9f0404, 0x4b4a4f, 0x353438, 0x040404 ],
            lifespan: 1500,
            angle: { min: -100, max: -80 },
            scale: 0.75,
            speed: { min: 200, max: 300 },
            advance: 2000,
            blendMode: 'ADD'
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


// ========== [game objects > particle emitter] get emitter bounds ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('bubbles', 'assets/particles/bubbles.png', 'assets/particles/bubbles.json');
    }

    create ()
    {
        this.emitter = this.add.particles(400, 400, 'bubbles', {
            frame: [ 'bluebubble', 'redbubble', 'greenbubble', 'silverbubble' ],
            scale: { min: 0.1, max: 0.5 },
            speed: { min: 20, max: 40 },
            alpha: { start: 1, end: 0 },
            lifespan: 2000,
            frequency: 50,
            gravityY: -90,
            particleBringToTop: false
        });

        this.g = this.add.graphics();

        this.bounds = this.emitter.getBounds(10, 6000);
    }

    update ()
    {
        this.g.clear();
        this.g.lineStyle(1, 0x00ff00);

        //  The current emitter bounds
        const vb = this.emitter.getBounds();

        this.g.strokeRectShape(vb);

        if (Phaser.Geom.Rectangle.ContainsRect(this.bounds, vb))
        {
            this.g.lineStyle(1, 0xffff00);
        }
        else
        {
            this.g.lineStyle(1, 0xff0000);
        }

        //  The pre-calculated emitter bounds
        this.g.strokeRectShape(this.bounds);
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


// ========== [game objects > particle emitter] get particle bounds ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('jellies', 'assets/atlas/jellies.png', 'assets/atlas/jellies.json');
    }

    create ()
    {
        this.emitter = this.add.particles(0, 0, 'jellies', {
            frame: [ 'WithShadow/Jelly5', 'WithShadow/Jelly2', 'WithShadow/Jelly4' ],
            scale: { start: 1, end: 0 },
            rotate: { start: 0, end: 360 },
            speed: { min: 200, max: 250 },
            lifespan: 2000,
            emitting: false
        });

        this.input.on('pointerdown', () =>
        {
            this.emitter.emitParticleAt(400, 300);
        });

        this.graphics = this.add.graphics();

        this.add.text(16, 16, 'Click to release a particle');
    }

    update ()
    {
        this.graphics.clear();

        this.graphics.lineStyle(1, 0x00ff00);

        this.emitter.forEachAlive(particle => {

            this.graphics.strokeRectShape(particle.getBounds());

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter] gravity processor ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/darkstone.png');
        this.load.image('spark', 'assets/particles/elec3.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const emitter = this.add.particles(0, 0, 'spark', {
            scale: 0.5,
            lifespan: 10000,
            gravityY: -50,
            frequency: 20,
            maxVelocityX: 200,
            maxVelocityY: 200,
            blendMode: 'ADD'
        });

        const shape1 = new Phaser.Geom.Rectangle(0, 600, 800, 128);

        emitter.addEmitZone({ type: 'random', source: shape1 });

        emitter.createGravityWell({
            x: 400,
            y: 150,
            power: 4.2,
            epsilon: 250,
            gravity: 100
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


// ========== [game objects > particle emitter] hold particle ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/gradient26.png');
        this.load.image('ball', 'assets/demoscene/green_ball.png');
        this.load.image('platform', 'assets/particles/platform.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.add.image(-100, 500, 'platform').setOrigin(0, 0);
        this.add.image(412, 500, 'platform').setOrigin(0, 0);

        this.add.particles(0, -32, 'ball', {
            x: { min: 0, max: 800 },
            gravityY: 200,
            lifespan: 2235,
            hold: 2000,
            sortProperty: 'lifeT',
            sortOrderAsc: true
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


// ========== [game objects > particle emitter] interpolation ease ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('red', 'assets/particles/red.png');
        this.load.image('green', 'assets/particles/green.png');
        this.load.image('blue', 'assets/particles/blue.png');
    }

    create ()
    {
        let i = 0;

        this.linear = this.add.particles(0, 100, 'red', {
            x: { values: [ 50, 500, 200, 800 ], interpolation: 'linear' },
            lifespan: 2500,
            gravityY: 120,
            speed: 16,
            scale: 0.65,
            blendMode: 'ADD'
        });

        this.bezier = this.add.particles(0, 100, 'green', {
            x: { values: [ 50, 500, 200, 800 ], interpolation: 'bezier' },
            lifespan: 2500,
            gravityY: 120,
            speed: 16,
            scale: 0.65,
            emitting: false,
            blendMode: 'ADD'
        });

        this.catmull = this.add.particles(0, 100, 'blue', {
            x: { values: [ 50, 500, 200, 800 ], interpolation: 'catmull' },
            lifespan: 2500,
            gravityY: 120,
            speed: 16,
            scale: 0.65,
            emitting: false,
            blendMode: 'ADD'
        });

        this.add.text(10, 10, 'Click to change interpolation type');

        const type = this.add.text(10, 40, 'x pos interpolation: linear');

        this.input.on('pointerdown', () => {

            i++;

            if (i === 1)
            {
                this.linear.emitting = false;
                this.bezier.emitting = true;
                type.setText('x pos interpolation: bezier');
            }
            else if (i === 2)
            {
                this.bezier.emitting = false;
                this.catmull.emitting = true;
                type.setText('x pos interpolation: catmull rom');
            }
            else if (i === 3)
            {
                this.catmull.emitting = false;
                this.linear.emitting = true;
                type.setText('x pos interpolation: linear');
                i = 0;
            }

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


// ========== [game objects > particle emitter] min max ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/sky2.png');
        this.load.image('rain', 'assets/sprites/rain.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.add.particles(0, 100, 'rain', {
            x: { min: 100, max: 640 },
            quantity: 2,
            lifespan: 2500,
            gravityY: 200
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


// ========== [game objects > particle emitter] move to dynamic ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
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

        this.add.particles(0, 0, 'ball', {
            x: { min: 300, max: 500 },
            y: -32,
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


// ========== [game objects > particle emitter] move to ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/gradient26.png');
        this.load.image('ball', 'assets/demoscene/green_ball.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.add.particles(0, 0, 'ball', {
            x: { min: 300, max: 500 },
            y: -32,
            advance: 2000,
            moveToX: 400,
            moveToY: 570,
            lifespan: 2000,
            sortProperty: 'lifeT',
            sortOrderAsc: true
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


// ========== [game objects > particle emitter] multiple death zones ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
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


// ========== [game objects > particle emitter] onEmit and onUpdate ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/tweens/sky.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        let pointerX = 400;
        let pointerY = 300;

        this.input.on('pointermove', pointer => {
            pointerX = pointer.worldX;
            pointerY = pointer.worldY;
        });

        this.add.particles(0, 0, 'match3', {
            frame: 'Match3_Icon_23',
            x: {
                onEmit: (particle, key, t, value) => {
                    return pointerX;
                },
                onUpdate: (particle, key, t, value) => {
                    return value;
                }
            },
            y: {
                onEmit: (particle, key, t, value) => {
                    return pointerY;
                },
                onUpdate: (particle, key, t, value) => {
                    //  add to the y value based on particles remaining life
                    //  this creates the effect of gravity, without using gravity
                    return value + (t * 10);
                }
            },
            scale: { start: 0.5, end: 0 },
            speed: 200,
            lifespan: 2000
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


// ========== [game objects > particle emitter] particle bounds ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const rect = new Phaser.Geom.Rectangle(100, 100, 600, 400);

        this.add.particles(400, 250, 'flares', {
            frame: [ 'red', 'yellow', 'green' ],
            lifespan: 4000,
            speed: { min: 150, max: 250 },
            scale: { start: 0.4, end: 0 },
            gravityY: 150,
            bounce: 0.8,
            bounds: rect,
            blendMode: 'ADD'
        });

        const graphics = this.add.graphics();

        graphics.lineStyle(1, 0x00ff00);
        graphics.strokeRectShape(rect);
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


// ========== [game objects > particle emitter] particle overlap ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('bubbles', 'assets/particles/bubbles.png', 'assets/particles/bubbles.json');
    }

    create ()
    {
        this.emitter = this.add.particles(100, 30, 'bubbles', {
            frame: [ 'bluebubble', 'redbubble', 'greenbubble', 'silverbubble' ],
            scale: { min: 0.25, max: 1 },
            rotate: { start: 0, end: 360 },
            speed: { min: 50, max: 100 },
            lifespan: 6000,
            frequency: 50,
            gravityY: 90
        });

        this.tweens.add({
            targets: this.emitter,
            particleX: 700,
            yoyo: true,
            repeat: -1,
            ease: 'sine.inout',
            duration: 1500
        });

        this.rect = new Phaser.Geom.Rectangle(400, 500, 64, 64);

        this.input.on('pointermove', pointer => {

            Phaser.Geom.Rectangle.CenterOn(this.rect, pointer.worldX, pointer.worldY);

        });

        this.graphics = this.add.graphics();
    }

    update ()
    {
        this.graphics.clear();
        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeRectShape(this.rect);

        const particles = this.emitter.overlap(this.rect);

        particles.forEach(particle => {
            particle.kill();
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter] particle physics body overlap ==========
class Bullet extends Phaser.Physics.Arcade.Sprite
{
    constructor (scene, x, y)
    {
        super(scene, x, y, 'bullet');
    }

    fire (x, y)
    {
        this.body.reset(x, y);

        this.setActive(true);
        this.setVisible(true);

        this.setVelocityY(-600);
    }

    kill ()
    {
        this.setActive(false);
        this.setVisible(false);
    }

    preUpdate (time, delta)
    {
        super.preUpdate(time, delta);

        if (this.y <= -32)
        {
            this.kill();
        }
    }
}

class Bullets extends Phaser.Physics.Arcade.Group
{
    constructor (scene)
    {
        super(scene.physics.world, scene);

        this.createMultiple({
            frameQuantity: 30,
            key: 'bullet',
            active: false,
            visible: false,
            classType: Bullet
        });
    }

    fireBullet (x, y)
    {
        let bullet = this.getFirstDead(false);

        if (bullet)
        {
            bullet.fire(x, y);
        }
    }
}

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.bullets;
        this.emitter;
        this.explode;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/space3.png');
        this.load.image('bullet', 'assets/sprites/bullets/bullet7.png');
        this.load.image('ship', 'assets/sprites/bsquadron1.png');
        this.load.atlas('bubbles', 'assets/particles/bubbles.png', 'assets/particles/bubbles.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.emitter = this.add.particles(0, 0, 'bubbles', {
            x: 100,
            y: 30,
            frame: [ 'bluebubble', 'redbubble', 'greenbubble', 'silverbubble' ],
            scale: { min: 0.25, max: 1 },
            rotate: { start: 0, end: 360 },
            speed: { min: 50, max: 100 },
            lifespan: 6000,
            frequency: 100,
            blendMode: 'ADD',
            gravityY: 110
        });

        this.explode = this.add.particles(0, 0, 'bubbles', {
            frame: 'elec1',
            angle: { start: 0, end: 360, steps: 32 },
            lifespan: 1500,
            speed: 400,
            quantity: 32,
            scale: { start: 0.5, end: 0 },
            emitting: false
        });

        this.tweens.add({
            targets: this.emitter,
            particleX: 700,
            yoyo: true,
            repeat: -1,
            ease: 'sine.inout',
            duration: 1500
        });

        this.bullets = new Bullets(this);

        const ship = this.add.image(400, 550, 'ship');

        this.input.on('pointermove', (pointer) => {

            ship.x = pointer.worldX;

        });

        this.input.on('pointerdown', (pointer) => {

            this.bullets.fireBullet(ship.x, ship.y);

        });

        this.add.text(16, 16, 'Click to shoot');
    }

    update ()
    {
        const bullets = this.bullets.getChildren();

        bullets.forEach(bullet => {

            if (bullet.active)
            {
                const particles = this.emitter.overlap(bullet.body);

                if (particles.length > 0)
                {
                    particles.forEach(particle => {

                        this.explode.emitParticleAt(particle.x, particle.y);

                        particle.kill();

                    });

                    bullet.kill();
                }
            }

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d88',
    parent: 'phaser-example',
    physics: {
        default: 'arcade',
        arcade: {
            debug: false,
            gravity: { y: 0 }
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter] random array ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/darkstone.png');
        this.load.image('platform', 'assets/particles/platform.png');
        this.load.image('pipe', 'assets/particles/pipe.png');
        this.load.image('slime', 'assets/particles/slime.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.add.image(-100, 0, 'platform').setOrigin(0, 0);
        this.add.image(412, 0, 'platform').setOrigin(0, 0);

        //  This emitter will randomly emit a particle from one of the x coordinates in the given array
        //  which just so happen to align perfectly with the pipe sprites we positioned below
        this.add.particles(0, 150, 'slime', {
            x: [ 62, 162, 262, 538, 638, 738 ],
            lifespan: 2500,
            gravityY: 200,
            frequency: 80,
            scale: { min: 0.6, max: 1.1 },
            blendMode: 'ADD'
        });

        this.add.image(30, 10, 'pipe').setOrigin(0, 0);
        this.add.image(130, 10, 'pipe').setOrigin(0, 0);
        this.add.image(230, 10, 'pipe').setOrigin(0, 0);

        this.add.image(506, 10, 'pipe').setOrigin(0, 0);
        this.add.image(606, 10, 'pipe').setOrigin(0, 0);
        this.add.image(706, 10, 'pipe').setOrigin(0, 0);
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


// ========== [game objects > particle emitter] random object ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/darkstone.png');
        this.load.image('platform', 'assets/particles/platform.png');
        this.load.image('slime', 'assets/particles/slime.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        //  Picks a random value between the first and second array elements
        this.add.particles(0, 0, 'slime', {
            x: { random: [ 80, 720 ] },
            lifespan: 2500,
            gravityY: 200,
            frequency: 80,
            scale: { min: 0.6, max: 1.1 },
            blendMode: 'ADD'
        });

        this.add.image(-100, 0, 'platform').setOrigin(0, 0);
        this.add.image(412, 0, 'platform').setOrigin(0, 0);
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


// ========== [game objects > particle emitter] random tint ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('brush', 'assets/sprites/brush1.png');
    }

    create ()
    {
        const hsv = Phaser.Display.Color.HSVColorWheel();

        const tint = hsv.map(entry => entry.color);

        const emitter = this.add.particles(400, 100, 'brush', {
            speedX: 200,
            lifespan: 2000,
            tint
        });

        this.tweens.add({
            targets: emitter,
            particleY: 400,
            speedX: -200,
            duration: 1500,
            ease: 'sine.inout',
            yoyo: true,
            repeat: -1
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


// ========== [game objects > particle emitter] set emitter zone by instance ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/darkstone.png');
        this.load.image('flare', 'assets/particles/white-flare.png');
        this.load.image('fox', 'assets/pics/card3.png');
        this.load.image('lizard', 'assets/pics/card2.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const card1 = this.add.image(225, 300, 'fox').setInteractive();
        const card2 = this.add.image(575, 300, 'lizard').setInteractive();

        const zone1 = new Phaser.GameObjects.Particles.Zones.EdgeZone(card1.getBounds(), 42);
        const zone2 = new Phaser.GameObjects.Particles.Zones.EdgeZone(card2.getBounds(), 42);

        const emitter = this.add.particles(0, 0, 'flare', {
            speed: 24,
            lifespan: 1500,
            quantity: 5,
            scale: { start: 0.4, end: 0 },
            advance: 2000,
            emitZone: [ zone1, zone2 ]
        });

        card1.on('pointerover', () => {

            emitter.setEmitZone(zone1);
            emitter.fastForward(2000);

        });

        card2.on('pointerover', () => {

            emitter.setEmitZone(zone2);
            emitter.fastForward(2000);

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


// ========== [game objects > particle emitter] set emitter zone ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/darkstone.png');
        this.load.image('flare', 'assets/particles/white-flare.png');
        this.load.image('slug', 'assets/pics/card1.png');
        this.load.image('fox', 'assets/pics/card3.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const card1 = this.add.image(225, 300, 'slug').setInteractive();
        const card2 = this.add.image(575, 300, 'fox').setInteractive();

        const emitZone1 = { type: 'edge', source: card1.getBounds(), quantity: 42 };
        const emitZone2 = { type: 'edge', source: card2.getBounds(), quantity: 42 };

        const emitter = this.add.particles(0, 0, 'flare', {
            speed: 24,
            lifespan: 1500,
            quantity: 5,
            scale: { start: 0.4, end: 0 },
            advance: 2000,
            emitZone: [ emitZone1, emitZone2 ]
        });

        card1.on('pointerover', () => {

            emitter.setEmitZone(0);
            emitter.fastForward(2000);

        });

        card2.on('pointerover', () => {

            emitter.setEmitZone(1);
            emitter.fastForward(2000);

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


// ========== [game objects > particle emitter] sort order ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('blocks', 'assets/sprites/blocks.png', 'assets/sprites/blocks.json');
    }

    create ()
    {
        const emitter = this.add.particles(100, 300, 'blocks', {
            frame: 'redmonster',
            lifespan: 5000,
            angle: { min: -20, max: 20 },
            speed: 150,
            frequency: 200
        });

        emitter.sortProperty = 'x';
        emitter.sortOrderAsc = true;

        const text = this.add.text(10, 10, 'Click to change. sortOrderAsc: true');

        this.input.on('pointerdown', () => {

            if (emitter.sortOrderAsc)
            {
                emitter.sortOrderAsc = false;
            }
            else
            {
                emitter.sortOrderAsc = true;
            }

            text.setText(`Click to change. sortOrderAsc: ${emitter.sortOrderAsc}`);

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


// ========== [game objects > particle emitter] start end ease ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('track', 'assets/particles/racetrack-bend.png');
        this.load.image('car', 'assets/sprites/car-red.png');
    }

    create ()
    {
        this.add.image(450, 300, 'track').setScale(0.8);

        this.add.particles(0, 0, 'car', {
            x: { start: 200, end: 850, ease: 'sine.in' },
            y: { start: 600, end: 100, ease: 'sine.out' },
            rotate: { start: 0, end: 90, ease: 'quad.in' },
            lifespan: 2200,
            frequency: 550
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#0c5e03',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter] start end random ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/normal-maps/stones.png');
        this.load.image('gem', 'assets/normal-maps/gem2.png');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.add.particles(0, 570, 'gem', {
            x: { start: 0, end: 750, random: true },
            scale: 0.5,
            lifespan: 2500,
            gravityY: -200,
            quantity: 2,
            sortProperty: 'y',
            sortOrderAsc: false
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


// ========== [game objects > particle emitter] start end ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/tweens/sky.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.add.particles(0, 0, 'match3', {
            frame: 'Match3_Icon_04',
            scale: { start: 0.3, end: 0 },
            x: { min: 100, max: 700 },
            y: { start: 100, end: 500, ease: 'bounce.out' },
            lifespan: 2000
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


// ========== [game objects > particle emitter] stepped emitter with yoyo ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/tweens/sky.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.add.particles(0, 100, 'match3', {
            x: { start: 100, end: 640, steps: 16, yoyo: true },
            frame: 'Match3_Icon_19',
            lifespan: 3000,
            gravityY: 200,
            scale: 0.15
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


// ========== [game objects > particle emitter] stepped emitter ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/tweens/sky.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        this.add.particles(0, 100, 'match3', {
            x: { start: 100, end: 640, steps: 16 },
            frame: 'Match3_Icon_17',
            lifespan: 3000,
            gravityY: 200,
            scale: 0.15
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


// ========== [game objects > particle emitter] stop after ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/tweens/sky.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const emitter = this.add.particles(0, 0, 'match3', {
            frame: 'Match3_Icon_28',
            x: { start: 700, end: -64, ease: 'sine.in' },
            y: { start: 600, end: -64 },
            lifespan: 1500,
            frequency: 150,
            emitting: false,
            stopAfter: 6, //  This emitter will release 6 particles and then stop
            scale: 0.5
        });

        this.add.text(400, 32, 'Click to release 6 particles', { font: '22px Arial', fill: '#ffffff' }).setOrigin(0.5);

        this.input.on('pointerdown', () => {

            emitter.start();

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


// ========== [game objects > particle emitter] tween alpha ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/tweens/sky.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const emitter = this.add.particles(400, 100, 'match3', {
            frame: 'Match3_Icon_25',
            speedX: { min: -300, max: 300 },
            speedY: { min: -300, max: 300 },
            lifespan: 2000,
            alpha: 1,
            scale: 0.5
        });

        this.tweens.add({
            targets: emitter,
            alpha: 0,
            y: 500,
            duration: 1500,
            ease: 'sine.inout',
            yoyo: true,
            repeat: -1,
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


// ========== [game objects > particle emitter] tween speed x ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/tweens/sky.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const emitter = this.add.particles(400, 100, 'match3', {
            frame: 'Match3_Icon_01',
            speedX: 200,
            lifespan: 2000,
            alpha: { start: 1, end: 0 },
            gravityY: 200,
            scale: 0.5
        });

        this.tweens.add({
            targets: emitter,
            speedX: -200,
            duration: 1500,
            ease: 'sine.inout',
            yoyo: true,
            repeat: -1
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


// ========== [game objects > particle emitter] tween speed y ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/tweens/sky.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const emitter = this.add.particles(100, 300, 'match3', {
            frame: 'Match3_Icon_01',
            speedY: 200,
            lifespan: 2000,
            alpha: { start: 1, end: 0 },
            gravityX: 400,
            scale: 0.5
        });

        this.tweens.add({
            targets: emitter,
            speedY: -100,
            duration: 500,
            ease: 'sine.inout',
            yoyo: true,
            repeat: -1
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


// ========== [game objects > particle emitter] tween speed ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/tweens/sky.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const emitter = this.add.particles(400, 300, 'match3', {
            frame: 'Match3_Icon_32',
            speed: 20,
            lifespan: 2000,
            scale: 0.3
        });

        this.tweens.add({
            targets: emitter,
            speed: 200,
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
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter] tween xy ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/tweens/sky.png');
        this.load.atlas('match3', 'assets/atlas/match3.png', 'assets/atlas/match3.json');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const emitter = this.add.particles(100, 200, 'match3', {
            frame: 'Match3_Icon_30',
            speed: 120,
            lifespan: 2000,
            scale: 0.3,
            alpha: { start: 1, end: 0 }
        });

        this.tweens.add({
            targets: emitter,
            x: 700,
            duration: 2500,
            ease: 'sine.inout',
            yoyo: true,
            repeat: -1
        });

        this.tweens.add({
            targets: emitter,
            y: 400,
            duration: 1000,
            ease: 'sine.inout',
            yoyo: true,
            repeat: -1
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


// ========== [game objects > particle emitter] view bounds ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('bubbles', 'assets/particles/bubbles.png', 'assets/particles/bubbles.json');
    }

    create ()
    {
        this.emitters = [];

        this.graphics = this.add.graphics();

        //  Our camera just for the help text
        const textCam = this.cameras.add(0, 0, 800, 600);

        let f = 1;
        const frames = [ 'bluebubble', 'redbubble', 'greenbubble', 'silverbubble' ];

        const emitter = this.createEmitter(400, 300, frames[0]);

        this.emitters.push(emitter);

        for (let i = 0; i < 64; i++)
        {
            const x = Phaser.Math.Between(-1900, 1900);
            const y = Phaser.Math.Between(-1900, 1900);

            const emitter = this.createEmitter(x, y, frames[f]);

            this.emitters.push(emitter);

            f++;

            if (f === frames.length)
            {
                f = 0;
            }
        }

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
            maxSpeed: 1.0
        };

        this.controls = new Phaser.Cameras.Controls.SmoothedKeyControl(controlConfig);

        const help = this.add.text(10, 10, 'Cursors to move camera. Q and E to zoom.').setScrollFactor(0);

        this.info = this.add.text(10, 40, '').setScrollFactor(0);

        this.cameras.main.ignore([ help, this.info ]);

        textCam.ignore([ this.graphics, ...this.emitters ]);
    }

    createEmitter (x, y, frame)
    {
        const emitter = this.add.particles(x, y, 'bubbles', {
            frame,
            scale: { min: 0.1, max: 0.5 },
            speed: { min: 20, max: 40 },
            alpha: { start: 1, end: 0 },
            lifespan: 2000,
            frequency: 50,
            gravityY: -90,
            particleBringToTop: false
        });

        emitter.viewBounds = emitter.getBounds(10, 6000);

        return emitter;
    }

    update (time, delta)
    {
        this.controls.update(delta);

        this.graphics.clear();
        this.graphics.fillStyle(0x2d2d6d);
        this.graphics.fillRect(-2000, -2000, 4000, 4000);

        this.graphics.lineStyle(1, 0x00ff00);

        var visible = 0;
        var offscreen = 0;
        var cam = this.cameras.main;
        var camBounds = cam.worldView;

        this.emitters.forEach(emitter => {

            this.graphics.strokeRectShape(emitter.viewBounds);

            if (Phaser.Geom.Intersects.RectangleToRectangle(emitter.viewBounds, camBounds))
            {
                visible++;
            }
            else
            {
                offscreen++;
            }

        });

        this.info.setText([
            `Particle Emitters: Rendering: ${visible} - Culled: ${offscreen}`,
            '',
            `Camera x: ${cam.scrollX} y: ${cam.scrollY}`
        ]);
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



// ========== [game objects > particle emitter > _wip] acceleration ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: { frames: [ 'red', 'blue', 'green', 'yellow' ], cycle: true },
            x: 64,
            y: { start: 500, end: 100, steps: 16 },
            lifespan: 4000,
            accelerationX: 200,
            scale: 0.4,
            frequency: 100
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] angled emitter ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: 'blue',
            x: 200,
            y: 300,
            lifespan: 2000,
            speed: { min: 400, max: 600 },
            angle: 330,
            gravityY: 300,
            scale: { start: 0.4, end: 0 },
            quantity: 2,
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.CANVAS,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] animated particles ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('gems', 'assets/tests/columns/gems.png', 'assets/tests/columns/gems.json');
    }

    create ()
    {
        this.anims.create({ key: 'diamond', frames: this.anims.generateFrameNames('gems', { prefix: 'diamond_', end: 15, zeroPad: 4 }), repeat: -1 });
        this.anims.create({ key: 'prism', frames: this.anims.generateFrameNames('gems', { prefix: 'prism_', end: 6, zeroPad: 4 }), repeat: -1 });
        this.anims.create({ key: 'ruby', frames: this.anims.generateFrameNames('gems', { prefix: 'ruby_', end: 6, zeroPad: 4 }), repeat: -1 });
        this.anims.create({ key: 'square', frames: this.anims.generateFrameNames('gems', { prefix: 'square_', end: 14, zeroPad: 4 }), repeat: -1 });

        const particles = this.add.particles('gems');

        const emitter = particles.createEmitter({
            anim: [ 'diamond', 'prism', 'square', 'ruby' ],
            x: 100,
            y: 100,
            speed: 100,
            lifespan: 6000,
            scale: { start: 0.3, end: 1 },
            gravityY: 80
        });

        this.tweens.add({
            targets: emitter,
            x: 700,
            yoyo: true,
            repeat: -1,
            duration: 2000,
            ease: 'sine.inout'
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


// ========== [game objects > particle emitter > _wip] animation ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('gems', 'assets/tests/columns/gems.png', 'assets/tests/columns/gems.json');
    }

    create ()
    {
        this.anims.create({ key: 'diamond', frames: this.anims.generateFrameNames('gems', { prefix: 'diamond_', end: 15, zeroPad: 4 }), repeat: -1 });
        this.anims.create({ key: 'prism', frames: this.anims.generateFrameNames('gems', { prefix: 'prism_', end: 6, zeroPad: 4 }), repeat: -1 });
        this.anims.create({ key: 'ruby', frames: this.anims.generateFrameNames('gems', { prefix: 'ruby_', end: 6, zeroPad: 4 }), repeat: -1 });
        this.anims.create({ key: 'square', frames: this.anims.generateFrameNames('gems', { prefix: 'square_', end: 14, zeroPad: 4 }), repeat: -1 });

        const particles = this.add.particles('gems');

        const emitter = particles.createEmitter({
            anim: { anims: [ 'prism', 'square' ], cycle: true },
            x: 64,
            y: { start: 500, end: 100, steps: 8 },
            lifespan: 4000,
            accelerationX: 200,
            frequency: 100
        });

        console.log(particles);
        console.log(emitter);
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


// ========== [game objects > particle emitter > _wip] camera test ==========
class Example extends Phaser.Scene
{
    shakeCamera;
    flashCamera;
    fadeCamera;
    spark1 = null;
    spark0 = null;
    whiteSmoke = null;
    fire = null;
    darkSmoke = null;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('dark-smoke', 'assets/particles/smoke-puff.png');
        this.load.image('white-smoke', 'assets/particles/smoke0.png');
        this.load.image('fire', 'assets/particles/muzzleflash3.png');
        this.load.image('spark0', 'assets/particles/blue.png');
        this.load.image('spark1', 'assets/particles/red.png');
    }

    create ()
    {
        this.cameras.main.setViewport(5, 5, 390, 290);
        this.fadeCamera = this.cameras.add(405, 5, 390, 290);
        this.flashCamera = this.cameras.add(5, 305, 390, 290);
        this.shakeCamera = this.cameras.add(405, 305, 390, 290);

        this.fadeCamera.fade(1000);

        this.spark0 = this.add.particles('spark0').createEmitter({
            x: 400,
            y: 300,
            speed: { min: -500, max: 500 },
            angle: { min: -120, max: -60},
            scale: { min: 0.05, max: 0},
            alpha: { min: 1, max: 0},
            gravityY: 500,
            lifespan: 1
        });
        this.spark0.reserve(1000);

        this.spark1 = this.add.particles('spark1').createEmitter({
            x: 400,
            y: 300,
            speed: { min: -100, max: 100 },
            angle: { min: -120, max: -60},
            scale: { start: 0, end: 0.4},
            alpha: { start: 1, end: 0},
            blendMode: 'SCREEN',
            gravityY: 500,
            lifespan: 1000
        });
        this.spark1.reserve(1000);

        this.fire = this.add.particles('fire').createEmitter({
            x: 400,
            y: 300,
            speed: { min: 100, max: 200 },
            angle: { min: -85, max: -95},
            scale: { start: 0, end: 1},
            alpha: { start: 1, end: 0},
            blendMode: 'SCREEN',
            lifespan: 1000
        });
        this.fire.reserve(1000);

        this.whiteSmoke = this.add.particles('white-smoke').createEmitter({
            x: 400,
            y: 300,
            speed: { min: 20, max: 100 },
            angle: { min: 0, max: 360},
            scale: { start: 1, end: 0},
            alpha: { start: 0, end: 0.5},
            lifespan: 2000

            // active: false
        });
        this.whiteSmoke.reserve(1000);

        this.darkSmoke = this.add.particles('dark-smoke').createEmitter({
            x: 400,
            y: 300,
            speed: { min: 20, max: 100 },
            angle: { min: 0, max: 360},
            scale: { start: 1, end: 0},
            alpha: { start: 0, end: 0.1},
            blendMode: 'SCREEN',
            lifespan: 2000

            // active: false
        });
        this.darkSmoke.reserve(1000);

        this.fire.onParticleDeath(particle =>
        {
            this.darkSmoke.setPosition(particle.x, particle.y);
            this.whiteSmoke.setPosition(particle.x, particle.y);
            this.darkSmoke.emitParticle();
            this.whiteSmoke.emitParticle();
        });

        this.input.on('pointermove', pointer =>
        {
            this.darkSmoke.setPosition(pointer.x, pointer.y);
            this.fire.setPosition(pointer.x, pointer.y);
        });
    }

    update ()
    {
        this.spark0.x = this.fire.x;
        this.spark0.y = this.fire.y;
        this.spark1.x = this.fire.x;
        this.spark1.y = this.fire.y;

        this.flashCamera.flash(1000);
        this.shakeCamera.shake(1000);

        if (this.fadeCamera._fadeAlpha >= 1.0)
        {
            this.fadeCamera._fadeAlpha = 0.0;
            this.fadeCamera.fade(1000);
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


// ========== [game objects > particle emitter > _wip] change emitter order ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('veg', 'assets/sprites/fruitnveg64wh37.png', { frameWidth: 64, frameHeight: 64 });
    }

    create ()
    {
        const particles = this.add.particles('veg');

        //  The emitters created first are placed at the bottom of the display list, just like sprites and other game objects

        const cherries = particles.createEmitter({
            frame: 0,
            x: 400,
            y: 300,
            speed: 100,
            frequency: 150,
            lifespan: 2000
        });

        const orange = particles.createEmitter({
            frame: 1,
            x: 400,
            y: 300,
            speed: 100,
            frequency: 150,
            lifespan: 2000
        });

        const turnip = particles.createEmitter({
            frame: 2,
            x: 400,
            y: 300,
            speed: 100,
            frequency: 150,
            lifespan: 2000
        });

        this.input.once('pointerdown', pointer =>
        {

            //  Move the cherries to the top of the display list
            particles.emitters.bringToTop(cherries);

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] christmas tree ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const tree = new Phaser.Geom.Triangle.BuildEquilateral(0, -250, 400);
        const trunk = new Phaser.Geom.Rectangle(0, 0, 80, 140);
        const baubles = new Phaser.Geom.Line(0, 0, 170, 60);
        const baubles2 = new Phaser.Geom.Line(0, 0, 310, 70);

        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: 'green',
            x: 400, y: 300,
            speed: 0,
            lifespan: 2000,
            delay: 500,
            quantity: 48,
            frequency: 2000,
            scale: { start: 0.4, end: 0.1 },
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: tree, quantity: 48 }
        });

        particles.createEmitter({
            frame: 'blue',
            x: 360, y: 420,
            speed: 0,
            lifespan: 500,
            delay: 500,
            frequency: 0,
            quantity: 1,
            scale: 0.2,
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: trunk, quantity: 48 }
        });

        particles.createEmitter({
            frame: 'red',
            x: 400, y: 300,
            lifespan: 500,
            quantity: 1,
            frequency: 200,
            scale: 0.6,
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: tree, quantity: 12 }
        });

        particles.createEmitter({
            frame: { frames: [ 'red', 'yellow', 'blue' ], cycle: true },
            x: 340, y: 200,
            lifespan: 200,
            quantity: 1,
            frequency: 50,
            scale: 0.4,
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: baubles, quantity: 10 }
        });

        particles.createEmitter({
            frame: { frames: [ 'red', 'yellow', 'blue' ], cycle: true },
            x: 280, y: 300,
            lifespan: 200,
            quantity: 1,
            frequency: 50,
            scale: 0.4,
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: baubles2, quantity: 16 }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] collide emitter bounds sides ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        const emitter = particles.createEmitter({
            frame: [ 'red', 'green' ],
            x: 400,
            y: 400,
            lifespan: 4000,
            angle: { min: 225, max: 315 },
            speed: { min: 300, max: 500 },
            scale: { start: 0.6, end: 0 },
            gravityY: 300,
            bounce: 0.9,
            bounds: { x: 250, y: 0, w: 350, h: 0 },
            collideTop: false,
            collideBottom: false,
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] create emitter from config 2 ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('spark', 'assets/particles/blue.png');
    }

    create ()
    {
        const particles = this.add.particles('spark');

        const emitter = particles.createEmitter({
            x: 600,
            y: 100,
            angle: { min: 140, max: 180 },
            speed: 400,
            gravityY: 200,
            lifespan: { min: 1000, max: 2000 },
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] create emitter from config 3 ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('spark', 'assets/particles/blue.png');
    }

    create ()
    {
        const particles = this.add.particles('spark');

        const emitter = particles.createEmitter({
            x: 400,
            y: 300,
            angle: { min: 180, max: 360 },
            speed: 400,
            gravityY: 350,
            lifespan: 4000,
            quantity: 6,
            scale: { start: 0.1, end: 1 },
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] create emitter from config 4 ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('megaset', 'assets/atlas/megaset-0.png', 'assets/atlas/megaset-0.json');
    }

    create ()
    {
        this.add.particles('megaset', [
            {
                frame: 'red_ball',
                x: 400,
                y: 590,
                angle: { min: 180, max: 360 },
                speed: 200,
                gravityY: -350,
                lifespan: 3000,
                quantity: 4,
                scale: { min: 0.1, max: 1 }
            },
            {
                frame: 'yellow_ball',
                x: 400,
                y: 590,
                angle: { min: 180, max: 360 },
                speed: 300,
                gravityY: -350,
                lifespan: 3000,
                quantity: 4,
                scale: { min: 0.1, max: 1 }
            },
            {
                frame: 'blue_ball',
                x: 400,
                y: 590,
                angle: { min: 180, max: 360 },
                speed: 400,
                gravityY: -350,
                lifespan: 3000,
                quantity: 4,
                scale: { min: 0.1, max: 1 }
            }
        ]);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] create emitter from config 5 ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('megaset', 'assets/atlas/megaset-0.png', 'assets/atlas/megaset-0.json');
        this.load.image('mask2', 'assets/particles/glass.png');
    }

    create ()
    {
        const a = this.add.particles('mask2', null, {
            x: 200,
            y: 590,
            angle: { min: 180, max: 360 },
            speed: 200,
            gravityY: -350,
            quantity: 1,
            scale: { min: 0.1, max: 1 }
        });

        const m = this.make.particles({
            key: 'mask2',
            add: true,
            emitters: [
                {
                    x: 600,
                    y: 590,
                    angle: { min: 180, max: 360 },
                    speed: 200,
                    gravityY: -350,
                    scale: { min: 0.1, max: 1 }
                }
            ]
        });
    }
}

const config = {
    type: Phaser.CANVAS,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] create emitter from config ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        //  Create an emitter by passing in a config object directly to the Particle Manager

        const emitter = particles.createEmitter({
            frame: [ 'red', 'blue', 'green', 'yellow' ],
            x: 400,
            y: 300,
            speed: 200,
            lifespan: 3000,
            blendMode: 'ADD'
        });

        //  You can also call 'fromJSON' with the same config object:

        /*
        var emitter = particles.createEmitter();

        emitter.fromJSON({
            frame: [ 'red', 'blue', 'green', 'yellow' ],
            x: 400,
            y: 300,
            speed: 200,
            lifespan: 3000,
            blendMode: 'ADD'
        });
        */

        //  Both the above are the same as doing the following:
        //  (except using a config object is faster and more efficient)

        /*
        var emitter = particles.createEmitter();

        emitter.setFrame([ 'red', 'blue', 'green', 'yellow' ]);
        emitter.setPosition(400, 300);
        emitter.setSpeed(200);
        emitter.setLifespan(3000);
        emitter.setBlendMode('ADD');
        */
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] create emitter from JSON ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
        this.load.json('emitter', 'assets/particles/emitter.json'); // see './particle editor.js'
    }

    create ()
    {
        const particles = this.add.particles('flares');

        particles.createEmitter(this.cache.json.get('emitter'));

    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] create emitter ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('spark', 'assets/particles/blue.png');
    }

    create ()
    {
        //  First create a particle manager
        //  A single manager can be responsible for multiple emitters
        //  The manager also controls which particle texture is used by _all_ emitter
        const particles = this.add.particles('spark');

        const emitter = particles.createEmitter();

        emitter.setPosition(400, 300);
        emitter.setSpeed(200);
        emitter.setBlendMode(Phaser.BlendModes.ADD);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] custom particles ==========
class AnimatedParticle extends Phaser.GameObjects.Particles.Particle
{
    constructor (emitter)
    {
        super(emitter);

        this.t = 0;
        this.i = 0;
    }

    update (delta, step, processors)
    {
        var result = super.update(delta, step, processors);

        this.t += delta;

        if (this.t >= anim.msPerFrame)
        {
            this.i++;

            if (this.i > 17)
            {
                this.i = 0;
            }

            this.frame = anim.frames[this.i].frame;

            this.t -= anim.msPerFrame;
        }

        return result;
    }
}

let config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: {
        preload: preload,
        create: create
    }
};

let anim;

var game = new Phaser.Game(config);

function preload ()
{
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
    this.load.spritesheet('mummy', 'assets/animations/mummy37x45.png', { frameWidth: 37, frameHeight: 45 });
}

function create ()
{
    let config = {
        key: 'walk',
        frames: this.anims.generateFrameNumbers('mummy'),
        frameRate: 18,
        repeat: -1
    };

    anim = this.anims.create(config);

    let particles = this.add.particles('mummy');

    let emitter = particles.createEmitter({
        x: 100,
        y: 100,
        frame: 0,
        quantity: 1,
        frequency: 200,
        angle: { min: 0, max: 30 },
        speed: 200,
        gravityY: 100,
        lifespan: { min: 1000, max: 2000 },
        particleClass: AnimatedParticle
    });
}


// ========== [game objects > particle emitter > _wip] death zone custom ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const rect1 = new Phaser.Geom.Rectangle(100, 50, 100, 100);
        const rect2 = new Phaser.Geom.Rectangle(200, 350, 400, 200);
        const rect3 = new Phaser.Geom.Rectangle(550, 150, 200, 100);

        const rectangles = {
            contains: function (x, y)
            {
                return Phaser.Geom.Rectangle.Contains(rect1, x, y) ||
                       Phaser.Geom.Rectangle.Contains(rect2, x, y) ||
                       Phaser.Geom.Rectangle.Contains(rect3, x, y);
            }
        };

        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: [ 'red', 'green', 'blue' ],
            x: 400,
            y: 100,
            speed: 300,
            gravityY: 400,
            lifespan: 4000,
            scale: 0.4,
            blendMode: 'ADD',
            deathZone: { type: 'onEnter', source: rectangles }
        });

        const graphics = this.add.graphics();

        graphics.lineStyle(1, 0x00ff00, 1);

        graphics.strokeRectShape(rect1);
        graphics.strokeRectShape(rect2);
        graphics.strokeRectShape(rect3);

    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] death zone follow mouse ==========
class Example extends Phaser.Scene
{
    zone;
    graphics;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const emitZone = new Phaser.Geom.Rectangle(0, 0, 800, 600);

        //  Any particles that enter this shape will be killed instantly
        this.deathZone = new Phaser.Geom.Circle(0, 0, 48);

        const particles = this.add.particles('flares');

        const emitter = particles.createEmitter({
            frame: [ 'red', 'green', 'blue' ],
            speed: { min: -20, max: 20 },
            lifespan: 10000,
            quantity: 2,
            scale: { min: 0.1, max: 0.4 },
            alpha: { start: 1, end: 0 },
            blendMode: 'ADD',
            emitZone: { source: emitZone },
            deathZone: { type: 'onEnter', source: this.deathZone }
        });

        const zone = emitter.deathZones[0].source;

        this.graphics = this.add.graphics();

        this.input.on('pointermove', pointer =>
        {
            zone.x = pointer.worldX;
            zone.y = pointer.worldY;
        });

        this.zone = zone;
    }

    update ()
    {
        this.graphics.clear();

        this.graphics.lineStyle(1, 0x00ff00, 1);

        this.graphics.strokeCircleShape(this.zone);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] death zone from arcade body ==========
class Example extends Phaser.Scene
{
    block;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
        this.load.image('block', 'assets/sprites/block.png');
    }

    create ()
    {
        const source = {
            contains: (x, y) => this.block.body.hitTest(x, y)
        };

        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: [ 'red', 'green', 'blue' ],
            x: 400,
            y: 100,
            speed: 300,
            gravityY: 400,
            lifespan: 4000,
            scale: 0.4,
            blendMode: 'ADD',
            deathZone: { type: 'onEnter', source: source }
        });

        this.block = this.physics.add.image(400, 100, 'block');

        this.block.setGravity(0, 200);
        this.block.setVelocity(100, 200);
        this.block.setBounce(1, 1);
        this.block.setCollideWorldBounds(true);

    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    physics: { default: 'arcade' },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] death zone on enter ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        //  Any particles that enter this shape will be killed instantly
        const rect = new Phaser.Geom.Rectangle(200, 350, 400, 200);

        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: [ 'red', 'green', 'blue' ],
            x: 400,
            y: 100,
            speed: 300,
            gravityY: 400,
            lifespan: 4000,
            scale: 0.4,
            blendMode: 'ADD',
            deathZone: { type: 'onEnter', source: rect }
        });

        const graphics = this.add.graphics();

        graphics.lineStyle(1, 0x00ff00, 1);

        graphics.strokeRectShape(rect);

    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] death zone on leave ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        //  Any particles that leave this shape will be killed instantly
        const circle = new Phaser.Geom.Circle(400, 300, 200);

        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: [ 'red', 'green', 'blue' ],
            x: 400,
            y: 300,
            speed: 300,
            lifespan: 4000,
            scale: 0.4,
            blendMode: 'ADD',
            deathZone: { type: 'onLeave', source: circle }
        });

        const graphics = this.add.graphics();

        graphics.lineStyle(1, 0x00ff00, 1);

        graphics.strokeCircleShape(circle);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] digital rain ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('font', 'assets/fonts/retro/knighthawks-font-filled.png', { frameWidth: 32, frameHeight: 25 });
    }

    create ()
    {
        const codeRain = {
            width: 50,
            height: 40,
            cellWidth: 16,
            cellHeight: 16,
            getPoints: function (quantity)
            {
                const cols = (new Array(codeRain.width)).fill(0);
                const lastCol = cols.length - 1;
                const Between = Phaser.Math.Between;
                const RND = Phaser.Math.RND;
                const points = [];

                for (let i = 0; i < quantity; i++)
                {
                    const col = Between(0, lastCol);
                    let row = (cols[col] += 1);

                    if (RND.frac() < 0.01)
                    {
                        row *= RND.frac();
                    }

                    row %= codeRain.height;
                    row |= 0;

                    points[i] = new Phaser.Math.Vector2(16 * col, 16 * row);
                }

                return points;
            }
        };

        this.add.particles('font').createEmitter({
            alpha: { start: 1, end: 0.25, ease: 'Expo.easeOut' },
            angle: 0,
            blendMode: 'ADD',
            emitZone: { source: codeRain, type: 'edge', quantity: 2000 },
            frame: Phaser.Utils.Array.NumberArray(8, 58),
            frequency: 100,
            lifespan: 6000,
            quantity: 25,
            scale: -0.5,
            tint: 0x0066ff00
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] double acceleration ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: { frames: [ 'red', 'blue', 'green', 'yellow' ], cycle: true },
            x: 400,
            y: { start: 0, end: 632, steps: 32 },
            lifespan: 2000,
            accelerationX: 300,
            scale: 0.5,
            blendMode: 'ADD'
        });

        particles.createEmitter({
            frame: { frames: [ 'red', 'blue', 'green', 'yellow' ], cycle: true },
            x: 400,
            y: { start: 600, end: -32, steps: 32 },
            lifespan: 2000,
            accelerationX: -300,
            scale: 0.5,
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] dynamic emitter config property ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('arrow', 'assets/sprites/arrow.png');
    }

    create ()
    {
        const particles = this.add.particles('arrow');

        let customAngle = 0;

        this.input.on('pointerup', () =>
        {

            customAngle += 90;

        });

        const emitter = particles.createEmitter({
            x: 400,
            y: 300,
            speed: 180,
            lifespan: 3000,
            rotate: { onEmit: function () { return customAngle; } }
        });

        const text = this.add.text(10, 10, 'Click to change particle angle', { font: '16px Courier', fill: '#ffffff' });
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


// ========== [game objects > particle emitter > _wip] edge zone custom ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        let k = 3;

        const rose = {
            getPoints: function (quantity, stepRate)
            {
                if (!stepRate)
                {
                    stepRate = Phaser.Math.PI2 / quantity;
                }

                const input = Phaser.Utils.Array.NumberArrayStep(0, Phaser.Math.PI2, stepRate);

                const output = new Array(input.length);

                for (let i = 0; i < input.length; i++)
                {
                    const angle = input[i];

                    output[i] = new Phaser.Math.Vector2().setToPolar(angle, 200 * Math.cos(k * angle));
                }

                return output;
            }
        };

        const emitter = particles.createEmitter({
            frame: { frames: [ 'green', 'blue' ], cycle: true },
            x: 400,
            y: 300,
            scale: { start: 0.5, end: 0 },
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: rose, quantity: 360 }
        });

        this.input.on('pointerup', () =>
        {
            k++;

            emitter.emitZone.updateSource();
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] edge zone from curve ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const curve = new Phaser.Curves.Spline([ 50, 300, 164, 246, 274, 342, 412, 257, 522, 341, 664, 264 ]);

        const particles = this.add.particles('flares');

        //  Here is a RandomZone by way of comparison
        particles.createEmitter({
            y: -200,
            frame: { frames: [ 'red', 'green', 'blue' ], cycle: true },
            scale: { start: 0.5, end: 0 },
            blendMode: 'ADD',
            emitZone: { type: 'random', source: curve, quantity: 48 }
        });

        //  An EdgeZone without using yoyo
        particles.createEmitter({
            frame: { frames: [ 'red', 'green', 'blue' ], cycle: true },
            scale: { start: 0.5, end: 0 },
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: curve, quantity: 48, yoyo: false }
        });

        //  An EdgeZone with yoyo
        particles.createEmitter({
            y: 200,
            frame: { frames: [ 'red', 'green', 'blue' ], cycle: true },
            scale: { start: 0.5, end: 0 },
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: curve, quantity: 48, yoyo: true }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] edge zone speed ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const shape1 = new Phaser.Geom.Circle(0, 0, 100);
        const shape2 = new Phaser.Geom.Ellipse(0, 0, 500, 150);
        const shape3 = new Phaser.Geom.Rectangle(-150, -150, 300, 300);
        const shape4 = new Phaser.Geom.Line(-150, -150, 150, 150);
        const shape5 = new Phaser.Geom.Triangle(0, -200, 200, 200, -200, 200);

        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: [ 'red', 'yellow', 'green', 'blue' ],
            x: 400, y: 300,
            speed: 90,
            lifespan: 3000,
            quantity: 48,
            frequency: 2000,
            delay: 1000,
            scale: { start: 0.4, end: 0 },
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: shape5, quantity: 48 }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] edge zone ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const shape1 = new Phaser.Geom.Circle(0, 0, 160);
        const shape2 = new Phaser.Geom.Ellipse(0, 0, 500, 150);
        const shape3 = new Phaser.Geom.Rectangle(-150, -150, 300, 300);
        const shape4 = new Phaser.Geom.Line(-150, -150, 150, 150);
        const shape5 = new Phaser.Geom.Triangle.BuildEquilateral(0, -140, 300);
        const shapes = [ shape1, shape2, shape3, shape4, shape5 ];

        let i = 0;

        const particles = this.add.particles('flares');

        const emitter = particles.createEmitter({
            frame: { frames: [ 'red', 'green', 'blue' ], cycle: true },
            x: 400,
            y: 300,
            scale: { start: 0.5, end: 0 },
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: shape1, quantity: 48, yoyo: false }
        });

        this.input.on('pointerdown', pointer =>
        {

            i++;

            if (i === shapes.length)
            {
                i = 0;
            }

            emitter.setEmitZone({ type: 'edge', source: shapes[i], quantity: 48, yoyo: false });

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] electric 2 ==========
class Example extends Phaser.Scene
{
    emitters = [];
    max = 16;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('spark0', 'assets/particles/blue.png');
        this.load.image('spark1', 'assets/particles/yellow.png');
        this.load.spritesheet('dragcircle', 'assets/sprites/dragcircle.png', { frameWidth: 16 });
    }

    create ()
    {
        const tempVec = new Phaser.Math.Vector2();

        const startPoint = new Phaser.Math.Vector2(50, 260);
        const controlPoint1 = new Phaser.Math.Vector2(610, 25);
        const controlPoint2 = new Phaser.Math.Vector2(320, 370);
        const endPoint = new Phaser.Math.Vector2(735, 550);

        const curve = new Phaser.Curves.CubicBezier(startPoint, controlPoint1, controlPoint2, endPoint);

        const spark0 = this.add.particles('spark0');
        const spark1 = this.add.particles('spark1');

        for (let c = 0; c <= this.max; c++)
        {
            const t = curve.getUtoTmapping(c / this.max);
            const p = curve.getPoint(t);
            const tangent = curve.getTangent(t);

            tempVec.copy(tangent).normalizeRightHand().scale(32).add(p);

            // tempVec.copy(tangent).scale(-32).add(p);

            const angle = Phaser.Math.RadToDeg(Phaser.Math.Angle.BetweenPoints(p, tempVec));

            const particles = (c % 2 === 0) ? spark0 : spark1;

            this.emitters.push(particles.createEmitter({
                x: p.x,
                y: p.y,
                angle: angle,
                speed: { min: 100, max: -500 },
                gravityY: 400,
                scale: { start: 0.2, end: 0.0 },
                lifespan: 1000,
                blendMode: 'ADD'
            }));
        }

        const point0 = this.add.image(startPoint.x, startPoint.y, 'dragcircle', 1).setInteractive();
        const point1 = this.add.image(endPoint.x, endPoint.y, 'dragcircle', 1).setInteractive();
        const point2 = this.add.image(controlPoint1.x, controlPoint1.y, 'dragcircle', 2).setInteractive();
        const point3 = this.add.image(controlPoint2.x, controlPoint2.y, 'dragcircle', 2).setInteractive();

        point0.setData('vector', startPoint);
        point1.setData('vector', endPoint);
        point2.setData('vector', controlPoint1);
        point3.setData('vector', controlPoint2);

        point0.setData('isControl', false);
        point1.setData('isControl', false);
        point2.setData('isControl', true);
        point3.setData('isControl', true);

        this.input.setDraggable([ point0, point1, point2, point3 ]);

        this.input.on('dragstart', (pointer, gameObject) =>
        {

            gameObject.setFrame(1);

        });

        this.input.on('drag', (pointer, gameObject, dragX, dragY) =>
        {

            gameObject.x = dragX;
            gameObject.y = dragY;

            gameObject.getData('vector').set(dragX, dragY);

            for (let c = 0; c <= this.max; c++)
            {
                const t = curve.getUtoTmapping(c / this.max);
                const p = curve.getPoint(t);
                const tangent = curve.getTangent(t);

                this.emitters[c].setPosition(p.x, p.y);

                // tempVec.copy(tangent).scale(-32).add(p);
                tempVec.copy(tangent).normalizeRightHand().scale(32).add(p);

                const angle = Phaser.Math.RadToDeg(Phaser.Math.Angle.BetweenPoints(p, tempVec));

                this.emitters[c].setAngle(angle);
            }

        });

        this.input.on('dragEnd', (pointer, gameObject) =>
        {

            if (gameObject.getData('isControl'))
            {
                gameObject.setFrame(2);
            }
            else
            {
                gameObject.setFrame(1);
            }

        });
    }

    update ()
    {
        this.emitters.forEach(emitter =>
        {
            emitter.emitParticle();
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#080808',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] electric ==========
class Example extends Phaser.Scene
{
    emitters = [];
    max = 16;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('spark0', 'assets/particles/blue.png');
        this.load.image('spark1', 'assets/particles/yellow.png');
        this.load.spritesheet('dragcircle', 'assets/sprites/dragcircle.png', { frameWidth: 16 });
    }

    create ()
    {
        const tempVec = new Phaser.Math.Vector2();

        const startPoint = new Phaser.Math.Vector2(50, 260);
        const controlPoint1 = new Phaser.Math.Vector2(610, 25);
        const controlPoint2 = new Phaser.Math.Vector2(320, 370);
        const endPoint = new Phaser.Math.Vector2(735, 550);

        const curve = new Phaser.Curves.CubicBezier(startPoint, controlPoint1, controlPoint2, endPoint);

        const spark0 = this.add.particles('spark0');
        const spark1 = this.add.particles('spark1');

        for (let c = 0; c <= this.max; c++)
        {
            const t = curve.getUtoTmapping(c / this.max);
            const p = curve.getPoint(t);
            const tangent = curve.getTangent(t);

            // tempVec.copy(tangent).normalizeRightHand().scale(-32).add(p);
            tempVec.copy(tangent).scale(-32).add(p);

            const angle = Phaser.Math.RadToDeg(Phaser.Math.Angle.BetweenPoints(p, tempVec));

            const particles = (c % 2 === 0) ? spark0 : spark1;

            this.emitters.push(particles.createEmitter({
                x: p.x,
                y: p.y,
                angle: angle,
                speed: { min: 100, max: -500 },
                gravityY: 200,
                scale: { start: 0.2, end: 0.0 },
                lifespan: 1000,
                blendMode: 'ADD'
            }));
        }

        const point0 = this.add.image(startPoint.x, startPoint.y, 'dragcircle', 1).setInteractive();
        const point1 = this.add.image(endPoint.x, endPoint.y, 'dragcircle', 1).setInteractive();
        const point2 = this.add.image(controlPoint1.x, controlPoint1.y, 'dragcircle', 2).setInteractive();
        const point3 = this.add.image(controlPoint2.x, controlPoint2.y, 'dragcircle', 2).setInteractive();

        point0.setData('vector', startPoint);
        point1.setData('vector', endPoint);
        point2.setData('vector', controlPoint1);
        point3.setData('vector', controlPoint2);

        point0.setData('isControl', false);
        point1.setData('isControl', false);
        point2.setData('isControl', true);
        point3.setData('isControl', true);

        this.input.setDraggable([ point0, point1, point2, point3 ]);

        this.input.on('dragstart', (pointer, gameObject) =>
        {

            gameObject.setFrame(1);

        });

        this.input.on('drag', (pointer, gameObject, dragX, dragY) =>
        {

            gameObject.x = dragX;
            gameObject.y = dragY;

            gameObject.getData('vector').set(dragX, dragY);

            for (let c = 0; c <= this.max; c++)
            {
                const t = curve.getUtoTmapping(c / this.max);
                const p = curve.getPoint(t);
                const tangent = curve.getTangent(t);

                this.emitters[c].setPosition(p.x, p.y);

                tempVec.copy(tangent).scale(-32).add(p);

                // tempVec.copy(tangent).normalizeRightHand().scale(-32).add(p);

                const angle = Phaser.Math.RadToDeg(Phaser.Math.Angle.BetweenPoints(p, tempVec));

                this.emitters[c].setAngle(angle, angle);
            }

        });

        this.input.on('dragend', (pointer, gameObject) =>
        {

            if (gameObject.getData('isControl'))
            {
                gameObject.setFrame(2);
            }
            else
            {
                gameObject.setFrame(1);
            }

        });
    }

    update ()
    {
        this.emitters.forEach(emitter =>
        {
            emitter.emitParticle();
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


// ========== [game objects > particle emitter > _wip] emit from manager ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('explosion', 'assets/particles/explosion.png', 'assets/particles/explosion.json');
    }

    create ()
    {
        const particles = this.add.particles('explosion');

        //  Setting { min: x, max: y } will pick a random value between min and max
        //  Setting { start: x, end: y } will ease between start and end

        particles.createEmitter({
            frame: [ 'smoke-puff', 'cloud', 'smoke-puff' ],
            angle: { min: 240, max: 300 },
            speed: { min: 200, max: 300 },
            quantity: 6,
            lifespan: 2000,
            alpha: { start: 1, end: 0 },
            scale: { start: 1.5, end: 0.5 },
            on: false
        });

        particles.createEmitter({
            frame: 'red',
            angle: { start: 0, end: 360, steps: 32 },
            lifespan: 1000,
            speed: 400,
            quantity: 32,
            scale: { start: 0.3, end: 0 },
            on: false
        });

        particles.createEmitter({
            frame: 'stone',
            angle: { min: 240, max: 300 },
            speed: { min: 400, max: 600 },
            quantity: { min: 2, max: 10 },
            lifespan: 4000,
            alpha: { start: 1, end: 0 },
            scale: { min: 0.05, max: 0.4 },
            rotate: { start: 0, end: 360, ease: 'Back.easeOut' },
            gravityY: 800,
            on: false
        });

        particles.createEmitter({
            frame: 'muzzleflash2',
            lifespan: 200,
            scale: { start: 2, end: 0 },
            rotate: { start: 0, end: 180 },
            on: false
        });

        this.input.on('pointerdown', pointer =>
        {

            particles.emitParticleAt(pointer.x, pointer.y);

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] emit from shape ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('spark', 'assets/particles/blue.png');
    }

    create ()
    {
        const emitter = this.add.particles('spark').createEmitter({
            x: 400,
            y: 300,
            blendMode: 'SCREEN',
            scale: { start: 0.2, end: 0 },
            speed: { min: -100, max: 100 },
            quantity: 50
        });

        const emitZones = [];

        emitZones.push({
            source: new Phaser.Geom.Circle(0, 0, 100),
            type: 'edge',
            quantity: 50
        });
        emitZones.push({
            source: new Phaser.Geom.Ellipse(0, 0, 400, 100),
            type: 'edge',
            quantity: 50
        });
        emitZones.push({
            source: new Phaser.Geom.Rectangle(-150, -150, 300, 300),
            type: 'edge',
            quantity: 50
        });
        emitZones.push({
            source: new Phaser.Geom.Line(-150, -150, 150, 150),
            type: 'edge',
            quantity: 50
        });
        emitZones.push({
            source: new Phaser.Geom.Triangle(0, -200, 200, 200, -200, 200),
            type: 'edge',
            quantity: 50
        });

        let emitZoneIndex = 0;

        this.input.on('pointermove', pointer =>
        {
            emitter.setPosition(pointer.x, pointer.y);
        });

        this.input.on('pointerdown', pointer =>
        {
            emitZoneIndex = (emitZoneIndex + 1) % emitZones.length;
            emitter.setEmitZone(emitZones[emitZoneIndex]);
            emitter.explode();
        });

        emitter.setEmitZone(emitZones[emitZoneIndex]);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] emit from sprites ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('explosion', 'assets/particles/explosion.png', 'assets/particles/explosion.json');
    }

    create ()
    {
        const particles = this.add.particles('explosion');

        //  Setting { min: x, max: y } will pick a random value between min and max
        //  Setting { start: x, end: y } will ease between start and end

        particles.createEmitter({
            frame: [ 'smoke-puff', 'cloud', 'smoke-puff' ],
            angle: { min: 240, max: 300 },
            speed: { min: 200, max: 300 },
            quantity: 6,
            lifespan: 2000,
            alpha: { start: 1, end: 0 },
            scale: { start: 1.5, end: 0.5 },
            on: false
        });

        particles.createEmitter({
            frame: 'red',
            angle: { start: 0, end: 360, steps: 32 },
            lifespan: 1000,
            speed: 400,
            quantity: 32,
            scale: { start: 0.3, end: 0 },
            on: false
        });

        particles.createEmitter({
            frame: 'stone',
            angle: { min: 240, max: 300 },
            speed: { min: 400, max: 600 },
            quantity: { min: 2, max: 10 },
            lifespan: 4000,
            alpha: { start: 1, end: 0 },
            scale: { min: 0.05, max: 0.4 },
            rotate: { start: 0, end: 360, ease: 'Back.easeOut' },
            gravityY: 800,
            on: false
        });

        particles.createEmitter({
            frame: 'muzzleflash2',
            lifespan: 200,
            scale: { start: 2, end: 0 },
            rotate: { start: 0, end: 180 },
            on: false
        });

        this.input.on('pointerdown', pointer =>
        {

            particles.emitParticleAt(pointer.x, pointer.y);

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] emit from texture ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
        this.load.image('logo', 'assets/sprites/phaser2.png');
        this.load.image('space', 'assets/skies/space.jpg');
    }

    create ()
    {
        const textures = this.textures;

        this.add.image(400, 300, 'space');

        const logo = this.add.image(400, 300, 'logo');

        const origin = logo.getTopLeft();

        const logoSource = {
            getRandomPoint: function (vec)
            {
                let x;
                let y;
                let pixel;
                do
                {
                    x = Phaser.Math.Between(0, logo.width - 1);
                    y = Phaser.Math.Between(0, logo.height - 1);
                    pixel = textures.getPixel(x, y, 'logo');
                } while (pixel.alpha < 255);

                return vec.setTo(x + origin.x, y + origin.y);
            }
        };

        const particles = this.add.particles('flares');

        particles.createEmitter({
            x: 0,
            y: 0,
            lifespan: 1000,
            gravityY: 10,
            scale: { start: 0, end: 0.25, ease: 'Quad.easeOut' },
            alpha: { start: 1, end: 0, ease: 'Quad.easeIn' },
            blendMode: 'ADD',
            emitZone: { type: 'random', source: logoSource }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] emitter bounds ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        const rect = new Phaser.Geom.Rectangle(100, 100, 600, 400);

        particles.createEmitter({
            frame: [ 'red', 'yellow', 'green' ],
            x: 400, y: 300,
            lifespan: 4000,
            speed: { min: 100, max: 250 },
            scale: { start: 0.4, end: 0 },
            gravityY: 150,
            bounce: 0.8,
            bounds: rect,
            blendMode: 'ADD'
        });

        particles.createEmitter({
            frame: 'blue',
            lifespan: 1000,
            scale: { start: 0.4, end: 0 },
            emitZone: { type: 'edge', source: rect, quantity: 60 }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] emitter follow sprite ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('megaset', 'assets/atlas/megaset-0.png', 'assets/atlas/megaset-0.json');
    }

    create ()
    {
        const particles = this.add.particles('megaset');

        const sprite = this.physics.add.image(300, 300, 'megaset', 'gem').setVelocity(300, 200).setBounce(1).setCollideWorldBounds(true);

        const sprite2 = this.physics.add.image(200, 200, 'megaset', 'ilkke').setVelocity(-300, -200).setBounce(1).setCollideWorldBounds(true);

        particles.createEmitter({
            frame: 'yellow_ball',
            speed: 100,
            gravity: { x: 0, y: 200 },
            scale: { start: 0.1, end: 1 },
            follow: sprite
        });

        //  You can also follow a sprite like this (rather than setting it in the config)

        const emitter = particles.createEmitter({
            frame: 'red_ball',
            speed: 100,
            gravity: { x: 0, y: 200 },
            scale: { start: 0.1, end: 1 }
        });

        emitter.startFollow(sprite2);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 150 }
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip > emitter2] test 1 ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('blocks', 'assets/sprites/blocks.png', 'assets/sprites/blocks.json');
    }

    create ()
    {
        const emitter = this.add.particles(100, 300, 'blocks', {
            frame: 'redmonster',
            lifespan: 5000,
            angle: { min: -30, max: 30 },
            speed: 150,
            frequency: 200
        });

        const text = this.add.text(10, 10, 'Click to change. bringToTop: true');

        this.input.on('pointerdown', () => {

            if (emitter.particleBringToTop)
            {
                emitter.particleBringToTop = false;
            }
            else
            {
                emitter.particleBringToTop = true;
            }

            text.setText(`Click to change. bringToTop: ${emitter.particleBringToTop}`);

        });

        window.emma = emitter;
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


// ========== [game objects > particle emitter > _wip > emitter2] test anims ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('gems', 'assets/tests/columns/gems.png', 'assets/tests/columns/gems.json');
    }

    create ()
    {
        this.anims.create({ key: 'diamond', frames: this.anims.generateFrameNames('gems', { prefix: 'diamond_', end: 15, zeroPad: 4 }), repeat: -1 });
        this.anims.create({ key: 'prism', frames: this.anims.generateFrameNames('gems', { prefix: 'prism_', end: 6, zeroPad: 4 }), repeat: -1 });
        this.anims.create({ key: 'ruby', frames: this.anims.generateFrameNames('gems', { prefix: 'ruby_', end: 6, zeroPad: 4 }), repeat: -1 });
        this.anims.create({ key: 'square', frames: this.anims.generateFrameNames('gems', { prefix: 'square_', end: 14, zeroPad: 4 }), repeat: -1 });

        const emitter = this.add.particles(400, 100, 'gems', {
            // anim: [ 'diamond', 'prism', 'square', 'ruby' ],
            // anim: 'diamond',
            // anim: { anims: [ 'diamond', 'prism', 'ruby' ], cycle: true, quantity: 100 },
            anim: { anims: { key: 'ruby', randomFrame: true } },
            speed: 100,
            lifespan: 6000,
            gravityY: 120
        });

        console.log(emitter);
        console.log(emitter.anims);

        // this.tweens.add({
        //     targets: emitter,
        //     x: 600,
        //     yoyo: true,
        //     repeat: -1,
        //     duration: 2000,
        //     ease: 'sine.inout'
        // });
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


// ========== [game objects > particle emitter > _wip > emitter2] test color ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const hsv = Phaser.Display.Color.HSVColorWheel();

        const color = hsv.map(entry => entry.color);

        const emitter = this.add.particles(100, 300, 'flares',
        {
            frame: 'white',
            color,
            lifespan: 4000,
            angle: { min: -20, max: 20 },
            speed: 200,
            frequency: 150,
            quantity: 2,
            blendMode: 'ADD'
        });

        window.emma = emitter;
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


// ========== [game objects > particle emitter > _wip > emitter2] test fire color ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const flame = this.add.particles(150, 550, 'flares',
        {
            frame: 'white',
            color: [ 0xfacc22, 0xf89800, 0xf83600, 0x9f0404 ],
            colorEase: 'quad.out',
            lifespan: 2400,
            angle: { min: -100, max: -80 },
            scale: { start: 0.70, end: 0, ease: 'sine.out' },
            speed: 100,
            advance: 2000,
            blendMode: 'ADD'
        });

        const wisp = this.add.particles(400, 550, 'flares',
        {
            frame: 'white',
            color: [ 0x96e0da, 0x937ef3 ],
            colorEase: 'quart.out',
            lifespan: 1500,
            angle: { min: -100, max: -80 },
            scale: { start: 1, end: 0, ease: 'sine.in' },
            speed: { min: 250, max: 350 },
            advance: 2000,
            blendMode: 'ADD'
        });

        const smokey = this.add.particles(650, 550, 'flares',
        {
            frame: 'white',
            color: [ 0x040d61, 0xfacc22, 0xf89800, 0xf83600, 0x9f0404, 0x4b4a4f, 0x353438, 0x040404 ],
            lifespan: 1500,
            angle: { min: -100, max: -80 },
            scale: 0.75,
            speed: { min: 200, max: 300 },
            advance: 2000,
            blendMode: 'ADD'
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


// ========== [game objects > particle emitter > _wip > emitter2] test frames ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('bubbles', 'assets/particles/bubbles.png', 'assets/particles/bubbles.json');
    }

    create ()
    {
        const emitter = this.add.particles(100, 100, 'bubbles', {
            frame: [ 'bluebubble', 'redbubble', 'greenbubble', 'silverbubble' ],
            lifespan: 5000,
            angle: { min: -30, max: 30 },
            speed: 150,
            frequency: 200
        });

        // this.add.particles2('bubbles', {
        //     frame: 'bluebubble',
        //     x: 300,
        //     y: 100,
        //     lifespan: 5000,
        //     angle: { min: -30, max: 30 },
        //     speed: 150,
        //     frequency: 200
        // });

        this.add.particles(300, 400, 'bubbles', {
            frame: { frames: [ 'bluebubble', 'redbubble' ], cycle: true, quantity: 4 },
            lifespan: 5000,
            angle: { min: -30, max: 30 },
            speed: 150,
            frequency: 200
        });

        window.emma = emitter;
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


// ========== [game objects > particle emitter > _wip > emitter2] test processor ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('crate', 'assets/sprites/chunk.png');
    }

    create ()
    {
        const emitter = this.add.particles(0, 64, 'crate', {
            x: { min: 100, max: 700 },
            gravity: 20,
            lifespan: 3000,
            quantity: 8
        });

        const well = emitter.createGravityWell({
            x: 400,
            y: 300,
            power: 2,
            epsilon: 200,
            gravity: 100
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


// ========== [game objects > particle emitter > _wip > emitter2] test set config ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('blocks', 'assets/sprites/blocks.png', 'assets/sprites/blocks.json');
    }

    create ()
    {
        const emitter = this.add.particles(100, 300, 'blocks');

        this.input.once('pointerdown', () => {

            emitter.setConfig({
                frame: 'redmonster',
                lifespan: 5000,
                angle: { min: -30, max: 30 },
                speed: 150,
                frequency: 200
            });

        });

        window.emma = emitter;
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


// ========== [game objects > particle emitter > _wip > emitter2] test set texture ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('blocks', 'assets/sprites/blocks.png', 'assets/sprites/blocks.json');
    }

    create ()
    {
        const emitter = this.add.particles(100, 300);

        emitter.setConfig({
            texture: 'blocks',
            frame: 'redmonster',
            lifespan: 5000,
            angle: { min: -30, max: 30 },
            speed: 150,
            frequency: 200
        });

        const text = this.add.text(10, 10, 'Click to change. bringToTop: true');

        this.input.on('pointerdown', () => {

            if (emitter.particleBringToTop)
            {
                emitter.particleBringToTop = false;
            }
            else
            {
                emitter.particleBringToTop = true;
            }

            text.setText(`Click to change. bringToTop: ${emitter.particleBringToTop}`);

        });

        window.emma = emitter;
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


// ========== [game objects > particle emitter > _wip] explode test ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('spark0', 'assets/particles/blue.png');
        this.load.image('spark1', 'assets/particles/red.png');
    }

    create ()
    {
        const emitter0 = this.add.particles('spark0').createEmitter({
            x: 400,
            y: 300,
            speed: { min: -800, max: 800 },
            angle: { min: 0, max: 360 },
            scale: { start: 0.5, end: 0 },
            blendMode: 'SCREEN',

            // active: false,
            lifespan: 600,
            gravityY: 800
        });

        const emitter1 = this.add.particles('spark1').createEmitter({
            x: 400,
            y: 300,
            speed: { min: -800, max: 800 },
            angle: { min: 0, max: 360 },
            scale: { start: 0.3, end: 0 },
            blendMode: 'SCREEN',

            // active: false,
            lifespan: 300,
            gravityY: 800
        });

        this.input.on('pointerdown', pointer =>
        {
            emitter0.setPosition(pointer.x, pointer.y);
            emitter1.setPosition(pointer.x, pointer.y);
            emitter0.explode();
            emitter1.explode();
        });

    }

    update ()
    {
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



// ========== [game objects > particle emitter > _wip] fire max 10 particles ==========
class Example extends Phaser.Scene
{
    particles;
    fpsText;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('fire', 'assets/particles/muzzleflash3.png');
    }

    create ()
    {
        this.fpsText = this.add.text(10, 10, 'FPS: -- \n-- Particles', {
            font: 'bold 26px Arial',
            fill: '#ffffff'
        });

        this.particles = this.add.particles('fire');

        this.particles.createEmitter({
            alpha: { start: 1, end: 0 },
            scale: { start: 0.5, end: 2.5 },

            // tint: { start: 0xff945e, end: 0xff945e },
            speed: 20,
            accelerationY: -300,
            angle: { min: -85, max: -95 },
            rotate: { min: -180, max: 180 },
            lifespan: { min: 1000, max: 1100 },
            blendMode: 'ADD',
            frequency: 110,
            maxParticles: 10,
            x: 400,
            y: 300
        });
    }

    update (time, delta)
    {
        this.fpsText.setText(`FPS: ${(1000 / delta).toFixed(3)}\n${this.particles.emitters.first.alive.length} Particles`);
    }
}

/**
 * @author    Pavle Goloskokovic <pgoloskokovic@gmail.com> (http://prunegames.com)
 */

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] fireballs ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: 'yellow',
            radial: false,
            x: 100,
            y: { start: 0, end: 560, steps: 256 },
            lifespan: 2000,
            speedX: { min: 200, max: 400 },
            quantity: 4,
            gravityY: -50,
            scale: { start: 0.6, end: 0, ease: 'Power3' },
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] fireworks ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('spark0', 'assets/particles/blue.png');
        this.load.image('spark1', 'assets/particles/red.png');
        this.load.image('logo', 'assets/sprites/phaser2.png');
    }

    create ()
    {
        const p0 = new Phaser.Math.Vector2(200, 500);
        const p1 = new Phaser.Math.Vector2(200, 200);
        const p2 = new Phaser.Math.Vector2(600, 200);
        const p3 = new Phaser.Math.Vector2(600, 500);

        const curve = new Phaser.Curves.CubicBezier(p0, p1, p2, p3);

        const max = 28;
        const points = [];
        const tangents = [];

        for (let c = 0; c <= max; c++)
        {
            const t = curve.getUtoTmapping(c / max);

            points.push(curve.getPoint(t));
            tangents.push(curve.getTangent(t));
        }

        const tempVec = new Phaser.Math.Vector2();

        const spark0 = this.add.particles('spark0');
        const spark1 = this.add.particles('spark1');

        for (let i = 0; i < points.length; i++)
        {
            const p = points[i];

            tempVec.copy(tangents[i]).normalizeRightHand().scale(-32).add(p);

            const angle = Phaser.Math.RadToDeg(Phaser.Math.Angle.BetweenPoints(p, tempVec));

            const particles = (i % 2 === 0) ? spark0 : spark1;

            particles.createEmitter({
                x: tempVec.x,
                y: tempVec.y,
                angle: angle,
                speed: { min: -100, max: 500 },
                gravityY: 200,
                scale: { start: 0.4, end: 0.1 },
                lifespan: 800,
                blendMode: 'SCREEN'
            });
        }

        this.add.image(400, 400, 'logo');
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


// ========== [game objects > particle emitter > _wip] follow sprite ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('sky', 'assets/skies/space3.png');
        this.load.image('logo', 'assets/sprites/phaser3-logo.png');
        this.load.image('red', 'assets/particles/red.png');
    }

    create ()
    {
        this.add.image(400, 300, 'sky');

        const particles = this.add.particles('red');

        const emitter = particles.createEmitter({
            speed: 100,
            scale: { start: 1, end: 0 },
            blendMode: 'ADD'
        });

        const logo = this.physics.add.image(400, 100, 'logo');

        logo.setVelocity(100, 200);
        logo.setBounce(1, 1);
        logo.setCollideWorldBounds(true);

        emitter.startFollow(logo);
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
            gravity: { y: 200 }
        }
    },
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] frame cycle ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('diamonds', 'assets/sprites/diamonds32x24x5.png', { frameWidth: 32, frameHeight: 24 });
    }

    create ()
    {
        const shape1 = new Phaser.Geom.Circle(0, 0, 200);

        const particles = this.add.particles('diamonds');

        particles.createEmitter({
            frame: { frames: [ 0, 1, 2, 3, 4 ], cycle: true, quantity: 32 },

            // _frame: { frames: [ 0, 1, 2, 3, 4 ], cycle: true },
            // _frame: { frames: [ 0, 1 ], cycle: true },
            _frame: { frames: [ 0, 1 ], cycle: true },
            x: 400,
            y: 300,
            frequency: 32,
            lifespan: 400,
            alpha: { start: 1, end: 0 },
            zone: { type: 'edge', source: shape1, quantity: 32 }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] gravity well ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        const well = particles.createGravityWell({
            x: 400,
            y: 300,
            power: 3,
            epsilon: 100,
            gravity: 100
        });

        const emitter = particles.createEmitter({
            frame: [ 'red', 'green' ],
            x: 600,
            y: 400,
            lifespan: 4000,
            speed: 200,
            scale: { start: 0.7, end: 0 },
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] manager transform ==========
class Example extends Phaser.Scene
{
    particles;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        // this.cameras.main.setAlpha(0.4);

        this.particles = this.add.particles('flares');

        this.particles.createEmitter({
            frame: 'blue',
            x: -100,
            y: 0,
            lifespan: 2000,
            speed: { min: 400, max: 600 },
            angle: 330,
            gravityY: 300,
            scale: { start: 0.4, end: 0 },
            quantity: 2,
            blendMode: 'ADD'
        });

        this.particles.createEmitter({
            frame: 'red',
            x: 100,
            y: 0,
            lifespan: 2000,
            speed: { min: 400, max: 600 },
            angle: 330,
            gravityY: 300,
            scale: { start: 0.4, end: 0 },
            quantity: 2,
            blendMode: 'ADD'
        });

        this.particles.setPosition(400, 300);
    }

    update ()
    {
        this.particles.rotation -= 0.01;
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] mouse trail ==========
class Example extends Phaser.Scene
{
    t = 0;
    move = false;
    spark1 = null;
    spark0 = null;
    whiteSmoke = null;
    fire = null;
    darkSmoke = null;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('dark-smoke', 'assets/particles/smoke-puff.png');
        this.load.image('white-smoke', 'assets/particles/smoke0.png');
        this.load.image('fire', 'assets/particles/muzzleflash3.png');
        this.load.image('spark0', 'assets/particles/blue.png');
        this.load.image('spark1', 'assets/particles/red.png');
    }

    create ()
    {

        this.spark0 = this.add.particles('spark0').createEmitter({
            x: 400,
            y: 300,
            speed: { min: -500, max: 500 },
            angle: { min: -120, max: -60 },
            scale: { min: 0.05, max: 0 },
            alpha: { min: 1, max: 0 },
            gravityY: 500,
            lifespan: 1
        });
        this.spark0.reserve(1000);

        this.spark1 = this.add.particles('spark1').createEmitter({
            x: 400,
            y: 300,
            speed: { min: -100, max: 100 },
            angle: { min: -120, max: -60 },
            scale: { start: 0, end: 0.4 },
            alpha: { start: 1, end: 0, ease: 'Expo.easeIn' },
            blendMode: 'SCREEN',
            gravityY: 500,
            lifespan: 1000
        });
        this.spark1.reserve(1000);

        this.fire = this.add.particles('fire').createEmitter({
            x: 400,
            y: 300,
            speed: { min: 100, max: 200 },
            angle: { min: -85, max: -95 },
            scale: { start: 0, end: 1, ease: 'Back.easeOut' },
            alpha: { start: 1, end: 0, ease: 'Quart.easeOut' },
            blendMode: 'SCREEN',
            lifespan: 1000
        });
        this.fire.reserve(1000);

        this.whiteSmoke = this.add.particles('white-smoke').createEmitter({
            x: 400,
            y: 300,
            speed: { min: 20, max: 100 },
            angle: { min: 0, max: 360},
            scale: { start: 1, end: 0},
            alpha: { start: 0, end: 0.5},
            lifespan: 2000

            // active: false
        });
        this.whiteSmoke.reserve(1000);

        this.darkSmoke = this.add.particles('dark-smoke').createEmitter({
            x: 400,
            y: 300,
            speed: { min: 20, max: 100 },
            angle: { min: 0, max: 360},
            scale: { start: 1, end: 0},
            alpha: { start: 0, end: 0.1},
            blendMode: 'ADD',
            lifespan: 2000

            // active: false
        });
        this.darkSmoke.reserve(1000);

        this.fire.onParticleDeath(particle =>
        {
            this.darkSmoke.setPosition(particle.x, particle.y);
            this.whiteSmoke.setPosition(particle.x, particle.y);
            this.darkSmoke.emitParticle();
            this.whiteSmoke.emitParticle();
        });

        this.input.on('pointermove', pointer =>
        {
            this.darkSmoke.setPosition(pointer.x, pointer.y);
            this.fire.setPosition(pointer.x, pointer.y);
        });

    }

    update ()
    {

        this.spark0.x = this.fire.x;
        this.spark0.y = this.fire.y;
        this.spark1.x = this.fire.x;
        this.spark1.y = this.fire.y;
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] move to center ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        const circle = new Phaser.Geom.Circle(400, 300, 530);

        const emitter = particles.createEmitter({
            frame: { frames: [ 'red', 'green', 'blue' ], cycle: true, quantity: 32 * 4 },
            x: 0,
            y: 0,
            moveToX: 400,
            moveToY: 300,
            lifespan: 1000,
            quantity: 4,
            scale: { start: 0.8, end: 0.2 },
            delay: 1000,
            blendMode: 'ADD',
            emitZone: { source: circle, type: 'edge', quantity: 32 }
        });

        console.log(emitter);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] move to ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        const rect = new Phaser.Geom.Rectangle(0, 0, 1600, 100);

        const emitter = particles.createEmitter({
            frame: { frames: [ 'red', 'green', 'blue' ], cycle: true, quantity: 2 },
            x: -400,
            y: -100,
            moveToX: 400,
            moveToY: 600,
            lifespan: 1000,
            scale: 0.5,
            quantity: 4,
            _frequency: 20,
            blendMode: 'ADD',
            emitZone: { source: rect }
        });

        console.log(emitter);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] multiple emitters ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        const emitter1 = particles.createEmitter({
            frame: 'blue',
            x: 400,
            y: 300,
            speed: 200,
            blendMode: 'ADD',
            lifespan: 1000
        });

        const emitter2 = particles.createEmitter({
            frame: 'red',
            x: 400,
            y: 300,
            speed: 200,
            scale: 0.5,
            blendMode: 'ADD',
            lifespan: 2000
        });

        const emitter3 = particles.createEmitter({
            frame: 'yellow',
            x: 400,
            y: 300,
            speed: 200,
            scale: { min: 0, max: 1 },
            blendMode: 'ADD',
            lifespan: 2500
        });

    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] parallax ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('megaset', 'assets/atlas/megaset-0.png', 'assets/atlas/megaset-0.json');
    }

    create ()
    {
        const offscreen = new Phaser.Geom.Rectangle(-400, 0, 400, 600);
        const screen = new Phaser.Geom.Rectangle(-400, 0, 1200, 600);

        this.add.particles('megaset', [
            {
                frame: 'blue_ball',
                emitZone: { source: offscreen },
                deathZone: { source: screen, type: 'onLeave' },
                frequency: 100,
                speedX: { min: 80, max: 120 },
                lifespan: 30000,
                scale: 0.5
            },
            {
                frame: 'red_ball',
                emitZone: { source: offscreen },
                deathZone: { source: screen, type: 'onLeave' },
                frequency: 150,
                speedX: { min: 180, max: 220 },
                lifespan: 30000,
                scale: 0.8
            },
            {
                frame: 'yellow_ball',
                emitZone: { source: offscreen },
                deathZone: { source: screen, type: 'onLeave' },
                frequency: 500,
                quantity: 4,
                speedX: { min: 280, max: 320 },
                lifespan: 30000
            }
        ]);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] particle editor ==========
class Example extends Phaser.Scene
{
    blendModes = {
        NORMAL: Phaser.BlendModes.NORMAL,
        ADD: Phaser.BlendModes.ADD,
        MULTIPLY: Phaser.BlendModes.MULTIPLY,
        SCREEN: Phaser.BlendModes.SCREEN
    };

    eases = [
        'Linear',
        'Quad.easeIn',
        'Cubic.easeIn',
        'Quart.easeIn',
        'Quint.easeIn',
        'Sine.easeIn',
        'Expo.easeIn',
        'Circ.easeIn',
        'Back.easeIn',
        'Bounce.easeIn',
        'Quad.easeOut',
        'Cubic.easeOut',
        'Quart.easeOut',
        'Quint.easeOut',
        'Sine.easeOut',
        'Expo.easeOut',
        'Circ.easeOut',
        'Back.easeOut',
        'Bounce.easeOut',
        'Quad.easeInOut',
        'Cubic.easeInOut',
        'Quart.easeInOut',
        'Quint.easeInOut',
        'Sine.easeInOut',
        'Expo.easeInOut',
        'Circ.easeInOut',
        'Back.easeInOut',
        'Bounce.easeInOut'
    ].sort();

    alphaConfig = {
        start: 1, end: 0, ease: 'Linear'
    };

    scaleConfig = {
        start: 1, end: 0, ease: 'Linear'
    };

    speedConfig = {
        min: 0, max: 200
    };

    angleConfig = {
        min: 0, max: 360
    };

    countText = null;
    move = false;
    emitter = null;
    gui = null;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('spark0', 'assets/particles/blue.png');
        this.load.image('spark1', 'assets/particles/red.png');
    }

    create ()
    {
        if (typeof dat === 'undefined')
        {
            this.add.text(16, 16, 'Please [Launch] this example.');
            return;
        }

        this.gui = new dat.GUI();
        this.emitter = this.add.particles('spark1').createEmitter({
            name: 'sparks',
            x: 400,
            y: 300,
            gravityY: 300,
            speed: this.speedConfig,
            angle: this.angleConfig,
            scale: this.scaleConfig,
            alpha: this.alphaConfig,
            blendMode: 'SCREEN'
        });

        this.gui.add(this.emitter, 'name');
        this.gui.add(this.emitter, 'on');
        this.gui.add(this.emitter, 'blendMode', this.blendModes).name('blend mode').onChange(val => { this.emitter.setBlendMode(Number(val)); });
        this.gui.add(this.angleConfig, 'min', 0, 360, 5).name('angle min').onChange(() => { this.emitter.setAngle(this.angleConfig); });
        this.gui.add(this.angleConfig, 'max', 0, 360, 5).name('angle max').onChange(() => { this.emitter.setAngle(this.angleConfig); });
        this.gui.add({ life: 1000 }, 'life', 100, 5000, 100).onChange(value => { this.emitter.setLifespan(value); });
        this.gui.add({ gravityX: 0 }, 'gravityX', -300, 300, 10).onChange(value => { this.emitter.setGravityX(value); });
        this.gui.add({ gravityY: 300 }, 'gravityY', -300, 300, 10).onChange(value => { this.emitter.setGravityY(value); });
        this.gui.add(this.speedConfig, 'min', 0, 600, 10).name('speed min').onChange(() => { this.emitter.setSpeed(this.speedConfig); });
        this.gui.add(this.speedConfig, 'max', 0, 600, 10).name('speed max').onChange(() => { this.emitter.setSpeed(this.speedConfig); });
        this.gui.add(this.scaleConfig, 'start', 0, 1, 0.1).name('scale start').onChange(() => { this.emitter.setScale(this.scaleConfig); });
        this.gui.add(this.scaleConfig, 'end', 0, 1, 0.1).name('scale end').onChange(() => { this.emitter.setScale(this.scaleConfig); });
        this.gui.add(this.scaleConfig, 'ease', this.eases).name('scale ease').onChange(() => { this.emitter.setScale(this.scaleConfig); });
        this.gui.add(this.alphaConfig, 'start', 0, 1, 0.1).name('alpha start').onChange(() => { this.emitter.setAlpha(this.alphaConfig); });
        this.gui.add(this.alphaConfig, 'end', 0, 1, 0.1).name('alpha end').onChange(() => { this.emitter.setAlpha(this.alphaConfig); });
        this.gui.add(this.alphaConfig, 'ease', this.eases).name('alpha ease').onChange(() => { this.emitter.setAlpha(this.alphaConfig); });
        this.gui.add(this.emitter, 'killAll');
        this.gui.add(this.emitter, 'pause');
        this.gui.add(this.emitter, 'resume');
        this.gui.add({save: this.saveEmitter.bind(this)}, 'save').name('save JSON');

        this.input.on('pointermove', pointer =>
        {
            if (this.move)
            {
                this.emitter.setPosition(pointer.x, pointer.y);
            }
        });

        this.input.on('pointerdown', pointer =>
        {
            this.emitter.setPosition(pointer.x, pointer.y);
            this.move = true;
        });
        this.input.on('pointerup', pointer =>
        {
            this.move = false;
        });

        this.countText = this.add.text(0, 0, 'Alive Particles');
    }

    update ()
    {
        if (!this.countText) { return; }

        this.countText.setText(`Alive Particles: ${this.emitter.getAliveParticleCount()}`);
    }

    saveEmitter ()
    {
        this.load.saveJSON(this.emitter.toJSON(), `${this.emitter.name}.json`);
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


// ========== [game objects > particle emitter > _wip] particle processor ==========
class Example extends Phaser.Scene
{
    SECOND = 1000;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const lowWind = {
            tween: this.tweens.addCounter({
                from: -5,
                to: 5,
                duration: 11 * this.SECOND,
                loop: Phaser.FOREVER,
                ease: 'Sine.easeInOut'
            }),
            processor: {
                active: true,
                update: function (particle)
                {
                    particle.velocityX += lowWind.tween.getValue();
                }
            }
        };

        const highWind = {
            tween: this.tweens.addCounter({
                from: -10,
                to: 10,
                duration: 4 * this.SECOND,
                loop: Phaser.FOREVER,
                ease: 'Sine.easeInOut'
            }),
            processor: {
                active: true,
                update: function (particle)
                {
                    particle.velocityX += highWind.tween.getValue();
                }
            }
        };

        const particles = this.add.particles('flares');

        particles.addGravityWell(lowWind.processor);
        particles.addGravityWell(highWind.processor);

        particles.createEmitter({
            frame: [ 'red', 'yellow' ],
            x: 600,
            y: 400,
            lifespan: 4000,
            speed: 200,
            scale: { start: 0.7, end: 0 },
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] particles on a moving curve ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('dragcircle', 'assets/sprites/dragcircle.png', { frameWidth: 16 });
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const graphics = this.add.graphics();

        const particles = this.add.particles('flares');

        const path = { t: 0, vec: new Phaser.Math.Vector2() };

        const curve = new Phaser.Curves.Spline([
            20, 550,
            260, 450,
            300, 250,
            550, 145,
            745, 256
        ]);

        const emitter = particles.createEmitter({
            frame: 'blue',
            quantity: 48,
            scale: { start: 0.5, end: 0 },
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: curve, quantity: 48 }
        });

        //  Create drag-handles for each point

        for (let i = 0; i < curve.points.length; i++)
        {
            const point = curve.points[i];

            const handle = this.add.image(point.x, point.y, 'dragcircle', 0)
                .setInteractive()
                .setDataEnabled();

            handle.data.set('vector', point);

            this.input.setDraggable(handle);
        }

        this.input.on('dragstart', (pointer, gameObject) =>
        {

            gameObject.setFrame(1);

        });

        this.input.on('drag', (pointer, gameObject, dragX, dragY) =>
        {

            gameObject.x = dragX;
            gameObject.y = dragY;

            gameObject.data.get('vector').set(dragX, dragY);

            emitter.emitZone.updateSource();

        });

        this.input.on('dragend', (pointer, gameObject) =>
        {

            gameObject.setFrame(0);

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] particles on a path ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const path = new Phaser.Curves.Path(400, 300).circleTo(100).moveTo(400, 300).circleTo(100, true, 180);

        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: { frames: [ 'red', 'green', 'blue' ], cycle: true },
            scale: { start: 0.5, end: 0 },
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: path, quantity: 48, yoyo: false }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] quantity limit ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.spritesheet('fish', 'assets/sprites/fish-136x80.png', { frameWidth: 136, frameHeight: 80 });
    }

    create ()
    {
        const particles = this.add.particles('fish');

        const emitter = particles.createEmitter({
            frame: 1,
            x: { min: 0, max: 800 },
            y: 100,
            gravityY: 200,
            lifespan: { min: 1500, max: 3000 },
            maxAliveParticles: 16,
            quantity: 4
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] random emit zone custom ==========
class Example extends Phaser.Scene
{
    circle = new Phaser.Geom.Circle(0, 0, 180);

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        const weightedCircle = {
            getRandomPoint: (vec) =>
            {
                const t = Phaser.Math.PI2 * Math.random();
                const r = Math.pow(Math.random(), -0.1);

                vec.x = this.circle.x + r * Math.cos(t) * this.circle.radius;
                vec.y = this.circle.y + r * Math.sin(t) * this.circle.radius;

                return vec;
            }
        };

        particles.createEmitter({
            frame: 'red',
            x: 400, y: 300,
            lifespan: 2000,
            quantity: 4,
            scale: 0.2,
            alpha: { start: 1, end: 0 },
            blendMode: 'ADD',
            emitZone: { type: 'random', source: weightedCircle }

            // Compare:
            // emitZone: { type: 'random', source: circle }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] random emit zone ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const shape1 = new Phaser.Geom.Circle(0, 0, 180);
        const shape2 = new Phaser.Geom.Circle(0, 0, 200);

        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: 'red',
            x: 400, y: 300,
            lifespan: 2000,
            quantity: 4,
            scale: 0.2,
            alpha: { start: 1, end: 0 },
            blendMode: 'ADD',
            emitZone: { type: 'random', source: shape1 }
        });

        particles.createEmitter({
            frame: 'yellow',
            x: 400, y: 300,
            speed: 0,
            lifespan: 1000,
            quantity: 1,
            scale: { start: 0.4, end: 0 },
            blendMode: 'ADD',
            emitZone: { type: 'edge', source: shape2, quantity: 48, yoyo: false }
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] rotating line ==========
class Example extends Phaser.Scene
{
    line;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        this.line = new Phaser.Geom.Line(-200, -200, 200, 200);

        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: [ 'red', 'green', 'yellow', 'blue' ],
            x: 400, y: 300,
            scale: { start: 0.2, end: 0 },
            alpha: { start: 1, end: 0, ease: 'Quartic.easeOut' },
            speed: { min: -20, max: 20 },
            quantity: 32,
            emitZone: { source: this.line },
            blendMode: 'SCREEN'
        });
    }

    update ()
    {
        Phaser.Geom.Line.Rotate(this.line, 0.03);
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] scale emitter ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('crate', 'assets/sprites/crate.png');
    }

    create ()
    {
        const particles = this.add.particles('crate');

        const emitter = particles.createEmitter();

        emitter.setPosition(400, 300);
        emitter.setSpeed(200);
        emitter.setLifespan(3000);
        emitter.setScale(0.5);

        /*
        var emitter = particles.createEmitter({
            x: 400, y: 300,
            lifespan: 3000,
            speed: 200,
            quantity: 1,
            scale: 0.5
        });

        //  Overrides the 0.5 scale set in the config object above
        emitter.setScale(2);
        */
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] stepped angle ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: 'red',
            x: 200, y: 150,
            lifespan: 1000,
            angle: { start: 0, end: 360, steps: 32 },
            speed: 200,
            quantity: 16,
            scale: { start: 0.3, end: 0 },
            frequency: 64,
            blendMode: 'ADD'
        });

        particles.createEmitter({
            frame: 'yellow',
            x: 600, y: 150,
            lifespan: 800,
            angle: { start: 360, end: 0, steps: 32 },
            speed: 200,
            quantity: 1,
            scale: { start: 0.8, end: 0 },
            frequency: 40,
            blendMode: 'ADD'
        });

        particles.createEmitter({
            frame: 'blue',
            x: 200, y: 450,
            lifespan: 1000,
            angle: { start: 0, end: 360, steps: 360 },
            speed: 200,
            quantity: 8,
            scale: { start: 0.4, end: 0 },
            blendMode: 'ADD'
        });

        particles.createEmitter({
            frame: 'green',
            x: 600, y: 450,
            lifespan: { min: 600, max: 800 },
            angle: { start: 0, end: 360, steps: 64 },
            speed: 200,
            quantity: 64,
            scale: { start: 0.2, end: 0.1 },
            frequency: 32,
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] stepped lifespan ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: 'red',
            x: 400, y: 300,
            lifespan: { start: 100, end: 2000, steps: 1000 },
            speed: 200,
            quantity: 1,
            scale: 0.4,
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] stepped position and speed ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/ui/undersea-bg.png');
        this.load.spritesheet('fish', 'assets/sprites/fish-136x80.png', { frameWidth: 136, frameHeight: 80 });
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const particles = this.add.particles('fish');

        particles.createEmitter({
            frame: { frames: [ 0, 1, 2 ], cycle: true, quantity: 4 },
            x: -70,
            y: { start: 100, end: 500, steps: 8 },
            lifespan: 5000,
            speedX: { start: 200, end: 400, steps: 8 },
            quantity: 4,
            frequency: 500
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] stepped position ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/ui/undersea-bg.png');
        this.load.spritesheet('fish', 'assets/sprites/fish-136x80.png', { frameWidth: 136, frameHeight: 80 });
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const particles = this.add.particles('fish');

        particles.createEmitter({
            frame: { frames: [ 0, 1, 2 ], cycle: true },
            x: -70,
            y: { start: 100, end: 500, steps: 8 },
            lifespan: 5000,
            speedX: 200,
            frequency: 500
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] stepped speed ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: 'green',
            x: 100,
            y: 300,
            lifespan: 2000,
            speedX: { start: 100, end: 400, steps: 12 },
            speedY: { min: -20, max: 20 },
            scale: { start: 0.7, end: 0.2 },
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] test new ops ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/ui/undersea-bg.png');
        this.load.spritesheet('fish', 'assets/sprites/fish-136x80.png', { frameWidth: 136, frameHeight: 80 });
    }

    create ()
    {
        // this.add.image(400, 300, 'bg');

        const particles = this.add.particles('fish');

        /*
        var emitter = particles.createEmitter({
            frame: 0,
            x: { start: 100, end: 400, randomStart: true },
            y: 300,
            gravityY: [ 10, 20, 30, 40, 50 ],
            active: false
        });
    */

        const emitter = particles.createEmitter({
            frame: [ 0, 1, 2 ],
            x: 300,
            y: 400,
            lifespan: 2000,
            scale: { start: 4, end: 1, random: true },
            alpha: { start: 1, end: 0 },
            particleAngle: { start: 0, end: 360 },
            active: true
        });


        /*
        var emitter = particles.createEmitter({
            frame: 0,
            x: 0,
            y: { start: 100, end: 500, steps: 10 },
            lifespan: 2000,
            speedX: 200
        });

        var emitter2 = particles.createEmitter({
            frame: 1,
            x: 300,
            y: { start: 100, end: 500, steps: 10 },
            lifespan: 2000,
            speedX: 200
        });
    */

        /*
        var emitter = particles.createEmitter({
            frame: 0,
            radial: false,
            x: 200,
            y: 200,
            lifespan: 1000,
            speedY: 200
        });
    */
        console.log(emitter);

        this.input.once('pointerdown', event =>
        {

            emitter.setPosition(400, 200);

        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] tint ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: 'white',
            x: 400,
            y: 300,
            speed: 100,
            tint: [ 0xffff00, 0xff0000, 0x00ff00, 0x0000ff ],
            lifespan: 2000,
            frequency: 50,
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > particle emitter > _wip] y position range ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('flares', 'assets/particles/flares.png', 'assets/particles/flares.json');
    }

    create ()
    {
        const particles = this.add.particles('flares');

        particles.createEmitter({
            frame: 'blue',
            x: 64,
            y: { min: 100, max: 500 },
            lifespan: 2000,
            speedX: { min: 200, max: 400 },
            scale: { start: 0.4, end: 0 },
            quantity: 4,
            blendMode: 'ADD'
        });
    }
}

const config = {
    type: Phaser.WEBGL,
    width: 800,
    height: 600,
    backgroundColor: '#000',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


