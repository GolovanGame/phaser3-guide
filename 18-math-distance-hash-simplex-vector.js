// ========== [math > distance] distance between points ==========
class Example extends Phaser.Scene
{
    graphic;
    ufo;
    player;
    cursors;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('eyes', 'assets/sprites/slimeeyes.png');
        this.load.image('ufo', 'assets/sprites/ufo.png');
    }

    create ()
    {
        this.cursors = this.input.keyboard.createCursorKeys();

        this.player = this.add.image(400, 300, 'eyes');

        this.ufo = this.add.image(200, 150, 'ufo');

        this.graphic = this.add.graphics({ lineStyle: { color: 0x00ffff } });
    }

    update ()
    {
        if (this.cursors.left.isDown)
        {
            this.player.x -= 5;
        }
        else if (this.cursors.right.isDown)
        {
            this.player.x += 5;
        }

        if (this.cursors.up.isDown)
        {
            this.player.y -= 5;
        }
        else if (this.cursors.down.isDown)
        {
            this.player.y += 5;
        }

        const dist = Phaser.Math.Distance.BetweenPoints(this.player, this.ufo);

        this.graphic
            .clear()
            .strokeCircle(this.player.x, this.player.y, dist);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > distance] distance ==========
class Example extends Phaser.Scene
{
    graphic;
    ufo;
    player;
    cursors;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('eyes', 'assets/sprites/slimeeyes.png');
        this.load.image('ufo', 'assets/sprites/ufo.png');
    }

    create ()
    {
        this.cursors = this.input.keyboard.createCursorKeys();

        this.player = this.add.image(400, 300, 'eyes');

        this.ufo = this.add.image(200, 150, 'ufo');

        this.graphic = this.add.graphics({ lineStyle: { color: 0x00ffff } });
    }

    update ()
    {
        if (this.cursors.left.isDown)
        {
            this.player.x -= 5;
        }
        else if (this.cursors.right.isDown)
        {
            this.player.x += 5;
        }

        if (this.cursors.up.isDown)
        {
            this.player.y -= 5;
        }
        else if (this.cursors.down.isDown)
        {
            this.player.y += 5;
        }

        const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, this.ufo.x, this.ufo.y);

        this.graphic
            .clear()
            .strokeCircle(this.player.x, this.player.y, dist);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > distance] get chebyshev distance ==========
class Example extends Phaser.Scene
{
    graphic;
    ufo;
    player;
    cursors;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('eyes', 'assets/sprites/slimeeyes.png');
        this.load.image('ufo', 'assets/sprites/ufo.png');
    }

    create ()
    {
        this.cursors = this.input.keyboard.createCursorKeys();

        this.player = this.add.image(400, 300, 'eyes');

        this.ufo = this.add.image(200, 150, 'ufo');

        this.graphic = this.add.graphics({ lineStyle: { color: 0x00ffff } });
    }

    update ()
    {
        if (this.cursors.left.isDown)
        {
            this.player.x -= 5;
        }
        else if (this.cursors.right.isDown)
        {
            this.player.x += 5;
        }

        if (this.cursors.up.isDown)
        {
            this.player.y -= 5;
        }
        else if (this.cursors.down.isDown)
        {
            this.player.y += 5;
        }

        const dist = Phaser.Math.Distance.Chebyshev(this.player.x, this.player.y, this.ufo.x, this.ufo.y);

        this.graphic
            .clear()
            .strokeRect(this.player.x - dist, this.player.y - dist, 2 * dist, 2 * dist);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > distance] snake distance ==========
class Example extends Phaser.Scene
{
    graphic;
    ufo;
    player;
    cursors;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('eyes', 'assets/sprites/slimeeyes.png');
        this.load.image('ufo', 'assets/sprites/ufo.png');
    }

    create ()
    {
        this.cursors = this.input.keyboard.createCursorKeys();

        this.player = this.add.image(400, 300, 'eyes');

        this.ufo = this.add.image(200, 150, 'ufo');

        this.graphic = this.add.graphics({ lineStyle: { color: 0x00ffff } });
    }

    update ()
    {
        if (this.cursors.left.isDown)
        {
            this.player.x -= 5;
        }
        else if (this.cursors.right.isDown)
        {
            this.player.x += 5;
        }
        else if (this.cursors.up.isDown)
        {
            this.player.y -= 5;
        }
        else if (this.cursors.down.isDown)
        {
            this.player.y += 5;
        }

        const dist = Phaser.Math.Distance.Snake(this.player.x, this.player.y, this.ufo.x, this.ufo.y);

        this.graphic
            .clear()
            .strokePoints([
                { x: this.player.x + dist, y: this.player.y },
                { x: this.player.x, y: this.player.y + dist },
                { x: this.player.x - dist, y: this.player.y },
                { x: this.player.x , y: this.player.y - dist }
            ], true, true);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > hash] hash stability ==========
class Example extends Phaser.Scene
{
    rects = [];

    create()
    {
        this.add.text(640, 64, 'Click to rebuild colors').setOrigin(0.5);

        this.populate();

        this.input.on('pointerdown', () => {
            for (const rect of this.rects)
            {
                rect.destroy();
            }
            this.populate();
        });
    }

    populate()
    {
        const color = new Phaser.Display.Color();

        for (let y = 128; y < 640; y += 32)
        {
            // Add random colors. They're always different.
            color.setGLTo(Math.random(), Math.random(), Math.random());
            const r1 = this.add.rectangle(320, y, 384, 32, color.color);
            this.rects.push(r1);

            // Add noise-derived colors. They're always the same.
            color.setGLTo(Phaser.Math.Hash(y), Phaser.Math.Hash(y + 1), Phaser.Math.Hash(y + 2));
            const r2 = this.add.rectangle(960, y, 384, 32, color.color);
            this.rects.push(r2);
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > hash cell] hash cell landscape ==========
class Example extends Phaser.Scene
{
    acc = 0;
    dist = 0;
    rows = [];
    ship;

    preload ()
    {
        this.load.image('asteroid1', 'assets/games/asteroids/asteroid1.png');
        this.load.image('asteroid2', 'assets/games/asteroids/asteroid2.png');
        this.load.image('asteroid3', 'assets/games/asteroids/asteroid3.png');
        this.load.image('ship', 'assets/games/asteroids/ship.png');
    }

    create()
    {
        this.ship = this.add.image(640, 500, 'ship').setRotation(-Math.PI / 2).setDepth(100);

        for (let y = 0; y < this.scale.height + 128; y += 8)
        {
            this.update(0, 16.7);
        }
    }

    update (time, delta)
    {
        const { width, height } = this.scale;
        const d = delta / 2;
        this.acc += d;
        this.dist += d;

        this.ship.setPosition(
            640 + 64 * Math.cos(this.dist / 500),
            500 + 64 * Math.sin(this.dist / 487)
        );

        // Advance landscape.
        const color = new Phaser.Display.Color();
        for (const row of this.rows)
        {
            if (row[0].y > height + 128)
            {
                for (const asteroid of row)
                {
                    asteroid.destroy();
                }
                this.rows = this.rows.filter(r => r !== row);
            }
            for (const asteroid of row)
            {
                asteroid.y += d;
                color.gray((asteroid.landscapeTint + 0.75 - 0.35 * asteroid.depth * 8 / height) * 255);
                asteroid.setTint(color.color);
            }
        }

        const configA = {
            noiseCells: [ 4, 3, 4, 4 ],
            noiseWrap: [ 4, 9, 4, 4 ],
            noiseIterations: 3
        };

        if (this.acc > 8)
        {
            this.acc -= 8;

            for (const row of this.rows)
            {
                for (const asteroid of row)
                {
                    asteroid.depth++;
                }
            }

            const row = [];
            this.rows.push(row);
            for (let x = 0; x <= width; x += 32)
            {
                const rotation = Phaser.Math.Hash(x + this.dist - 1) * Math.PI * 2;
                const dy = Phaser.Math.HashCell([x / width, this.dist / height, 0, 0], configA);
                const asteroidNumber = Math.ceil(Phaser.Math.Hash(x + this.dist - 2) * 3);
                color.gray(255 * (0.5 + dy * 0.5));

                const asteroid = this.add.image(
                    x,
                    dy * -128 - 64,
                    `asteroid${asteroidNumber}`
                )
                .setScale(2)
                .setRotation(rotation)
                .setTintMode(Phaser.TintModes.HARD_LIGHT);
                asteroid.landscapeTint = dy * 0.25;
                row.push(asteroid);
            }
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > hash simplex] hash simplex landscape ==========
class Example extends Phaser.Scene
{
    cursors;
    isoWidth = 16;
    isoHeight = 8;
    isoboxes = [];
    scroll = { x: 0, y: 0 };
    scrollSpeed = 0.5; // Increase this to explore further!
    simplexConfig = {
        noiseCells: [ 4, 3 ],
        noiseIterations: 6,
        noiseContributionPower: 1.5,
        noiseWarpAmount: 0.1,
        noiseWarpIterations: 4
    };
    ramp;
    tempColor = new Phaser.Display.Color();
    lightBlue = new Phaser.Display.Color(167, 147, 255);
    darkBlue = new Phaser.Display.Color(91, 127, 191);

    create()
    {
        const { width, height } = this.scale;

        let offsetX = 0;
        for (let y = 0; y < height + 64; y += this.isoHeight)
        {
            offsetX = (y / this.isoHeight) % 2 == 0 ? this.isoWidth / 2 : 0;
            for (let x = 0; x <= width; x += this.isoWidth)
            {
                const isobox = this.add.isobox(x + offsetX, y, this.isoWidth);
                this.isoboxes.push(isobox);
            }
        }

        this.ramp = new Phaser.Display.ColorRamp(this, [
            {
                // Ocean
                colorStart: 0x00007f,
                colorEnd: 0x3fbfff,
                size: 0.5,
                middle: 0.7
            },
            {
                // Shoreline
                colorStart: 0x8faf6f,
                colorEnd: 0xafef4f,
                size: 0.05
            },
            {
                // Greenery
                colorStart: 0x00af00,
                colorEnd: 0x005f4f,
                size: 0.3
            },
            {
                // Stone
                colorStart: 0x9f8f6f,
                colorEnd: 0x8f9faf,
                size: 0.1
            },
            {
                // Snow
                colorStart: 0xefefef,
                colorEnd: 0xffffff,
                size: 0.4
            },
        ], false);

        this.cursors = this.input.keyboard.createCursorKeys();

        this.updateLand();
    }

    update (time, delta)
    {
        let down = false;
        let { x, y } = this.scroll;

        if (this.cursors.left.isDown)
        {
            x -= this.scrollSpeed;
            down = true;
        }
        else if (this.cursors.right.isDown)
        {
            x += this.scrollSpeed;
            down = true;
        }

        if (this.cursors.up.isDown)
        {
            y -= this.scrollSpeed;
            down = true;
        }
        else if (this.cursors.down.isDown)
        {
            y += this.scrollSpeed;
            down = true;
        }

        if (down)
        {
            this.scroll.x = x;
            this.scroll.y = y;
            this.updateLand();
        }
    }

    updateLand ()
    {
        const { simplexConfig, ramp, isoWidth, tempColor, lightBlue, darkBlue } = this;
        const { width, height } = this.scale;
        const { x: sx, y: sy } = this.scroll;

        for (const isobox of this.isoboxes)
        {
            let { x, y } = isobox;
            x += sx;
            y += sy;
            let value = Phaser.Math.HashSimplex([ x / width / 8, y / height / 8 ], simplexConfig);

            const col = ramp.getColor(Math.min(1, Math.max(0, value * 0.5 + 0.5)));
            tempColor.setFromRGB(col);
            const colTop = tempColor.color;

            tempColor.redGL *= lightBlue.redGL;
            tempColor.greenGL *= lightBlue.greenGL;
            tempColor.blueGL *= lightBlue.blueGL;
            const colLeft = tempColor.color;

            tempColor.setFromRGB(col);
            tempColor.redGL *= darkBlue.redGL;
            tempColor.greenGL *= darkBlue.greenGL;
            tempColor.blueGL *= darkBlue.blueGL;
            const colRight = tempColor.color;

            isobox.setSize(isoWidth, Math.max(0, 48 * value) + 4)
            .setFillStyle(colTop, colLeft, colRight);
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > hash simplex] hash simplex points ==========
class Example extends Phaser.Scene
{
    color = new Phaser.Display.Color();
    noiseConfigX = {
        noiseCells: [ 16, 9, 4 ],
        noiseSeed: [ 2, 3, 4 ]
    };
    noiseConfigY = { ...this.noiseConfigX, noiseSeed: [ 5, 6, 7 ] };
    rectangles = [];

    create()
    {
        const { width, height } = this.scale;

        // Increase step to 16 or 32 to decrease count if performance is unacceptable.
        const step = 8;

        for (let y = 0; y <= height; y += step)
        {
            for (let x = 0; x <= width; x += step)
            {
                const vector = [ x / width, y / height ];
                const rectangle = this.add.rectangle(x, y, 4, 4, 0xff0000);
                rectangle.baseVector = [ x, y ];
                rectangle.noiseVector = vector;
                this.rectangles.push(rectangle);
            }
        }
    }

    update(time)
    {
        // Update pre-existing configs,
        // because creating many objects is expensive.
        this.noiseConfigX.noiseFlow = time / 1000;
        this.noiseConfigY.noiseFlow = time / 1000;
        const noiseConfigX = this.noiseConfigX;
        const noiseConfigY = this.noiseConfigY;
        const color = this.color;

        const { width, height } = this.scale;

        for (const rectangle of this.rectangles)
        {
            const vector = rectangle.noiseVector;
            const hashX = Phaser.Math.HashSimplex(vector, noiseConfigX);
            const hashY = Phaser.Math.HashSimplex(vector, noiseConfigY);

            rectangle.x = rectangle.baseVector[0] + hashX * 8;
            rectangle.y = rectangle.baseVector[1] + hashY * 8;

            color.setGLTo(
                hashX / 2 + (rectangle.baseVector[0] / width) - (rectangle.baseVector[1] / height / 2),
                (rectangle.baseVector[1] / height) - (rectangle.baseVector[0] / width / 2),
                0.5 + hashY / 2
            );
            rectangle.setFillStyle(color.color);
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > hash simplex] hash simplex ==========
class Example extends Phaser.Scene
{
    config = {
        noiseCells: [ 16 / 2, 9 / 2 ],
        noiseIterations: 3,
        noiseWarpAmount: 0.5,
        noiseColorStart: 0x88aaff,
        noiseColorEnd: 0x4466aa,
    };
    leaf;
    noise;

    preload ()
    {
        this.load.image('leaf', 'assets/particles/leaf2.png');
    }

    create()
    {
        const { width, height } = this.scale;

        this.noise = this.add.noisesimplex2d(this.config, width / 2, height / 2, width, height);

        this.leaf = this.add.image(640, 200, 'leaf');

        this.leaf.enableFilters().filters.internal.addGlow(0x88aaff);
    }

    update (time, delta)
    {
        const { width, height } = this.scale;

        this.noise.noiseFlow = time / 500;
        this.config.noiseFlow = this.noise.noiseFlow;

        const contourX = Phaser.Math.HashSimplex([this.leaf.x / width, this.leaf.y / height], config);
        const contourY = Phaser.Math.HashSimplex([this.leaf.x / width, this.leaf.y / height], { ...config, noiseSeed: [ 3, 4 ] }) + 1;

        this.leaf.x += contourX * delta / 64;
        this.leaf.y += contourY * delta / 64;

        const angle = Phaser.Math.Angle.GetShortestDistance(this.leaf.rotation, Math.atan2(contourY, contourX));

        this.leaf.rotation += angle * 0.03;

        if (this.leaf.x < -100 || this.leaf.x > 1500) {
            this.leaf.x = 640;
            this.leaf.y = -100;
        }

        if (this.leaf.y > 900) { this.leaf.y = -100; }
        if (this.leaf.y < -300) { this.leaf.y = -100; }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > vec2] add ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        const point = new Phaser.Math.Vector2(0, 300);
        const point2 = new Phaser.Math.Vector2(0, 0);

        for (let angle = 0; point.x < 800; angle += Math.PI / 18)
        {
            graphics.fillPointShape(point, 20);

            point2.set(20, Math.cos(angle) * 40);

            point.add(point2);
        }
    }
}

const config = {
    width: 800,
    height: 600,
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > vec2] divide ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        this.input.on('pointermove', pointer =>
        {
            this.redraw(1.01 + pointer.x / 800, 1.01 + pointer.y / 600);
        });

        this.redraw(1.2, 1.2);
    }

    redraw (divX, divY)
    {
        this.graphics.clear();

        const point = new Phaser.Math.Vector2(800, 600);

        while (point.x > 10 || point.y > 10)
        {
            this.graphics.fillPointShape(point, 20);

            point.x /= divX;
            point.y /= divY;
        }
    }
}

const config = {
    width: 800,
    height: 600,
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > vec2] dot ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.angle = 0;

        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x2266aa } });

        this.point = new Phaser.Math.Vector2(250, 0);
        this.point2 = new Phaser.Math.Vector2(250, 0);

        this.text = this.add.text(30, 30, '');

        this.input.on('pointermove', (pointer) => {

            this.point2.copy(pointer);

            this.point2.x -= 400;
            this.point2.y -= 300;

        });
    }

    update ()
    {
        const graphics = this.graphics;

        graphics.clear();

        this.angle += 0.005;

        //  Vector starting at 0/0
        this.point.set(Math.cos(this.angle) * 250, Math.sin(this.angle) * 250);

        // drawn from the center (as if center was 0/0)
        graphics.lineBetween(400, 300, 400 + this.point.x, 300 + this.point.y);

        graphics.lineStyle(2, 0x00aa00);
        graphics.lineBetween(400, 300, 400 + this.point2.x, 300 + this.point2.y);

        const dotProduct = this.point.dot(this.point2);

        const area = this.point.length() * this.point2.length();

        const angleBetween = Math.acos(dotProduct / area);

        // only used to determine arc direction
        const cross = this.point.cross(this.point2);

        graphics.lineStyle(2, 0xaa0000);
        graphics.beginPath();
        graphics.arc(400, 300, 100, this.angle, this.angle + (cross < 0 ? -angleBetween : angleBetween));
        graphics.strokePath();

        this.text.setText([
            'Dot product: ' + dotProduct,
            'Normalized dot product: ' + dotProduct / area,
            'Angle between vectors: ' + Phaser.Math.RadToDeg(angleBetween),
            'Pointer is ' + (dotProduct > 0 ? 'in front of' : 'behind') + ' the blue vector direction'
        ]);
    }
}

const config = {
    width: 800,
    height: 600,
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > vec2] multiply ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        this.input.on('pointermove', pointer =>
        {
            this.redraw(1.01 + pointer.x / 800, 1.01 + pointer.y / 600);
        });

        this.redraw(1.2, 1.2);
    }

    redraw (mulX, mulY)
    {
        this.graphics.clear();

        const point = new Phaser.Math.Vector2(8, 6);

        while (point.x < 800 && point.y < 600)
        {
            this.graphics.fillPointShape(point, 20);

            point.x *= mulX;
            point.y *= mulY;
        }
    }
}

const config = {
    width: 800,
    height: 600,
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > vec2] normalize ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 3, color: 0x2266aa } });

        this.point = new Phaser.Math.Vector2(250, 0);

        this.text = this.add.text(50, 50, '');

        this.input.on('pointermove', pointer =>
        {
            //  Set relative to center
            this.point.x = pointer.x - 400;
            this.point.y = pointer.y - 300;

            this.redraw();
        });

        this.redraw();
    }

    redraw ()
    {
        this.graphics.clear();

        // normalized point will always have a magnitude of 1
        this.point.normalize();

        this.text.setText('Normalized point: ' + this.point.x + '/' + this.point.y);

        // we can multiply it with desired length to get desired magnitude
        this.point.x *= 200;
        this.point.y *= 200;

        // this will always draw a line that's 200 px long
        this.graphics.lineBetween(400, 300, 400 + this.point.x, 300 + this.point.y);
    }
}

const config = {
    width: 800,
    height: 600,
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > vec2] perp ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 3, color: 0x2266aa } });

        this.point = new Phaser.Math.Vector2(250, -250);

        this.input.on('pointermove', pointer =>
        {
            //  Set relative to center
            this.point.x = pointer.x - 400;
            this.point.y = pointer.y - 300;

            this.redraw();
        });

        this.redraw();
    }

    redraw ()
    {
        this.graphics.clear();

        this.graphics.lineBetween(400, 300, 400 + this.point.x, 300 + this.point.y);

        // rotates the point around 0/0 at 90 degrees towards right
        // the result is a vector perpendicular to the original vector
        this.point.normalizeLeftHand();

        this.graphics.lineStyle(2, 0x00aa00);
        this.graphics.lineBetween(400, 300, 400 + this.point.x, 300 + this.point.y);
    }
}

const config = {
    width: 800,
    height: 600,
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > vec2] rperp ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 3, color: 0x2266aa } });

        this.point = new Phaser.Math.Vector2(250, -250);

        this.input.on('pointermove', pointer =>
        {
            //  Set relative to center
            this.point.x = pointer.x - 400;
            this.point.y = pointer.y - 300;

            this.redraw();
        });

        this.redraw();
    }

    redraw ()
    {
        this.graphics.clear();

        this.graphics.lineBetween(400, 300, 400 + this.point.x, 300 + this.point.y);

        // rotates the point around 0/0 at 90 degrees towards right
        // the result is a vector perpendicular to the original vector
        this.point.normalizeRightHand();

        this.graphics.lineStyle(2, 0x00aa00);
        this.graphics.lineBetween(400, 300, 400 + this.point.x, 300 + this.point.y);
    }
}

const config = {
    width: 800,
    height: 600,
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > vec2] set magnitude ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 3, color: 0x2266aa } });

        this.point = new Phaser.Math.Vector2(Math.random() - 0.5, Math.random() - 0.5);

        this.input.on('pointermove', pointer =>
        {
            this.point.copy(pointer);

            //  Set relative to center
            this.point.x -= 400;
            this.point.y -= 300;

            this.redraw();
        });

        this.redraw();
    }

    redraw ()
    {
        this.graphics.clear();

        this.point.setLength(250);

        this.graphics.lineBetween(400, 300, 400 + this.point.x, 300 + this.point.y);
    }
}

const config = {
    width: 800,
    height: 600,
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > vec2] subtract ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        this.points = [];

        this.angle = 0;

        for (let i = 0; i <= 800 / 5; i++)
        {
            this.points.push(new Phaser.Math.Vector2(i * 5));
        }
    }

    update ()
    {
        this.graphics.clear();

        this.angle += 0.05;

        for (let i = 0; i < this.points.length; i++)
        {
            if (this.points[i].x > 0)
            {
                this.points[i].x -= 5;
                this.points[i].y -= Math.sin(this.angle + this.points[i].x / 400 * Math.PI) * 3;
            }
            else
            {
                this.points[i].setTo(800, Math.sin(this.angle) * 150 + 300);
            }

            this.graphics.fillPointShape(this.points[i], 7);
        }
    }
}

const config = {
    width: 800,
    height: 600,
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > distance] distance between points ==========
class Example extends Phaser.Scene
{
    graphic;
    ufo;
    player;
    cursors;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('eyes', 'assets/sprites/slimeeyes.png');
        this.load.image('ufo', 'assets/sprites/ufo.png');
    }

    create ()
    {
        this.cursors = this.input.keyboard.createCursorKeys();

        this.player = this.add.image(400, 300, 'eyes');

        this.ufo = this.add.image(200, 150, 'ufo');

        this.graphic = this.add.graphics({ lineStyle: { color: 0x00ffff } });
    }

    update ()
    {
        if (this.cursors.left.isDown)
        {
            this.player.x -= 5;
        }
        else if (this.cursors.right.isDown)
        {
            this.player.x += 5;
        }

        if (this.cursors.up.isDown)
        {
            this.player.y -= 5;
        }
        else if (this.cursors.down.isDown)
        {
            this.player.y += 5;
        }

        const dist = Phaser.Math.Distance.BetweenPoints(this.player, this.ufo);

        this.graphic
            .clear()
            .strokeCircle(this.player.x, this.player.y, dist);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > distance] distance ==========
class Example extends Phaser.Scene
{
    graphic;
    ufo;
    player;
    cursors;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('eyes', 'assets/sprites/slimeeyes.png');
        this.load.image('ufo', 'assets/sprites/ufo.png');
    }

    create ()
    {
        this.cursors = this.input.keyboard.createCursorKeys();

        this.player = this.add.image(400, 300, 'eyes');

        this.ufo = this.add.image(200, 150, 'ufo');

        this.graphic = this.add.graphics({ lineStyle: { color: 0x00ffff } });
    }

    update ()
    {
        if (this.cursors.left.isDown)
        {
            this.player.x -= 5;
        }
        else if (this.cursors.right.isDown)
        {
            this.player.x += 5;
        }

        if (this.cursors.up.isDown)
        {
            this.player.y -= 5;
        }
        else if (this.cursors.down.isDown)
        {
            this.player.y += 5;
        }

        const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, this.ufo.x, this.ufo.y);

        this.graphic
            .clear()
            .strokeCircle(this.player.x, this.player.y, dist);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > distance] get chebyshev distance ==========
class Example extends Phaser.Scene
{
    graphic;
    ufo;
    player;
    cursors;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('eyes', 'assets/sprites/slimeeyes.png');
        this.load.image('ufo', 'assets/sprites/ufo.png');
    }

    create ()
    {
        this.cursors = this.input.keyboard.createCursorKeys();

        this.player = this.add.image(400, 300, 'eyes');

        this.ufo = this.add.image(200, 150, 'ufo');

        this.graphic = this.add.graphics({ lineStyle: { color: 0x00ffff } });
    }

    update ()
    {
        if (this.cursors.left.isDown)
        {
            this.player.x -= 5;
        }
        else if (this.cursors.right.isDown)
        {
            this.player.x += 5;
        }

        if (this.cursors.up.isDown)
        {
            this.player.y -= 5;
        }
        else if (this.cursors.down.isDown)
        {
            this.player.y += 5;
        }

        const dist = Phaser.Math.Distance.Chebyshev(this.player.x, this.player.y, this.ufo.x, this.ufo.y);

        this.graphic
            .clear()
            .strokeRect(this.player.x - dist, this.player.y - dist, 2 * dist, 2 * dist);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > distance] snake distance ==========
class Example extends Phaser.Scene
{
    graphic;
    ufo;
    player;
    cursors;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('eyes', 'assets/sprites/slimeeyes.png');
        this.load.image('ufo', 'assets/sprites/ufo.png');
    }

    create ()
    {
        this.cursors = this.input.keyboard.createCursorKeys();

        this.player = this.add.image(400, 300, 'eyes');

        this.ufo = this.add.image(200, 150, 'ufo');

        this.graphic = this.add.graphics({ lineStyle: { color: 0x00ffff } });
    }

    update ()
    {
        if (this.cursors.left.isDown)
        {
            this.player.x -= 5;
        }
        else if (this.cursors.right.isDown)
        {
            this.player.x += 5;
        }
        else if (this.cursors.up.isDown)
        {
            this.player.y -= 5;
        }
        else if (this.cursors.down.isDown)
        {
            this.player.y += 5;
        }

        const dist = Phaser.Math.Distance.Snake(this.player.x, this.player.y, this.ufo.x, this.ufo.y);

        this.graphic
            .clear()
            .strokePoints([
                { x: this.player.x + dist, y: this.player.y },
                { x: this.player.x, y: this.player.y + dist },
                { x: this.player.x - dist, y: this.player.y },
                { x: this.player.x , y: this.player.y - dist }
            ], true, true);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > hash] hash stability ==========
class Example extends Phaser.Scene
{
    rects = [];

    create()
    {
        this.add.text(640, 64, 'Click to rebuild colors').setOrigin(0.5);

        this.populate();

        this.input.on('pointerdown', () => {
            for (const rect of this.rects)
            {
                rect.destroy();
            }
            this.populate();
        });
    }

    populate()
    {
        const color = new Phaser.Display.Color();

        for (let y = 128; y < 640; y += 32)
        {
            // Add random colors. They're always different.
            color.setGLTo(Math.random(), Math.random(), Math.random());
            const r1 = this.add.rectangle(320, y, 384, 32, color.color);
            this.rects.push(r1);

            // Add noise-derived colors. They're always the same.
            color.setGLTo(Phaser.Math.Hash(y), Phaser.Math.Hash(y + 1), Phaser.Math.Hash(y + 2));
            const r2 = this.add.rectangle(960, y, 384, 32, color.color);
            this.rects.push(r2);
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > hash cell] hash cell landscape ==========
class Example extends Phaser.Scene
{
    acc = 0;
    dist = 0;
    rows = [];
    ship;

    preload ()
    {
        this.load.image('asteroid1', 'assets/games/asteroids/asteroid1.png');
        this.load.image('asteroid2', 'assets/games/asteroids/asteroid2.png');
        this.load.image('asteroid3', 'assets/games/asteroids/asteroid3.png');
        this.load.image('ship', 'assets/games/asteroids/ship.png');
    }

    create()
    {
        this.ship = this.add.image(640, 500, 'ship').setRotation(-Math.PI / 2).setDepth(100);

        for (let y = 0; y < this.scale.height + 128; y += 8)
        {
            this.update(0, 16.7);
        }
    }

    update (time, delta)
    {
        const { width, height } = this.scale;
        const d = delta / 2;
        this.acc += d;
        this.dist += d;

        this.ship.setPosition(
            640 + 64 * Math.cos(this.dist / 500),
            500 + 64 * Math.sin(this.dist / 487)
        );

        // Advance landscape.
        const color = new Phaser.Display.Color();
        for (const row of this.rows)
        {
            if (row[0].y > height + 128)
            {
                for (const asteroid of row)
                {
                    asteroid.destroy();
                }
                this.rows = this.rows.filter(r => r !== row);
            }
            for (const asteroid of row)
            {
                asteroid.y += d;
                color.gray((asteroid.landscapeTint + 0.75 - 0.35 * asteroid.depth * 8 / height) * 255);
                asteroid.setTint(color.color);
            }
        }

        const configA = {
            noiseCells: [ 4, 3, 4, 4 ],
            noiseWrap: [ 4, 9, 4, 4 ],
            noiseIterations: 3
        };

        if (this.acc > 8)
        {
            this.acc -= 8;

            for (const row of this.rows)
            {
                for (const asteroid of row)
                {
                    asteroid.depth++;
                }
            }

            const row = [];
            this.rows.push(row);
            for (let x = 0; x <= width; x += 32)
            {
                const rotation = Phaser.Math.Hash(x + this.dist - 1) * Math.PI * 2;
                const dy = Phaser.Math.HashCell([x / width, this.dist / height, 0, 0], configA);
                const asteroidNumber = Math.ceil(Phaser.Math.Hash(x + this.dist - 2) * 3);
                color.gray(255 * (0.5 + dy * 0.5));

                const asteroid = this.add.image(
                    x,
                    dy * -128 - 64,
                    `asteroid${asteroidNumber}`
                )
                .setScale(2)
                .setRotation(rotation)
                .setTintMode(Phaser.TintModes.HARD_LIGHT);
                asteroid.landscapeTint = dy * 0.25;
                row.push(asteroid);
            }
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > hash simplex] hash simplex landscape ==========
class Example extends Phaser.Scene
{
    cursors;
    isoWidth = 16;
    isoHeight = 8;
    isoboxes = [];
    scroll = { x: 0, y: 0 };
    scrollSpeed = 0.5; // Increase this to explore further!
    simplexConfig = {
        noiseCells: [ 4, 3 ],
        noiseIterations: 6,
        noiseContributionPower: 1.5,
        noiseWarpAmount: 0.1,
        noiseWarpIterations: 4
    };
    ramp;
    tempColor = new Phaser.Display.Color();
    lightBlue = new Phaser.Display.Color(167, 147, 255);
    darkBlue = new Phaser.Display.Color(91, 127, 191);

    create()
    {
        const { width, height } = this.scale;

        let offsetX = 0;
        for (let y = 0; y < height + 64; y += this.isoHeight)
        {
            offsetX = (y / this.isoHeight) % 2 == 0 ? this.isoWidth / 2 : 0;
            for (let x = 0; x <= width; x += this.isoWidth)
            {
                const isobox = this.add.isobox(x + offsetX, y, this.isoWidth);
                this.isoboxes.push(isobox);
            }
        }

        this.ramp = new Phaser.Display.ColorRamp(this, [
            {
                // Ocean
                colorStart: 0x00007f,
                colorEnd: 0x3fbfff,
                size: 0.5,
                middle: 0.7
            },
            {
                // Shoreline
                colorStart: 0x8faf6f,
                colorEnd: 0xafef4f,
                size: 0.05
            },
            {
                // Greenery
                colorStart: 0x00af00,
                colorEnd: 0x005f4f,
                size: 0.3
            },
            {
                // Stone
                colorStart: 0x9f8f6f,
                colorEnd: 0x8f9faf,
                size: 0.1
            },
            {
                // Snow
                colorStart: 0xefefef,
                colorEnd: 0xffffff,
                size: 0.4
            },
        ], false);

        this.cursors = this.input.keyboard.createCursorKeys();

        this.updateLand();
    }

    update (time, delta)
    {
        let down = false;
        let { x, y } = this.scroll;

        if (this.cursors.left.isDown)
        {
            x -= this.scrollSpeed;
            down = true;
        }
        else if (this.cursors.right.isDown)
        {
            x += this.scrollSpeed;
            down = true;
        }

        if (this.cursors.up.isDown)
        {
            y -= this.scrollSpeed;
            down = true;
        }
        else if (this.cursors.down.isDown)
        {
            y += this.scrollSpeed;
            down = true;
        }

        if (down)
        {
            this.scroll.x = x;
            this.scroll.y = y;
            this.updateLand();
        }
    }

    updateLand ()
    {
        const { simplexConfig, ramp, isoWidth, tempColor, lightBlue, darkBlue } = this;
        const { width, height } = this.scale;
        const { x: sx, y: sy } = this.scroll;

        for (const isobox of this.isoboxes)
        {
            let { x, y } = isobox;
            x += sx;
            y += sy;
            let value = Phaser.Math.HashSimplex([ x / width / 8, y / height / 8 ], simplexConfig);

            const col = ramp.getColor(Math.min(1, Math.max(0, value * 0.5 + 0.5)));
            tempColor.setFromRGB(col);
            const colTop = tempColor.color;

            tempColor.redGL *= lightBlue.redGL;
            tempColor.greenGL *= lightBlue.greenGL;
            tempColor.blueGL *= lightBlue.blueGL;
            const colLeft = tempColor.color;

            tempColor.setFromRGB(col);
            tempColor.redGL *= darkBlue.redGL;
            tempColor.greenGL *= darkBlue.greenGL;
            tempColor.blueGL *= darkBlue.blueGL;
            const colRight = tempColor.color;

            isobox.setSize(isoWidth, Math.max(0, 48 * value) + 4)
            .setFillStyle(colTop, colLeft, colRight);
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > hash simplex] hash simplex points ==========
class Example extends Phaser.Scene
{
    color = new Phaser.Display.Color();
    noiseConfigX = {
        noiseCells: [ 16, 9, 4 ],
        noiseSeed: [ 2, 3, 4 ]
    };
    noiseConfigY = { ...this.noiseConfigX, noiseSeed: [ 5, 6, 7 ] };
    rectangles = [];

    create()
    {
        const { width, height } = this.scale;

        // Increase step to 16 or 32 to decrease count if performance is unacceptable.
        const step = 8;

        for (let y = 0; y <= height; y += step)
        {
            for (let x = 0; x <= width; x += step)
            {
                const vector = [ x / width, y / height ];
                const rectangle = this.add.rectangle(x, y, 4, 4, 0xff0000);
                rectangle.baseVector = [ x, y ];
                rectangle.noiseVector = vector;
                this.rectangles.push(rectangle);
            }
        }
    }

    update(time)
    {
        // Update pre-existing configs,
        // because creating many objects is expensive.
        this.noiseConfigX.noiseFlow = time / 1000;
        this.noiseConfigY.noiseFlow = time / 1000;
        const noiseConfigX = this.noiseConfigX;
        const noiseConfigY = this.noiseConfigY;
        const color = this.color;

        const { width, height } = this.scale;

        for (const rectangle of this.rectangles)
        {
            const vector = rectangle.noiseVector;
            const hashX = Phaser.Math.HashSimplex(vector, noiseConfigX);
            const hashY = Phaser.Math.HashSimplex(vector, noiseConfigY);

            rectangle.x = rectangle.baseVector[0] + hashX * 8;
            rectangle.y = rectangle.baseVector[1] + hashY * 8;

            color.setGLTo(
                hashX / 2 + (rectangle.baseVector[0] / width) - (rectangle.baseVector[1] / height / 2),
                (rectangle.baseVector[1] / height) - (rectangle.baseVector[0] / width / 2),
                0.5 + hashY / 2
            );
            rectangle.setFillStyle(color.color);
        }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > hash simplex] hash simplex ==========
class Example extends Phaser.Scene
{
    config = {
        noiseCells: [ 16 / 2, 9 / 2 ],
        noiseIterations: 3,
        noiseWarpAmount: 0.5,
        noiseColorStart: 0x88aaff,
        noiseColorEnd: 0x4466aa,
    };
    leaf;
    noise;

    preload ()
    {
        this.load.image('leaf', 'assets/particles/leaf2.png');
    }

    create()
    {
        const { width, height } = this.scale;

        this.noise = this.add.noisesimplex2d(this.config, width / 2, height / 2, width, height);

        this.leaf = this.add.image(640, 200, 'leaf');

        this.leaf.enableFilters().filters.internal.addGlow(0x88aaff);
    }

    update (time, delta)
    {
        const { width, height } = this.scale;

        this.noise.noiseFlow = time / 500;
        this.config.noiseFlow = this.noise.noiseFlow;

        const contourX = Phaser.Math.HashSimplex([this.leaf.x / width, this.leaf.y / height], config);
        const contourY = Phaser.Math.HashSimplex([this.leaf.x / width, this.leaf.y / height], { ...config, noiseSeed: [ 3, 4 ] }) + 1;

        this.leaf.x += contourX * delta / 64;
        this.leaf.y += contourY * delta / 64;

        const angle = Phaser.Math.Angle.GetShortestDistance(this.leaf.rotation, Math.atan2(contourY, contourX));

        this.leaf.rotation += angle * 0.03;

        if (this.leaf.x < -100 || this.leaf.x > 1500) {
            this.leaf.x = 640;
            this.leaf.y = -100;
        }

        if (this.leaf.y > 900) { this.leaf.y = -100; }
        if (this.leaf.y < -300) { this.leaf.y = -100; }
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-example',
    width: 1280,
    height: 720,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > vec2] add ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        const point = new Phaser.Math.Vector2(0, 300);
        const point2 = new Phaser.Math.Vector2(0, 0);

        for (let angle = 0; point.x < 800; angle += Math.PI / 18)
        {
            graphics.fillPointShape(point, 20);

            point2.set(20, Math.cos(angle) * 40);

            point.add(point2);
        }
    }
}

const config = {
    width: 800,
    height: 600,
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > vec2] divide ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        this.input.on('pointermove', pointer =>
        {
            this.redraw(1.01 + pointer.x / 800, 1.01 + pointer.y / 600);
        });

        this.redraw(1.2, 1.2);
    }

    redraw (divX, divY)
    {
        this.graphics.clear();

        const point = new Phaser.Math.Vector2(800, 600);

        while (point.x > 10 || point.y > 10)
        {
            this.graphics.fillPointShape(point, 20);

            point.x /= divX;
            point.y /= divY;
        }
    }
}

const config = {
    width: 800,
    height: 600,
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > vec2] dot ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.angle = 0;

        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x2266aa } });

        this.point = new Phaser.Math.Vector2(250, 0);
        this.point2 = new Phaser.Math.Vector2(250, 0);

        this.text = this.add.text(30, 30, '');

        this.input.on('pointermove', (pointer) => {

            this.point2.copy(pointer);

            this.point2.x -= 400;
            this.point2.y -= 300;

        });
    }

    update ()
    {
        const graphics = this.graphics;

        graphics.clear();

        this.angle += 0.005;

        //  Vector starting at 0/0
        this.point.set(Math.cos(this.angle) * 250, Math.sin(this.angle) * 250);

        // drawn from the center (as if center was 0/0)
        graphics.lineBetween(400, 300, 400 + this.point.x, 300 + this.point.y);

        graphics.lineStyle(2, 0x00aa00);
        graphics.lineBetween(400, 300, 400 + this.point2.x, 300 + this.point2.y);

        const dotProduct = this.point.dot(this.point2);

        const area = this.point.length() * this.point2.length();

        const angleBetween = Math.acos(dotProduct / area);

        // only used to determine arc direction
        const cross = this.point.cross(this.point2);

        graphics.lineStyle(2, 0xaa0000);
        graphics.beginPath();
        graphics.arc(400, 300, 100, this.angle, this.angle + (cross < 0 ? -angleBetween : angleBetween));
        graphics.strokePath();

        this.text.setText([
            'Dot product: ' + dotProduct,
            'Normalized dot product: ' + dotProduct / area,
            'Angle between vectors: ' + Phaser.Math.RadToDeg(angleBetween),
            'Pointer is ' + (dotProduct > 0 ? 'in front of' : 'behind') + ' the blue vector direction'
        ]);
    }
}

const config = {
    width: 800,
    height: 600,
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > vec2] multiply ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        this.input.on('pointermove', pointer =>
        {
            this.redraw(1.01 + pointer.x / 800, 1.01 + pointer.y / 600);
        });

        this.redraw(1.2, 1.2);
    }

    redraw (mulX, mulY)
    {
        this.graphics.clear();

        const point = new Phaser.Math.Vector2(8, 6);

        while (point.x < 800 && point.y < 600)
        {
            this.graphics.fillPointShape(point, 20);

            point.x *= mulX;
            point.y *= mulY;
        }
    }
}

const config = {
    width: 800,
    height: 600,
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > vec2] normalize ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 3, color: 0x2266aa } });

        this.point = new Phaser.Math.Vector2(250, 0);

        this.text = this.add.text(50, 50, '');

        this.input.on('pointermove', pointer =>
        {
            //  Set relative to center
            this.point.x = pointer.x - 400;
            this.point.y = pointer.y - 300;

            this.redraw();
        });

        this.redraw();
    }

    redraw ()
    {
        this.graphics.clear();

        // normalized point will always have a magnitude of 1
        this.point.normalize();

        this.text.setText('Normalized point: ' + this.point.x + '/' + this.point.y);

        // we can multiply it with desired length to get desired magnitude
        this.point.x *= 200;
        this.point.y *= 200;

        // this will always draw a line that's 200 px long
        this.graphics.lineBetween(400, 300, 400 + this.point.x, 300 + this.point.y);
    }
}

const config = {
    width: 800,
    height: 600,
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > vec2] perp ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 3, color: 0x2266aa } });

        this.point = new Phaser.Math.Vector2(250, -250);

        this.input.on('pointermove', pointer =>
        {
            //  Set relative to center
            this.point.x = pointer.x - 400;
            this.point.y = pointer.y - 300;

            this.redraw();
        });

        this.redraw();
    }

    redraw ()
    {
        this.graphics.clear();

        this.graphics.lineBetween(400, 300, 400 + this.point.x, 300 + this.point.y);

        // rotates the point around 0/0 at 90 degrees towards right
        // the result is a vector perpendicular to the original vector
        this.point.normalizeLeftHand();

        this.graphics.lineStyle(2, 0x00aa00);
        this.graphics.lineBetween(400, 300, 400 + this.point.x, 300 + this.point.y);
    }
}

const config = {
    width: 800,
    height: 600,
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > vec2] rperp ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 3, color: 0x2266aa } });

        this.point = new Phaser.Math.Vector2(250, -250);

        this.input.on('pointermove', pointer =>
        {
            //  Set relative to center
            this.point.x = pointer.x - 400;
            this.point.y = pointer.y - 300;

            this.redraw();
        });

        this.redraw();
    }

    redraw ()
    {
        this.graphics.clear();

        this.graphics.lineBetween(400, 300, 400 + this.point.x, 300 + this.point.y);

        // rotates the point around 0/0 at 90 degrees towards right
        // the result is a vector perpendicular to the original vector
        this.point.normalizeRightHand();

        this.graphics.lineStyle(2, 0x00aa00);
        this.graphics.lineBetween(400, 300, 400 + this.point.x, 300 + this.point.y);
    }
}

const config = {
    width: 800,
    height: 600,
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > vec2] set magnitude ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 3, color: 0x2266aa } });

        this.point = new Phaser.Math.Vector2(Math.random() - 0.5, Math.random() - 0.5);

        this.input.on('pointermove', pointer =>
        {
            this.point.copy(pointer);

            //  Set relative to center
            this.point.x -= 400;
            this.point.y -= 300;

            this.redraw();
        });

        this.redraw();
    }

    redraw ()
    {
        this.graphics.clear();

        this.point.setLength(250);

        this.graphics.lineBetween(400, 300, 400 + this.point.x, 300 + this.point.y);
    }
}

const config = {
    width: 800,
    height: 600,
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [math > vec2] subtract ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        this.points = [];

        this.angle = 0;

        for (let i = 0; i <= 800 / 5; i++)
        {
            this.points.push(new Phaser.Math.Vector2(i * 5));
        }
    }

    update ()
    {
        this.graphics.clear();

        this.angle += 0.05;

        for (let i = 0; i < this.points.length; i++)
        {
            if (this.points[i].x > 0)
            {
                this.points[i].x -= 5;
                this.points[i].y -= Math.sin(this.angle + this.points[i].x / 400 * Math.PI) * 3;
            }
            else
            {
                this.points[i].setTo(800, Math.sin(this.angle) * 150 + 300);
            }

            this.graphics.fillPointShape(this.points[i], 7);
        }
    }
}

const config = {
    width: 800,
    height: 600,
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


