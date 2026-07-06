// ========== [geom > circle] area ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff00ff } });

        const circle = new Phaser.Geom.Circle(40, 575, 25);

        function drawCircle ()
        {
            const area = Phaser.Geom.Circle.Area(circle);

            graphics.fillRect(circle.right + 5, circle.bottom, 50, -area / 50);
            graphics.strokeCircleShape(circle);
        }

        drawCircle(graphics, circle);

        circle.setTo(175, 550, 50);
        drawCircle(graphics, circle);

        circle.setTo(360, 525, 75);
        drawCircle(graphics, circle);

        circle.setTo(595, 500, 100);
        drawCircle(graphics, circle);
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


// ========== [geom > circle] change size ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const circle = new Phaser.Geom.Circle(400, 300, 100);

        const graphics = this.add.graphics({ fillStyle: { color: 0xff0000 } });
        graphics.fillCircleShape(circle);

        circle.diameter = circle.radius;

        graphics.fillStyle(0x00ff00);
        graphics.fillCircleShape(circle);

        circle.radius = 10;

        graphics.fillStyle(0x0000ff);
        graphics.fillCircleShape(circle);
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


// ========== [geom > circle] circumference point ==========
class Example extends Phaser.Scene
{
    a = 0;
    point;
    circle;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x00ff00 } });

        this.circle = new Phaser.Geom.Circle(400, 300, 150);
        this.point = new Phaser.Geom.Rectangle(0, 0, 8, 8);
    }

    update ()
    {
        this.a += 0.04;

        if (this.a >= Phaser.Math.PI2)
        {
            this.a -= Phaser.Math.PI2;
        }

        Phaser.Geom.Circle.CircumferencePoint(this.circle, this.a, this.point);

        this.graphics.clear();
        this.graphics.fillRect(this.point.x - 4, this.point.y - 4, this.point.width, this.point.height);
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


// ========== [geom > circle] circumference ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 3, color: 0xff00ff }, fillStyle: { color: 0x00ff00 } });

        const circle = new Phaser.Geom.Circle(40, 575, 25);

        function drawCircle ()
        {
            const circumference = Phaser.Geom.Circle.Circumference(circle);

            graphics.lineBetween(circle.right + 5, circle.bottom, circle.right + 5, circle.bottom - circumference);
            graphics.fillCircleShape(circle);
        }

        drawCircle(graphics, circle);

        circle.setTo(175, 550, 50);
        drawCircle(graphics, circle);

        circle.setTo(360, 525, 75);
        drawCircle(graphics, circle);

        circle.setTo(595, 500, 100);
        drawCircle(graphics, circle);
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


// ========== [geom > circle] clone ==========
class Example extends Phaser.Scene
{
    circles;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { color: 0x00ff00 } });

        let circle = new Phaser.Geom.Circle(400, 300, 0);

        this.circles = [ circle ];

        for (let i = 0; i < 80; i++)
        {
            circle = Phaser.Geom.Circle.Clone(circle);
            circle.radius += 1;

            Phaser.Geom.Circle.CircumferencePoint(circle, i / 20 * Phaser.Math.PI2, circle);

            this.circles.push(circle);
        }
    }

    update ()
    {
        this.graphics.clear();

        for (let i = 0; i < this.circles.length; i++)
        {
            this.circles[i].radius += 1;
            if (this.circles[i].radius > 800)
            {
                this.circles[i].radius = 0;
            }

            this.graphics.strokeCircleShape(this.circles[i]);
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


// ========== [geom > circle] contains point ==========
class Example extends Phaser.Scene
{
    a = 0;
    graphics;
    point;
    circle;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        this.circle = new Phaser.Geom.Circle(400, 300, 200);
        this.point = new Phaser.Geom.Rectangle(0, 0, 16, 16);
    }

    update ()
    {
        this.a += 0.01;

        if (this.a > Math.PI * 2)
        {
            this.a -= Math.PI * 2;
        }

        this.point.x = 400 - Math.cos(this.a) * 400;
        this.point.y = 300 - Math.sin(this.a * 2) * 300;

        this.graphics.clear();
        this.graphics.strokeCircleShape(this.circle);

        if (Phaser.Geom.Circle.ContainsPoint(this.circle, this.point))
        {
            this.graphics.fillStyle(0xff0000);
        }
        else
        {
            this.graphics.fillStyle(0x0000ff);
        }

        this.graphics.fillRect(this.point.x - 8, this.point.y - 8, this.point.width, this.point.height);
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


// ========== [geom > circle] contains rect ==========
class Example extends Phaser.Scene
{
    a = 0;
    graphics;
    rect;
    circle;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        this.circle = new Phaser.Geom.Circle(400, 300, 250);
        this.rect = new Phaser.Geom.Rectangle(0, 0, 100, 100);
    }

    update ()
    {
        this.a += 0.01;

        if (this.a > Math.PI * 2)
        {
            this.a -= Math.PI * 2;
        }

        this.rect.x = 350 - Math.sin(this.a * 2) * 350;
        this.rect.y = 250 - Math.cos(this.a) * 250;

        this.graphics.clear();
        this.graphics.strokeCircleShape(this.circle);

        if (Phaser.Geom.Circle.ContainsRect(this.circle, this.rect))
        {
            this.graphics.fillStyle(0xff0000);
        }
        else
        {
            this.graphics.fillStyle(0x0000ff);
        }

        this.graphics.fillRectShape(this.rect);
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


// ========== [geom > circle] contains ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0xff0000 } });

        const circle = new Phaser.Geom.Circle(400, 300, 200);

        graphics.fillCircleShape(circle);

        this.input.on('pointermove', pointer =>
        {

            graphics.clear();

            if (circle.contains(pointer.x, pointer.y))
            {
                graphics.fillStyle(0x00ff00);
            }
            else
            {
                graphics.fillStyle(0xff0000);
            }

            graphics.fillCircleShape(circle);

        });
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


// ========== [geom > circle] copy from ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x00ff00, alpha: 0.1 } });

        const circles = [];

        for (let x = 0; x < 8; x++)
        {
            circles[x] = [];
            for (let y = 0; y < 6; y++)
            {
                circles[x][y] = new Phaser.Geom.Circle(50 + x * 100, 50 + y * 100, 50);
            }
        }

        const bigCircle = new Phaser.Geom.Circle(400, 300, 250);

        this.input.on('pointerdown', pointer =>
        {
            const x = Math.floor(pointer.x / 100);
            const y = Math.floor(pointer.y / 100);

            Phaser.Geom.Circle.CopyFrom(bigCircle, circles[x][y]);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            for (let x = 0; x < 8; x++)
            {
                for (let y = 0; y < 6; y++)
                {
                    graphics.fillCircleShape(circles[x][y]);
                }
            }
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


// ========== [geom > circle] create ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const circle = new Phaser.Geom.Circle(400, 300, 100);

        const graphics = this.add.graphics({ fillStyle: { color: 0xff0000 } });
        graphics.fillCircleShape(circle);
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


// ========== [geom > circle] equals ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x00ff00 } });

        const circles = [];

        for (let x = 0; x < 8; x++)
        {
            for (let y = 0; y < 6; y++)
            {
                const size = Phaser.Math.Between(1, 5) * 10;
                circles.push(new Phaser.Geom.Circle(50 + x * 100, 50 + y * 100, size));
            }
        }

        const mouseCircle = new Phaser.Geom.Circle(-50, -50, 50);

        this.input.on('pointermove', pointer =>
        {

            // round position to 25 pixels
            const x = Math.round(pointer.x / 25) * 25;
            const y = Math.round(pointer.y / 25) * 25;

            mouseCircle.setPosition(x, y);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            let strokeRed = false;

            for (let i = 0; i < circles.length; i++)
            {
                graphics.fillCircleShape(circles[i]);
                strokeRed = strokeRed || Phaser.Geom.Circle.Equals(mouseCircle, circles[i]);
            }

            if (strokeRed)
            {
                graphics.lineStyle(5, 0xff0000);
            }
            else
            {
                graphics.lineStyle(5, 0x0000ff);
            }

            graphics.strokeCircleShape(mouseCircle);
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


// ========== [geom > circle] get bounds ==========
class Example extends Phaser.Scene
{
    a = 0;
    graphics;
    bounds;
    circle;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000ff }, fillStyle: { color: 0x00ff00 }});

        this.circle = new Phaser.Geom.Circle(400, 300, 50);

        // if we omit the out parameter, we get a new Rectangle instance
        this.bounds = Phaser.Geom.Circle.GetBounds(this.circle);
    }

    update ()
    {
        this.a += 0.01;

        if (this.a > Math.PI * 2)
        {
            this.a -= Math.PI * 2;
        }

        this.circle.x = 400 - Math.cos(this.a) * 350;
        this.circle.y = 300 - Math.sin(this.a * 2) * 250;
        this.circle.radius = Math.sin(this.a) * Math.sin(this.a) * 50;

        // or we can supply a Rectangle instance to modify
        Phaser.Geom.Circle.GetBounds(this.circle, this.bounds);

        this.graphics.clear();

        this.graphics.fillCircleShape(this.circle);

        this.graphics.strokeRectShape(this.bounds);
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


// ========== [geom > circle] get point at ==========
class Example extends Phaser.Scene
{
    a = 0;
    point;
    circle;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        this.circle = new Phaser.Geom.Circle(400, 300, 200);
        this.point = new Phaser.Geom.Rectangle(0, 0, 16, 16);
    }

    update ()
    {
        this.a += 0.005;

        if (this.a > 1)
        {
            this.a = 0;
        }

        this.circle.getPoint(this.a, this.point);

        this.graphics.clear();
        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeCircleShape(this.circle);

        this.graphics.fillStyle(0xff00ff);
        this.graphics.fillRect(this.point.x - 8, this.point.y - 8, this.point.width, this.point.height);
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


// ========== [geom > circle] get points ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        const circle = new Phaser.Geom.Circle(400, 300, 170);

        const points = circle.getPoints(32);

        for (let i = 0; i < points.length; i++)
        {
            const p = points[i];

            graphics.fillRect(p.x - 4, p.y - 4, 8, 8);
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


// ========== [geom > circle] get random point ==========
class Example extends Phaser.Scene
{
    index = 0;
    points;
    graphics;
    circle;

    create ()
    {
        this.circle = new Phaser.Geom.Circle(400, 300, 250);

        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        this.points = [];

        for (let i = 0; i < 25; i++)
        {
            // if we omit a parameter, new Point instance will be created and returned
            this.points.push(this.circle.getRandomPoint());
        }
    }

    update ()
    {
        this.index = ++this.index % 25;

        // we can also supply an instance of Point that will be modified
        this.circle.getRandomPoint(this.points[this.index]);

        this.graphics.clear();
        this.graphics.strokeCircleShape(this.circle);

        for (let i = 0; i < 25; i++)
        {
            const p = this.points[i];
            this.graphics.fillRect(p.x - 4, p.y - 4, 8, 8);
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


// ========== [geom > circle] is empty ==========
class Example extends Phaser.Scene
{
    circles;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { color: 0x00ff00 }, fillStyle: { color: 0x00ff00 }});

        this.circles = [];

        for (let y = 0; y < 6; y++)
        {
            for (let x = 0; x < 8; x++)
            {
                this.circles.push(new Phaser.Geom.Circle(50 + x * 100, 50 + y * 100, Phaser.Math.Between(-50, 50)));
            }
        }
    }

    update ()
    {
        this.graphics.clear();

        for (let i = 0; i < this.circles.length; i++)
        {
            const circle = this.circles[i];

            circle.radius += 0.5;
            if (circle.radius >= 50)
            {
                circle.radius -= 100;
            }

            if (!circle.isEmpty())
            {
                this.graphics.fillCircleShape(circle);
            }
            else
            {
                this.graphics.strokeCircleShape(circle);
            }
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


// ========== [geom > circle] offset point ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const circle = new Phaser.Geom.Circle(50, 300, 50);

        const graphics = this.add.graphics({ lineStyle: { color: 0x00ff00 } });
        graphics.strokeCircleShape(circle);

        const point = new Phaser.Math.Vector2(Math.cos(Math.PI / 4) * 100, Math.sin(Math.PI / 4) * 100);

        for (let i = 0; i < 10; i++)
        {
            Phaser.Geom.Circle.OffsetPoint(circle, point);

            graphics.strokeCircleShape(circle);

            point.y *= -1;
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


// ========== [geom > circle] offset ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const circle = new Phaser.Geom.Circle(350, 150, 50);

        const graphics = this.add.graphics({ lineStyle: { color: 0x00ff00 } });
        graphics.strokeCircleShape(circle);

        for (let i = 0; i < 10; i++)
        {
            const angle = i / 10 * Phaser.Math.PI2;

            const xOffset = Math.cos(angle) * circle.diameter;
            const yOffset = Math.sin(angle) * circle.diameter;

            Phaser.Geom.Circle.Offset(circle, xOffset, yOffset);

            graphics.strokeCircleShape(circle);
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


// ========== [geom > circle] properties ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const circle = new Phaser.Geom.Circle(400, 300, 100);

        const graphics = this.add.graphics({ lineStyle: { color: 0xff0000 } });
        graphics.strokeCircleShape(circle);

        graphics.lineStyle(1, 0x00ff00);
        graphics.lineBetween(circle.x, circle.y, circle.x + circle.radius, circle.y);

        graphics.strokeRect(circle.left, circle.top, circle.diameter, circle.diameter);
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


// ========== [geom > circle] set empty ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x00ff00 } });

        const circles = [];

        for (let x = 0; x < 8; x++)
        {
            circles[x] = [];
            for (let y = 0; y < 6; y++)
            {
                circles[x][y] = new Phaser.Geom.Circle(50 + x * 100, 50 + y * 100, 50);
            }
        }

        this.input.on('pointerdown', pointer =>
        {
            const x = Math.floor(pointer.x / 100);
            const y = Math.floor(pointer.y / 100);

            circles[x][y].setEmpty();

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            for (let x = 0; x < 8; x++)
            {
                for (let y = 0; y < 6; y++)
                {
                    graphics.fillCircleShape(circles[x][y]);
                }
            }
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


// ========== [geom > circle] set position ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const circle = new Phaser.Geom.Circle(0, 0, 75);

        circle.setPosition(400, 200);

        const graphics = this.add.graphics({ lineStyle: { color: 0xff0000 } });
        graphics.strokeCircleShape(circle);

        // move right by radius
        circle.x += circle.radius;

        graphics.lineStyle(1, 0x00ff00);
        graphics.strokeCircleShape(circle);

        // place top-right corner to bottom-left of its previous position
        circle.right = circle.left;
        circle.top = circle.bottom;

        graphics.lineStyle(1, 0x0000ff);
        graphics.strokeCircleShape(circle);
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


// ========== [geom > circle] set to ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const circle = new Phaser.Geom.Circle(10, 10, 10);

        const graphics = this.add.graphics({ lineStyle: { color: 0x00ff00 } });
        graphics.strokeCircleShape(circle);

        for (let i = 0; i < 38; i++)
        {
            circle.setTo(circle.x + 10, circle.y + 10, circle.radius + 10);
            graphics.strokeCircleShape(circle);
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


// ========== [geom > ellipse] adjust size ==========
class Example extends Phaser.Scene
{
    create ()
    {
        //  Our ellipse is centered at 400x300 and is 600px wide by 300px tall
        const ellipse = new Phaser.Geom.Ellipse(400, 300, 600, 300);

        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 } });

        graphics.strokeEllipseShape(ellipse, 64);

        this.input.on('pointermove', pointer =>
        {
        
            ellipse.width = Math.abs(pointer.x - ellipse.x) * 2;
            ellipse.height = Math.abs(pointer.y - ellipse.y) * 2;

            graphics.clear();
            graphics.strokeEllipseShape(ellipse, 64);
        
        });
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


// ========== [geom > ellipse] area ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00aaaa }, fillStyle: { color: 0x0000aa } });

        const ellipse = new Phaser.Geom.Ellipse(400, 300, 250, 150);

        const text = this.add.text(400, 50, '');

        this.input.on('pointermove', pointer =>
        {

            ellipse.setSize(pointer.x, pointer.y);

            redraw();

        });

        redraw();

        function redraw ()
        {

            graphics.clear();

            const area = Phaser.Geom.Ellipse.Area(ellipse);

            const squareSide = Math.sqrt(area);

            graphics.fillRect(0, 0, squareSide, squareSide);

            graphics.strokeEllipseShape(ellipse);

            text.setText(`Ellipse Area: ${area}`);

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


// ========== [geom > ellipse] circumference point ==========
class Example extends Phaser.Scene
{
    angle;

    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        const ellipse = new Phaser.Geom.Ellipse(400, 300, 250, 150);

        let circumferencePoint = new Phaser.Math.Vector2(275, 300);
        const centerPoint = new Phaser.Math.Vector2(400, 300);

        const line = new Phaser.Geom.Line(400, 300, 275, 300);

        const text1 = this.add.text(20, 50, 'Circumference Point:');
        const text2 = this.add.text(20, 75, 'Angle:');

        this.input.on('pointermove', pointer =>
        {

            this.angle = Phaser.Math.Angle.Between(400, 300, pointer.x, pointer.y);

            circumferencePoint = Phaser.Geom.Ellipse.CircumferencePoint(ellipse, this.angle);

            line.x2 = circumferencePoint.x;
            line.y2 = circumferencePoint.y;

            text1.setText(`Circumference Point: (${circumferencePoint.x}, ${circumferencePoint.y})`);
            text2.setText(`Angle: ${this.angle}`);

            graphics.fillPointShape(circumferencePoint, 20);

            draw();
        });

        draw();

        function draw ()
        {
            graphics.clear();
            graphics.lineStyle(2, 0x00aaaa);
            graphics.strokeEllipseShape(ellipse);
            graphics.strokeLineShape(line);
            graphics.fillPointShape(centerPoint, 10);
            graphics.fillPointShape(circumferencePoint, 20);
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


// ========== [geom > ellipse] circumference ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const ellipse = new Phaser.Geom.Ellipse(400, 300, 250, 150);

        const text = this.add.text(400, 50, '');

        this.input.on('pointermove', pointer =>
        {

            ellipse.setSize(pointer.x, pointer.y);

            redraw();

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            const circumference = Phaser.Geom.Ellipse.Circumference(ellipse);

            // calculate side size for a square with the same circumference
            const squareSide = circumference / 4;

            graphics.lineStyle(2, 0x0000aa);
            graphics.strokeRect(400 - squareSide / 2, 300 - squareSide / 2, squareSide, squareSide);

            // calculate radius for a circle with the same circumference
            const circleRadius = circumference / (2 * Math.PI);

            graphics.lineStyle(2, 0x00aa00);
            graphics.strokeCircle(400, 300, circleRadius);

            graphics.lineStyle(2, 0x00aaaa);

            graphics.strokeEllipseShape(ellipse);

            text.setText(`Ellipse Circumference: ${circumference}`);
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


// ========== [geom > ellipse] clone ==========
class Example extends Phaser.Scene
{
    ellipses;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { color: 0x00aaaa } });

        let ellipse = new Phaser.Geom.Ellipse(400, 300, 0, 0);

        this.ellipses = [ ellipse ];

        for (let i = 0; i < 80; i++)
        {
            ellipse = Phaser.Geom.Ellipse.Clone(ellipse);
            ellipse.width += 1.5;
            ellipse.height += 0.7;

            Phaser.Geom.Ellipse.CircumferencePoint(ellipse, i / 20 * Phaser.Math.PI2, ellipse);

            this.ellipses.push(ellipse);
        }
    }

    update ()
    {
        this.graphics.clear();

        for (let i = 0; i < this.ellipses.length; i++)
        {
            this.ellipses[i].width += 1.5;
            this.ellipses[i].height += 0.7;

            if (this.ellipses[i].width > 800)
            {
                this.ellipses[i].width = 0;
                this.ellipses[i].height = 0;
            }

            this.graphics.strokeEllipseShape(this.ellipses[i]);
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


// ========== [geom > ellipse] contains point ==========
class Example extends Phaser.Scene
{
    a = 0;
    graphics;
    point;
    ellipse;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00aaaa } });

        this.ellipse = new Phaser.Geom.Ellipse(400, 300, 600, 250);
        this.point = new Phaser.Geom.Rectangle(0, 0, 16, 16);
    }

    update ()
    {
        this.a += 0.015;

        if (this.a > Math.PI * 4)
        {
            this.a -= Math.PI * 4;
        }

        this.point.x = 400 - Math.cos(this.a / 2) * 400;
        this.point.y = 300 - Math.sin(this.a * 2) * 300;

        this.graphics.clear();

        this.graphics.strokeEllipseShape(this.ellipse);

        if (Phaser.Geom.Ellipse.ContainsPoint(this.ellipse, this.point))
        {
            this.graphics.fillStyle(0xaa0000);
        }
        else
        {
            this.graphics.fillStyle(0x0000aa);
        }

        this.graphics.fillRect(this.point.x - 8, this.point.y - 8, this.point.width, this.point.height);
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


// ========== [geom > ellipse] contains rect ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x0000aa } });

        const ellipse = new Phaser.Geom.Ellipse(400, 300, 400, 250);

        const rect = new Phaser.Geom.Rectangle(400, 300, 150, 100);

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Rectangle.CenterOn(rect, pointer.x, pointer.y);

            redraw();

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.fillRectShape(rect);

            if (Phaser.Geom.Ellipse.ContainsRect(ellipse, rect))
            {
                graphics.lineStyle(2, 0xaa0000);
            }
            else
            {
                graphics.lineStyle(2, 0x00aaaa);
            }

            graphics.strokeEllipseShape(ellipse, 64);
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


// ========== [geom > ellipse] contains ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00aaaa } });

        const ellipse = new Phaser.Geom.Ellipse(400, 300, 400, 250);

        graphics.strokeEllipseShape(ellipse);

        this.input.on('pointermove', pointer =>
        {

            graphics.clear();

            if (ellipse.contains(pointer.x, pointer.y))
            {
                graphics.lineStyle(2, 0xaa0000);
            }
            else
            {
                graphics.lineStyle(2, 0x00aaaa);
            }

            graphics.strokeEllipseShape(ellipse);

        });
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


// ========== [geom > ellipse] copy from ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00aaaa } });

        const pointerEllipse = new Phaser.Geom.Ellipse(400, 300, 400, 300);

        const ellipses = [];

        for (let k = 0; k < 30; k++)
        {
            ellipses.push(new Phaser.Geom.Ellipse(0, 0, 0, 0));
        }

        let i = 0;

        this.input.on('pointermove', pointer =>
        {

            pointerEllipse.setTo(pointer.x, pointer.y, pointer.x / 8, pointer.y / 6);

            Phaser.Geom.Ellipse.CopyFrom(pointerEllipse, ellipses[i]);

            i = (i + 1) % ellipses.length;

            graphics.clear();

            graphics.strokeEllipseShape(pointerEllipse);

            for (let j = 0; j < ellipses.length; j++)
            {

                ellipses[j].width *= 1.1;
                ellipses[j].height *= 1.1;

                graphics.strokeEllipseShape(ellipses[j]);

            }

        });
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


// ========== [geom > ellipse] create ellipse ==========
class Example extends Phaser.Scene
{
    create ()
    {
        //  Our ellipse is centered at 400x300 and is 600px wide by 300px tall
        const ellipse = new Phaser.Geom.Ellipse(400, 300, 600, 300);

        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 } });

        graphics.strokeEllipseShape(ellipse, 64);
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


// ========== [geom > ellipse] equals ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x00aaaa } });

        const ellipses = [];

        for (let x = 0; x < 8; x++)
        {
            for (let y = 0; y < 6; y++)
            {
                const width = Phaser.Math.Between(4, 5) * 20;
                const height = Phaser.Math.Between(4, 5) * 20;

                ellipses.push(new Phaser.Geom.Ellipse(50 + x * 100, 50 + y * 100, width, height));
            }
        }

        const mouseEllipse = new Phaser.Geom.Ellipse(-50, -50, 100, 80);

        this.input.on('pointermove', pointer =>
        {

            // round position to (100 * n + 50) pixels
            const x = Math.floor(pointer.x / 100) * 100 + 50;
            const y = Math.floor(pointer.y / 100) * 100 + 50;

            mouseEllipse.setPosition(x, y);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            let strokeRed = false;

            for (let i = 0; i < ellipses.length; i++)
            {
                graphics.fillEllipseShape(ellipses[i]);
                strokeRed = strokeRed || Phaser.Geom.Ellipse.Equals(mouseEllipse, ellipses[i]);
            }

            if (strokeRed)
            {
                graphics.lineStyle(5, 0xaa0000);
            }
            else
            {
                graphics.lineStyle(5, 0x0000aa);
            }

            graphics.strokeEllipseShape(mouseEllipse);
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


// ========== [geom > ellipse] get bounds ==========
class Example extends Phaser.Scene
{
    a = 0;
    graphics;
    bounds;
    ellipse;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa }, fillStyle: { color: 0x00aaaa }});

        this.ellipse = new Phaser.Geom.Ellipse(400, 300, 250, 150);

        // if we omit the out parameter, we get a new Rectangle instance
        this.bounds = Phaser.Geom.Ellipse.GetBounds(this.ellipse);
    }

    update ()
    {
        this.a += 0.01;

        if (this.a > Math.PI * 4)
        {
            this.a -= Math.PI * 4;
        }

        this.ellipse.x = 400 - Math.cos(this.a / 2) * 300;
        this.ellipse.y = 300 - Math.sin(this.a * 2) * 200;
        this.ellipse.width = Math.sin(this.a) * Math.sin(this.a) * 300;
        this.ellipse.height = Math.cos(this.a) * Math.sin(this.a) * 300;

        // or we can supply a Rectangle instance to modify
        Phaser.Geom.Ellipse.GetBounds(this.ellipse, this.bounds);

        this.graphics.clear();

        this.graphics.fillEllipseShape(this.ellipse);

        this.graphics.strokeRectShape(this.bounds);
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


// ========== [geom > ellipse] get major radius ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x00aaaa }, lineStyle: { width: 2, color: 0xaa0000 } });

        const ellipse = new Phaser.Geom.Ellipse(400, 300, 200, 100);

        this.input.on('pointermove', pointer =>
        {

            ellipse.setSize(pointer.x, pointer.y);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.fillEllipseShape(ellipse);

            const majorRadius = ellipse.getMajorRadius();

            graphics.strokeCircle(400, 300, majorRadius);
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


// ========== [geom > ellipse] get minor radius ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x00aaaa }, lineStyle: { width: 2, color: 0xaa0000 } });

        const ellipse = new Phaser.Geom.Ellipse(400, 300, 200, 100);

        this.input.on('pointermove', pointer =>
        {

            ellipse.setSize(pointer.x, pointer.y);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.fillEllipseShape(ellipse);

            const minorRadius = ellipse.getMinorRadius();

            graphics.strokeCircle(400, 300, minorRadius);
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


// ========== [geom > ellipse] get point at ==========
class Example extends Phaser.Scene
{
    a = 0;
    point;
    ellipse;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        this.ellipse = new Phaser.Geom.Ellipse(400, 300, 600, 300);
        this.point = new Phaser.Geom.Rectangle(0, 0, 16, 16);
    }

    update ()
    {
        this.a += 0.005;

        if (this.a > 1)
        {
            this.a = 0;
        }

        this.ellipse.getPoint(this.a, this.point);

        this.graphics.clear();
        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeEllipseShape(this.ellipse, 64);

        this.graphics.fillStyle(0xff00ff);
        this.graphics.fillRect(this.point.x - 8, this.point.y - 8, this.point.width, this.point.height);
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


// ========== [geom > ellipse] get points ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        const ellipse = new Phaser.Geom.Ellipse(400, 300, 600, 300);

        const points = ellipse.getPoints(32);

        for (let i = 0; i < points.length; i++)
        {
            const p = points[i];

            graphics.fillRect(p.x - 4, p.y - 4, 8, 8);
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


// ========== [geom > ellipse] get random point ==========
class Example extends Phaser.Scene
{
    index = 0;
    points;
    graphics;
    ellipse;

    create ()
    {
        this.ellipse = new Phaser.Geom.Ellipse(400, 300, 400, 250);

        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00aaaa }, fillStyle: { color: 0xff0000 }});

        this.points = [];

        for (let i = 0; i < 25; i++)
        {
            // if we omit a parameter, new Point instance will be created and returned
            this.points.push(this.ellipse.getRandomPoint());
        }
    }

    update ()
    {
        this.index = ++this.index % 25;

        // we can also supply an instance of Point that will be modified
        this.ellipse.getRandomPoint(this.points[this.index]);

        this.graphics.clear();
        this.graphics.strokeEllipseShape(this.ellipse);

        for (let i = 0; i < 25; i++)
        {
            const p = this.points[i];
            this.graphics.fillRect(p.x - 4, p.y - 4, 8, 8);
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


// ========== [geom > ellipse] is empty ==========
class Example extends Phaser.Scene
{
    ellipses;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { color: 0x00aaaa }, fillStyle: { color: 0x00aaaa }});

        this.ellipses = [];

        for (let y = 0; y < 5; y++)
        {
            for (let x = 0; x < 5; x++)
            {
                const relativeSize = Math.random() * 2 - 1;

                const ellipse = new Phaser.Geom.Ellipse(80 + x * 160, 60 + y * 120, relativeSize * 160, relativeSize * 120);

                this.ellipses.push(ellipse);
            }
        }
    }

    update ()
    {
        this.graphics.clear();

        for (let i = 0; i < this.ellipses.length; i++)
        {
            const ellipse = this.ellipses[i];

            ellipse.width += 0.8;
            ellipse.height += 0.6;

            if (ellipse.width >= 160 || ellipse.height >= 120)
            {
                ellipse.setSize(-160, -120);
            }

            if (!ellipse.isEmpty())
            {
                this.graphics.fillEllipseShape(ellipse);
            }
            else
            {
                this.graphics.strokeEllipseShape(ellipse);
            }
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


// ========== [geom > ellipse] move ellipse ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const ellipse = new Phaser.Geom.Ellipse(400, 300, 300, 100);

        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 } }).strokeEllipseShape(ellipse, 64);

        this.input.on('pointermove', pointer =>
        {
        
            ellipse.x = pointer.x;
            ellipse.y = pointer.y;

            //  Redraw it
            graphics.clear();
            graphics.strokeEllipseShape(ellipse, 64);
        
        });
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


// ========== [geom > ellipse] offset point ==========
class Example extends Phaser.Scene
{
    ellipse;
    point;
    step = 0.5;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x00aaaa } });

        this.ellipse = new Phaser.Geom.Ellipse(380, 280, 20, 0);

        this.point = new Phaser.Math.Vector2(20, 0);
    }

    update ()
    {
        if (this.ellipse.y < 600)
        {
            this.graphics.fillEllipseShape(this.ellipse);

            Phaser.Geom.Ellipse.OffsetPoint(this.ellipse, this.point);

            Phaser.Math.Rotate(this.point, this.step);

            this.ellipse.width = this.point.x;
            this.ellipse.height = this.point.y;

            this.step *= 0.996;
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


// ========== [geom > ellipse] offset ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const ellipse = new Phaser.Geom.Ellipse(320, 225, 170, 50);

        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00aaaa } });

        graphics.strokeEllipseShape(ellipse);

        for (let i = 0; i < 10; i++)
        {
            const angle = i / 10 * Phaser.Math.PI2;

            const xOffset = Math.cos(angle) * ellipse.width;
            const yOffset = Math.sin(angle) * ellipse.height;

            Phaser.Geom.Ellipse.Offset(ellipse, xOffset, yOffset);

            graphics.strokeEllipseShape(ellipse);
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


// ========== [geom > ellipse] properties ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const ellipse = new Phaser.Geom.Ellipse(400, 300, 250, 150);

        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00aaaa } });
        graphics.strokeEllipseShape(ellipse);

        graphics.lineStyle(2, 0x00aa00);
        graphics.lineBetween(ellipse.x, ellipse.y, ellipse.right, ellipse.bottom);

        graphics.strokeRect(ellipse.left, ellipse.top, ellipse.width, ellipse.height);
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


// ========== [geom > ellipse] set empty ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x00aaaa } });

        const ellipses = [];

        for (let x = 0; x < 10; x++)
        {
            ellipses[x] = [];
            for (let y = 0; y < 10; y++)
            {
                ellipses[x][y] = new Phaser.Geom.Ellipse(40 + x * 80, 30 + y * 60, 80, 60);
            }
        }

        this.input.on('pointerdown', pointer =>
        {
            const x = Math.floor(pointer.x / 80);
            const y = Math.floor(pointer.y / 60);

            ellipses[x][y].setEmpty();

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            for (let x = 0; x < 10; x++)
            {
                for (let y = 0; y < 10; y++)
                {
                    graphics.fillEllipseShape(ellipses[x][y]);
                }
            }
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


// ========== [geom > ellipse] set position ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const ellipse = new Phaser.Geom.Ellipse(0, 0, 200, 120);

        ellipse.setPosition(300, 200);

        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xff0000 } });
        graphics.strokeEllipseShape(ellipse);

        // move right by width
        ellipse.x += ellipse.width;

        graphics.lineStyle(2, 0x00ff00);
        graphics.strokeEllipseShape(ellipse);

        // place top-right corner to bottom-left of its previous position
        ellipse.right = ellipse.left;
        ellipse.top = ellipse.bottom;

        graphics.lineStyle(2, 0x0000ff);
        graphics.strokeEllipseShape(ellipse);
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


// ========== [geom > ellipse] set size ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const ellipse = new Phaser.Geom.Ellipse(400, 300);

        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00aaaa } });

        for (let i = 0; i < 26; i++)
        {
            ellipse.setSize(i * 32, i * 24);

            // stroke with increasing smoothness
            graphics.strokeEllipseShape(ellipse, 32 + i);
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


// ========== [geom > ellipse] set to ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const ellipse = new Phaser.Geom.Ellipse(400, 5, 10, 10);

        const graphics = this.add.graphics({ lineStyle: { color: 0x00aaaa } });
        graphics.strokeEllipseShape(ellipse);

        for (let i = 0; i < 37; i++)
        {
            ellipse.setTo(ellipse.x, ellipse.y + 19, ellipse.width + 12, ellipse.height + 6);
            graphics.strokeEllipseShape(ellipse);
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


// ========== [geom > intersects] circle to circle ==========
class Example extends Phaser.Scene
{
    a = 0;
    pointerCircle;
    circle;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0xaa0000} });

        this.circle = new Phaser.Geom.Circle(0, 0, 120);

        this.pointerCircle = new Phaser.Geom.Circle(400, 300, 60);

        this.input.on('pointermove', pointer =>
        {

            this.pointerCircle.x = pointer.x;
            this.pointerCircle.y = pointer.y;

        });
    }

    update ()
    {
        this.a += 0.015;

        if (this.a > Math.PI * 4)
        {
            this.a -= Math.PI * 4;
        }

        this.circle.x = 400 - Math.cos(this.a / 2) * 400;
        this.circle.y = 300 - Math.sin(this.a * 2) * 300;

        this.graphics.clear();
        this.graphics.fillCircleShape(this.circle);

        if (Phaser.Geom.Intersects.CircleToCircle(this.circle, this.pointerCircle))
        {
            this.graphics.lineStyle(4, 0xaa0000);
        }
        else
        {
            this.graphics.lineStyle(4, 0x00aa00);
        }

        this.graphics.strokeCircleShape(this.pointerCircle);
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


// ========== [geom > intersects] get rectangle intersection ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa } });

        const rect = new Phaser.Geom.Rectangle(250, 200, 300, 200);
        const pointerRect = new Phaser.Geom.Rectangle(450, 350, 150, 100);

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Rectangle.CenterOn(pointerRect, pointer.x, pointer.y);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokeRectShape(rect);
            graphics.strokeRectShape(pointerRect);

            const intersection = Phaser.Geom.Intersects.GetRectangleIntersection(rect, pointerRect);

            graphics.lineStyle(2, 0xaa0000);
            graphics.strokeRectShape(intersection);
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


// ========== [geom > intersects] line to circle ==========
class Example extends Phaser.Scene
{
    graphics;
    circle;
    line;

    create ()
    {
        this.graphics = this.add.graphics();

        this.line = new Phaser.Geom.Line(260, 200, 450, 450);

        this.circle = new Phaser.Geom.Circle(300, 400, 60);

        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeLineShape(this.line);
        this.graphics.lineStyle(2, 0xffff00);
        this.graphics.strokeCircleShape(this.circle);

        this.input.on('pointermove', pointer =>
        {

            this.circle.x = pointer.x;
            this.circle.y = pointer.y;

        });
    }

    update ()
    {
        Phaser.Geom.Line.Rotate(this.line, 0.02);

        this.graphics.clear();
        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeLineShape(this.line);

        if (Phaser.Geom.Intersects.LineToCircle(this.line, this.circle))
        {
            this.graphics.lineStyle(2, 0xff0000);
        }
        else
        {
            this.graphics.lineStyle(2, 0xffff00);
        }

        this.graphics.strokeCircleShape(this.circle);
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


// ========== [geom > intersects] line to line ==========
class Example extends Phaser.Scene
{
    graphics;
    line2;
    line1;

    create ()
    {
        this.graphics = this.add.graphics();

        this.line1 = new Phaser.Geom.Line(260, 200, 450, 450);
        this.line2 = new Phaser.Geom.Line(300, 400, 500, 500);

        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeLineShape(this.line1);
        this.graphics.lineStyle(2, 0xffff00);
        this.graphics.strokeLineShape(this.line2);

        this.input.on('pointermove', pointer =>
        {
            this.line2.x2 = pointer.x;
            this.line2.y2 = pointer.y;
        });
    }

    update ()
    {
        Phaser.Geom.Line.Rotate(this.line1, 0.02);

        this.graphics.clear();
        this.graphics.fillStyle(0xffffff);
        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeLineShape(this.line1);

        const p = { x: 0, y: 0 };

        if (Phaser.Geom.Intersects.LineToLine(this.line1, this.line2, p))
        {
            this.graphics.lineStyle(2, 0xff0000);
            this.graphics.fillPointShape(p, 8);
        }
        else
        {
            this.graphics.lineStyle(2, 0xffff00);
        }

        this.graphics.strokeLineShape(this.line2);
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


// ========== [geom > intersects] line to rectangle ==========
class Example extends Phaser.Scene
{
    graphics;
    rect;
    line;

    create ()
    {
        this.graphics = this.add.graphics();

        this.line = new Phaser.Geom.Line(260, 200, 550, 400);
        this.rect = new Phaser.Geom.Rectangle(32, 32, 128, 96);

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Rectangle.CenterOn(this.rect, pointer.x, pointer.y);

        });
    }

    update ()
    {
        Phaser.Geom.Line.Rotate(this.line, 0.01);

        this.graphics.clear();

        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeLineShape(this.line);

        if (Phaser.Geom.Intersects.LineToRectangle(this.line, this.rect))
        {
            this.graphics.lineStyle(2, 0xff0000);
        }
        else
        {
            this.graphics.lineStyle(2, 0xffff00);
        }

        this.graphics.strokeRectShape(this.rect, 2);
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


// ========== [geom > intersects] point to line segment ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const line = new Phaser.Geom.Line(300, 200, 500, 400);
        const point = new Phaser.Math.Vector2(200, 100);

        this.input.on('pointermove', pointer =>
        {

            point.x = Math.round(pointer.x / 10) * 10;
            point.y = Math.round(pointer.y / 10) * 10;

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.lineStyle(2, 0x00ff00);
            graphics.strokeLineShape(line);

            if (Phaser.Geom.Intersects.PointToLineSegment(point, line))
            {
                graphics.fillStyle(0xff0000);
            }
            else
            {
                graphics.fillStyle(0xffff00);
            }

            graphics.fillPointShape(point, 5);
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


// ========== [geom > intersects] point to line ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const line = new Phaser.Geom.Line(300, 200, 500, 400);
        const point = new Phaser.Math.Vector2(200, 100);

        this.input.on('pointermove', pointer =>
        {

            point.x = Math.round(pointer.x / 10) * 10;
            point.y = Math.round(pointer.y / 10) * 10;

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.lineStyle(2, 0x00ff00);
            graphics.strokeLineShape(line);

            if (Phaser.Geom.Intersects.PointToLine(point, line))
            {
                graphics.fillStyle(0xff0000);
            }
            else
            {
                graphics.fillStyle(0xffff00);
            }

            graphics.fillPointShape(point, 5);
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


// ========== [geom > intersects] rectangle to circle ==========
class Example extends Phaser.Scene
{
    graphics;
    rectangle;
    circle;
    moveShape;

    create ()
    {
        this.graphics = this.add.graphics();

        this.rectangle = new Phaser.Geom.Rectangle(200, 150, 300, 200);
        this.circle = new Phaser.Geom.Circle(300, 400, 60);

        this.moveShape = this.circle;

        this.input.on('pointerup', event =>
        {

            if (this.moveShape === this.circle)
            {
                this.moveShape = this.rectangle;
            }
            else
            {
                this.moveShape = this.circle;
            }

        });

        this.input.on('pointermove', pointer =>
        {

            this.moveShape.x = pointer.x;
            this.moveShape.y = pointer.y;

        });
    }

    update ()
    {
        this.graphics.clear();

        if (Phaser.Geom.Intersects.CircleToRectangle(this.circle, this.rectangle))
        {
            this.graphics.lineStyle(2, 0xff0000);
        }
        else
        {
            this.graphics.lineStyle(2, 0xffff00);
        }

        this.graphics.strokeRectShape(this.rectangle);
        this.graphics.strokeCircleShape(this.circle);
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


// ========== [geom > intersects] rectangle to rectangle ==========
class Example extends Phaser.Scene
{
    a = 0;
    pointerRect;
    rect;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0xaa0000} });

        this.rect = new Phaser.Geom.Rectangle(0, 0, 100, 150);
        this.pointerRect = new Phaser.Geom.Rectangle(450, 350, 150, 100);

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Rectangle.CenterOn(this.pointerRect, pointer.x, pointer.y);

        });
    }

    update ()
    {
        this.a += 0.015;

        if (this.a > Math.PI * 4)
        {
            this.a -= Math.PI * 4;
        }

        const x = 400 - Math.cos(this.a / 2) * 400;
        const y = 300 - Math.sin(this.a * 2) * 300;

        Phaser.Geom.Rectangle.CenterOn(this.rect, x, y);

        this.graphics.clear();
        this.graphics.fillRectShape(this.rect);

        if (Phaser.Geom.Intersects.RectangleToRectangle(this.rect, this.pointerRect))
        {
            this.graphics.lineStyle(4, 0xaa0000);
        }
        else
        {
            this.graphics.lineStyle(4, 0x00aa00);
        }

        this.graphics.strokeRectShape(this.pointerRect);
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


// ========== [geom > intersects] rectangle to triangle ==========
class Example extends Phaser.Scene
{
    graphics;
    rectangle;
    triangle;

    create ()
    {
        this.graphics = this.add.graphics();

        this.triangle = new Phaser.Geom.Triangle.BuildEquilateral(400, 320, 140);

        this.rectangle = new Phaser.Geom.Rectangle(200, 150, 300, 200);

        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeRectShape(this.rectangle);
        this.graphics.lineStyle(2, 0xffff00);
        this.graphics.strokeTriangleShape(this.triangle);

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Triangle.CenterOn(this.triangle, pointer.x, pointer.y);

        });
    }

    update ()
    {
        Phaser.Geom.Triangle.Rotate(this.triangle, 0.02);

        this.graphics.clear();
        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeRectShape(this.rectangle);

        if (Phaser.Geom.Intersects.RectangleToTriangle(this.rectangle, this.triangle))
        {
            this.graphics.lineStyle(2, 0xff0000);
        }
        else
        {
            this.graphics.lineStyle(2, 0xffff00);
        }

        this.graphics.strokeTriangleShape(this.triangle);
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


// ========== [geom > intersects] rectangle to values ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const rect = new Phaser.Geom.Rectangle(325, 250, 150, 100);
        const triangle = Phaser.Geom.Triangle.BuildEquilateral(200, 50, 200);
        const circle = new Phaser.Geom.Circle(600, 130, 80);
        const ellipse = new Phaser.Geom.Ellipse(200, 450, 150, 90);
        const line = new Phaser.Geom.Line(550, 400, 650, 550);

        const shapes = [ triangle, circle, ellipse, line ];

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Rectangle.CenterOn(rect, pointer.x, pointer.y);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.lineStyle(2, 0xaaaa00);

            graphics.strokeTriangleShape(triangle);
            graphics.strokeCircleShape(circle);
            graphics.strokeEllipseShape(ellipse);
            graphics.strokeLineShape(line);

            graphics.lineStyle(2, 0x0000aa);

            for (let i = 0; i < shapes.length; i++)
            {
                const shape = shapes[i];
                if (Phaser.Geom.Intersects.RectangleToValues(rect, shape.left, shape.right, shape.top, shape.bottom))
                {
                    graphics.lineStyle(2, 0xaa0000);
                    break;
                }
            }

            graphics.strokeRectShape(rect);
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


// ========== [geom > intersects] triangle to circle ==========
class Example extends Phaser.Scene
{
    graphics;
    circle;
    triangle;

    create ()
    {
        this.graphics = this.add.graphics();

        this.triangle = new Phaser.Geom.Triangle.BuildEquilateral(400, 200, 200);

        this.circle = new Phaser.Geom.Circle(300, 400, 60);

        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeTriangleShape(this.triangle);
        this.graphics.lineStyle(2, 0xffff00);
        this.graphics.strokeCircleShape(this.circle);

        this.input.on('pointermove', pointer =>
        {

            this.circle.x = pointer.x;
            this.circle.y = pointer.y;

        });
    }

    update ()
    {
        Phaser.Geom.Triangle.Rotate(this.triangle, 0.02);

        this.graphics.clear();
        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeTriangleShape(this.triangle);

        if (Phaser.Geom.Intersects.TriangleToCircle(this.triangle, this.circle))
        {
            this.graphics.lineStyle(2, 0xff0000);
        }
        else
        {
            this.graphics.lineStyle(2, 0xffff00);
        }

        this.graphics.strokeCircleShape(this.circle);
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


// ========== [geom > intersects] triangle to line ==========
class Example extends Phaser.Scene
{
    graphics;
    triangle;
    line;

    create ()
    {
        this.graphics = this.add.graphics();

        this.triangle = new Phaser.Geom.Triangle.BuildEquilateral(400, 200, 200);
        this.line = new Phaser.Geom.Line(260, 200, 450, 450);

        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeTriangleShape(this.triangle);
        this.graphics.lineStyle(2, 0xffff00);
        this.graphics.strokeLineShape(this.line);

        this.input.on('pointermove', pointer =>
        {

            this.line.x2 = pointer.x;
            this.line.y2 = pointer.y;

        });
    }

    update ()
    {
        Phaser.Geom.Triangle.Rotate(this.triangle, 0.02);

        this.graphics.clear();
        this.graphics.fillStyle(0xffffff);
        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeTriangleShape(this.triangle);

        if (Phaser.Geom.Intersects.TriangleToLine(this.triangle, this.line))
        {
            this.graphics.lineStyle(2, 0xff0000);
        }
        else
        {
            this.graphics.lineStyle(2, 0xffff00);
        }

        this.graphics.strokeLineShape(this.line);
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


// ========== [geom > intersects] triangle to triangle ==========
class Example extends Phaser.Scene
{
    graphics;
    triangleB;
    triangle;

    create ()
    {
        this.graphics = this.add.graphics();

        // triangle = new Phaser.Geom.Triangle.BuildEquilateral(400, 320, 140);
        this.triangle = new Phaser.Geom.Triangle.BuildEquilateral(400, 320, 40);

        this.triangleB = new Phaser.Geom.Triangle(400, 200, 300, 300, 500, 300);

        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeTriangleShape(this.triangleB);
        this.graphics.lineStyle(2, 0xffff00);
        this.graphics.strokeTriangleShape(this.triangle);

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Triangle.CenterOn(this.triangle, pointer.x, pointer.y);

        });
    }

    update ()
    {
        Phaser.Geom.Triangle.Rotate(this.triangleB, 0.02);

        this.graphics.clear();
        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeTriangleShape(this.triangleB);

        if (Phaser.Geom.Intersects.TriangleToTriangle(this.triangle, this.triangleB))
        {
            this.graphics.lineStyle(2, 0xff0000);
        }
        else
        {
            this.graphics.lineStyle(2, 0xffff00);
        }

        this.graphics.strokeTriangleShape(this.triangle);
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


// ========== [geom > line] angle ==========
class Example extends Phaser.Scene
{
    text;
    line;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });

        this.line = new Phaser.Geom.Line(200, 300, 600, 300);

        this.text = this.add.text(100, 50, '');
    }

    update ()
    {
        Phaser.Geom.Line.Rotate(this.line, 0.02);

        this.graphics.clear();

        this.graphics.strokeLineShape(this.line);

        const angle = Phaser.Geom.Line.Angle(this.line);

        this.text.setText(`Line Angle: ${Phaser.Math.RadToDeg(angle)}`);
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


// ========== [geom > line] bresenham points ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa }, fillStyle: { color: 0x0000aa } });

        const line = new Phaser.Geom.Line(0, 300, 400, 100);

        this.input.on('pointermove', pointer =>
        {

            line.x2 = pointer.x;
            line.y2 = pointer.y;

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            const points = Phaser.Geom.Line.BresenhamPoints(line, 30);

            for (let i = 0; i < points.length; i++)
            {

                graphics.fillPointShape(points[i], 30);

            }

            graphics.strokeLineShape(line);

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


// ========== [geom > line] center on ==========
class Example extends Phaser.Scene
{
    text;
    line;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });

        this.line = new Phaser.Geom.Line(300, 300, 400, 300);

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Line.CenterOn(this.line, pointer.x, pointer.y);

        });
    }

    update ()
    {
        Phaser.Geom.Line.Rotate(this.line, 0.02);

        this.graphics.clear();

        this.graphics.strokeLineShape(this.line);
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


// ========== [geom > line] clone ==========
class Example extends Phaser.Scene
{
    lines;
    line;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa, alpha: 0.6 } });

        this.line = new Phaser.Geom.Line(100, 300, 400, 300);

        this.lines = [];
    }

    update ()
    {
        Phaser.Geom.Line.Rotate(this.line, 0.03);

        this.lines.push(Phaser.Geom.Line.Clone(this.line));

        this.graphics.clear();

        this.graphics.strokeLineShape(this.line);

        for (let i = 0; i < this.lines.length; i++)
        {
            Phaser.Geom.Line.Offset(this.lines[i], 3, 0);

            if (this.lines[i].left > 800)
            {
                this.lines.splice(i--, 1);
            }
            else
            {
                this.graphics.strokeLineShape(this.lines[i]);
            }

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


// ========== [geom > line] copy from ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 3, color: 0xaa00aa } });

        const pointerLine = new Phaser.Geom.Line(0, 0, 0, 200);

        const lines = [];

        for (let k = 0; k < 60; k++)
        {
            lines.push(new Phaser.Geom.Line(0, 0, 0, 0));
        }

        let i = 0;

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Line.CenterOn(pointerLine, pointer.x, pointer.y);

            Phaser.Geom.Line.CopyFrom(pointerLine, lines[i]);

            i = (i + 1) % lines.length;

            graphics.clear();

            graphics.strokeLineShape(pointerLine);

            for (let j = 0; j < lines.length; j++)
            {

                Phaser.Geom.Line.Rotate(lines[j], 0.2);

                graphics.strokeLineShape(lines[j]);

            }
        });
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


// ========== [geom > line] create ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const line = new Phaser.Geom.Line(100, 500, 700, 100);

        const graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });

        graphics.strokeLineShape(line);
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


// ========== [geom > line] equals ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 5, color: 0xaa00aa } });

        const lines = [];

        for (let x = 0; x < 8; x++)
        {
            for (let y = 0; y < 6; y++)
            {
                const line = new Phaser.Geom.Line(x * 100 + 10, y * 100 + 50, x * 100 + 90, y * 100 + 50);

                Phaser.Geom.Line.Rotate(line, Phaser.Math.Between(0, 3) * (Math.PI / 4));

                lines.push(line);
            }
        }

        const mouseLine = new Phaser.Geom.Line(-80, 0, 0, 0);

        this.input.on('pointermove', pointer =>
        {

            // round position to (100 * n + 50) pixels
            const x = Math.floor(pointer.x / 100) * 100 + 50;
            const y = Math.floor(pointer.y / 100) * 100 + 50;

            Phaser.Geom.Line.CenterOn(mouseLine, x, y);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            let strokeRed = false;

            for (let i = 0; i < lines.length; i++)
            {
                graphics.strokeLineShape(lines[i]);
                strokeRed = strokeRed || Phaser.Geom.Line.Equals(mouseLine, lines[i]);
            }

            if (strokeRed)
            {
                graphics.lineStyle(5, 0xaa0000);
            }
            else
            {
                graphics.lineStyle(5, 0xaa00aa);
            }

            graphics.strokeLineShape(mouseLine);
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


// ========== [geom > line] get eased points ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0xff0000 }});

        const line = new Phaser.Geom.Line(100, 100, 600, 500);

        graphics.lineStyle(2, 0x00ff00);
        graphics.strokeLineShape(line);

        const points = Phaser.Geom.Line.GetEasedPoints(line, 'sine.inout', 32);

        for (let i = 0; i < points.length; i++)
        {
            const p = points[i];

            graphics.fillRect(p.x - 2, p.y - 2, 4, 4);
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


// ========== [geom > line] get mid point ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa }, fillStyle: { color: 0x0000aa } });

        const line = new Phaser.Geom.Line(0, 300, 400, 100);

        this.input.on('pointermove', pointer =>
        {

            line.x2 = pointer.x;
            line.y2 = pointer.y;

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            const midPoint = Phaser.Geom.Line.GetMidPoint(line);

            graphics.strokeLineShape(line);

            graphics.fillPointShape(midPoint, 25);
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


// ========== [geom > line] get normal ==========
class Example extends Phaser.Scene
{
    normal;
    line;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 3, color: 0xaa00aa, alpha: 0.6 } });

        this.line = new Phaser.Geom.Line(390, 300, 410, 300);

        // if we omit a parameter, new Point instance will be created and returned
        this.normal = Phaser.Geom.Line.GetNormal(this.line);
    }

    update ()
    {
        if (this.line.y2 > -150)
        {
            this.graphics.strokeLineShape(this.line);

            // normal is a directly perpendicular vector to supplied line

            // this moves the second line point 15px away in perpendicular direction

            this.line.x2 += this.normal.x * 15;
            this.line.y2 += this.normal.y * 15;

            // we can also supply an instance of Point that will be modified
            Phaser.Geom.Line.GetNormal(this.line, this.normal);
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


// ========== [geom > line] get point ab ==========
class Example extends Phaser.Scene
{
    graphics;
    line;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaa00aa } });

        this.line = new Phaser.Geom.Line(250, 300, 550, 300);
    }

    update ()
    {
        Phaser.Geom.Line.Rotate(this.line, 0.02);

        this.graphics.clear();

        this.graphics.strokeLineShape(this.line);

        this.graphics.fillStyle(0xaa0000);
        this.graphics.fillPointShape(this.line.getPointA(), 10);

        this.graphics.fillStyle(0x0000aa);
        this.graphics.fillPointShape(this.line.getPointB(), 10);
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


// ========== [geom > line] get point at ==========
class Example extends Phaser.Scene
{
    a = 0;
    point;
    line;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        this.line = new Phaser.Geom.Line(100, 100, 600, 500);
        this.point = new Phaser.Geom.Rectangle(0, 0, 16, 16);
    }

    update ()
    {
        this.a += 0.005;

        if (this.a > 1)
        {
            this.a = 0;
        }

        this.line.getPoint(this.a, this.point);

        this.graphics.clear();
        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeLineShape(this.line);

        this.graphics.fillStyle(0xff00ff);
        this.graphics.fillRect(this.point.x - 8, this.point.y - 8, this.point.width, this.point.height);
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


// ========== [geom > line] get points ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0xff0000 }});

        const line = new Phaser.Geom.Line(100, 100, 600, 500);

        const points = line.getPoints(32);

        for (let i = 0; i < points.length; i++)
        {
            const p = points[i];

            graphics.fillRect(p.x - 2, p.y - 2, 4, 4);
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


// ========== [geom > line] get random point ==========
class Example extends Phaser.Scene
{
    index = 0;
    points;
    graphics;
    line;

    create ()
    {
        this.line = new Phaser.Geom.Line(100, 500, 700, 100);

        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xff00ff }, fillStyle: { color: 0xff0000 }});

        this.points = [];

        for (let i = 0; i < 25; i++)
        {
            // if we omit a parameter, new Point instance will be created and returned
            this.points.push(this.line.getRandomPoint());
        }
    }

    update ()
    {
        this.index = ++this.index % 25;

        // we can also supply an instance of Point that will be modified
        this.line.getRandomPoint(this.points[this.index]);

        this.graphics.clear();
        this.graphics.strokeLineShape(this.line);

        for (let i = 0; i < 25; i++)
        {
            const p = this.points[i];
            this.graphics.fillRect(p.x - 4, p.y - 4, 8, 8);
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


// ========== [geom > line] height ==========
class Example extends Phaser.Scene
{
    create ()
    {

        const graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });

        const line = new Phaser.Geom.Line(0, 300, 400, 100);

        const text = this.add.text(50, 50, '');

        this.input.on('pointermove', pointer =>
        {

            line.x2 = pointer.x;
            line.y2 = pointer.y;

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokeLineShape(line);

            const height = Phaser.Geom.Line.Height(line);

            graphics.lineStyle(2, 0x00aa00);
            graphics.lineBetween(2, 300, 2, 300 - height);

            text.setText(`Line Height: ${height}`);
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


// ========== [geom > line] inverse line ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const line = new Phaser.Geom.Line();

        this.input.on('pointerdown', pointer =>
        {

            line.setTo(pointer.x, pointer.y, pointer.x, pointer.y);

            graphics.clear();
            graphics.lineStyle(4, 0xaa00aa);
            graphics.strokeLineShape(line);

        });

        this.input.on('pointermove', pointer =>
        {

            if (pointer.isDown)
            {
                line.x2 = pointer.x;
                line.y2 = pointer.y;
        
                graphics.clear();
                graphics.lineStyle(4, 0xaa00aa);
                graphics.strokeLineShape(line);
            }

        });

        this.input.on('pointerup', pointer =>
        {

            Phaser.Geom.Line.RotateAroundPoint(line, line.getPointA(), Math.PI);

            graphics.clear();
            graphics.lineStyle(4, 0x00ff00);
            graphics.strokeLineShape(line);

        });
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


// ========== [geom > line] length ==========
class Example extends Phaser.Scene
{
    create ()
    {

        const graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });

        const line = new Phaser.Geom.Line(400, 300, 550, 300);

        const text = this.add.text(50, 50, '');

        this.input.on('pointermove', pointer =>
        {

            line.x2 = pointer.x;
            line.y2 = pointer.y;

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokeLineShape(line);

            const length = Phaser.Geom.Line.Length(line);

            graphics.lineStyle(2, 0x00aa00);
            graphics.strokeCircle(400, 300, length);

            text.setText(`Line Length: ${length}`);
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


// ========== [geom > line] normal angle ==========
class Example extends Phaser.Scene
{
    create ()
    {

        const graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });

        const line = new Phaser.Geom.Line(400, 300, 550, 300);

        const text = this.add.text(50, 50, '');

        this.input.on('pointermove', pointer =>
        {

            line.x2 = pointer.x;
            line.y2 = pointer.y;

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokeLineShape(line);

            const normalAngle = Phaser.Geom.Line.NormalAngle(line);

            graphics.lineStyle(2, 0x00aa00);
            graphics.lineBetween(400, 300, 400 + Math.cos(normalAngle) * 100, 300 + Math.sin(normalAngle) * 100);

            text.setText(`Line Normal Angle: ${Phaser.Math.RadToDeg(normalAngle)}`);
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


// ========== [geom > line] normal xy ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });

        const line = new Phaser.Geom.Line(400, 300, 550, 300);

        const textX = this.add.text(50, 50, '');
        const textY = this.add.text(50, 75, '');

        this.input.on('pointermove', pointer =>
        {

            line.x2 = pointer.x;
            line.y2 = pointer.y;

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokeLineShape(line);

            const normalX = Phaser.Geom.Line.NormalX(line);
            const normalY = Phaser.Geom.Line.NormalY(line);

            graphics.lineStyle(2, 0xaa0000);
            graphics.lineBetween(400, 300, 400 + normalX * 100, 300);

            graphics.lineStyle(2, 0x00aa00);
            graphics.lineBetween(400, 300, 400, 300 + normalY * 100);

            textX.setText(`Line Normal X: ${normalX}`);
            textY.setText(`Line Normal Y: ${normalY}`);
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


// ========== [geom > line] offset ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const line = new Phaser.Geom.Line(330, 150, 430, 170);

        const graphics = this.add.graphics({ lineStyle: { width: 3, color: 0xaa00aa } });

        graphics.strokeLineShape(line);

        const angleStep = 1 / 15 * Phaser.Math.PI2;

        for (let i = 0; i < 15; i++)
        {
            const angle = i * angleStep;

            const xOffset = Math.cos(angle) * 50;
            const yOffset = Math.sin(angle) * 50;

            Phaser.Geom.Line.Rotate(line, angleStep);

            Phaser.Geom.Line.Offset(line, xOffset, yOffset);

            graphics.strokeLineShape(line);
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


// ========== [geom > line] perp slope ==========
class Example extends Phaser.Scene
{
    position;
    perpSlope;
    text;
    line;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa }, fillStyle: { color: 0x0000aa } });

        this.line = new Phaser.Geom.Line(250, 100, 200, 500);

        this.text = this.add.text(50, 50, '');

        this.position = 50;

        this.input.on('pointermove', pointer =>
        {

            this.line.x2 = pointer.x;
            this.line.y2 = pointer.y;

            this.calculate();
        });

        this.calculate();
    }

    update ()
    {
        this.position += this.perpSlope;

        this.position = Phaser.Math.Clamp(this.position, 0, 250);

        const normal = Phaser.Geom.Line.GetNormal(this.line);

        const midPoint = Phaser.Geom.Line.GetMidPoint(this.line);

        this.graphics.clear();

        this.graphics.strokeLineShape(this.line);

        this.graphics.lineStyle(4, 0x00aa00);
        this.graphics.lineBetween(midPoint.x, midPoint.y,
            midPoint.x + normal.x * 250,
            midPoint.y + normal.y * 250);

        normal.x *= this.position;
        normal.y += this.position;

        this.graphics.fillCircle(midPoint.x + normal.x, midPoint.y + normal.y, 12);
    }

    calculate ()
    {
        this.perpSlope = Phaser.Geom.Line.PerpSlope(this.line);

        this.text.setText(`Line Perpendicular Slope: ${this.perpSlope}`);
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


// ========== [geom > line] point on line ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const line = new Phaser.Geom.Line(200, 300, 700, 100);

        graphics.lineStyle(1, 0x00aa00);

        graphics.strokeLineShape(line);

        const x = line.x1 + (line.x2 - line.x1) * 0.1;
        const y = line.y1 + (line.y2 - line.y1) * 0.1;

        graphics.fillStyle(0xff0000);

        graphics.fillRect(x, y, 6, 6);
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


// ========== [geom > line] properties ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const line = new Phaser.Geom.Line(100, 500, 700, 100);

        const graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });
        graphics.strokeLineShape(line);

        graphics.lineStyle(2, 0x00aa00);

        graphics.beginPath();
        graphics.moveTo(line.left, line.top);
        graphics.lineTo(line.right, line.top);
        graphics.lineTo(line.right, line.bottom);
        graphics.lineTo(line.left, line.bottom);
        graphics.lineTo(line.left, line.top);
        graphics.strokePath();

        graphics.lineStyle(2, 0xaa0000);

        graphics.lineBetween(line.x1, line.y1 + 10, line.x2, line.y1 + 10);

        graphics.lineBetween(line.x1 - 10, line.y1, line.x1 - 10, line.y2);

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


// ========== [geom > line] reflect angle ==========
class Example extends Phaser.Scene
{
    text;
    reflectedLine;
    reflectingLine;
    aimLine;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });

        this.aimLine = new Phaser.Geom.Line(100, 100, 400, 300);
        this.reflectingLine = new Phaser.Geom.Line(250, 300, 550, 300);
        this.reflectedLine = new Phaser.Geom.Line(250, 300, 550, 300);

        this.text = this.add.text(50, 50, '');

        this.input.on('pointermove', pointer =>
        {

            this.aimLine.x1 = pointer.x;
            this.aimLine.y1 = pointer.y;

        });
    }

    update ()
    {
        Phaser.Geom.Line.Rotate(this.reflectingLine, 0.005);

        const reflectAngle = Phaser.Geom.Line.ReflectAngle(this.aimLine, this.reflectingLine);

        this.text.setText(`Reflect Angle: ${Phaser.Math.RadToDeg(reflectAngle)}`);

        this.graphics.clear();

        this.graphics.strokeLineShape(this.aimLine);

        this.graphics.lineStyle(4, 0x0000aa);// blue
        this.graphics.strokeLineShape(this.reflectingLine);

        const length = Phaser.Geom.Line.Length(this.aimLine);

        Phaser.Geom.Line.SetToAngle(this.reflectedLine, 400, 300, reflectAngle, length);

        this.graphics.lineStyle(2, 0x00aa00);// green
        this.graphics.strokeLineShape(this.reflectedLine);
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


// ========== [geom > line] rotate around point ==========
class Example extends Phaser.Scene
{
    points;
    lines;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa }, fillStyle: { color: 0x0000aa } });

        this.lines = [
            new Phaser.Geom.Line(200, 400, 400, 400),
            new Phaser.Geom.Line(400, 400, 600, 400),
            new Phaser.Geom.Line(300, 100, 500, 100),
            new Phaser.Geom.Line(700, 200, 700, 400)
        ];

        this.points = [
            this.lines[0].getPointA(),
            this.lines[1].getPointB(),
            Phaser.Geom.Line.GetMidPoint(this.lines[2]),
            { x: 400, y: 300}
        ];
    }

    update ()
    {

        this.graphics.clear();

        for (let i = 0; i < this.lines.length; i++)
        {
            Phaser.Geom.Line.RotateAroundPoint(this.lines[i], this.points[i], 0.02);

            this.graphics.strokeLineShape(this.lines[i]);

            this.graphics.fillPointShape(this.points[i], 10);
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


// ========== [geom > line] rotate around xy ==========
class Example extends Phaser.Scene
{
    x;
    line;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });

        this.line = new Phaser.Geom.Line(100, 300, 400, 300);

        this.input.on('pointermove', pointer =>
        {

            this.x = pointer.x / 800;

        });
    }

    update ()
    {
        this.graphics.clear();

        Phaser.Geom.Line.RotateAroundXY(this.line, this.line.x1, this.line.y2, 0.03);

        this.graphics.strokeLineShape(this.line);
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


// ========== [geom > line] rotate ==========
class Example extends Phaser.Scene
{
    line;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });

        this.line = new Phaser.Geom.Line(200, 300, 600, 300);
    }

    update ()
    {
        Phaser.Geom.Line.Rotate(this.line, 0.02);

        this.graphics.clear();

        this.graphics.strokeLineShape(this.line);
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


// ========== [geom > line] set to angle ==========
class Example extends Phaser.Scene
{
    create ()
    {

        const graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });

        const line = new Phaser.Geom.Line(380, 300, 420, 300);

        let length = 40;

        for (let i = 0; i < 30; i++)
        {
            graphics.strokeLineShape(line);

            const normalAngle = Phaser.Geom.Line.NormalAngle(line);

            Phaser.Geom.Line.SetToAngle(line, line.x2, line.y2, normalAngle, length);

            length += 20;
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


// ========== [geom > line] set to ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { color: 0xaa00aa } });

        const line = new Phaser.Geom.Line(0, 10, 10, 0);

        graphics.strokeLineShape(line);

        for (let i = 0; i < 60; i++)
        {
            line.setTo(line.x1 + 8, line.y1 + 15, line.x2 + 15, line.y2 + 6);

            graphics.strokeLineShape(line);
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


// ========== [geom > line] slope ==========
class Example extends Phaser.Scene
{
    position;
    slope;
    text;
    line;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa }, fillStyle: { color: 0x0000aa } });

        this.line = new Phaser.Geom.Line(150, 400, 550, 450);

        this.text = this.add.text(50, 50, '');

        this.position = 50;

        this.input.on('pointermove', pointer =>
        {

            this.line.x2 = pointer.x;
            this.line.y2 = pointer.y;

            this.calculate();
        });

        this.calculate();
    }

    update ()
    {
        this.position += this.slope;

        this.position = Phaser.Math.Clamp(this.position, 0, 100);

        this.graphics.clear();

        this.graphics.strokeLineShape(this.line);

        const point = Phaser.Geom.Line.GetPoint(this.line, this.position / 100);

        this.graphics.fillPointShape(point, 25);
    }

    calculate ()
    {
        this.slope = Phaser.Geom.Line.Slope(this.line);

        this.text.setText(`Line Slope: ${this.slope}`);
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


// ========== [geom > line] width ==========
class Example extends Phaser.Scene
{
    create ()
    {

        const graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });

        const line = new Phaser.Geom.Line(400, 0, 430, 400);

        const text = this.add.text(50, 50, '');

        this.input.on('pointermove', pointer =>
        {

            line.x2 = pointer.x;
            line.y2 = pointer.y;

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokeLineShape(line);

            const width = Phaser.Geom.Line.Width(line);

            graphics.lineStyle(2, 0x00aa00);
            graphics.lineBetween(400, 2, 400 + width, 2);

            text.setText(`Line Width: ${width}`);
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


// ========== [geom > point] ceil ==========
class Example extends Phaser.Scene
{
    y = 100;
    graphics;
    text2;
    text1;
    point2;
    point1;

    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        this.point1 = new Phaser.Math.Vector2(300, 100);
        this.point2 = new Phaser.Math.Vector2(500, 100);

        this.text1 = this.add.text(100, 50, '');
        this.text2 = this.add.text(500, 50, '');
    }

    update ()
    {
        this.y += 0.05;

        this.point1.y = this.point2.y = this.y;
        this.point2.ceil();

        this.text1.setText(`y: ${this.point1.y}`);
        this.text2.setText(`y: ${this.point2.y}`);

        this.graphics.clear();
        this.graphics.fillPointShape(this.point1, 20);
        this.graphics.fillPointShape(this.point2, 20);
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


// ========== [geom > point] clone ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x2266aa } });

        let point = new Phaser.Math.Vector2(400, 275);
        const points = [];

        let angle = 0;
        let length = 1;

        while (point.y < 600)
        {
            length += 0.05 / length;
            angle += 0.05;

            point = point.clone(); // Clone the point to avoid modifying the original

            point.x += Math.cos(angle) * length;
            point.y += Math.sin(angle) * length;

            points.push(point);
        }

        graphics.strokePoints(points);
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


// ========== [geom > point] copy from ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        const points = [];

        for (let k = 0; k < 150; k++)
        {
            points.push(new Phaser.Math.Vector2());
        }

        let i = 0;

        this.input.on('pointermove', pointer =>
        {
            // const vector2 = points[i];
            points[i].copy(pointer);

            i = (i + 1) % points.length;

            graphics.clear();

            graphics.fillPointShape(pointer, 25);

            for (let j = 0; j < points.length; j++)
            {
                points[j].x += 4 + Math.abs(j - 75) / 15;

                graphics.fillPointShape(points[j], 25);
            }
        });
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


// ========== [geom > point] create ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        const point1 = new Phaser.Math.Vector2();// point at 0/0
        const point2 = new Phaser.Math.Vector2(100);// point at 100/100
        const point3 = new Phaser.Math.Vector2(400, 300);// point at 400/300

        graphics.fillPointShape(point1, 15);
        graphics.fillPointShape(point2, 15);
        graphics.fillPointShape(point3, 15);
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


// ========== [geom > point] cross ==========
class Example extends Phaser.Scene
{
    angle = 0;
    text;
    point2;
    point;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x2266aa } });

        this.point = new Phaser.Math.Vector2(250, 0);
        this.point2 = new Phaser.Math.Vector2(250, 0);

        this.text = this.add.text(30, 30, '');

        this.input.on('pointermove', pointer =>
        {
            this.point2.copy(pointer);

            this.point2.x -= 400;
            this.point2.y -= 300;
        });
    }

    update ()
    {
        this.graphics.clear();

        this.angle += 0.005;

        // vector starting at 0/0
        this.point.setTo(Math.cos(this.angle) * 250, Math.sin(this.angle) * 250);

        // drawn from the center (as if center was 0/0)
        this.graphics.lineBetween(400, 300, 400 + this.point.x, 300 + this.point.y);

        this.graphics.lineStyle(2, 0x00aa00);
        this.graphics.lineBetween(400, 300, 400 + this.point2.x, 300 + this.point2.y);

        const cross = this.point.cross(this.point2);

        const area = this.point.length() * this.point2.length();

        const angleBetween = Math.asin(cross / area);

        this.text.setText([
            `Cross product: ${cross}`,
            `Normalized cross product: ${cross / area}`,
            `Sinus of the angle between vectors: ${Phaser.Math.RadToDeg(angleBetween)}`,
            `Green vector is on the ${cross > 0 ? 'right' : 'left'}`
        ].join('\n'));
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


// ========== [geom > point] equals ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        const points = [];

        for (let i = 0; i < 100; i++)
        {
            const x = Phaser.Math.Between(1, 40) * 20;
            const y = Phaser.Math.Between(1, 30) * 20;
            points.push(new Phaser.Math.Vector2(x, y));
        }

        const pointerPoint = new Phaser.Math.Vector2();

        this.input.on('pointermove', pointer =>
        {

            // round position to 20 pixels
            const x = Math.round(pointer.x / 20) * 20;
            const y = Math.round(pointer.y / 20) * 20;

            pointerPoint.setTo(x, y);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            let strokeRed = false;

            for (let i = 0; i < points.length; i++)
            {
                graphics.fillPointShape(points[i], 15);
                strokeRed = strokeRed || pointerPoint.equals(points[i]);
            }

            if (strokeRed)
            {
                graphics.fillStyle(0xaa0000);
            }
            else
            {
                graphics.fillStyle(0x0000aa);
            }

            graphics.fillPointShape(pointerPoint, 15);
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


// ========== [geom > point] floor ==========
class Example extends Phaser.Scene
{
    y = 100;
    graphics;
    text2;
    text1;
    point2;
    point1;

    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        this.point1 = new Phaser.Math.Vector2(300, 100);
        this.point2 = new Phaser.Math.Vector2(500, 100);

        this.text1 = this.add.text(100, 50, '');
        this.text2 = this.add.text(500, 50, '');
    }

    update ()
    {
        this.y += 0.05;

        this.point1.y = this.point2.y = this.y;

        this.point2.floor();

        this.text1.setText(`y: ${this.point1.y}`);
        this.text2.setText(`y: ${this.point2.y}`);

        this.graphics.clear();
        this.graphics.fillPointShape(this.point1, 20);
        this.graphics.fillPointShape(this.point2, 20);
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


// ========== [geom > point] get centroid ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x2266aa }, fillStyle: { color: 0x2266aa } });

        const points = [
            new Phaser.Math.Vector2(Math.random() * 300, Math.random() * 200),
            new Phaser.Math.Vector2(Math.random() * 400 + 400, Math.random() * 200),
            new Phaser.Math.Vector2(Math.random() * 400 + 400, Math.random() * 200 + 200),
            new Phaser.Math.Vector2(Math.random() * 400, Math.random() * 300 + 300),
            new Phaser.Math.Vector2(Math.random() * 400, Math.random() * 300 + 300)
        ];

        this.input.on('pointermove', pointer =>
        {
            points[0].copy(pointer);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokePoints(points, true);

            const centroid = Phaser.Math.GetCentroid(points);

            graphics.fillPointShape(centroid, 20);

            graphics.lineStyle(1, 0x2266aa);

            for (let i = 0; i < points.length; i++)
            {
                graphics.lineBetween(points[i].x, points[i].y, centroid.x, centroid.y);
            }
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


// ========== [geom > point] get magnitude sq ==========
class Example extends Phaser.Scene
{
    a = 0;
    points;
    point;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        this.point = new Phaser.Math.Vector2();

        this.points = [];

        for (let i = 0; i < 45; i++)
        {
            const x = Math.random() * 800;
            const y = Math.random() * 600;
            this.points.push(new Phaser.Math.Vector2(x, y));
        }
    }

    update ()
    {
        this.graphics.clear();

        this.a += 0.005;

        this.point.x = 400 - Math.cos(this.a) * 400;
        this.point.y = 300 - Math.sin(this.a * 4) * 300;

        for (let i = 0; i < this.points.length; i++)
        {
            const temp = this.point.clone();

            temp.x -= this.points[i].x;
            temp.y -= this.points[i].y;
            const magnitudeSquared = temp.lengthSq();

            if (magnitudeSquared < 30 * 30)
            {
                this.graphics.lineStyle(2, 0xaa0000);
            }
            else
            {
                this.graphics.lineStyle(2, 0x0000aa);
            }

            this.graphics.strokeCircle(this.points[i].x, this.points[i].y, 30);
        }

        this.graphics.fillPointShape(this.point, 5);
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


// ========== [geom > point] get magnitude ==========
class Example extends Phaser.Scene
{
    create ()
    {

        const graphics = this.add.graphics({ lineStyle: { width: 1, color: 0x2266aa }, fillStyle: { color: 0x2266aa } });

        const point = new Phaser.Math.Vector2(400, 300);

        const text = this.add.text(50, 50, '');

        this.input.on('pointermove', pointer =>
        {

            point.copy(pointer);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.fillPointShape(point, 20);

            graphics.lineBetween(0, 0, point.x, point.y);

            const magnitude = point.length();

            text.setText(`Point Magnitude: ${magnitude}`);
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


// ========== [geom > point] get rectangle from points ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x2266aa }, fillStyle: { color: 0x2266aa } });

        const points = [
            new Phaser.Math.Vector2(Math.random() * 400 + 200, Math.random() * 300 + 150),
            new Phaser.Math.Vector2(Math.random() * 400 + 200, Math.random() * 300 + 150),
            new Phaser.Math.Vector2(Math.random() * 400 + 200, Math.random() * 300 + 150)
        ];

        this.input.on('pointermove', pointer =>
        {

            points[0].copy(pointer);

            redraw();
        });

        this.input.on('pointerdown', pointer =>
        {

            points.push(new Phaser.Math.Vector2(pointer.x, pointer.y));

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            const rect = Phaser.Math.GetVec2Bounds(points);

            graphics.strokeRectShape(rect);

            for (let i = 0; i < points.length; i++)
            {
                graphics.fillPointShape(points[i], 5);
            }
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


// ========== [geom > point] interpolate ==========
class Example extends Phaser.Scene
{
    t = 0.5;
    interpolatedPoint;
    point2;
    point1;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 3, color: 0x2266aa }, fillStyle: { color: 0x2266aa } });

        this.point1 = new Phaser.Math.Vector2(400, 300);

        this.point2 = new Phaser.Math.Vector2(550, 300);

        this.interpolatedPoint = this.point1.clone().lerp(this.point2, this.t);

        this.input.on('pointermove', pointer =>
        {

            this.point2.copy(pointer);

        });
    }

    update ()
    {
        this.graphics.clear();

        this.t = (this.t + 0.01) % 1;

        this.interpolatedPoint = this.point1.clone().lerp(this.point2, this.t);

        this.graphics.fillPointShape(this.point1, 20);
        this.graphics.fillPointShape(this.point2, 20);

        this.graphics.fillStyle(0x00aa00);
        this.graphics.fillPointShape(this.interpolatedPoint, 20);

        this.graphics.lineBetween(this.point1.x, this.point1.y, this.point2.x, this.point2.y);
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


// ========== [geom > point] invert ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        const point = new Phaser.Math.Vector2(400, 100);

        this.input.on('pointermove', pointer =>
        {

            point.copy(pointer);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.fillPointShape(point, 15);

            point.invert();

            graphics.fillStyle(0x00aa00);
            graphics.fillPointShape(point, 15);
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


// ========== [geom > point] negative 2 ==========
class Example extends Phaser.Scene
{
    points;
    step = 0.5;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 1, color: 0x2266aa } });

        this.points = [];
    }

    update ()
    {
        if (this.step <= Math.PI / 50)
        {
            return;
        }
        else
        {
            this.step = Math.max(this.step * 0.998, Math.PI / 50);
        }

        this.graphics.clear();

        let i = 0;

        for (let angle = 0; angle < Math.PI * 2; angle += this.step)
        {
            const point = this.points[i] || new Phaser.Math.Vector2();

            point.setTo(Math.cos(angle) * 290, Math.sin(angle) * 290);

            this.points[i] = point;

            ++i;
            this.points[i] = point.clone().negate();

            ++i;
        }

        for (let j = 0; j < this.points.length; j++)
        {
            this.points[j].x += 400;
            this.points[j].y += 300;
        }

        this.graphics.strokePoints(this.points, false);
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


// ========== [geom > point] negative ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        const point = new Phaser.Math.Vector2(450, 350);

        this.input.on('pointermove', pointer =>
        {

            point.x = pointer.x - 400;
            point.y = pointer.y - 300;

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            // draw as if 400/300 was the center
            graphics.fillPoint(400 + point.x, 300 + point.y, 15);

            point.negate();

            graphics.fillStyle(0x00aa00);
            graphics.fillPoint(400 + point.x, 300 + point.y, 15);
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


// ========== [geom > point] project unit ==========
class Example extends Phaser.Scene
{
    angle = 0;
    projectedPoint;
    point2;
    point;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x2266aa }, fillStyle: { color: 0xaa0000 } });

        // ProjectUnit assumes normalized point
        // i.e. it has magnitude of 1
        this.point = new Phaser.Math.Vector2(1, 0);

        this.point2 = new Phaser.Math.Vector2(250, 0);

        this.projectedPoint = this.point2.projectUnit(this.point);

        this.input.on('pointermove', pointer =>
        {

            this.point2.copy(pointer);

            this.point2.x -= 400;
            this.point2.y -= 300;
        });
    }

    update ()
    {
        this.graphics.clear();

        this.angle += 0.005;

        // unit vector
        this.point.setTo(Math.cos(this.angle), Math.sin(this.angle));

        // project a point on point2 on point
        this.point2.projectUnit(this.point, this.projectedPoint);

        // set magnitude to 250, because it's unit point, we can simply multiply
        this.point.x *= 250;
        this.point.y *= 250;

        // drawn from the center (as if center was 0/0)
        this.graphics.lineBetween(400, 300, 400 + this.point.x, 300 + this.point.y);

        // draw projecting point
        this.graphics.lineStyle(2, 0x00aa00);
        this.graphics.lineBetween(400, 300, 400 + this.point2.x, 300 + this.point2.y);

        // move relative to center
        this.projectedPoint.x += 400;
        this.projectedPoint.y += 300;

        this.graphics.fillPointShape(this.projectedPoint, 15);

        this.graphics.lineStyle(1, 0xaa0000);
        this.graphics.lineBetween(this.point2.x + 400, this.point2.y + 300, this.projectedPoint.x, this.projectedPoint.y);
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


// ========== [geom > point] project ==========
class Example extends Phaser.Scene
{
    angle = 0;
    projectedPoint;
    point2;
    point;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x2266aa }, fillStyle: { color: 0xaa0000 } });

        this.point = new Phaser.Math.Vector2(250, 0);
        this.point2 = new Phaser.Math.Vector2(250, 0);

        this.projectedPoint = this.point2.clone().project(this.point);

        this.input.on('pointermove', pointer =>
        {

            this.point2.copy(pointer);

            this.point2.x -= 400;
            this.point2.y -= 300;
        });
    }

    update ()
    {
        this.graphics.clear();

        this.angle += 0.005;

        // vector starting at 0/0
        this.point.setTo(Math.cos(this.angle) * 250, Math.sin(this.angle) * 250);

        // drawn from the center (as if center was 0/0)
        this.graphics.lineBetween(400, 300, 400 + this.point.x, 300 + this.point.y);

        this.graphics.lineStyle(2, 0x00aa00);
        this.graphics.lineBetween(400, 300, 400 + this.point2.x, 300 + this.point2.y);

        this.projectedPoint = this.point2.clone().project(this.point);

        // move relative to center
        this.projectedPoint.x += 400;
        this.projectedPoint.y += 300;

        this.graphics.fillPointShape(this.projectedPoint, 15);

        this.graphics.lineStyle(1, 0xaa0000);
        this.graphics.lineBetween(this.point2.x + 400, this.point2.y + 300, this.projectedPoint.x, this.projectedPoint.y);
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


// ========== [geom > point] set to ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        const point = new Phaser.Math.Vector2(400, 300);
        graphics.fillPointShape(point, 10);

        point.setTo();
        graphics.fillPointShape(point, 15);

        point.setTo(100);
        graphics.fillPointShape(point, 20);

        point.setTo(200, 100);
        graphics.fillPointShape(point, 25);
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


// ========== [geom > polygon] area ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaa6622 } });

        const points = [
            new Phaser.Math.Vector2(220, 450),
            new Phaser.Math.Vector2(200, 200),
            new Phaser.Math.Vector2(400, 300)
        ];

        const polygon = new Phaser.Geom.Polygon(points);

        const text = this.add.text(400, 50, '');

        this.input.on('pointermove', pointer =>
        {

            points[points.length - 1].copy(pointer);

            polygon.setTo(points);

            redraw();
        });

        this.input.on('pointerdown', pointer =>
        {

            points.push(points[points.length - 1].clone());

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokePoints(polygon.points, true);

            text.setText(`Polygon Area: ${polygon.area}`);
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


// ========== [geom > polygon] basic polygon ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const polygon = new Phaser.Geom.Polygon([
            400, 100,
            200, 278,
            340, 430,
            650, 80
        ]);

        const graphics = this.add.graphics({ x: 0, y: 0 });

        graphics.lineStyle(2, 0x00aa00);

        graphics.beginPath();

        graphics.moveTo(polygon.points[0].x, polygon.points[0].y);

        for (let i = 1; i < polygon.points.length; i++)
        {
            graphics.lineTo(polygon.points[i].x, polygon.points[i].y);
        }

        graphics.closePath();
        graphics.strokePath();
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


// ========== [geom > polygon] clone ==========
class Example extends Phaser.Scene
{
    polygons;
    seedPolygon;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaa6622 } });

        this.seedPolygon = new Phaser.Geom.Polygon([
            new Phaser.Math.Vector2(100, 50),
            new Phaser.Math.Vector2(150, 100),
            new Phaser.Math.Vector2(100, 150),
            new Phaser.Math.Vector2(50, 100)
        ]);

        this.input.on('pointermove', pointer =>
        {
            this.seedPolygon.points[1].x = 100 + pointer.x / 4;
            this.seedPolygon.points[1].y = 50 + pointer.y / 3;
        });

        this.polygons = [];
    }

    update ()
    {
        this.polygons.push(Phaser.Geom.Polygon.Clone(this.seedPolygon));

        this.graphics.clear();

        for (let i = 0; i < this.polygons.length; i++)
        {
            const poly = this.polygons[i];

            if (poly.points[0].x > 800)
            {
                this.polygons.splice(i--, 1);
                continue;
            }

            for (let j = 0; j < poly.points.length; j++)
            {
                poly.points[j].x += 8 + j;
                poly.points[j].y += 6 + j;
            }

            this.graphics.strokePoints(poly.points, true);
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


// ========== [geom > polygon] complex polygon ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const polygon = new Phaser.Geom.Polygon([
            0, 143,
            0, 92,
            110, 40,
            244, 4,
            330, 0,
            458, 12,
            574, 18,
            600, 79,
            594, 153,
            332, 152,
            107, 157
        ]);

        const graphics = this.add.graphics({ x: 100, y: 200 });

        graphics.lineStyle(2, 0x00aa00);

        graphics.beginPath();

        graphics.moveTo(polygon.points[0].x, polygon.points[0].y);

        for (let i = 1; i < polygon.points.length; i++)
        {
            graphics.lineTo(polygon.points[i].x, polygon.points[i].y);
        }

        graphics.closePath();
        graphics.strokePath();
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


// ========== [geom > polygon] contains point ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const polygon = new Phaser.Geom.Polygon([
            200, 150,
            400, 300,
            600, 150,
            750, 300,
            600, 450,
            200, 450,
            50, 300
        ]);

        graphics.fillStyle(0x00aa00);
        graphics.fillPoints(polygon.points, true);

        this.input.on('pointermove', pointer =>
        {

            graphics.clear();

            if (Phaser.Geom.Polygon.ContainsPoint(polygon, pointer))
            {
                graphics.fillStyle(0xaa0000);
            }
            else
            {
                graphics.fillStyle(0x00aa00);
            }

            graphics.fillPoints(polygon.points, true);

        });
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


// ========== [geom > polygon] contains ==========
class Example extends Phaser.Scene
{
    a = 0;
    graphics;
    polygon;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaa6622 } });

        this.polygon = new Phaser.Geom.Polygon([
            200, 150,
            400, 300,
            600, 150,
            750, 300,
            600, 450,
            200, 450,
            50, 300
        ]);
    }

    update ()
    {
        this.a += 0.015;

        if (this.a > Math.PI * 4)
        {
            this.a -= Math.PI * 4;
        }

        const x = 400 - Math.cos(this.a / 2) * 400;
        const y = 300 - Math.sin(this.a * 2) * 300;

        this.graphics.clear();

        this.graphics.strokePoints(this.polygon.points, true);

        if (Phaser.Geom.Polygon.Contains(this.polygon, x, y))
        {
            this.graphics.fillStyle(0xaa0000);
        }
        else
        {
            this.graphics.fillStyle(0x0000aa);
        }

        this.graphics.fillCircle(x, y, 8);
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


// ========== [geom > polygon] get aabb ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaa6622 } });

        const points = [
            new Phaser.Math.Vector2(220, 450),
            new Phaser.Math.Vector2(200, 200),
            new Phaser.Math.Vector2(400, 300)
        ];

        const polygon = new Phaser.Geom.Polygon(points);

        const aabb = Phaser.Geom.Polygon.GetAABB(polygon);

        this.input.on('pointermove', pointer =>
        {

            points[points.length - 1].copy(pointer);

            polygon.setTo(points);

            Phaser.Geom.Polygon.GetAABB(polygon, aabb);

            redraw();
        });

        this.input.on('pointerdown', pointer =>
        {

            points.push(points[points.length - 1].clone());

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokePoints(polygon.points, true);

            graphics.lineStyle(2, 0x0000aa);
            graphics.strokeRectShape(aabb);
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


// ========== [geom > polygon] get number array ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaa6622 } });

        const points = [
            new Phaser.Math.Vector2(420, 280),
            new Phaser.Math.Vector2(450, 250),
            new Phaser.Math.Vector2(470, 300)
        ];

        const polygon = new Phaser.Geom.Polygon(points);

        this.input.on('pointermove', pointer =>
        {

            points[points.length - 1].copy(pointer);

            polygon.setTo(points);

            redraw();
        });

        this.input.on('pointerdown', pointer =>
        {

            points.push(points[points.length - 1].clone());

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokePoints(polygon.points, true);

            graphics.lineStyle(2, 0x0000aa);

            const numbers = Phaser.Geom.Polygon.GetNumberArray(polygon);

            graphics.beginPath();

            // draw as if x was y and y was x
            graphics.moveTo(numbers[1], numbers[0]);

            for (let i = 0; i < numbers.length; i += 2)
            {
                graphics.lineTo(numbers[i + 1], numbers[i]);
            }

            graphics.lineTo(numbers[1], numbers[0]);

            graphics.closePath();
            graphics.strokePath();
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


// ========== [geom > polygon] get points ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        const polygon = new Phaser.Geom.Polygon([
            400, 100,
            200, 278,
            340, 430,
            650, 80
        ]);

        const points = polygon.getPoints(32);

        for (let i = 0; i < points.length; i++)
        {
            const p = points[i];

            graphics.fillRect(p.x - 4, p.y - 4, 8, 8);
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


// ========== [geom > polygon] polygon edge rays ==========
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

        const shapes = [ border, shape1, shape2, shape3, shape4, shape5, shape6, shape7, shape8, shape9, shape10, shape11, shape12 ];

        const ray = new Phaser.Geom.Line(400, 300, 400, 300);

        const debug = this.add.graphics();

        const draw = (pointer) => {

            const intersects = Phaser.Geom.Intersects.GetRaysFromPointToPolygon(pointer.worldX, pointer.worldY, shapes);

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

        draw({ worldX: 450, worldY: 200 });

        this.input.on('pointermove', pointer => draw(pointer));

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


// ========== [geom > polygon] set to ==========
class Example extends Phaser.Scene
{
    graphics;
    angle = 0;
    radius = 100;
    points;
    polygon;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaa6622 } });

        this.polygon = new Phaser.Geom.Polygon();

        this.points = [];
    }

    update ()
    {
        if (this.angle <= Math.PI * 2)
        {
            this.angle += Math.PI / 30;
            const leafSize = 150 * Math.sin((this.angle * 2) % Math.PI);

            this.points.push(400 + Math.cos(this.angle) * (this.radius + leafSize));
            this.points.push(300 + Math.sin(this.angle) * (this.radius + leafSize));

            this.polygon.setTo(this.points);

            this.graphics.clear();

            this.graphics.strokePoints(this.polygon.points);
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


// ========== [geom > rectangle] area ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaa0000 }, fillStyle: { color: 0x0000aa } });

        const rect = new Phaser.Geom.Rectangle();

        const square = new Phaser.Geom.Rectangle();

        this.input.on('pointermove', pointer =>
        {

            graphics.clear();

            rect.width = pointer.x;
            rect.height = pointer.y;

            const area = Phaser.Geom.Rectangle.Area(rect);

            square.width = square.height = Math.sqrt(area);

            graphics.fillRectShape(square);

            graphics.strokeRectShape(rect);

        });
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


// ========== [geom > rectangle] ceil all ==========
class Example extends Phaser.Scene
{
    size = 50;
    y = 0;
    graphics;
    rect2;
    rect1;

    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x0000aa } });

        this.rect1 = new Phaser.Geom.Rectangle(100, 0, 50, 50);
        this.rect2 = new Phaser.Geom.Rectangle(450, 0, 50, 50);
    }

    update ()
    {
        this.y += 0.05;
        this.size += 0.05;

        this.rect1.y = this.rect2.y = this.y;
        this.rect1.setSize(this.size);
        this.rect2.setSize(this.size);

        Phaser.Geom.Rectangle.CeilAll(this.rect2);

        this.graphics.clear();
        this.graphics.fillRectShape(this.rect1);
        this.graphics.fillRectShape(this.rect2);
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


// ========== [geom > rectangle] ceil ==========
class Example extends Phaser.Scene
{
    y = 0;
    graphics;
    rect2;
    rect1;

    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x0000aa } });

        this.rect1 = new Phaser.Geom.Rectangle(100, 0, 250, 100);
        this.rect2 = new Phaser.Geom.Rectangle(450, 0, 250, 100);
    }

    update ()
    {
        this.y += 0.05;

        this.rect1.y = this.rect2.y = this.y;

        Phaser.Geom.Rectangle.Ceil(this.rect2);

        this.graphics.clear();
        this.graphics.fillRectShape(this.rect1);
        this.graphics.fillRectShape(this.rect2);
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


// ========== [geom > rectangle] center on ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x0000aa } });

        const rect = new Phaser.Geom.Rectangle(400, 300, 1, 1);

        let angle = 0;
        let radius = 1;

        for (let i = 0; i < 73; i++)
        {
            rect.setSize(rect.width + 1);

            const spiralX = 400 + Math.cos(angle) * radius;
            const spiralY = 300 + Math.sin(angle) * radius;

            Phaser.Geom.Rectangle.CenterOn(rect, spiralX, spiralY);

            graphics.fillRectShape(rect);

            radius += 4;
            angle += rect.width / radius;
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


// ========== [geom > rectangle] clone ==========
class Example extends Phaser.Scene
{
    rectangles = [];
    seedRect;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { color: 0x0000aa }, fillStyle: { color: 0x0000aa } });

        this.seedRect = new Phaser.Geom.Rectangle(400, 300, 30, 30);

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Rectangle.CenterOn(this.seedRect, pointer.x, pointer.y);

        });
    }

    update ()
    {
        const clone = Phaser.Geom.Rectangle.Clone(this.seedRect);

        this.rectangles.push(clone);

        this.graphics.clear();

        for (let i = 0; i < this.rectangles.length; i++)
        {
            const rect = this.rectangles[i];

            Phaser.Geom.Rectangle.Inflate(rect, rect.width * 0.05, rect.height * 0.05);

            if (rect.width > 1600)
            {
                this.rectangles.splice(i--, 1);
            }
            else
            {
                this.graphics.strokeRectShape(rect);
            }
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


// ========== [geom > rectangle] contains point ==========
class Example extends Phaser.Scene
{
    a = 0;
    graphics;
    point;
    rect;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa }, fillStyle: { color: 0xaa0000 }});

        this.rect = new Phaser.Geom.Rectangle(250, 200, 300, 200);
        this.point = new Phaser.Geom.Circle(0, 0, 10);
    }

    update ()
    {
        this.a += 0.015;

        if (this.a > Math.PI * 2)
        {
            this.a -= Math.PI * 2;
        }

        this.point.x = 400 - Math.cos(this.a) * 400;
        this.point.y = 300 - Math.sin(this.a * 2) * 300;

        this.graphics.clear();
        this.graphics.strokeRectShape(this.rect);

        if (Phaser.Geom.Rectangle.ContainsPoint(this.rect, this.point))
        {
            this.graphics.fillStyle(0xaa0000);
        }
        else
        {
            this.graphics.fillStyle(0x0000aa);
        }

        this.graphics.fillCircleShape(this.point);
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


// ========== [geom > rectangle] contains rect ==========
class Example extends Phaser.Scene
{
    a = 0;
    graphics;
    rectangles;
    rect;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa }, fillStyle: { color: 0xaa0000 }});

        this.rect = new Phaser.Geom.Rectangle(0, 0, 30, 30);

        this.rectangles = [];

        for (let x = 0; x < 10; x++)
        {
            for (let y = 0; y < 10; y++)
            {
                this.rectangles.push(new Phaser.Geom.Rectangle(x * 80, y * 60, 80, 60));
            }
        }
    }

    update ()
    {
        this.a += 0.005;

        if (this.a > Math.PI * 2)
        {
            this.a -= Math.PI * 2;
        }

        this.rect.x = 370 - Math.cos(this.a) * 370;
        this.rect.y = 270 - Math.sin(this.a * 2) * 270;

        this.graphics.clear();
        this.graphics.fillRectShape(this.rect);

        // stroke blue all rectangles NOT containing rect
        this.graphics.lineStyle(1, 0x0000aa);

        for (let i = 0; i < this.rectangles.length; i++)
        {
            if (!Phaser.Geom.Rectangle.ContainsRect(this.rectangles[i], this.rect))
            {
                this.graphics.strokeRectShape(this.rectangles[i]);
            }
        }

        // stroke red all rectangles that DO contain rect
        this.graphics.lineStyle(2, 0xaa0000);

        for (let i = 0; i < this.rectangles.length; i++)
        {
            if (Phaser.Geom.Rectangle.ContainsRect(this.rectangles[i], this.rect))
            {
                this.graphics.strokeRectShape(this.rectangles[i]);
            }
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


// ========== [geom > rectangle] contains ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0xaa0000 } });

        const rect = new Phaser.Geom.Rectangle(250, 200, 300, 200);

        graphics.fillRectShape(rect);

        this.input.on('pointermove', pointer =>
        {

            graphics.clear();

            if (rect.contains(pointer.x, pointer.y))
            {
                graphics.fillStyle(0x0000aa);
            }
            else
            {
                graphics.fillStyle(0xaa0000);
            }

            graphics.fillRectShape(rect);

        });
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


// ========== [geom > rectangle] copy from ==========
class Example extends Phaser.Scene
{
    rectangles;
    pointerRect;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { color: 0x0000aa }, fillStyle: { color: 0x0000aa, alpha: 0.5 } });

        this.pointerRect = new Phaser.Geom.Rectangle(0, 0, 80, 60);

        this.rectangles = [];

        for (let x = 0; x < 10; x++)
        {
            this.rectangles[x] = [];

            for (let y = 0; y < 10; y++)
            {
                this.rectangles[x][y] = new Phaser.Geom.Rectangle(x * 80, y * 60, 80, 60);
            }
        }

        this.input.on('pointermove', pointer =>
        {
            const x = Math.floor(pointer.x / 80);
            const y = Math.floor(pointer.y / 60);

            this.pointerRect.setPosition(x * 80, y * 60);

            Phaser.Geom.Rectangle.CopyFrom(this.pointerRect, this.rectangles[x][y]);
        });
    }

    update ()
    {
        this.graphics.clear();

        this.graphics.fillRectShape(this.pointerRect);

        for (let x = 0; x < 10; x++)
        {
            for (let y = 0; y < 10; y++)
            {
                const rect = this.rectangles[x][y];

                if (rect.width > 10)
                {
                    rect.width *= 0.95;
                    rect.height *= 0.95;
                }

                this.graphics.strokeRectShape(rect);
            }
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


// ========== [geom > rectangle] create ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const rect = new Phaser.Geom.Rectangle(250, 200, 300, 200);

        const graphics = this.add.graphics({ fillStyle: { color: 0x0000ff } });

        graphics.fillRectShape(rect);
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


// ========== [geom > rectangle] decompose ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x0000aa }, lineStyle: { color: 0x0000aa } });

        const points = [];
        const rect = new Phaser.Geom.Rectangle(0, 0, 200, 150);

        this.input.on('pointerdown', () =>
        {
            Phaser.Geom.Rectangle.Decompose(rect, points);
            redraw();
        });

        this.input.on('pointermove', pointer =>
        {
            Phaser.Geom.Rectangle.CenterOn(rect, pointer.x, pointer.y);
            redraw();
        });

        function redraw ()
        {
            graphics.clear();

            graphics.strokeRectShape(rect);

            for (let i = 0; i < points.length; i++)
            {
                graphics.fillCircle(points[i].x, points[i].y, 5);
            }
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


// ========== [geom > rectangle] deflate ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        const rect = new Phaser.Geom.Rectangle(100, 100, 400, 400);

        //  The green rectangle is the original one
        graphics.strokeRectShape(rect);

        Phaser.Geom.Rectangle.Inflate(rect, -128, -128);

        //  Draw the now deflated rectangle in yellow
        graphics.lineStyle(2, 0xffff00);

        graphics.strokeRectShape(rect);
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


// ========== [geom > rectangle] equals ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const rectangles = [];

        for (let x = 0; x < 16; x++)
        {
            for (let y = 0; y < 12; y++)
            {
                const size = Phaser.Math.Between(1, 5) * 10;

                rectangles.push(new Phaser.Geom.Rectangle(x * 50, y * 50, size, size));
            }
        }

        const pointerRect = new Phaser.Geom.Rectangle(0, 0, 50, 50);

        this.input.on('pointermove', pointer =>
        {

            // round position to 25 pixels
            const x = Math.round(pointer.x / 25) * 25;
            const y = Math.round(pointer.y / 25) * 25;

            pointerRect.setPosition(x, y);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();
            graphics.lineStyle(2, 0x0000aa);

            let strokeRed = false;

            for (let i = 0; i < rectangles.length; i++)
            {
                graphics.strokeRectShape(rectangles[i]);
                strokeRed = strokeRed || Phaser.Geom.Rectangle.Equals(pointerRect, rectangles[i]);
            }

            if (strokeRed)
            {
                graphics.lineStyle(5, 0xaa0000);
            }
            else
            {
                graphics.lineStyle(5, 0x0000aa);
            }

            graphics.strokeRectShape(pointerRect);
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


// ========== [geom > rectangle] fit inside ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x0000aa }, lineStyle: { color: 0xaa0000 } });

        const rectangles = [];

        for (let x = 0; x < 4; x++)
        {
            rectangles[x] = [];
            for (let y = 0; y < 3; y++)
            {
                const width = Phaser.Math.Between(100, 200);
                const height = Phaser.Math.Between(100, 200);

                rectangles[x][y] = new Phaser.Geom.Rectangle(x * 200, y * 200, width, height);
            }
        }

        const rect = new Phaser.Geom.Rectangle(0, 0, 150, 100);

        this.input.on('pointermove', pointer =>
        {

            const x = Math.floor(pointer.x / 200);
            const y = Math.floor(pointer.y / 200);

            Phaser.Geom.Rectangle.FitInside(rect, rectangles[x][y]);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            for (let x = 0; x < 4; x++)
            {
                for (let y = 0; y < 3; y++)
                {
                    graphics.strokeRectShape(rectangles[x][y]);
                }
            }

            graphics.fillRectShape(rect);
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


// ========== [geom > rectangle] fit outside ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x0000aa }, lineStyle: { color: 0xaa0000 } });

        const rectangles = [];

        for (let x = 0; x < 4; x++)
        {
            rectangles[x] = [];
            for (let y = 0; y < 3; y++)
            {
                const width = Phaser.Math.Between(50, 100);
                const height = Phaser.Math.Between(50, 100);

                rectangles[x][y] = new Phaser.Geom.Rectangle(0, 0, width, height);
                Phaser.Geom.Rectangle.CenterOn(rectangles[x][y], x * 200, y * 200);
            }
        }

        const rect = new Phaser.Geom.Rectangle(0, 0, 150, 100);

        this.input.on('pointermove', pointer =>
        {

            const x = Math.floor(pointer.x / 200);
            const y = Math.floor(pointer.y / 200);

            Phaser.Geom.Rectangle.FitOutside(rect, rectangles[x][y]);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.fillRectShape(rect);

            for (let x = 0; x < 4; x++)
            {
                for (let y = 0; y < 3; y++)
                {
                    graphics.strokeRectShape(rectangles[x][y]);
                }
            }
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


// ========== [geom > rectangle] floor all ==========
class Example extends Phaser.Scene
{
    size = 50;
    y = 0;
    graphics;
    rect2;
    rect1;

    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x0000aa } });

        this.rect1 = new Phaser.Geom.Rectangle(100, 0, 50, 50);
        this.rect2 = new Phaser.Geom.Rectangle(450, 0, 50, 50);
    }

    update ()
    {
        this.y += 0.05;
        this.size += 0.05;

        this.rect1.y = this.rect2.y = this.y;
        this.rect1.setSize(this.size);
        this.rect2.setSize(this.size);

        Phaser.Geom.Rectangle.FloorAll(this.rect2);

        this.graphics.clear();
        this.graphics.fillRectShape(this.rect1);
        this.graphics.fillRectShape(this.rect2);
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


// ========== [geom > rectangle] floor ==========
class Example extends Phaser.Scene
{
    y = 0;
    graphics;
    rect2;
    rect1;

    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x0000aa } });

        this.rect1 = new Phaser.Geom.Rectangle(100, 0, 250, 100);
        this.rect2 = new Phaser.Geom.Rectangle(450, 0, 250, 100);
    }

    update ()
    {
        this.y += 0.05;

        this.rect1.y = this.rect2.y = this.y;

        Phaser.Geom.Rectangle.Floor(this.rect2);

        this.graphics.clear();
        this.graphics.fillRectShape(this.rect1);
        this.graphics.fillRectShape(this.rect2);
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


// ========== [geom > rectangle] from points ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa }, fillStyle: { color: 0x00aa00} });

        // we can use either 2 dimensional array, or objects with x/y properties (or mix)
        const points = [
            [ 350, 250 ],
            { x: 450, y: 350 }
        ];

        let rect;

        this.input.on('pointerdown', pointer =>
        {

            points.push(pointer.position.clone());

            redraw();

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            for (let i = 0; i < points.length; i++)
            {
                const p = points[i];

                if (Array.isArray(p))
                {
                    graphics.fillCircle(p[0], p[1], 4);
                }
                else
                {
                    graphics.fillCircle(p.x, p.y, 4);
                }
            }

            rect = Phaser.Geom.Rectangle.FromPoints(points, rect);

            graphics.strokeRectShape(rect);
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


// ========== [geom > rectangle] get aspect ratio ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa } });

        const rect = new Phaser.Geom.Rectangle(350, 250, 100, 100);

        const text = this.add.text(100, 100, '');

        this.input.on('pointermove', pointer =>
        {

            rect.width = Phaser.Math.FloorTo((pointer.x - 400) * 2, 1, 25);
            rect.height = Phaser.Math.FloorTo((pointer.y - 300) * 2, 1, 25);

            Phaser.Geom.Rectangle.CenterOn(rect, 400, 300);

            text.setText(`Aspect Ratio: ${Phaser.Geom.Rectangle.GetAspectRatio(rect)}`);

            redraw();

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokeRectShape(rect);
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


// ========== [geom > rectangle] get center ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x00aa00 }, lineStyle: { color: 0x0000aa } });

        const rectangles = [];
        const points = [];

        for (let x = 0; x < 10; x++)
        {
            for (let y = 0; y < 10; y++)
            {
                const width = Phaser.Math.Between(20, 80);
                const height = Phaser.Math.Between(15, 60);

                const rect = new Phaser.Geom.Rectangle(x * 80, y * 60, width, height);

                rectangles.push(rect);

                points.push(Phaser.Geom.Rectangle.GetCenter(rect));
            }
        }

        redraw();

        this.input.on('pointerdown', pointer =>
        {

            recalculate();

            redraw();

        });

        function recalculate ()
        {
            for (let i = 0; i < rectangles.length; i++)
            {
                const width = Phaser.Math.Between(20, 80);
                const height = Phaser.Math.Between(15, 60);

                rectangles[i].setSize(width, height);

                Phaser.Geom.Rectangle.GetCenter(rectangles[i], points[i]);
            }
        }

        function redraw ()
        {
            graphics.clear();

            graphics.lineStyle(2, 0x0000aa);

            for (let i = 0; i < rectangles.length; i++)
            {
                const rect = rectangles[i];

                graphics.strokeRectShape(rect);

                Phaser.Geom.Rectangle.GetCenter(rect, points[i]);

                graphics.fillPointShape(points[i], 5);
            }

            graphics.lineStyle(1, 0x00aa00);

            graphics.strokePoints(points);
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


// ========== [geom > rectangle] get line ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const rect = new Phaser.Geom.Rectangle(0, 0, 800, 600);

        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa } });

        let count = 0;
        const lines = [];

        while (rect.height > 5)
        {
            switch (count++ % 4)
            {
                case 0:
                    lines.push(rect.getLineA());
                    break;
                case 1:
                    lines.push(rect.getLineB());
                    break;
                case 2:
                    lines.push(rect.getLineC());
                    break;
                case 3:
                    lines.push(rect.getLineD());
                    break;
            }

            rect.width *= 0.95;
            rect.height *= 0.95;

            rect.centerX = 400;
            rect.centerY = 300;
        }

        for (let i = 0; i < lines.length - 1; i++)
        {
            const firstLine = lines[i];

            const secondLine = lines[i + 1];

            graphics.lineBetween(firstLine.x1, firstLine.y1, secondLine.x1, secondLine.y1);
            graphics.lineBetween(firstLine.x2, firstLine.y2, secondLine.x2, secondLine.y2);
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


// ========== [geom > rectangle] get point ==========
class Example extends Phaser.Scene
{
    a = 0;
    point;
    rect;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        this.rect = new Phaser.Geom.Rectangle(100, 100, 300, 180);
        this.point = new Phaser.Geom.Rectangle(0, 0, 16, 16);
    }

    update ()
    {
        this.a += 0.005;

        if (this.a > 1)
        {
            this.a = 0;
        }

        this.rect.getPoint(this.a, this.point);

        this.graphics.clear();
        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeRectShape(this.rect);

        this.graphics.fillStyle(0xff00ff);
        this.graphics.fillRect(this.point.x - 8, this.point.y - 8, this.point.width, this.point.height);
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


// ========== [geom > rectangle] get points ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 1, color: 0x00ff00 }, fillStyle: { color: 0xffff00 }});

        const rect = new Phaser.Geom.Rectangle(100, 100, 500, 400);

        graphics.strokeRectShape(rect);

        //  Get 64 points around the rectangle
        // var points = rect.getPoints(64);

        //  Every point will be 50px apart (note the 'false' given for the quantity argument)
        //  If the stepRate doesn't divide equally into the rectangle dimensions then you'll get offset values at the end
        const points = rect.getPoints(false, 50);

        for (let i = 0; i < points.length; i++)
        {
            const p = points[i];

            graphics.fillRect(p.x - 4, p.y - 4, 8, 8);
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


// ========== [geom > rectangle] get random point outside ==========
class Example extends Phaser.Scene
{
    graphics;
    rectInner;
    rectOuter;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 1, color: 0x00ff00 }, fillStyle: { color: 0xff00ff }});

        this.rectOuter = new Phaser.Geom.Rectangle(50, 100, 600, 450);
        this.rectInner = new Phaser.Geom.Rectangle(250, 200, 300, 200);

        this.plotRandomPoints();

        this.time.addEvent({ delay: 1000, callback: () => this.plotRandomPoints, loop: true });
    }

    plotRandomPoints ()
    {
        this.graphics.clear();
        this.graphics.strokeRectShape(this.rectOuter);
        this.graphics.strokeRectShape(this.rectInner);

        for (let i = 0; i < 400; i++)
        {
            const p = Phaser.Geom.Rectangle.RandomOutside(this.rectOuter, this.rectInner);

            this.graphics.fillRect(p.x, p.y, 2, 2);
        }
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


// ========== [geom > rectangle] get random point ==========
class Example extends Phaser.Scene
{
    index = 0;
    points;
    graphics;
    rect;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000ff }, fillStyle: { color: 0xff0000 }});

        this.rect = new Phaser.Geom.Rectangle(250, 200, 300, 200);

        this.points = [];

        for (let i = 0; i < 25; i++)
        {
            // if we omit a parameter, new Point instance will be created and returned
            this.points.push(this.rect.getRandomPoint());
        }
    }

    update ()
    {
        this.index = ++this.index % 25;

        // we can also supply an instance of Point that will be modified
        this.rect.getRandomPoint(this.points[this.index]);

        this.graphics.clear();
        this.graphics.strokeRectShape(this.rect);

        for (let i = 0; i < 25; i++)
        {
            const p = this.points[i];
            this.graphics.fillCircle(p.x, p.y, 4);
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


// ========== [geom > rectangle] get size ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa }, fillStyle: { color: 0x00aa00 } });

        const rect = new Phaser.Geom.Rectangle(0, 0, 100, 100);

        this.input.on('pointermove', pointer =>
        {

            rect.width = Phaser.Math.FloorTo(pointer.x, 1, 20);
            rect.height = Phaser.Math.FloorTo(pointer.y, 1, 20);

            redraw();

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokeRectShape(rect);

            graphics.fillPointShape(Phaser.Geom.Rectangle.GetSize(rect), 10);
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


// ========== [geom > rectangle] inflate ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        const rect = new Phaser.Geom.Rectangle(200, 200, 128, 128);

        //  The green rectangle is the original one
        graphics.strokeRectShape(rect);

        Phaser.Geom.Rectangle.Inflate(rect, 128, 128);

        //  Draw the now inflated rectangle in yellow
        graphics.lineStyle(2, 0xffff00);

        graphics.strokeRectShape(rect);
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


// ========== [geom > rectangle] intersection ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const rectA = new Phaser.Geom.Rectangle(0, 0, 300, 100);
        const rectB = new Phaser.Geom.Rectangle(150, 300, 500, 150);
        const rectC = new Phaser.Geom.Rectangle();

        graphics.lineStyle(1, 0xff0000);
        graphics.strokeRectShape(rectA);

        graphics.lineStyle(1, 0x00ff00);
        graphics.strokeRectShape(rectB);

        this.input.on('pointermove', pointer =>
        {

            graphics.clear();

            Phaser.Geom.Rectangle.CenterOn(rectA, pointer.x, pointer.y);

            Phaser.Geom.Rectangle.Intersection(rectA, rectB, rectC);

            graphics.lineStyle(1, 0xff0000);
            graphics.strokeRectShape(rectA);
        
            graphics.lineStyle(1, 0x00ff00);
            graphics.strokeRectShape(rectB);

            if (!rectC.isEmpty())
            {
                graphics.lineStyle(1, 0xffff00);
                graphics.strokeRectShape(rectC);
            }
        
        });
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


// ========== [geom > rectangle] is empty ==========
class Example extends Phaser.Scene
{
    direction = 1;
    rect;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { color: 0x0000ff }, fillStyle: { color: 0x0000ff }});

        this.rect = new Phaser.Geom.Rectangle(400, 300, 0, 0);
    }

    update ()
    {
        this.graphics.clear();

        this.rect.width += 2.4 * this.direction;
        this.rect.height += 1.8 * this.direction;

        if (this.rect.width * this.direction >= 200)
        {
            this.direction *= -1;
        }

        if (!this.rect.isEmpty())
        {
            this.graphics.fillRectShape(this.rect);
        }
        else
        {
            this.graphics.strokeRectShape(this.rect);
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


// ========== [geom > rectangle] marching ants ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('chunk', 'assets/sprites/chunk.png');
    }

    create ()
    {
        const rect = new Phaser.Geom.Rectangle(100, 100, 300, 180);

        //  Each point is 10px apart
        // var points = Phaser.Geom.Rectangle.MarchingAnts(rect, 10);

        //  In this version we get the points based on passing in a quantity of 64 points only
        const points = Phaser.Geom.Rectangle.MarchingAnts(rect, false, 64);

        for (let i = 0; i < points.length; i++)
        {
            this.add.image(points[i].x, points[i].y, 'chunk');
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


// ========== [geom > rectangle] merge points ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa }, fillStyle: { color: 0x00aa00} });

        const points = [];

        const rect = new Phaser.Geom.Rectangle(350, 250, 100, 100);

        this.input.on('pointerdown', pointer =>
        {

            points.push(pointer.position.clone());

            redraw();

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            for (let i = 0; i < points.length; i++)
            {
                const p = points[i];

                graphics.fillCircle(p.x, p.y, 4);
            }

            Phaser.Geom.Rectangle.MergePoints(rect, points);

            graphics.strokeRectShape(rect);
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


// ========== [geom > rectangle] merge rect ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa }, fillStyle: { color: 0x00aa00} });

        const baseRect = new Phaser.Geom.Rectangle(350, 250, 100, 100);
        const pointerRect = new Phaser.Geom.Rectangle(0, 0, 25, 25);

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Rectangle.CenterOn(pointerRect, pointer.x, pointer.y);

            redraw();

        });

        this.input.on('pointerdown', pointer =>
        {

            Phaser.Geom.Rectangle.MergeRect(baseRect, pointerRect);

            redraw();

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.fillRectShape(baseRect);

            graphics.strokeRectShape(pointerRect);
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


// ========== [geom > rectangle] merge xy ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa } });

        const rect = new Phaser.Geom.Rectangle(350, 250, 100, 100);

        this.input.on('pointerdown', pointer =>
        {

            Phaser.Geom.Rectangle.MergeXY(rect, pointer.x, pointer.y);

            redraw();

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokeRectShape(rect);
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


// ========== [geom > rectangle] offset point ==========
class Example extends Phaser.Scene
{
    rect;
    point;
    step = 0.5;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x0000aa } });

        this.rect = new Phaser.Geom.Rectangle(395, 295, 10, 10);

        this.point = new Phaser.Math.Vector2(7, 7);
    }

    update ()
    {
        if (this.rect.y < 600)
        {
            this.graphics.fillRectShape(this.rect);

            Phaser.Geom.Rectangle.OffsetPoint(this.rect, this.point);

            Phaser.Math.Rotate(this.point, this.step);

            this.step *= 0.995;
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


// ========== [geom > rectangle] offset ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa } });

        const rect = new Phaser.Geom.Rectangle(0, 290, 20, 20);

        for (let angle = 0; rect.x < 800; angle += Math.PI / 18)
        {

            graphics.strokeRectShape(rect);

            Phaser.Geom.Rectangle.Offset(rect, 20, Math.cos(angle) * 40);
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


// ========== [geom > rectangle] overlaps ==========
class Example extends Phaser.Scene
{
    a = 0;
    graphics;
    rectangles;
    rect;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa }, fillStyle: { color: 0xaa0000 }});

        this.rect = new Phaser.Geom.Rectangle(0, 0, 30, 30);

        this.rectangles = [];

        for (let x = 0; x < 10; x++)
        {
            for (let y = 0; y < 10; y++)
            {
                this.rectangles.push(new Phaser.Geom.Rectangle(x * 80, y * 60, 80, 60));
            }
        }
    }

    update ()
    {
        this.a += 0.005;

        if (this.a > Math.PI * 2)
        {
            this.a -= Math.PI * 2;
        }

        this.rect.x = 370 - Math.cos(this.a) * 370;
        this.rect.y = 270 - Math.sin(this.a * 2) * 270;

        this.graphics.clear();
        this.graphics.fillRectShape(this.rect);

        // stroke blue all rectangles NOT overlapping rect
        this.graphics.lineStyle(1, 0x0000aa);

        for (let i = 0; i < this.rectangles.length; i++)
        {
            if (!Phaser.Geom.Rectangle.Overlaps(this.rectangles[i], this.rect))
            {
                this.graphics.strokeRectShape(this.rectangles[i]);
            }
        }

        // stroke red all rectangles that DO overlap rect
        this.graphics.lineStyle(2, 0xaa0000);

        for (let i = 0; i < this.rectangles.length; i++)
        {
            if (Phaser.Geom.Rectangle.Overlaps(this.rectangles[i], this.rect))
            {
                this.graphics.strokeRectShape(this.rectangles[i]);
            }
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


// ========== [geom > rectangle] perimeter point ==========
class Example extends Phaser.Scene
{
    a = 0;
    point;
    rect;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        this.rect = new Phaser.Geom.Rectangle(32, 32, 256, 256);
        this.point = new Phaser.Geom.Rectangle(0, 0, 8, 8);
    }

    update ()
    {
        this.a++;

        Phaser.Geom.Rectangle.PerimeterPoint(this.rect, this.a, this.point);

        this.graphics.clear();

        this.graphics.strokeRectShape(this.rect);

        this.graphics.fillRect(this.point.x - 4, this.point.y - 4, this.point.width, this.point.height);

        //  Draw a line from the center of the rect to the point on the perimeter

        this.graphics.lineStyle(2, 0xffffff);
        this.graphics.beginPath();
        this.graphics.moveTo(this.rect.centerX, this.rect.centerY);
        this.graphics.lineTo(this.point.x, this.point.y);
        this.graphics.closePath();
        this.graphics.strokePath();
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


// ========== [geom > rectangle] perimeter ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa } });

        const rect = new Phaser.Geom.Rectangle(350, 250, 100, 100);

        const text = this.add.text(100, 100, '');

        this.input.on('pointermove', pointer =>
        {

            rect.width = Phaser.Math.FloorTo((pointer.x - 400) * 2, 1, 25);
            rect.height = Phaser.Math.FloorTo((pointer.y - 300) * 2, 1, 25);

            Phaser.Geom.Rectangle.CenterOn(rect, 400, 300);

            text.setText(`Perimeter : ${Phaser.Geom.Rectangle.Perimeter(rect)}`);

            redraw();

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokeRectShape(rect);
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


// ========== [geom > rectangle] properties ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const rect = new Phaser.Geom.Rectangle(250, 200, 250, 200);

        const graphics = this.add.graphics({ fillStyle: { color: 0x0000aa } });
        graphics.fillRectShape(rect);

        graphics.lineStyle(2, 0xaa0000);

        graphics.lineBetween(rect.x, rect.y - 10, rect.x + rect.width, rect.y - 10);

        graphics.lineBetween(rect.x - 10, rect.y, rect.x - 10, rect.y + rect.height);

        graphics.lineBetween(rect.left, rect.top, rect.right, rect.bottom);

        graphics.lineBetween(rect.centerX - 10, rect.centerY, rect.centerX + 10, rect.centerY);
        graphics.lineBetween(rect.centerX, rect.centerY - 10, rect.centerX, rect.centerY + 10);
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


// ========== [geom > rectangle] scale ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const rect = new Phaser.Geom.Rectangle(0, 0, 8, 6);

        const graphics = this.add.graphics({ lineStyle: { color: 0x0000aa } });

        redraw(1.2, 1.2);

        this.input.on('pointermove', pointer =>
        {
            redraw(1.05 + pointer.x / 800, 1.05 + pointer.y / 600);
        });

        function redraw (scaleX, scaleY)
        {
            graphics.clear();

            rect.setTo(0, 0, 8, 6);

            while (rect.width < 800 || rect.height < 600)
            {
                Phaser.Geom.Rectangle.CenterOn(rect, 400, 300);

                graphics.strokeRectShape(rect);

                Phaser.Geom.Rectangle.Scale(rect, scaleX, scaleY);
            }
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


// ========== [geom > rectangle] set empty ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x0000ff }, lineStyle: { color: 0x0000aa } });

        const rectangles = [];

        for (let x = 0; x < 10; x++)
        {
            rectangles[x] = [];
            for (let y = 0; y < 10; y++)
            {
                rectangles[x][y] = new Phaser.Geom.Rectangle(x * 80, y * 60, 80, 60);
            }
        }

        this.input.on('pointerdown', pointer =>
        {
            const x = Math.floor(pointer.x / 80);
            const y = Math.floor(pointer.y / 60);

            rectangles[x][y].setEmpty();

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            for (let x = 0; x < 10; x++)
            {
                for (let y = 0; y < 10; y++)
                {
                    graphics.fillRectShape(rectangles[x][y]);
                    graphics.strokeRectShape(rectangles[x][y]);
                }
            }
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


// ========== [geom > rectangle] set position ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const rect = new Phaser.Geom.Rectangle(0, 0, 160, 120);

        rect.setPosition(240, 180);

        const graphics = this.add.graphics({ lineStyle: { color: 0xff0000 } });
        graphics.strokeRectShape(rect);

        // move right by width
        rect.x += rect.width;

        graphics.lineStyle(1, 0x00ff00);
        graphics.strokeRectShape(rect);

        // move down by height
        rect.y += rect.height;

        graphics.lineStyle(1, 0x0000ff);
        graphics.strokeRectShape(rect);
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


// ========== [geom > rectangle] set size ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const rect = new Phaser.Geom.Rectangle();

        const graphics = this.add.graphics({ lineStyle: { color: 0x0000ff } });

        for (let i = 0; i < 34; i++)
        {
            rect.setSize(i * 24, i * 18);

            graphics.strokeRectShape(rect);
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


// ========== [geom > rectangle] set to ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const rect = new Phaser.Geom.Rectangle(0, 0, 8, 6);

        const graphics = this.add.graphics({ lineStyle: { color: 0x0000ff } });

        graphics.strokeRectShape(rect);

        for (let i = 0; i < 11; i++)
        {
            rect.setTo(rect.centerX, rect.centerY, rect.width * 1.4, rect.height * 1.4);

            graphics.strokeRectShape(rect);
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


// ========== [geom > rectangle] sprite to perimeter ==========
class Example extends Phaser.Scene
{
    sprite;
    point;
    rect;
    graphics;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('mushroom', 'assets/sprites/mushroom2.png');
    }

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        this.sprite = this.add.sprite(500, 100, 'mushroom');

        this.rect = new Phaser.Geom.Rectangle(350, 300, 200, 128);
        this.point = new Phaser.Geom.Rectangle(0, 0, 8, 8);

        this.input.on('pointermove', (pointer) =>
        {

            this.sprite.setPosition(pointer.worldX, pointer.worldY);

        });
    }

    update ()
    {
        const angle = Phaser.Math.Angle.Between(this.sprite.x, this.sprite.y, this.rect.centerX, this.rect.centerY);

        Phaser.Geom.Rectangle.PerimeterPoint(this.rect, Phaser.Math.RadToDeg(angle) + 180, this.point);

        this.graphics.clear();

        this.graphics.strokeRectShape(this.rect);

        this.graphics.fillRect(this.point.x - 4, this.point.y - 4, this.point.width, this.point.height);

        //  Draw a line from the center of the rect to the point on the perimeter

        this.graphics.lineStyle(2, 0xffffff);
        this.graphics.beginPath();
        this.graphics.moveTo(this.rect.centerX, this.rect.centerY);
        this.graphics.lineTo(this.point.x, this.point.y);
        this.graphics.closePath();
        this.graphics.strokePath();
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


// ========== [geom > rectangle] union ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa, alpha: 0.6 }, fillStyle: { color: 0x00aa00, alpha: 0.7 } });

        const baseRect = new Phaser.Geom.Rectangle(350, 250, 100, 100);
        const pointerRect = new Phaser.Geom.Rectangle(0, 0, 25, 25);

        const rectangles = [];

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Rectangle.CenterOn(pointerRect, pointer.x, pointer.y);

            redraw();

        });

        this.input.on('pointerdown', pointer =>
        {

            rectangles.push(Phaser.Geom.Rectangle.Union(baseRect, pointerRect));

            redraw();

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.fillRectShape(baseRect);

            graphics.fillRectShape(pointerRect);

            for (let i = 0; i < rectangles.length; i++)
            {
                graphics.strokeRectShape(rectangles[i]);
            }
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


// ========== [geom > triangle] area ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0xaaaa00 } });

        const triangle = new Phaser.Geom.Triangle(0, 0, 0, 600, 400, 300);

        const text = this.add.text(400, 50, '');

        this.input.on('pointermove', pointer =>
        {

            triangle.x3 = pointer.x;
            triangle.y3 = pointer.y;

            redraw();

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.fillTriangleShape(triangle);

            const area = Phaser.Geom.Triangle.Area(triangle);

            text.setText(`Triangle Area: ${area}`);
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


// ========== [geom > triangle] bottom ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const triangle = new Phaser.Geom.Triangle.BuildEquilateral(400, 400, 200);

        graphics.lineStyle(2, 0x00aa00);

        graphics.strokeTriangleShape(triangle);

        for (let i = 0; i < 6; i++)
        {
            triangle.bottom -= 64;

            graphics.strokeTriangleShape(triangle);
        }

        graphics.lineStyle(2, 0x00ff00);

        graphics.strokeTriangleShape(triangle);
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


// ========== [geom > triangle] build equilateral ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 } });

        const triangle = new Phaser.Geom.Triangle.BuildEquilateral(400, 200, 200);

        graphics.strokeTriangleShape(triangle);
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


// ========== [geom > triangle] build from polygon ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 1, color: 0x00ff00, alpha: 1 }, x: 64, y: 64 });

        const poly = [ 0,0, 400,0, 400,400, 0,400 ]; // rectangle

        const triangles = new Phaser.Geom.Triangle.BuildFromPolygon(poly);

        for (let i = 0; i < triangles.length; i++)
        {
            graphics.strokeTriangleShape(triangles[i]);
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


// ========== [geom > triangle] build right ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 } });

        const triangle = new Phaser.Geom.Triangle.BuildRight(200, 400, 300, 200);

        graphics.strokeTriangleShape(triangle);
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


// ========== [geom > triangle] center on ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0xaaaa00 } });

        const triangle = Phaser.Geom.Triangle.BuildEquilateral(400, 300, 150);

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Triangle.Rotate(triangle, 0.05);

            Phaser.Geom.Triangle.CenterOn(triangle, pointer.x, pointer.y);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.fillTriangleShape(triangle);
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


// ========== [geom > triangle] centroid ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xffff00 } });

        //  Create a random triangle

        const x1 = Phaser.Math.Between(100, 700);
        const y1 = Phaser.Math.Between(50, 550);

        const x2 = Phaser.Math.Between(100, 700);
        const y2 = Phaser.Math.Between(50, 550);

        const x3 = Phaser.Math.Between(100, 700);
        const y3 = Phaser.Math.Between(50, 550);

        const triangle = new Phaser.Geom.Triangle(x1, y1, x2, y2, x3, y3);

        graphics.strokeTriangleShape(triangle);

        //  Get the centroid of the triangle

        const centroid = Phaser.Geom.Triangle.Centroid(triangle);

        //  Draw lines from each point of the triangle to the centroid

        graphics.lineStyle(1, 0x00ff00);

        graphics.lineBetween(x1, y1, centroid.x, centroid.y);
        graphics.lineBetween(x2, y2, centroid.x, centroid.y);
        graphics.lineBetween(x3, y3, centroid.x, centroid.y);

        //  Draw the centroid

        graphics.fillPointShape(centroid, 4);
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


// ========== [geom > triangle] circumcenter ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff00ff } });

        //  Create a little random triangle

        const x1 = Phaser.Math.Between(300, 350);
        const y1 = Phaser.Math.Between(300, 350);

        const x2 = Phaser.Math.Between(400, 450);
        const y2 = Phaser.Math.Between(200, 300);

        const x3 = Phaser.Math.Between(500, 550);
        const y3 = Phaser.Math.Between(300, 350);

        const triangle = new Phaser.Geom.Triangle(x1, y1, x2, y2, x3, y3);

        graphics.fillTriangleShape(triangle);

        //  Get the circumcircle of the triangle

        const circumcircle = Phaser.Geom.Triangle.CircumCircle(triangle);

        //  Draw the circumcircle

        graphics.strokeCircleShape(circumcircle);

        //  Get the circumcenter of the triangle

        const circumcenter = Phaser.Geom.Triangle.CircumCenter(triangle);

        //  Draw the circumcenter

        graphics.fillStyle(0xffff00);
        graphics.fillPointShape(circumcenter, 4);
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


// ========== [geom > triangle] circumcircle ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff00ff } });

        //  Create a little random triangle

        const x1 = Phaser.Math.Between(300, 350);
        const y1 = Phaser.Math.Between(300, 350);

        const x2 = Phaser.Math.Between(400, 450);
        const y2 = Phaser.Math.Between(200, 300);

        const x3 = Phaser.Math.Between(500, 550);
        const y3 = Phaser.Math.Between(300, 350);

        const triangle = new Phaser.Geom.Triangle(x1, y1, x2, y2, x3, y3);

        graphics.fillTriangleShape(triangle);

        //  Get the circumcircle of the triangle

        const circumcircle = Phaser.Geom.Triangle.CircumCircle(triangle);

        //  Draw the circumcircle

        graphics.strokeCircleShape(circumcircle);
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


// ========== [geom > triangle] clone ==========
class Example extends Phaser.Scene
{
    triangles;
    triangle;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaaaa00, alpha: 0.6 } });

        this.triangle = new Phaser.Geom.Triangle.BuildEquilateral(200, 50, 200);

        this.triangles = [];
    }

    update ()
    {
        Phaser.Geom.Triangle.Rotate(this.triangle, 0.04);

        this.triangles.push(Phaser.Geom.Triangle.Clone(this.triangle));

        this.graphics.clear();

        this.graphics.strokeTriangleShape(this.triangle);

        for (let i = 0; i < this.triangles.length; i++)
        {
            Phaser.Geom.Triangle.Offset(this.triangles[i], 3, 1.5);

            if (this.triangles[i].left > 800)
            {
                this.triangles.splice(i--, 1);
            }
            else
            {
                this.graphics.strokeTriangleShape(this.triangles[i]);
            }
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


// ========== [geom > triangle] contains array ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0xaaaa00 } });

        const triangle1 = new Phaser.Geom.Triangle.BuildEquilateral(400, 25, 300);
        const triangle2 = new Phaser.Geom.Triangle.BuildEquilateral(250, 285, 300);
        const triangle3 = new Phaser.Geom.Triangle.BuildEquilateral(550, 285, 300);

        const circle = new Phaser.Geom.Circle(400, 300, 20);

        const points = [];

        while (circle.diameter < 800)
        {
            circle.getPoints(null, 15, points);

            circle.radius += 15;
        }

        const filteredPoints = [];

        Phaser.Geom.Triangle.ContainsArray(triangle1, points, false, filteredPoints);
        Phaser.Geom.Triangle.ContainsArray(triangle2, points, false, filteredPoints);
        Phaser.Geom.Triangle.ContainsArray(triangle3, points, false, filteredPoints);

        for (let i = 0; i < filteredPoints.length; i++)
        {
            graphics.fillCircle(filteredPoints[i].x, filteredPoints[i].y, 7.5);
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


// ========== [geom > triangle] contains point ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const triangle = new Phaser.Geom.Triangle(400, 100, 100, 500, 700, 500);

        graphics.fillStyle(0x00ff00);
        graphics.fillTriangleShape(triangle);

        this.input.on('pointermove', pointer =>
        {

            graphics.clear();

            if (Phaser.Geom.Triangle.ContainsPoint(triangle, pointer))
            {
                graphics.fillStyle(0xff0000);
            }
            else
            {
                graphics.fillStyle(0x00ff00);
            }

            graphics.fillTriangleShape(triangle);

        });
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


// ========== [geom > triangle] contains ==========
class Example extends Phaser.Scene
{
    a = 0;
    graphics;
    triangle;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaaaa00 } });

        this.triangle = new Phaser.Geom.Triangle.BuildEquilateral(400, 25, 450);
    }

    update ()
    {
        this.a += 0.015;

        if (this.a > Math.PI * 4)
        {
            this.a -= Math.PI * 4;
        }

        const x = 400 - Math.cos(this.a / 2) * 400;
        const y = 300 - Math.sin(this.a * 2) * 300;

        Phaser.Geom.Triangle.Rotate(this.triangle, 0.02);

        this.graphics.clear();

        this.graphics.strokeTriangleShape(this.triangle);

        if (Phaser.Geom.Triangle.Contains(this.triangle, x, y))
        {
            this.graphics.fillStyle(0xaa0000);
        }
        else
        {
            this.graphics.fillStyle(0x0000aa);
        }

        this.graphics.fillCircle(x, y, 8);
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


// ========== [geom > triangle] copy from ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 3, color: 0xaaaa00 } });

        const pointerTriangle = new Phaser.Geom.Triangle.BuildEquilateral(100, 100, 150);

        const triangles = [];

        for (let k = 0; k < 45; k++)
        {
            triangles.push(new Phaser.Geom.Triangle());
        }

        let i = 0;

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Triangle.CenterOn(pointerTriangle, pointer.x, pointer.y);

            Phaser.Geom.Triangle.CopyFrom(pointerTriangle, triangles[i]);

            i = (i + 1) % triangles.length;

            graphics.clear();

            graphics.strokeTriangleShape(pointerTriangle);

            for (let j = 0; j < triangles.length; j++)
            {
                Phaser.Geom.Triangle.Rotate(triangles[j], 0.15);

                graphics.strokeTriangleShape(triangles[j]);
            }
        });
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


// ========== [geom > triangle] create triangle ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 } });

        const triangle = new Phaser.Geom.Triangle(400, 100, 100, 500, 700, 500);

        // graphics.strokeTriangleShape(triangle);

        graphics.fillTriangleShape(triangle);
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


// ========== [geom > triangle] decompose ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaaaa00 } });

        const triangle = new Phaser.Geom.Triangle.BuildEquilateral(400, 25, 300);

        const points = Phaser.Geom.Triangle.Decompose(triangle);

        let angle = 0;

        while (angle < Math.PI * 2)
        {
            Phaser.Geom.Triangle.Offset(triangle, Math.cos(angle) * 15, Math.sin(angle) * 15);

            Phaser.Geom.Triangle.Rotate(triangle, Math.PI / 20);

            Phaser.Geom.Triangle.Decompose(triangle, points);

            angle += Math.PI / 20;
        }

        graphics.strokePoints(points);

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


// ========== [geom > triangle] equals ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const triangles = [];

        for (let x = 0; x < 8; x++)
        {
            for (let y = 0; y < 6; y++)
            {
                const x1 = Phaser.Math.Between(4, 5) * 10 + x * 100;
                const y3 = Phaser.Math.Between(8, 9) * 10 + y * 100;

                const triangle = new Phaser.Geom.Triangle(
                    x1, 10 + y * 100,
                    10 + x * 100, 90 + y * 100,
                    90 + x * 100, y3);

                triangles.push(triangle);
            }
        }

        const pointerTriangle = new Phaser.Geom.Triangle(50, 10, 10, 90, 90, 90);

        this.input.on('pointermove', pointer =>
        {

            const x = Math.floor(pointer.x / 100);
            const y = Math.floor(pointer.y / 100);

            pointerTriangle.x1 = 50 + x * 100;
            pointerTriangle.y1 = 10 + y * 100;
            pointerTriangle.x2 = 10 + x * 100;
            pointerTriangle.y2 = 90 + y * 100;
            pointerTriangle.x3 = 90 + x * 100;
            pointerTriangle.y3 = 90 + y * 100;

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();
            graphics.lineStyle(2, 0xaaaa00);

            let strokeRed = false;

            for (let i = 0; i < triangles.length; i++)
            {
                graphics.strokeTriangleShape(triangles[i]);
                strokeRed = strokeRed || Phaser.Geom.Triangle.Equals(pointerTriangle, triangles[i]);
            }

            if (strokeRed)
            {
                graphics.lineStyle(5, 0xaa0000);
            }
            else
            {
                graphics.lineStyle(5, 0x0000aa);
            }

            graphics.strokeTriangleShape(pointerTriangle);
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


// ========== [geom > triangle] get line ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const triangle = new Phaser.Geom.Triangle(400, 250, 300, 350, 500, 350);

        const graphics = this.add.graphics();

        graphics.lineStyle(3, 0xaa0000);
        graphics.strokeLineShape(triangle.getLineA());

        graphics.lineStyle(3, 0x00aa00);
        graphics.strokeLineShape(triangle.getLineB());

        graphics.lineStyle(3, 0x0000aa);
        graphics.strokeLineShape(triangle.getLineC());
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


// ========== [geom > triangle] get point ==========
class Example extends Phaser.Scene
{
    a = 0;
    point;
    triangle;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        // triangle = new Phaser.Geom.Triangle.BuildEquilateral(400, 200, 300);

        // triangle = new Phaser.Geom.Triangle.BuildRight(200, 400, 300, 200);

        //  Random
        const x1 = Phaser.Math.Between(50, 400);
        const y1 = Phaser.Math.Between(50, 300);

        const x2 = Phaser.Math.Between(450, 750);
        const y2 = Phaser.Math.Between(50, 300);

        const x3 = Phaser.Math.Between(50, 750);
        const y3 = Phaser.Math.Between(350, 550);

        this.triangle = new Phaser.Geom.Triangle(x1, y1, x2, y2, x3, y3);

        this.point = new Phaser.Geom.Rectangle(0, 0, 16, 16);
    }

    update ()
    {
        this.a += 0.005;

        if (this.a > 1)
        {
            this.a = 0;
        }

        this.triangle.getPoint(this.a, this.point);

        this.graphics.clear();
        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeTriangleShape(this.triangle);

        this.graphics.fillStyle(0xff00ff);
        this.graphics.fillRect(this.point.x - 8, this.point.y - 8, this.point.width, this.point.height);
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


// ========== [geom > triangle] get points ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 1, color: 0x00ff00 }, fillStyle: { color: 0xffff00 }});

        // triangle = new Phaser.Geom.Triangle.BuildEquilateral(400, 200, 300);

        // triangle = new Phaser.Geom.Triangle.BuildRight(200, 400, 300, 200);

        //  Random
        const x1 = Phaser.Math.Between(50, 400);
        const y1 = Phaser.Math.Between(50, 300);

        const x2 = Phaser.Math.Between(450, 750);
        const y2 = Phaser.Math.Between(50, 300);

        const x3 = Phaser.Math.Between(50, 750);
        const y3 = Phaser.Math.Between(350, 550);

        const triangle = new Phaser.Geom.Triangle(x1, y1, x2, y2, x3, y3);

        graphics.strokeTriangleShape(triangle);

        //  Get 64 points around the triangle
        const points = triangle.getPoints(32);

        //  Every point will be 50px apart (note the 'false' given for the quantity argument)
        //  If the stepRate doesn't divide equally into the triangle dimensions then you'll get offset values at the end
        // var points = triangle.getPoints(false, 50);

        for (let i = 0; i < points.length; i++)
        {
            const p = points[i];

            graphics.fillRect(p.x - 4, p.y - 4, 8, 8);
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


// ========== [geom > triangle] get random point ==========
class Example extends Phaser.Scene
{
    index = 0;
    points;
    graphics;
    triangle;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaaaa00 }, fillStyle: { color: 0xff0000 }});

        this.triangle = new Phaser.Geom.Triangle(400, 100, 100, 500, 700, 500);

        this.points = [];

        for (let i = 0; i < 25; i++)
        {
            // if we omit a parameter, new Point instance will be created and returned
            this.points.push(this.triangle.getRandomPoint());
        }
    }

    update ()
    {
        this.index = ++this.index % 25;

        // we can also supply an instance of Point that will be modified
        this.triangle.getRandomPoint(this.points[this.index]);

        this.graphics.clear();
        this.graphics.strokeTriangleShape(this.triangle);

        for (let i = 0; i < 25; i++)
        {
            const p = this.points[i];
            this.graphics.fillCircle(p.x, p.y, 4);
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


// ========== [geom > triangle] in center ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xffff00 } });

        //  Create a random triangle

        const x1 = Phaser.Math.Between(100, 700);
        const y1 = Phaser.Math.Between(50, 550);

        const x2 = Phaser.Math.Between(100, 700);
        const y2 = Phaser.Math.Between(50, 550);

        const x3 = Phaser.Math.Between(100, 700);
        const y3 = Phaser.Math.Between(50, 550);

        const triangle = new Phaser.Geom.Triangle(x1, y1, x2, y2, x3, y3);

        graphics.strokeTriangleShape(triangle);

        //  Get the inCenter of the triangle

        const incenter = Phaser.Geom.Triangle.InCenter(triangle);

        //  Draw lines from each point of the triangle to the center

        graphics.lineStyle(1, 0x00ff00);

        graphics.lineBetween(x1, y1, incenter.x, incenter.y);
        graphics.lineBetween(x2, y2, incenter.x, incenter.y);
        graphics.lineBetween(x3, y3, incenter.x, incenter.y);

        //  Draw the center

        graphics.fillPointShape(incenter, 4);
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


// ========== [geom > triangle] left ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const triangle = new Phaser.Geom.Triangle.BuildEquilateral(200, 200, 200);

        graphics.lineStyle(2, 0x00aa00);

        graphics.strokeTriangleShape(triangle);

        for (let i = 0; i < 6; i++)
        {
            triangle.left += 64;

            graphics.strokeTriangleShape(triangle);
        }

        graphics.lineStyle(2, 0x00ff00);

        graphics.strokeTriangleShape(triangle);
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


// ========== [geom > triangle] offset ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaaaa00 } });

        const triangle = Phaser.Geom.Triangle.BuildEquilateral(100, 225, 150);

        for (let angle = 0; triangle.left < 800; angle += Math.PI / 18)
        {

            graphics.strokeTriangleShape(triangle);

            Phaser.Geom.Triangle.Offset(triangle, 20, Math.cos(angle) * 40);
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


// ========== [geom > triangle] perimeter ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaaaa00 } });

        const triangle = new Phaser.Geom.Triangle(100, 100, 150, 500, 400, 300);

        const text = this.add.text(50, 50, '');

        this.input.on('pointermove', pointer =>
        {

            triangle.x3 = pointer.x;
            triangle.y3 = pointer.y;

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokeTriangleShape(triangle);

            text.setText(`Perimeter : ${Phaser.Geom.Triangle.Perimeter(triangle)}`);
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


// ========== [geom > triangle] random ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xffff00 } });

        const triangle = new Phaser.Geom.Triangle.BuildRight(200, 400, 300, 200);

        graphics.strokeTriangleShape(triangle);

        //  Draw random points within it
        for (let i = 0; i < 200; i++)
        {
            const p = Phaser.Geom.Triangle.Random(triangle);

            graphics.fillPointShape(p, 2);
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


// ========== [geom > triangle] right ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const triangle = new Phaser.Geom.Triangle.BuildEquilateral(200, 200, 200);

        graphics.lineStyle(2, 0x00aa00);

        graphics.strokeTriangleShape(triangle);

        for (let i = 0; i < 6; i++)
        {
            triangle.right += 64;

            graphics.strokeTriangleShape(triangle);
        }

        graphics.lineStyle(2, 0x00ff00);

        graphics.strokeTriangleShape(triangle);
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


// ========== [geom > triangle] rotate around point ==========
class Example extends Phaser.Scene
{
    points;
    triangles;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaaaa00 }, fillStyle: { color: 0x0000aa } });

        this.triangles = [
            Phaser.Geom.Triangle.BuildRight(175, 450, 50, 250),
            Phaser.Geom.Triangle.BuildRight(375, 450, 50, 250),
            Phaser.Geom.Triangle.BuildRight(575, 450, 50, 250),
            Phaser.Geom.Triangle.BuildEquilateral(400, 70, 50),
            Phaser.Geom.Triangle.BuildEquilateral(400, 70, 50),
            Phaser.Geom.Triangle.BuildEquilateral(400, 70, 50)
        ];

        this.points = [
            Phaser.Geom.Triangle.Centroid(this.triangles[0]),
            Phaser.Geom.Triangle.CircumCenter(this.triangles[1]),
            Phaser.Geom.Triangle.InCenter(this.triangles[2])
        ];

        Phaser.Geom.Triangle.Decompose(this.triangles[3], this.points);

    }

    update ()
    {

        this.graphics.clear();

        for (let i = 0; i < this.triangles.length; i++)
        {
            Phaser.Geom.Triangle.RotateAroundPoint(this.triangles[i], this.points[i], 0.02);

            this.graphics.strokeTriangleShape(this.triangles[i]);

            this.graphics.fillPointShape(this.points[i], 10);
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


// ========== [geom > triangle] rotate around xy ==========
class Example extends Phaser.Scene
{
    t = 0;
    rotateY = 250;
    rotateX = 350;
    triangle;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaaaa00 }, fillStyle: { color: 0x0000aa } });

        this.triangle = new Phaser.Geom.Triangle.BuildRight(200, 360, 200, 200);
    }

    update ()
    {
        this.graphics.clear();

        this.t += 0.01;

        Phaser.Geom.Triangle.RotateAroundXY(this.triangle, this.rotateX, this.rotateY, Math.sin(this.t) * 0.05);

        this.graphics.strokeTriangleShape(this.triangle);

        this.graphics.fillPoint(this.rotateX, this.rotateY, 4);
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


// ========== [geom > triangle] rotate from center ==========
class Example extends Phaser.Scene
{
    t = 0;
    triangle;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaaaa00 } });

        this.triangle = new Phaser.Geom.Triangle.BuildRight(300, 360, 300, 300);
    }

    update ()
    {
        this.graphics.clear();

        this.t += 0.01;

        Phaser.Geom.Triangle.Rotate(this.triangle, Math.sin(this.t) * 0.04);

        this.graphics.strokeTriangleShape(this.triangle);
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


// ========== [geom > triangle] set to ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const triangle = new Phaser.Geom.Triangle(400, 250, 300, 350, 500, 350);

        const graphics = this.add.graphics({ lineStyle: { color: 0xaaaa00 } });

        graphics.strokeTriangleShape(triangle);

        for (let i = 0; i < 25; i++)
        {
            triangle.setTo(
                triangle.x1 * 0.97, triangle.y1 * 0.95,
                triangle.x2 * 1.05, triangle.y2 * 1.04,
                triangle.x3 * 1.02, triangle.y3 * 1.01
            );

            graphics.strokeTriangleShape(triangle);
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


// ========== [geom > triangle] top ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const triangle = new Phaser.Geom.Triangle.BuildEquilateral(400, 30, 200);

        graphics.lineStyle(2, 0x00aa00);

        graphics.strokeTriangleShape(triangle);

        for (let i = 0; i < 6; i++)
        {
            triangle.top += 64;

            graphics.strokeTriangleShape(triangle);
        }

        graphics.lineStyle(2, 0x00ff00);

        graphics.strokeTriangleShape(triangle);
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


// ========== [geom > circle] area ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff00ff } });

        const circle = new Phaser.Geom.Circle(40, 575, 25);

        function drawCircle ()
        {
            const area = Phaser.Geom.Circle.Area(circle);

            graphics.fillRect(circle.right + 5, circle.bottom, 50, -area / 50);
            graphics.strokeCircleShape(circle);
        }

        drawCircle(graphics, circle);

        circle.setTo(175, 550, 50);
        drawCircle(graphics, circle);

        circle.setTo(360, 525, 75);
        drawCircle(graphics, circle);

        circle.setTo(595, 500, 100);
        drawCircle(graphics, circle);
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


// ========== [geom > circle] change size ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const circle = new Phaser.Geom.Circle(400, 300, 100);

        const graphics = this.add.graphics({ fillStyle: { color: 0xff0000 } });
        graphics.fillCircleShape(circle);

        circle.diameter = circle.radius;

        graphics.fillStyle(0x00ff00);
        graphics.fillCircleShape(circle);

        circle.radius = 10;

        graphics.fillStyle(0x0000ff);
        graphics.fillCircleShape(circle);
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


// ========== [geom > circle] circumference point ==========
class Example extends Phaser.Scene
{
    a = 0;
    point;
    circle;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x00ff00 } });

        this.circle = new Phaser.Geom.Circle(400, 300, 150);
        this.point = new Phaser.Geom.Rectangle(0, 0, 8, 8);
    }

    update ()
    {
        this.a += 0.04;

        if (this.a >= Phaser.Math.PI2)
        {
            this.a -= Phaser.Math.PI2;
        }

        Phaser.Geom.Circle.CircumferencePoint(this.circle, this.a, this.point);

        this.graphics.clear();
        this.graphics.fillRect(this.point.x - 4, this.point.y - 4, this.point.width, this.point.height);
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


// ========== [geom > circle] circumference ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 3, color: 0xff00ff }, fillStyle: { color: 0x00ff00 } });

        const circle = new Phaser.Geom.Circle(40, 575, 25);

        function drawCircle ()
        {
            const circumference = Phaser.Geom.Circle.Circumference(circle);

            graphics.lineBetween(circle.right + 5, circle.bottom, circle.right + 5, circle.bottom - circumference);
            graphics.fillCircleShape(circle);
        }

        drawCircle(graphics, circle);

        circle.setTo(175, 550, 50);
        drawCircle(graphics, circle);

        circle.setTo(360, 525, 75);
        drawCircle(graphics, circle);

        circle.setTo(595, 500, 100);
        drawCircle(graphics, circle);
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


// ========== [geom > circle] clone ==========
class Example extends Phaser.Scene
{
    circles;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { color: 0x00ff00 } });

        let circle = new Phaser.Geom.Circle(400, 300, 0);

        this.circles = [ circle ];

        for (let i = 0; i < 80; i++)
        {
            circle = Phaser.Geom.Circle.Clone(circle);
            circle.radius += 1;

            Phaser.Geom.Circle.CircumferencePoint(circle, i / 20 * Phaser.Math.PI2, circle);

            this.circles.push(circle);
        }
    }

    update ()
    {
        this.graphics.clear();

        for (let i = 0; i < this.circles.length; i++)
        {
            this.circles[i].radius += 1;
            if (this.circles[i].radius > 800)
            {
                this.circles[i].radius = 0;
            }

            this.graphics.strokeCircleShape(this.circles[i]);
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


// ========== [geom > circle] contains point ==========
class Example extends Phaser.Scene
{
    a = 0;
    graphics;
    point;
    circle;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        this.circle = new Phaser.Geom.Circle(400, 300, 200);
        this.point = new Phaser.Geom.Rectangle(0, 0, 16, 16);
    }

    update ()
    {
        this.a += 0.01;

        if (this.a > Math.PI * 2)
        {
            this.a -= Math.PI * 2;
        }

        this.point.x = 400 - Math.cos(this.a) * 400;
        this.point.y = 300 - Math.sin(this.a * 2) * 300;

        this.graphics.clear();
        this.graphics.strokeCircleShape(this.circle);

        if (Phaser.Geom.Circle.ContainsPoint(this.circle, this.point))
        {
            this.graphics.fillStyle(0xff0000);
        }
        else
        {
            this.graphics.fillStyle(0x0000ff);
        }

        this.graphics.fillRect(this.point.x - 8, this.point.y - 8, this.point.width, this.point.height);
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


// ========== [geom > circle] contains rect ==========
class Example extends Phaser.Scene
{
    a = 0;
    graphics;
    rect;
    circle;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        this.circle = new Phaser.Geom.Circle(400, 300, 250);
        this.rect = new Phaser.Geom.Rectangle(0, 0, 100, 100);
    }

    update ()
    {
        this.a += 0.01;

        if (this.a > Math.PI * 2)
        {
            this.a -= Math.PI * 2;
        }

        this.rect.x = 350 - Math.sin(this.a * 2) * 350;
        this.rect.y = 250 - Math.cos(this.a) * 250;

        this.graphics.clear();
        this.graphics.strokeCircleShape(this.circle);

        if (Phaser.Geom.Circle.ContainsRect(this.circle, this.rect))
        {
            this.graphics.fillStyle(0xff0000);
        }
        else
        {
            this.graphics.fillStyle(0x0000ff);
        }

        this.graphics.fillRectShape(this.rect);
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


// ========== [geom > circle] contains ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0xff0000 } });

        const circle = new Phaser.Geom.Circle(400, 300, 200);

        graphics.fillCircleShape(circle);

        this.input.on('pointermove', pointer =>
        {

            graphics.clear();

            if (circle.contains(pointer.x, pointer.y))
            {
                graphics.fillStyle(0x00ff00);
            }
            else
            {
                graphics.fillStyle(0xff0000);
            }

            graphics.fillCircleShape(circle);

        });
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


// ========== [geom > circle] copy from ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x00ff00, alpha: 0.1 } });

        const circles = [];

        for (let x = 0; x < 8; x++)
        {
            circles[x] = [];
            for (let y = 0; y < 6; y++)
            {
                circles[x][y] = new Phaser.Geom.Circle(50 + x * 100, 50 + y * 100, 50);
            }
        }

        const bigCircle = new Phaser.Geom.Circle(400, 300, 250);

        this.input.on('pointerdown', pointer =>
        {
            const x = Math.floor(pointer.x / 100);
            const y = Math.floor(pointer.y / 100);

            Phaser.Geom.Circle.CopyFrom(bigCircle, circles[x][y]);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            for (let x = 0; x < 8; x++)
            {
                for (let y = 0; y < 6; y++)
                {
                    graphics.fillCircleShape(circles[x][y]);
                }
            }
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


// ========== [geom > circle] create ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const circle = new Phaser.Geom.Circle(400, 300, 100);

        const graphics = this.add.graphics({ fillStyle: { color: 0xff0000 } });
        graphics.fillCircleShape(circle);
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


// ========== [geom > circle] equals ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x00ff00 } });

        const circles = [];

        for (let x = 0; x < 8; x++)
        {
            for (let y = 0; y < 6; y++)
            {
                const size = Phaser.Math.Between(1, 5) * 10;
                circles.push(new Phaser.Geom.Circle(50 + x * 100, 50 + y * 100, size));
            }
        }

        const mouseCircle = new Phaser.Geom.Circle(-50, -50, 50);

        this.input.on('pointermove', pointer =>
        {

            // round position to 25 pixels
            const x = Math.round(pointer.x / 25) * 25;
            const y = Math.round(pointer.y / 25) * 25;

            mouseCircle.setPosition(x, y);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            let strokeRed = false;

            for (let i = 0; i < circles.length; i++)
            {
                graphics.fillCircleShape(circles[i]);
                strokeRed = strokeRed || Phaser.Geom.Circle.Equals(mouseCircle, circles[i]);
            }

            if (strokeRed)
            {
                graphics.lineStyle(5, 0xff0000);
            }
            else
            {
                graphics.lineStyle(5, 0x0000ff);
            }

            graphics.strokeCircleShape(mouseCircle);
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


// ========== [geom > circle] get bounds ==========
class Example extends Phaser.Scene
{
    a = 0;
    graphics;
    bounds;
    circle;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000ff }, fillStyle: { color: 0x00ff00 }});

        this.circle = new Phaser.Geom.Circle(400, 300, 50);

        // if we omit the out parameter, we get a new Rectangle instance
        this.bounds = Phaser.Geom.Circle.GetBounds(this.circle);
    }

    update ()
    {
        this.a += 0.01;

        if (this.a > Math.PI * 2)
        {
            this.a -= Math.PI * 2;
        }

        this.circle.x = 400 - Math.cos(this.a) * 350;
        this.circle.y = 300 - Math.sin(this.a * 2) * 250;
        this.circle.radius = Math.sin(this.a) * Math.sin(this.a) * 50;

        // or we can supply a Rectangle instance to modify
        Phaser.Geom.Circle.GetBounds(this.circle, this.bounds);

        this.graphics.clear();

        this.graphics.fillCircleShape(this.circle);

        this.graphics.strokeRectShape(this.bounds);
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


// ========== [geom > circle] get point at ==========
class Example extends Phaser.Scene
{
    a = 0;
    point;
    circle;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        this.circle = new Phaser.Geom.Circle(400, 300, 200);
        this.point = new Phaser.Geom.Rectangle(0, 0, 16, 16);
    }

    update ()
    {
        this.a += 0.005;

        if (this.a > 1)
        {
            this.a = 0;
        }

        this.circle.getPoint(this.a, this.point);

        this.graphics.clear();
        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeCircleShape(this.circle);

        this.graphics.fillStyle(0xff00ff);
        this.graphics.fillRect(this.point.x - 8, this.point.y - 8, this.point.width, this.point.height);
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


// ========== [geom > circle] get points ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        const circle = new Phaser.Geom.Circle(400, 300, 170);

        const points = circle.getPoints(32);

        for (let i = 0; i < points.length; i++)
        {
            const p = points[i];

            graphics.fillRect(p.x - 4, p.y - 4, 8, 8);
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


// ========== [geom > circle] get random point ==========
class Example extends Phaser.Scene
{
    index = 0;
    points;
    graphics;
    circle;

    create ()
    {
        this.circle = new Phaser.Geom.Circle(400, 300, 250);

        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        this.points = [];

        for (let i = 0; i < 25; i++)
        {
            // if we omit a parameter, new Point instance will be created and returned
            this.points.push(this.circle.getRandomPoint());
        }
    }

    update ()
    {
        this.index = ++this.index % 25;

        // we can also supply an instance of Point that will be modified
        this.circle.getRandomPoint(this.points[this.index]);

        this.graphics.clear();
        this.graphics.strokeCircleShape(this.circle);

        for (let i = 0; i < 25; i++)
        {
            const p = this.points[i];
            this.graphics.fillRect(p.x - 4, p.y - 4, 8, 8);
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


// ========== [geom > circle] is empty ==========
class Example extends Phaser.Scene
{
    circles;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { color: 0x00ff00 }, fillStyle: { color: 0x00ff00 }});

        this.circles = [];

        for (let y = 0; y < 6; y++)
        {
            for (let x = 0; x < 8; x++)
            {
                this.circles.push(new Phaser.Geom.Circle(50 + x * 100, 50 + y * 100, Phaser.Math.Between(-50, 50)));
            }
        }
    }

    update ()
    {
        this.graphics.clear();

        for (let i = 0; i < this.circles.length; i++)
        {
            const circle = this.circles[i];

            circle.radius += 0.5;
            if (circle.radius >= 50)
            {
                circle.radius -= 100;
            }

            if (!circle.isEmpty())
            {
                this.graphics.fillCircleShape(circle);
            }
            else
            {
                this.graphics.strokeCircleShape(circle);
            }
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


// ========== [geom > circle] offset point ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const circle = new Phaser.Geom.Circle(50, 300, 50);

        const graphics = this.add.graphics({ lineStyle: { color: 0x00ff00 } });
        graphics.strokeCircleShape(circle);

        const point = new Phaser.Math.Vector2(Math.cos(Math.PI / 4) * 100, Math.sin(Math.PI / 4) * 100);

        for (let i = 0; i < 10; i++)
        {
            Phaser.Geom.Circle.OffsetPoint(circle, point);

            graphics.strokeCircleShape(circle);

            point.y *= -1;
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


// ========== [geom > circle] offset ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const circle = new Phaser.Geom.Circle(350, 150, 50);

        const graphics = this.add.graphics({ lineStyle: { color: 0x00ff00 } });
        graphics.strokeCircleShape(circle);

        for (let i = 0; i < 10; i++)
        {
            const angle = i / 10 * Phaser.Math.PI2;

            const xOffset = Math.cos(angle) * circle.diameter;
            const yOffset = Math.sin(angle) * circle.diameter;

            Phaser.Geom.Circle.Offset(circle, xOffset, yOffset);

            graphics.strokeCircleShape(circle);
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


// ========== [geom > circle] properties ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const circle = new Phaser.Geom.Circle(400, 300, 100);

        const graphics = this.add.graphics({ lineStyle: { color: 0xff0000 } });
        graphics.strokeCircleShape(circle);

        graphics.lineStyle(1, 0x00ff00);
        graphics.lineBetween(circle.x, circle.y, circle.x + circle.radius, circle.y);

        graphics.strokeRect(circle.left, circle.top, circle.diameter, circle.diameter);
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


// ========== [geom > circle] set empty ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x00ff00 } });

        const circles = [];

        for (let x = 0; x < 8; x++)
        {
            circles[x] = [];
            for (let y = 0; y < 6; y++)
            {
                circles[x][y] = new Phaser.Geom.Circle(50 + x * 100, 50 + y * 100, 50);
            }
        }

        this.input.on('pointerdown', pointer =>
        {
            const x = Math.floor(pointer.x / 100);
            const y = Math.floor(pointer.y / 100);

            circles[x][y].setEmpty();

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            for (let x = 0; x < 8; x++)
            {
                for (let y = 0; y < 6; y++)
                {
                    graphics.fillCircleShape(circles[x][y]);
                }
            }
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


// ========== [geom > circle] set position ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const circle = new Phaser.Geom.Circle(0, 0, 75);

        circle.setPosition(400, 200);

        const graphics = this.add.graphics({ lineStyle: { color: 0xff0000 } });
        graphics.strokeCircleShape(circle);

        // move right by radius
        circle.x += circle.radius;

        graphics.lineStyle(1, 0x00ff00);
        graphics.strokeCircleShape(circle);

        // place top-right corner to bottom-left of its previous position
        circle.right = circle.left;
        circle.top = circle.bottom;

        graphics.lineStyle(1, 0x0000ff);
        graphics.strokeCircleShape(circle);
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


// ========== [geom > circle] set to ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const circle = new Phaser.Geom.Circle(10, 10, 10);

        const graphics = this.add.graphics({ lineStyle: { color: 0x00ff00 } });
        graphics.strokeCircleShape(circle);

        for (let i = 0; i < 38; i++)
        {
            circle.setTo(circle.x + 10, circle.y + 10, circle.radius + 10);
            graphics.strokeCircleShape(circle);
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


// ========== [geom > ellipse] adjust size ==========
class Example extends Phaser.Scene
{
    create ()
    {
        //  Our ellipse is centered at 400x300 and is 600px wide by 300px tall
        const ellipse = new Phaser.Geom.Ellipse(400, 300, 600, 300);

        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 } });

        graphics.strokeEllipseShape(ellipse, 64);

        this.input.on('pointermove', pointer =>
        {
        
            ellipse.width = Math.abs(pointer.x - ellipse.x) * 2;
            ellipse.height = Math.abs(pointer.y - ellipse.y) * 2;

            graphics.clear();
            graphics.strokeEllipseShape(ellipse, 64);
        
        });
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


// ========== [geom > ellipse] area ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00aaaa }, fillStyle: { color: 0x0000aa } });

        const ellipse = new Phaser.Geom.Ellipse(400, 300, 250, 150);

        const text = this.add.text(400, 50, '');

        this.input.on('pointermove', pointer =>
        {

            ellipse.setSize(pointer.x, pointer.y);

            redraw();

        });

        redraw();

        function redraw ()
        {

            graphics.clear();

            const area = Phaser.Geom.Ellipse.Area(ellipse);

            const squareSide = Math.sqrt(area);

            graphics.fillRect(0, 0, squareSide, squareSide);

            graphics.strokeEllipseShape(ellipse);

            text.setText(`Ellipse Area: ${area}`);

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


// ========== [geom > ellipse] circumference point ==========
class Example extends Phaser.Scene
{
    angle;

    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        const ellipse = new Phaser.Geom.Ellipse(400, 300, 250, 150);

        let circumferencePoint = new Phaser.Math.Vector2(275, 300);
        const centerPoint = new Phaser.Math.Vector2(400, 300);

        const line = new Phaser.Geom.Line(400, 300, 275, 300);

        const text1 = this.add.text(20, 50, 'Circumference Point:');
        const text2 = this.add.text(20, 75, 'Angle:');

        this.input.on('pointermove', pointer =>
        {

            this.angle = Phaser.Math.Angle.Between(400, 300, pointer.x, pointer.y);

            circumferencePoint = Phaser.Geom.Ellipse.CircumferencePoint(ellipse, this.angle);

            line.x2 = circumferencePoint.x;
            line.y2 = circumferencePoint.y;

            text1.setText(`Circumference Point: (${circumferencePoint.x}, ${circumferencePoint.y})`);
            text2.setText(`Angle: ${this.angle}`);

            graphics.fillPointShape(circumferencePoint, 20);

            draw();
        });

        draw();

        function draw ()
        {
            graphics.clear();
            graphics.lineStyle(2, 0x00aaaa);
            graphics.strokeEllipseShape(ellipse);
            graphics.strokeLineShape(line);
            graphics.fillPointShape(centerPoint, 10);
            graphics.fillPointShape(circumferencePoint, 20);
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


// ========== [geom > ellipse] circumference ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const ellipse = new Phaser.Geom.Ellipse(400, 300, 250, 150);

        const text = this.add.text(400, 50, '');

        this.input.on('pointermove', pointer =>
        {

            ellipse.setSize(pointer.x, pointer.y);

            redraw();

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            const circumference = Phaser.Geom.Ellipse.Circumference(ellipse);

            // calculate side size for a square with the same circumference
            const squareSide = circumference / 4;

            graphics.lineStyle(2, 0x0000aa);
            graphics.strokeRect(400 - squareSide / 2, 300 - squareSide / 2, squareSide, squareSide);

            // calculate radius for a circle with the same circumference
            const circleRadius = circumference / (2 * Math.PI);

            graphics.lineStyle(2, 0x00aa00);
            graphics.strokeCircle(400, 300, circleRadius);

            graphics.lineStyle(2, 0x00aaaa);

            graphics.strokeEllipseShape(ellipse);

            text.setText(`Ellipse Circumference: ${circumference}`);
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


// ========== [geom > ellipse] clone ==========
class Example extends Phaser.Scene
{
    ellipses;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { color: 0x00aaaa } });

        let ellipse = new Phaser.Geom.Ellipse(400, 300, 0, 0);

        this.ellipses = [ ellipse ];

        for (let i = 0; i < 80; i++)
        {
            ellipse = Phaser.Geom.Ellipse.Clone(ellipse);
            ellipse.width += 1.5;
            ellipse.height += 0.7;

            Phaser.Geom.Ellipse.CircumferencePoint(ellipse, i / 20 * Phaser.Math.PI2, ellipse);

            this.ellipses.push(ellipse);
        }
    }

    update ()
    {
        this.graphics.clear();

        for (let i = 0; i < this.ellipses.length; i++)
        {
            this.ellipses[i].width += 1.5;
            this.ellipses[i].height += 0.7;

            if (this.ellipses[i].width > 800)
            {
                this.ellipses[i].width = 0;
                this.ellipses[i].height = 0;
            }

            this.graphics.strokeEllipseShape(this.ellipses[i]);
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


// ========== [geom > ellipse] contains point ==========
class Example extends Phaser.Scene
{
    a = 0;
    graphics;
    point;
    ellipse;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00aaaa } });

        this.ellipse = new Phaser.Geom.Ellipse(400, 300, 600, 250);
        this.point = new Phaser.Geom.Rectangle(0, 0, 16, 16);
    }

    update ()
    {
        this.a += 0.015;

        if (this.a > Math.PI * 4)
        {
            this.a -= Math.PI * 4;
        }

        this.point.x = 400 - Math.cos(this.a / 2) * 400;
        this.point.y = 300 - Math.sin(this.a * 2) * 300;

        this.graphics.clear();

        this.graphics.strokeEllipseShape(this.ellipse);

        if (Phaser.Geom.Ellipse.ContainsPoint(this.ellipse, this.point))
        {
            this.graphics.fillStyle(0xaa0000);
        }
        else
        {
            this.graphics.fillStyle(0x0000aa);
        }

        this.graphics.fillRect(this.point.x - 8, this.point.y - 8, this.point.width, this.point.height);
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


// ========== [geom > ellipse] contains rect ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x0000aa } });

        const ellipse = new Phaser.Geom.Ellipse(400, 300, 400, 250);

        const rect = new Phaser.Geom.Rectangle(400, 300, 150, 100);

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Rectangle.CenterOn(rect, pointer.x, pointer.y);

            redraw();

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.fillRectShape(rect);

            if (Phaser.Geom.Ellipse.ContainsRect(ellipse, rect))
            {
                graphics.lineStyle(2, 0xaa0000);
            }
            else
            {
                graphics.lineStyle(2, 0x00aaaa);
            }

            graphics.strokeEllipseShape(ellipse, 64);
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


// ========== [geom > ellipse] contains ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00aaaa } });

        const ellipse = new Phaser.Geom.Ellipse(400, 300, 400, 250);

        graphics.strokeEllipseShape(ellipse);

        this.input.on('pointermove', pointer =>
        {

            graphics.clear();

            if (ellipse.contains(pointer.x, pointer.y))
            {
                graphics.lineStyle(2, 0xaa0000);
            }
            else
            {
                graphics.lineStyle(2, 0x00aaaa);
            }

            graphics.strokeEllipseShape(ellipse);

        });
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


// ========== [geom > ellipse] copy from ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00aaaa } });

        const pointerEllipse = new Phaser.Geom.Ellipse(400, 300, 400, 300);

        const ellipses = [];

        for (let k = 0; k < 30; k++)
        {
            ellipses.push(new Phaser.Geom.Ellipse(0, 0, 0, 0));
        }

        let i = 0;

        this.input.on('pointermove', pointer =>
        {

            pointerEllipse.setTo(pointer.x, pointer.y, pointer.x / 8, pointer.y / 6);

            Phaser.Geom.Ellipse.CopyFrom(pointerEllipse, ellipses[i]);

            i = (i + 1) % ellipses.length;

            graphics.clear();

            graphics.strokeEllipseShape(pointerEllipse);

            for (let j = 0; j < ellipses.length; j++)
            {

                ellipses[j].width *= 1.1;
                ellipses[j].height *= 1.1;

                graphics.strokeEllipseShape(ellipses[j]);

            }

        });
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


// ========== [geom > ellipse] create ellipse ==========
class Example extends Phaser.Scene
{
    create ()
    {
        //  Our ellipse is centered at 400x300 and is 600px wide by 300px tall
        const ellipse = new Phaser.Geom.Ellipse(400, 300, 600, 300);

        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 } });

        graphics.strokeEllipseShape(ellipse, 64);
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


// ========== [geom > ellipse] equals ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x00aaaa } });

        const ellipses = [];

        for (let x = 0; x < 8; x++)
        {
            for (let y = 0; y < 6; y++)
            {
                const width = Phaser.Math.Between(4, 5) * 20;
                const height = Phaser.Math.Between(4, 5) * 20;

                ellipses.push(new Phaser.Geom.Ellipse(50 + x * 100, 50 + y * 100, width, height));
            }
        }

        const mouseEllipse = new Phaser.Geom.Ellipse(-50, -50, 100, 80);

        this.input.on('pointermove', pointer =>
        {

            // round position to (100 * n + 50) pixels
            const x = Math.floor(pointer.x / 100) * 100 + 50;
            const y = Math.floor(pointer.y / 100) * 100 + 50;

            mouseEllipse.setPosition(x, y);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            let strokeRed = false;

            for (let i = 0; i < ellipses.length; i++)
            {
                graphics.fillEllipseShape(ellipses[i]);
                strokeRed = strokeRed || Phaser.Geom.Ellipse.Equals(mouseEllipse, ellipses[i]);
            }

            if (strokeRed)
            {
                graphics.lineStyle(5, 0xaa0000);
            }
            else
            {
                graphics.lineStyle(5, 0x0000aa);
            }

            graphics.strokeEllipseShape(mouseEllipse);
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


// ========== [geom > ellipse] get bounds ==========
class Example extends Phaser.Scene
{
    a = 0;
    graphics;
    bounds;
    ellipse;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa }, fillStyle: { color: 0x00aaaa }});

        this.ellipse = new Phaser.Geom.Ellipse(400, 300, 250, 150);

        // if we omit the out parameter, we get a new Rectangle instance
        this.bounds = Phaser.Geom.Ellipse.GetBounds(this.ellipse);
    }

    update ()
    {
        this.a += 0.01;

        if (this.a > Math.PI * 4)
        {
            this.a -= Math.PI * 4;
        }

        this.ellipse.x = 400 - Math.cos(this.a / 2) * 300;
        this.ellipse.y = 300 - Math.sin(this.a * 2) * 200;
        this.ellipse.width = Math.sin(this.a) * Math.sin(this.a) * 300;
        this.ellipse.height = Math.cos(this.a) * Math.sin(this.a) * 300;

        // or we can supply a Rectangle instance to modify
        Phaser.Geom.Ellipse.GetBounds(this.ellipse, this.bounds);

        this.graphics.clear();

        this.graphics.fillEllipseShape(this.ellipse);

        this.graphics.strokeRectShape(this.bounds);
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


// ========== [geom > ellipse] get major radius ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x00aaaa }, lineStyle: { width: 2, color: 0xaa0000 } });

        const ellipse = new Phaser.Geom.Ellipse(400, 300, 200, 100);

        this.input.on('pointermove', pointer =>
        {

            ellipse.setSize(pointer.x, pointer.y);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.fillEllipseShape(ellipse);

            const majorRadius = ellipse.getMajorRadius();

            graphics.strokeCircle(400, 300, majorRadius);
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


// ========== [geom > ellipse] get minor radius ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x00aaaa }, lineStyle: { width: 2, color: 0xaa0000 } });

        const ellipse = new Phaser.Geom.Ellipse(400, 300, 200, 100);

        this.input.on('pointermove', pointer =>
        {

            ellipse.setSize(pointer.x, pointer.y);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.fillEllipseShape(ellipse);

            const minorRadius = ellipse.getMinorRadius();

            graphics.strokeCircle(400, 300, minorRadius);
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


// ========== [geom > ellipse] get point at ==========
class Example extends Phaser.Scene
{
    a = 0;
    point;
    ellipse;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        this.ellipse = new Phaser.Geom.Ellipse(400, 300, 600, 300);
        this.point = new Phaser.Geom.Rectangle(0, 0, 16, 16);
    }

    update ()
    {
        this.a += 0.005;

        if (this.a > 1)
        {
            this.a = 0;
        }

        this.ellipse.getPoint(this.a, this.point);

        this.graphics.clear();
        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeEllipseShape(this.ellipse, 64);

        this.graphics.fillStyle(0xff00ff);
        this.graphics.fillRect(this.point.x - 8, this.point.y - 8, this.point.width, this.point.height);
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


// ========== [geom > ellipse] get points ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        const ellipse = new Phaser.Geom.Ellipse(400, 300, 600, 300);

        const points = ellipse.getPoints(32);

        for (let i = 0; i < points.length; i++)
        {
            const p = points[i];

            graphics.fillRect(p.x - 4, p.y - 4, 8, 8);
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


// ========== [geom > ellipse] get random point ==========
class Example extends Phaser.Scene
{
    index = 0;
    points;
    graphics;
    ellipse;

    create ()
    {
        this.ellipse = new Phaser.Geom.Ellipse(400, 300, 400, 250);

        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00aaaa }, fillStyle: { color: 0xff0000 }});

        this.points = [];

        for (let i = 0; i < 25; i++)
        {
            // if we omit a parameter, new Point instance will be created and returned
            this.points.push(this.ellipse.getRandomPoint());
        }
    }

    update ()
    {
        this.index = ++this.index % 25;

        // we can also supply an instance of Point that will be modified
        this.ellipse.getRandomPoint(this.points[this.index]);

        this.graphics.clear();
        this.graphics.strokeEllipseShape(this.ellipse);

        for (let i = 0; i < 25; i++)
        {
            const p = this.points[i];
            this.graphics.fillRect(p.x - 4, p.y - 4, 8, 8);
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


// ========== [geom > ellipse] is empty ==========
class Example extends Phaser.Scene
{
    ellipses;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { color: 0x00aaaa }, fillStyle: { color: 0x00aaaa }});

        this.ellipses = [];

        for (let y = 0; y < 5; y++)
        {
            for (let x = 0; x < 5; x++)
            {
                const relativeSize = Math.random() * 2 - 1;

                const ellipse = new Phaser.Geom.Ellipse(80 + x * 160, 60 + y * 120, relativeSize * 160, relativeSize * 120);

                this.ellipses.push(ellipse);
            }
        }
    }

    update ()
    {
        this.graphics.clear();

        for (let i = 0; i < this.ellipses.length; i++)
        {
            const ellipse = this.ellipses[i];

            ellipse.width += 0.8;
            ellipse.height += 0.6;

            if (ellipse.width >= 160 || ellipse.height >= 120)
            {
                ellipse.setSize(-160, -120);
            }

            if (!ellipse.isEmpty())
            {
                this.graphics.fillEllipseShape(ellipse);
            }
            else
            {
                this.graphics.strokeEllipseShape(ellipse);
            }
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


// ========== [geom > ellipse] move ellipse ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const ellipse = new Phaser.Geom.Ellipse(400, 300, 300, 100);

        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 } }).strokeEllipseShape(ellipse, 64);

        this.input.on('pointermove', pointer =>
        {
        
            ellipse.x = pointer.x;
            ellipse.y = pointer.y;

            //  Redraw it
            graphics.clear();
            graphics.strokeEllipseShape(ellipse, 64);
        
        });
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


// ========== [geom > ellipse] offset point ==========
class Example extends Phaser.Scene
{
    ellipse;
    point;
    step = 0.5;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x00aaaa } });

        this.ellipse = new Phaser.Geom.Ellipse(380, 280, 20, 0);

        this.point = new Phaser.Math.Vector2(20, 0);
    }

    update ()
    {
        if (this.ellipse.y < 600)
        {
            this.graphics.fillEllipseShape(this.ellipse);

            Phaser.Geom.Ellipse.OffsetPoint(this.ellipse, this.point);

            Phaser.Math.Rotate(this.point, this.step);

            this.ellipse.width = this.point.x;
            this.ellipse.height = this.point.y;

            this.step *= 0.996;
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


// ========== [geom > ellipse] offset ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const ellipse = new Phaser.Geom.Ellipse(320, 225, 170, 50);

        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00aaaa } });

        graphics.strokeEllipseShape(ellipse);

        for (let i = 0; i < 10; i++)
        {
            const angle = i / 10 * Phaser.Math.PI2;

            const xOffset = Math.cos(angle) * ellipse.width;
            const yOffset = Math.sin(angle) * ellipse.height;

            Phaser.Geom.Ellipse.Offset(ellipse, xOffset, yOffset);

            graphics.strokeEllipseShape(ellipse);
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


// ========== [geom > ellipse] properties ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const ellipse = new Phaser.Geom.Ellipse(400, 300, 250, 150);

        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00aaaa } });
        graphics.strokeEllipseShape(ellipse);

        graphics.lineStyle(2, 0x00aa00);
        graphics.lineBetween(ellipse.x, ellipse.y, ellipse.right, ellipse.bottom);

        graphics.strokeRect(ellipse.left, ellipse.top, ellipse.width, ellipse.height);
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


// ========== [geom > ellipse] set empty ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x00aaaa } });

        const ellipses = [];

        for (let x = 0; x < 10; x++)
        {
            ellipses[x] = [];
            for (let y = 0; y < 10; y++)
            {
                ellipses[x][y] = new Phaser.Geom.Ellipse(40 + x * 80, 30 + y * 60, 80, 60);
            }
        }

        this.input.on('pointerdown', pointer =>
        {
            const x = Math.floor(pointer.x / 80);
            const y = Math.floor(pointer.y / 60);

            ellipses[x][y].setEmpty();

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            for (let x = 0; x < 10; x++)
            {
                for (let y = 0; y < 10; y++)
                {
                    graphics.fillEllipseShape(ellipses[x][y]);
                }
            }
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


// ========== [geom > ellipse] set position ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const ellipse = new Phaser.Geom.Ellipse(0, 0, 200, 120);

        ellipse.setPosition(300, 200);

        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xff0000 } });
        graphics.strokeEllipseShape(ellipse);

        // move right by width
        ellipse.x += ellipse.width;

        graphics.lineStyle(2, 0x00ff00);
        graphics.strokeEllipseShape(ellipse);

        // place top-right corner to bottom-left of its previous position
        ellipse.right = ellipse.left;
        ellipse.top = ellipse.bottom;

        graphics.lineStyle(2, 0x0000ff);
        graphics.strokeEllipseShape(ellipse);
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


// ========== [geom > ellipse] set size ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const ellipse = new Phaser.Geom.Ellipse(400, 300);

        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00aaaa } });

        for (let i = 0; i < 26; i++)
        {
            ellipse.setSize(i * 32, i * 24);

            // stroke with increasing smoothness
            graphics.strokeEllipseShape(ellipse, 32 + i);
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


// ========== [geom > ellipse] set to ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const ellipse = new Phaser.Geom.Ellipse(400, 5, 10, 10);

        const graphics = this.add.graphics({ lineStyle: { color: 0x00aaaa } });
        graphics.strokeEllipseShape(ellipse);

        for (let i = 0; i < 37; i++)
        {
            ellipse.setTo(ellipse.x, ellipse.y + 19, ellipse.width + 12, ellipse.height + 6);
            graphics.strokeEllipseShape(ellipse);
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


// ========== [geom > intersects] circle to circle ==========
class Example extends Phaser.Scene
{
    a = 0;
    pointerCircle;
    circle;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0xaa0000} });

        this.circle = new Phaser.Geom.Circle(0, 0, 120);

        this.pointerCircle = new Phaser.Geom.Circle(400, 300, 60);

        this.input.on('pointermove', pointer =>
        {

            this.pointerCircle.x = pointer.x;
            this.pointerCircle.y = pointer.y;

        });
    }

    update ()
    {
        this.a += 0.015;

        if (this.a > Math.PI * 4)
        {
            this.a -= Math.PI * 4;
        }

        this.circle.x = 400 - Math.cos(this.a / 2) * 400;
        this.circle.y = 300 - Math.sin(this.a * 2) * 300;

        this.graphics.clear();
        this.graphics.fillCircleShape(this.circle);

        if (Phaser.Geom.Intersects.CircleToCircle(this.circle, this.pointerCircle))
        {
            this.graphics.lineStyle(4, 0xaa0000);
        }
        else
        {
            this.graphics.lineStyle(4, 0x00aa00);
        }

        this.graphics.strokeCircleShape(this.pointerCircle);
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


// ========== [geom > intersects] get rectangle intersection ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa } });

        const rect = new Phaser.Geom.Rectangle(250, 200, 300, 200);
        const pointerRect = new Phaser.Geom.Rectangle(450, 350, 150, 100);

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Rectangle.CenterOn(pointerRect, pointer.x, pointer.y);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokeRectShape(rect);
            graphics.strokeRectShape(pointerRect);

            const intersection = Phaser.Geom.Intersects.GetRectangleIntersection(rect, pointerRect);

            graphics.lineStyle(2, 0xaa0000);
            graphics.strokeRectShape(intersection);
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


// ========== [geom > intersects] line to circle ==========
class Example extends Phaser.Scene
{
    graphics;
    circle;
    line;

    create ()
    {
        this.graphics = this.add.graphics();

        this.line = new Phaser.Geom.Line(260, 200, 450, 450);

        this.circle = new Phaser.Geom.Circle(300, 400, 60);

        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeLineShape(this.line);
        this.graphics.lineStyle(2, 0xffff00);
        this.graphics.strokeCircleShape(this.circle);

        this.input.on('pointermove', pointer =>
        {

            this.circle.x = pointer.x;
            this.circle.y = pointer.y;

        });
    }

    update ()
    {
        Phaser.Geom.Line.Rotate(this.line, 0.02);

        this.graphics.clear();
        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeLineShape(this.line);

        if (Phaser.Geom.Intersects.LineToCircle(this.line, this.circle))
        {
            this.graphics.lineStyle(2, 0xff0000);
        }
        else
        {
            this.graphics.lineStyle(2, 0xffff00);
        }

        this.graphics.strokeCircleShape(this.circle);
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


// ========== [geom > intersects] line to line ==========
class Example extends Phaser.Scene
{
    graphics;
    line2;
    line1;

    create ()
    {
        this.graphics = this.add.graphics();

        this.line1 = new Phaser.Geom.Line(260, 200, 450, 450);
        this.line2 = new Phaser.Geom.Line(300, 400, 500, 500);

        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeLineShape(this.line1);
        this.graphics.lineStyle(2, 0xffff00);
        this.graphics.strokeLineShape(this.line2);

        this.input.on('pointermove', pointer =>
        {
            this.line2.x2 = pointer.x;
            this.line2.y2 = pointer.y;
        });
    }

    update ()
    {
        Phaser.Geom.Line.Rotate(this.line1, 0.02);

        this.graphics.clear();
        this.graphics.fillStyle(0xffffff);
        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeLineShape(this.line1);

        const p = { x: 0, y: 0 };

        if (Phaser.Geom.Intersects.LineToLine(this.line1, this.line2, p))
        {
            this.graphics.lineStyle(2, 0xff0000);
            this.graphics.fillPointShape(p, 8);
        }
        else
        {
            this.graphics.lineStyle(2, 0xffff00);
        }

        this.graphics.strokeLineShape(this.line2);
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


// ========== [geom > intersects] line to rectangle ==========
class Example extends Phaser.Scene
{
    graphics;
    rect;
    line;

    create ()
    {
        this.graphics = this.add.graphics();

        this.line = new Phaser.Geom.Line(260, 200, 550, 400);
        this.rect = new Phaser.Geom.Rectangle(32, 32, 128, 96);

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Rectangle.CenterOn(this.rect, pointer.x, pointer.y);

        });
    }

    update ()
    {
        Phaser.Geom.Line.Rotate(this.line, 0.01);

        this.graphics.clear();

        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeLineShape(this.line);

        if (Phaser.Geom.Intersects.LineToRectangle(this.line, this.rect))
        {
            this.graphics.lineStyle(2, 0xff0000);
        }
        else
        {
            this.graphics.lineStyle(2, 0xffff00);
        }

        this.graphics.strokeRectShape(this.rect, 2);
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


// ========== [geom > intersects] point to line segment ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const line = new Phaser.Geom.Line(300, 200, 500, 400);
        const point = new Phaser.Math.Vector2(200, 100);

        this.input.on('pointermove', pointer =>
        {

            point.x = Math.round(pointer.x / 10) * 10;
            point.y = Math.round(pointer.y / 10) * 10;

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.lineStyle(2, 0x00ff00);
            graphics.strokeLineShape(line);

            if (Phaser.Geom.Intersects.PointToLineSegment(point, line))
            {
                graphics.fillStyle(0xff0000);
            }
            else
            {
                graphics.fillStyle(0xffff00);
            }

            graphics.fillPointShape(point, 5);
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


// ========== [geom > intersects] point to line ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const line = new Phaser.Geom.Line(300, 200, 500, 400);
        const point = new Phaser.Math.Vector2(200, 100);

        this.input.on('pointermove', pointer =>
        {

            point.x = Math.round(pointer.x / 10) * 10;
            point.y = Math.round(pointer.y / 10) * 10;

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.lineStyle(2, 0x00ff00);
            graphics.strokeLineShape(line);

            if (Phaser.Geom.Intersects.PointToLine(point, line))
            {
                graphics.fillStyle(0xff0000);
            }
            else
            {
                graphics.fillStyle(0xffff00);
            }

            graphics.fillPointShape(point, 5);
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


// ========== [geom > intersects] rectangle to circle ==========
class Example extends Phaser.Scene
{
    graphics;
    rectangle;
    circle;
    moveShape;

    create ()
    {
        this.graphics = this.add.graphics();

        this.rectangle = new Phaser.Geom.Rectangle(200, 150, 300, 200);
        this.circle = new Phaser.Geom.Circle(300, 400, 60);

        this.moveShape = this.circle;

        this.input.on('pointerup', event =>
        {

            if (this.moveShape === this.circle)
            {
                this.moveShape = this.rectangle;
            }
            else
            {
                this.moveShape = this.circle;
            }

        });

        this.input.on('pointermove', pointer =>
        {

            this.moveShape.x = pointer.x;
            this.moveShape.y = pointer.y;

        });
    }

    update ()
    {
        this.graphics.clear();

        if (Phaser.Geom.Intersects.CircleToRectangle(this.circle, this.rectangle))
        {
            this.graphics.lineStyle(2, 0xff0000);
        }
        else
        {
            this.graphics.lineStyle(2, 0xffff00);
        }

        this.graphics.strokeRectShape(this.rectangle);
        this.graphics.strokeCircleShape(this.circle);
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


// ========== [geom > intersects] rectangle to rectangle ==========
class Example extends Phaser.Scene
{
    a = 0;
    pointerRect;
    rect;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0xaa0000} });

        this.rect = new Phaser.Geom.Rectangle(0, 0, 100, 150);
        this.pointerRect = new Phaser.Geom.Rectangle(450, 350, 150, 100);

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Rectangle.CenterOn(this.pointerRect, pointer.x, pointer.y);

        });
    }

    update ()
    {
        this.a += 0.015;

        if (this.a > Math.PI * 4)
        {
            this.a -= Math.PI * 4;
        }

        const x = 400 - Math.cos(this.a / 2) * 400;
        const y = 300 - Math.sin(this.a * 2) * 300;

        Phaser.Geom.Rectangle.CenterOn(this.rect, x, y);

        this.graphics.clear();
        this.graphics.fillRectShape(this.rect);

        if (Phaser.Geom.Intersects.RectangleToRectangle(this.rect, this.pointerRect))
        {
            this.graphics.lineStyle(4, 0xaa0000);
        }
        else
        {
            this.graphics.lineStyle(4, 0x00aa00);
        }

        this.graphics.strokeRectShape(this.pointerRect);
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


// ========== [geom > intersects] rectangle to triangle ==========
class Example extends Phaser.Scene
{
    graphics;
    rectangle;
    triangle;

    create ()
    {
        this.graphics = this.add.graphics();

        this.triangle = new Phaser.Geom.Triangle.BuildEquilateral(400, 320, 140);

        this.rectangle = new Phaser.Geom.Rectangle(200, 150, 300, 200);

        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeRectShape(this.rectangle);
        this.graphics.lineStyle(2, 0xffff00);
        this.graphics.strokeTriangleShape(this.triangle);

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Triangle.CenterOn(this.triangle, pointer.x, pointer.y);

        });
    }

    update ()
    {
        Phaser.Geom.Triangle.Rotate(this.triangle, 0.02);

        this.graphics.clear();
        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeRectShape(this.rectangle);

        if (Phaser.Geom.Intersects.RectangleToTriangle(this.rectangle, this.triangle))
        {
            this.graphics.lineStyle(2, 0xff0000);
        }
        else
        {
            this.graphics.lineStyle(2, 0xffff00);
        }

        this.graphics.strokeTriangleShape(this.triangle);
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


// ========== [geom > intersects] rectangle to values ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const rect = new Phaser.Geom.Rectangle(325, 250, 150, 100);
        const triangle = Phaser.Geom.Triangle.BuildEquilateral(200, 50, 200);
        const circle = new Phaser.Geom.Circle(600, 130, 80);
        const ellipse = new Phaser.Geom.Ellipse(200, 450, 150, 90);
        const line = new Phaser.Geom.Line(550, 400, 650, 550);

        const shapes = [ triangle, circle, ellipse, line ];

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Rectangle.CenterOn(rect, pointer.x, pointer.y);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.lineStyle(2, 0xaaaa00);

            graphics.strokeTriangleShape(triangle);
            graphics.strokeCircleShape(circle);
            graphics.strokeEllipseShape(ellipse);
            graphics.strokeLineShape(line);

            graphics.lineStyle(2, 0x0000aa);

            for (let i = 0; i < shapes.length; i++)
            {
                const shape = shapes[i];
                if (Phaser.Geom.Intersects.RectangleToValues(rect, shape.left, shape.right, shape.top, shape.bottom))
                {
                    graphics.lineStyle(2, 0xaa0000);
                    break;
                }
            }

            graphics.strokeRectShape(rect);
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


// ========== [geom > intersects] triangle to circle ==========
class Example extends Phaser.Scene
{
    graphics;
    circle;
    triangle;

    create ()
    {
        this.graphics = this.add.graphics();

        this.triangle = new Phaser.Geom.Triangle.BuildEquilateral(400, 200, 200);

        this.circle = new Phaser.Geom.Circle(300, 400, 60);

        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeTriangleShape(this.triangle);
        this.graphics.lineStyle(2, 0xffff00);
        this.graphics.strokeCircleShape(this.circle);

        this.input.on('pointermove', pointer =>
        {

            this.circle.x = pointer.x;
            this.circle.y = pointer.y;

        });
    }

    update ()
    {
        Phaser.Geom.Triangle.Rotate(this.triangle, 0.02);

        this.graphics.clear();
        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeTriangleShape(this.triangle);

        if (Phaser.Geom.Intersects.TriangleToCircle(this.triangle, this.circle))
        {
            this.graphics.lineStyle(2, 0xff0000);
        }
        else
        {
            this.graphics.lineStyle(2, 0xffff00);
        }

        this.graphics.strokeCircleShape(this.circle);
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


// ========== [geom > intersects] triangle to line ==========
class Example extends Phaser.Scene
{
    graphics;
    triangle;
    line;

    create ()
    {
        this.graphics = this.add.graphics();

        this.triangle = new Phaser.Geom.Triangle.BuildEquilateral(400, 200, 200);
        this.line = new Phaser.Geom.Line(260, 200, 450, 450);

        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeTriangleShape(this.triangle);
        this.graphics.lineStyle(2, 0xffff00);
        this.graphics.strokeLineShape(this.line);

        this.input.on('pointermove', pointer =>
        {

            this.line.x2 = pointer.x;
            this.line.y2 = pointer.y;

        });
    }

    update ()
    {
        Phaser.Geom.Triangle.Rotate(this.triangle, 0.02);

        this.graphics.clear();
        this.graphics.fillStyle(0xffffff);
        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeTriangleShape(this.triangle);

        if (Phaser.Geom.Intersects.TriangleToLine(this.triangle, this.line))
        {
            this.graphics.lineStyle(2, 0xff0000);
        }
        else
        {
            this.graphics.lineStyle(2, 0xffff00);
        }

        this.graphics.strokeLineShape(this.line);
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


// ========== [geom > intersects] triangle to triangle ==========
class Example extends Phaser.Scene
{
    graphics;
    triangleB;
    triangle;

    create ()
    {
        this.graphics = this.add.graphics();

        // triangle = new Phaser.Geom.Triangle.BuildEquilateral(400, 320, 140);
        this.triangle = new Phaser.Geom.Triangle.BuildEquilateral(400, 320, 40);

        this.triangleB = new Phaser.Geom.Triangle(400, 200, 300, 300, 500, 300);

        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeTriangleShape(this.triangleB);
        this.graphics.lineStyle(2, 0xffff00);
        this.graphics.strokeTriangleShape(this.triangle);

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Triangle.CenterOn(this.triangle, pointer.x, pointer.y);

        });
    }

    update ()
    {
        Phaser.Geom.Triangle.Rotate(this.triangleB, 0.02);

        this.graphics.clear();
        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeTriangleShape(this.triangleB);

        if (Phaser.Geom.Intersects.TriangleToTriangle(this.triangle, this.triangleB))
        {
            this.graphics.lineStyle(2, 0xff0000);
        }
        else
        {
            this.graphics.lineStyle(2, 0xffff00);
        }

        this.graphics.strokeTriangleShape(this.triangle);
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


// ========== [geom > line] angle ==========
class Example extends Phaser.Scene
{
    text;
    line;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });

        this.line = new Phaser.Geom.Line(200, 300, 600, 300);

        this.text = this.add.text(100, 50, '');
    }

    update ()
    {
        Phaser.Geom.Line.Rotate(this.line, 0.02);

        this.graphics.clear();

        this.graphics.strokeLineShape(this.line);

        const angle = Phaser.Geom.Line.Angle(this.line);

        this.text.setText(`Line Angle: ${Phaser.Math.RadToDeg(angle)}`);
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


// ========== [geom > line] bresenham points ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa }, fillStyle: { color: 0x0000aa } });

        const line = new Phaser.Geom.Line(0, 300, 400, 100);

        this.input.on('pointermove', pointer =>
        {

            line.x2 = pointer.x;
            line.y2 = pointer.y;

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            const points = Phaser.Geom.Line.BresenhamPoints(line, 30);

            for (let i = 0; i < points.length; i++)
            {

                graphics.fillPointShape(points[i], 30);

            }

            graphics.strokeLineShape(line);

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


// ========== [geom > line] center on ==========
class Example extends Phaser.Scene
{
    text;
    line;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });

        this.line = new Phaser.Geom.Line(300, 300, 400, 300);

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Line.CenterOn(this.line, pointer.x, pointer.y);

        });
    }

    update ()
    {
        Phaser.Geom.Line.Rotate(this.line, 0.02);

        this.graphics.clear();

        this.graphics.strokeLineShape(this.line);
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


// ========== [geom > line] clone ==========
class Example extends Phaser.Scene
{
    lines;
    line;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa, alpha: 0.6 } });

        this.line = new Phaser.Geom.Line(100, 300, 400, 300);

        this.lines = [];
    }

    update ()
    {
        Phaser.Geom.Line.Rotate(this.line, 0.03);

        this.lines.push(Phaser.Geom.Line.Clone(this.line));

        this.graphics.clear();

        this.graphics.strokeLineShape(this.line);

        for (let i = 0; i < this.lines.length; i++)
        {
            Phaser.Geom.Line.Offset(this.lines[i], 3, 0);

            if (this.lines[i].left > 800)
            {
                this.lines.splice(i--, 1);
            }
            else
            {
                this.graphics.strokeLineShape(this.lines[i]);
            }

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


// ========== [geom > line] copy from ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 3, color: 0xaa00aa } });

        const pointerLine = new Phaser.Geom.Line(0, 0, 0, 200);

        const lines = [];

        for (let k = 0; k < 60; k++)
        {
            lines.push(new Phaser.Geom.Line(0, 0, 0, 0));
        }

        let i = 0;

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Line.CenterOn(pointerLine, pointer.x, pointer.y);

            Phaser.Geom.Line.CopyFrom(pointerLine, lines[i]);

            i = (i + 1) % lines.length;

            graphics.clear();

            graphics.strokeLineShape(pointerLine);

            for (let j = 0; j < lines.length; j++)
            {

                Phaser.Geom.Line.Rotate(lines[j], 0.2);

                graphics.strokeLineShape(lines[j]);

            }
        });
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


// ========== [geom > line] create ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const line = new Phaser.Geom.Line(100, 500, 700, 100);

        const graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });

        graphics.strokeLineShape(line);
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


// ========== [geom > line] equals ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 5, color: 0xaa00aa } });

        const lines = [];

        for (let x = 0; x < 8; x++)
        {
            for (let y = 0; y < 6; y++)
            {
                const line = new Phaser.Geom.Line(x * 100 + 10, y * 100 + 50, x * 100 + 90, y * 100 + 50);

                Phaser.Geom.Line.Rotate(line, Phaser.Math.Between(0, 3) * (Math.PI / 4));

                lines.push(line);
            }
        }

        const mouseLine = new Phaser.Geom.Line(-80, 0, 0, 0);

        this.input.on('pointermove', pointer =>
        {

            // round position to (100 * n + 50) pixels
            const x = Math.floor(pointer.x / 100) * 100 + 50;
            const y = Math.floor(pointer.y / 100) * 100 + 50;

            Phaser.Geom.Line.CenterOn(mouseLine, x, y);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            let strokeRed = false;

            for (let i = 0; i < lines.length; i++)
            {
                graphics.strokeLineShape(lines[i]);
                strokeRed = strokeRed || Phaser.Geom.Line.Equals(mouseLine, lines[i]);
            }

            if (strokeRed)
            {
                graphics.lineStyle(5, 0xaa0000);
            }
            else
            {
                graphics.lineStyle(5, 0xaa00aa);
            }

            graphics.strokeLineShape(mouseLine);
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


// ========== [geom > line] get eased points ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0xff0000 }});

        const line = new Phaser.Geom.Line(100, 100, 600, 500);

        graphics.lineStyle(2, 0x00ff00);
        graphics.strokeLineShape(line);

        const points = Phaser.Geom.Line.GetEasedPoints(line, 'sine.inout', 32);

        for (let i = 0; i < points.length; i++)
        {
            const p = points[i];

            graphics.fillRect(p.x - 2, p.y - 2, 4, 4);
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


// ========== [geom > line] get mid point ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa }, fillStyle: { color: 0x0000aa } });

        const line = new Phaser.Geom.Line(0, 300, 400, 100);

        this.input.on('pointermove', pointer =>
        {

            line.x2 = pointer.x;
            line.y2 = pointer.y;

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            const midPoint = Phaser.Geom.Line.GetMidPoint(line);

            graphics.strokeLineShape(line);

            graphics.fillPointShape(midPoint, 25);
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


// ========== [geom > line] get normal ==========
class Example extends Phaser.Scene
{
    normal;
    line;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 3, color: 0xaa00aa, alpha: 0.6 } });

        this.line = new Phaser.Geom.Line(390, 300, 410, 300);

        // if we omit a parameter, new Point instance will be created and returned
        this.normal = Phaser.Geom.Line.GetNormal(this.line);
    }

    update ()
    {
        if (this.line.y2 > -150)
        {
            this.graphics.strokeLineShape(this.line);

            // normal is a directly perpendicular vector to supplied line

            // this moves the second line point 15px away in perpendicular direction

            this.line.x2 += this.normal.x * 15;
            this.line.y2 += this.normal.y * 15;

            // we can also supply an instance of Point that will be modified
            Phaser.Geom.Line.GetNormal(this.line, this.normal);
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


// ========== [geom > line] get point ab ==========
class Example extends Phaser.Scene
{
    graphics;
    line;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaa00aa } });

        this.line = new Phaser.Geom.Line(250, 300, 550, 300);
    }

    update ()
    {
        Phaser.Geom.Line.Rotate(this.line, 0.02);

        this.graphics.clear();

        this.graphics.strokeLineShape(this.line);

        this.graphics.fillStyle(0xaa0000);
        this.graphics.fillPointShape(this.line.getPointA(), 10);

        this.graphics.fillStyle(0x0000aa);
        this.graphics.fillPointShape(this.line.getPointB(), 10);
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


// ========== [geom > line] get point at ==========
class Example extends Phaser.Scene
{
    a = 0;
    point;
    line;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        this.line = new Phaser.Geom.Line(100, 100, 600, 500);
        this.point = new Phaser.Geom.Rectangle(0, 0, 16, 16);
    }

    update ()
    {
        this.a += 0.005;

        if (this.a > 1)
        {
            this.a = 0;
        }

        this.line.getPoint(this.a, this.point);

        this.graphics.clear();
        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeLineShape(this.line);

        this.graphics.fillStyle(0xff00ff);
        this.graphics.fillRect(this.point.x - 8, this.point.y - 8, this.point.width, this.point.height);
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


// ========== [geom > line] get points ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0xff0000 }});

        const line = new Phaser.Geom.Line(100, 100, 600, 500);

        const points = line.getPoints(32);

        for (let i = 0; i < points.length; i++)
        {
            const p = points[i];

            graphics.fillRect(p.x - 2, p.y - 2, 4, 4);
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


// ========== [geom > line] get random point ==========
class Example extends Phaser.Scene
{
    index = 0;
    points;
    graphics;
    line;

    create ()
    {
        this.line = new Phaser.Geom.Line(100, 500, 700, 100);

        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xff00ff }, fillStyle: { color: 0xff0000 }});

        this.points = [];

        for (let i = 0; i < 25; i++)
        {
            // if we omit a parameter, new Point instance will be created and returned
            this.points.push(this.line.getRandomPoint());
        }
    }

    update ()
    {
        this.index = ++this.index % 25;

        // we can also supply an instance of Point that will be modified
        this.line.getRandomPoint(this.points[this.index]);

        this.graphics.clear();
        this.graphics.strokeLineShape(this.line);

        for (let i = 0; i < 25; i++)
        {
            const p = this.points[i];
            this.graphics.fillRect(p.x - 4, p.y - 4, 8, 8);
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


// ========== [geom > line] height ==========
class Example extends Phaser.Scene
{
    create ()
    {

        const graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });

        const line = new Phaser.Geom.Line(0, 300, 400, 100);

        const text = this.add.text(50, 50, '');

        this.input.on('pointermove', pointer =>
        {

            line.x2 = pointer.x;
            line.y2 = pointer.y;

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokeLineShape(line);

            const height = Phaser.Geom.Line.Height(line);

            graphics.lineStyle(2, 0x00aa00);
            graphics.lineBetween(2, 300, 2, 300 - height);

            text.setText(`Line Height: ${height}`);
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


// ========== [geom > line] inverse line ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const line = new Phaser.Geom.Line();

        this.input.on('pointerdown', pointer =>
        {

            line.setTo(pointer.x, pointer.y, pointer.x, pointer.y);

            graphics.clear();
            graphics.lineStyle(4, 0xaa00aa);
            graphics.strokeLineShape(line);

        });

        this.input.on('pointermove', pointer =>
        {

            if (pointer.isDown)
            {
                line.x2 = pointer.x;
                line.y2 = pointer.y;
        
                graphics.clear();
                graphics.lineStyle(4, 0xaa00aa);
                graphics.strokeLineShape(line);
            }

        });

        this.input.on('pointerup', pointer =>
        {

            Phaser.Geom.Line.RotateAroundPoint(line, line.getPointA(), Math.PI);

            graphics.clear();
            graphics.lineStyle(4, 0x00ff00);
            graphics.strokeLineShape(line);

        });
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


// ========== [geom > line] length ==========
class Example extends Phaser.Scene
{
    create ()
    {

        const graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });

        const line = new Phaser.Geom.Line(400, 300, 550, 300);

        const text = this.add.text(50, 50, '');

        this.input.on('pointermove', pointer =>
        {

            line.x2 = pointer.x;
            line.y2 = pointer.y;

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokeLineShape(line);

            const length = Phaser.Geom.Line.Length(line);

            graphics.lineStyle(2, 0x00aa00);
            graphics.strokeCircle(400, 300, length);

            text.setText(`Line Length: ${length}`);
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


// ========== [geom > line] normal angle ==========
class Example extends Phaser.Scene
{
    create ()
    {

        const graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });

        const line = new Phaser.Geom.Line(400, 300, 550, 300);

        const text = this.add.text(50, 50, '');

        this.input.on('pointermove', pointer =>
        {

            line.x2 = pointer.x;
            line.y2 = pointer.y;

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokeLineShape(line);

            const normalAngle = Phaser.Geom.Line.NormalAngle(line);

            graphics.lineStyle(2, 0x00aa00);
            graphics.lineBetween(400, 300, 400 + Math.cos(normalAngle) * 100, 300 + Math.sin(normalAngle) * 100);

            text.setText(`Line Normal Angle: ${Phaser.Math.RadToDeg(normalAngle)}`);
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


// ========== [geom > line] normal xy ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });

        const line = new Phaser.Geom.Line(400, 300, 550, 300);

        const textX = this.add.text(50, 50, '');
        const textY = this.add.text(50, 75, '');

        this.input.on('pointermove', pointer =>
        {

            line.x2 = pointer.x;
            line.y2 = pointer.y;

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokeLineShape(line);

            const normalX = Phaser.Geom.Line.NormalX(line);
            const normalY = Phaser.Geom.Line.NormalY(line);

            graphics.lineStyle(2, 0xaa0000);
            graphics.lineBetween(400, 300, 400 + normalX * 100, 300);

            graphics.lineStyle(2, 0x00aa00);
            graphics.lineBetween(400, 300, 400, 300 + normalY * 100);

            textX.setText(`Line Normal X: ${normalX}`);
            textY.setText(`Line Normal Y: ${normalY}`);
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


// ========== [geom > line] offset ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const line = new Phaser.Geom.Line(330, 150, 430, 170);

        const graphics = this.add.graphics({ lineStyle: { width: 3, color: 0xaa00aa } });

        graphics.strokeLineShape(line);

        const angleStep = 1 / 15 * Phaser.Math.PI2;

        for (let i = 0; i < 15; i++)
        {
            const angle = i * angleStep;

            const xOffset = Math.cos(angle) * 50;
            const yOffset = Math.sin(angle) * 50;

            Phaser.Geom.Line.Rotate(line, angleStep);

            Phaser.Geom.Line.Offset(line, xOffset, yOffset);

            graphics.strokeLineShape(line);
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


// ========== [geom > line] perp slope ==========
class Example extends Phaser.Scene
{
    position;
    perpSlope;
    text;
    line;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa }, fillStyle: { color: 0x0000aa } });

        this.line = new Phaser.Geom.Line(250, 100, 200, 500);

        this.text = this.add.text(50, 50, '');

        this.position = 50;

        this.input.on('pointermove', pointer =>
        {

            this.line.x2 = pointer.x;
            this.line.y2 = pointer.y;

            this.calculate();
        });

        this.calculate();
    }

    update ()
    {
        this.position += this.perpSlope;

        this.position = Phaser.Math.Clamp(this.position, 0, 250);

        const normal = Phaser.Geom.Line.GetNormal(this.line);

        const midPoint = Phaser.Geom.Line.GetMidPoint(this.line);

        this.graphics.clear();

        this.graphics.strokeLineShape(this.line);

        this.graphics.lineStyle(4, 0x00aa00);
        this.graphics.lineBetween(midPoint.x, midPoint.y,
            midPoint.x + normal.x * 250,
            midPoint.y + normal.y * 250);

        normal.x *= this.position;
        normal.y += this.position;

        this.graphics.fillCircle(midPoint.x + normal.x, midPoint.y + normal.y, 12);
    }

    calculate ()
    {
        this.perpSlope = Phaser.Geom.Line.PerpSlope(this.line);

        this.text.setText(`Line Perpendicular Slope: ${this.perpSlope}`);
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


// ========== [geom > line] point on line ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const line = new Phaser.Geom.Line(200, 300, 700, 100);

        graphics.lineStyle(1, 0x00aa00);

        graphics.strokeLineShape(line);

        const x = line.x1 + (line.x2 - line.x1) * 0.1;
        const y = line.y1 + (line.y2 - line.y1) * 0.1;

        graphics.fillStyle(0xff0000);

        graphics.fillRect(x, y, 6, 6);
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


// ========== [geom > line] properties ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const line = new Phaser.Geom.Line(100, 500, 700, 100);

        const graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });
        graphics.strokeLineShape(line);

        graphics.lineStyle(2, 0x00aa00);

        graphics.beginPath();
        graphics.moveTo(line.left, line.top);
        graphics.lineTo(line.right, line.top);
        graphics.lineTo(line.right, line.bottom);
        graphics.lineTo(line.left, line.bottom);
        graphics.lineTo(line.left, line.top);
        graphics.strokePath();

        graphics.lineStyle(2, 0xaa0000);

        graphics.lineBetween(line.x1, line.y1 + 10, line.x2, line.y1 + 10);

        graphics.lineBetween(line.x1 - 10, line.y1, line.x1 - 10, line.y2);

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


// ========== [geom > line] reflect angle ==========
class Example extends Phaser.Scene
{
    text;
    reflectedLine;
    reflectingLine;
    aimLine;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });

        this.aimLine = new Phaser.Geom.Line(100, 100, 400, 300);
        this.reflectingLine = new Phaser.Geom.Line(250, 300, 550, 300);
        this.reflectedLine = new Phaser.Geom.Line(250, 300, 550, 300);

        this.text = this.add.text(50, 50, '');

        this.input.on('pointermove', pointer =>
        {

            this.aimLine.x1 = pointer.x;
            this.aimLine.y1 = pointer.y;

        });
    }

    update ()
    {
        Phaser.Geom.Line.Rotate(this.reflectingLine, 0.005);

        const reflectAngle = Phaser.Geom.Line.ReflectAngle(this.aimLine, this.reflectingLine);

        this.text.setText(`Reflect Angle: ${Phaser.Math.RadToDeg(reflectAngle)}`);

        this.graphics.clear();

        this.graphics.strokeLineShape(this.aimLine);

        this.graphics.lineStyle(4, 0x0000aa);// blue
        this.graphics.strokeLineShape(this.reflectingLine);

        const length = Phaser.Geom.Line.Length(this.aimLine);

        Phaser.Geom.Line.SetToAngle(this.reflectedLine, 400, 300, reflectAngle, length);

        this.graphics.lineStyle(2, 0x00aa00);// green
        this.graphics.strokeLineShape(this.reflectedLine);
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


// ========== [geom > line] rotate around point ==========
class Example extends Phaser.Scene
{
    points;
    lines;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa }, fillStyle: { color: 0x0000aa } });

        this.lines = [
            new Phaser.Geom.Line(200, 400, 400, 400),
            new Phaser.Geom.Line(400, 400, 600, 400),
            new Phaser.Geom.Line(300, 100, 500, 100),
            new Phaser.Geom.Line(700, 200, 700, 400)
        ];

        this.points = [
            this.lines[0].getPointA(),
            this.lines[1].getPointB(),
            Phaser.Geom.Line.GetMidPoint(this.lines[2]),
            { x: 400, y: 300}
        ];
    }

    update ()
    {

        this.graphics.clear();

        for (let i = 0; i < this.lines.length; i++)
        {
            Phaser.Geom.Line.RotateAroundPoint(this.lines[i], this.points[i], 0.02);

            this.graphics.strokeLineShape(this.lines[i]);

            this.graphics.fillPointShape(this.points[i], 10);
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


// ========== [geom > line] rotate around xy ==========
class Example extends Phaser.Scene
{
    x;
    line;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });

        this.line = new Phaser.Geom.Line(100, 300, 400, 300);

        this.input.on('pointermove', pointer =>
        {

            this.x = pointer.x / 800;

        });
    }

    update ()
    {
        this.graphics.clear();

        Phaser.Geom.Line.RotateAroundXY(this.line, this.line.x1, this.line.y2, 0.03);

        this.graphics.strokeLineShape(this.line);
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


// ========== [geom > line] rotate ==========
class Example extends Phaser.Scene
{
    line;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });

        this.line = new Phaser.Geom.Line(200, 300, 600, 300);
    }

    update ()
    {
        Phaser.Geom.Line.Rotate(this.line, 0.02);

        this.graphics.clear();

        this.graphics.strokeLineShape(this.line);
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


// ========== [geom > line] set to angle ==========
class Example extends Phaser.Scene
{
    create ()
    {

        const graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });

        const line = new Phaser.Geom.Line(380, 300, 420, 300);

        let length = 40;

        for (let i = 0; i < 30; i++)
        {
            graphics.strokeLineShape(line);

            const normalAngle = Phaser.Geom.Line.NormalAngle(line);

            Phaser.Geom.Line.SetToAngle(line, line.x2, line.y2, normalAngle, length);

            length += 20;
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


// ========== [geom > line] set to ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { color: 0xaa00aa } });

        const line = new Phaser.Geom.Line(0, 10, 10, 0);

        graphics.strokeLineShape(line);

        for (let i = 0; i < 60; i++)
        {
            line.setTo(line.x1 + 8, line.y1 + 15, line.x2 + 15, line.y2 + 6);

            graphics.strokeLineShape(line);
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


// ========== [geom > line] slope ==========
class Example extends Phaser.Scene
{
    position;
    slope;
    text;
    line;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa }, fillStyle: { color: 0x0000aa } });

        this.line = new Phaser.Geom.Line(150, 400, 550, 450);

        this.text = this.add.text(50, 50, '');

        this.position = 50;

        this.input.on('pointermove', pointer =>
        {

            this.line.x2 = pointer.x;
            this.line.y2 = pointer.y;

            this.calculate();
        });

        this.calculate();
    }

    update ()
    {
        this.position += this.slope;

        this.position = Phaser.Math.Clamp(this.position, 0, 100);

        this.graphics.clear();

        this.graphics.strokeLineShape(this.line);

        const point = Phaser.Geom.Line.GetPoint(this.line, this.position / 100);

        this.graphics.fillPointShape(point, 25);
    }

    calculate ()
    {
        this.slope = Phaser.Geom.Line.Slope(this.line);

        this.text.setText(`Line Slope: ${this.slope}`);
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


// ========== [geom > line] width ==========
class Example extends Phaser.Scene
{
    create ()
    {

        const graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaa00aa } });

        const line = new Phaser.Geom.Line(400, 0, 430, 400);

        const text = this.add.text(50, 50, '');

        this.input.on('pointermove', pointer =>
        {

            line.x2 = pointer.x;
            line.y2 = pointer.y;

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokeLineShape(line);

            const width = Phaser.Geom.Line.Width(line);

            graphics.lineStyle(2, 0x00aa00);
            graphics.lineBetween(400, 2, 400 + width, 2);

            text.setText(`Line Width: ${width}`);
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


// ========== [geom > point] ceil ==========
class Example extends Phaser.Scene
{
    y = 100;
    graphics;
    text2;
    text1;
    point2;
    point1;

    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        this.point1 = new Phaser.Math.Vector2(300, 100);
        this.point2 = new Phaser.Math.Vector2(500, 100);

        this.text1 = this.add.text(100, 50, '');
        this.text2 = this.add.text(500, 50, '');
    }

    update ()
    {
        this.y += 0.05;

        this.point1.y = this.point2.y = this.y;
        this.point2.ceil();

        this.text1.setText(`y: ${this.point1.y}`);
        this.text2.setText(`y: ${this.point2.y}`);

        this.graphics.clear();
        this.graphics.fillPointShape(this.point1, 20);
        this.graphics.fillPointShape(this.point2, 20);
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


// ========== [geom > point] clone ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x2266aa } });

        let point = new Phaser.Math.Vector2(400, 275);
        const points = [];

        let angle = 0;
        let length = 1;

        while (point.y < 600)
        {
            length += 0.05 / length;
            angle += 0.05;

            point = point.clone(); // Clone the point to avoid modifying the original

            point.x += Math.cos(angle) * length;
            point.y += Math.sin(angle) * length;

            points.push(point);
        }

        graphics.strokePoints(points);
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


// ========== [geom > point] copy from ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        const points = [];

        for (let k = 0; k < 150; k++)
        {
            points.push(new Phaser.Math.Vector2());
        }

        let i = 0;

        this.input.on('pointermove', pointer =>
        {
            // const vector2 = points[i];
            points[i].copy(pointer);

            i = (i + 1) % points.length;

            graphics.clear();

            graphics.fillPointShape(pointer, 25);

            for (let j = 0; j < points.length; j++)
            {
                points[j].x += 4 + Math.abs(j - 75) / 15;

                graphics.fillPointShape(points[j], 25);
            }
        });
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


// ========== [geom > point] create ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        const point1 = new Phaser.Math.Vector2();// point at 0/0
        const point2 = new Phaser.Math.Vector2(100);// point at 100/100
        const point3 = new Phaser.Math.Vector2(400, 300);// point at 400/300

        graphics.fillPointShape(point1, 15);
        graphics.fillPointShape(point2, 15);
        graphics.fillPointShape(point3, 15);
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


// ========== [geom > point] cross ==========
class Example extends Phaser.Scene
{
    angle = 0;
    text;
    point2;
    point;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x2266aa } });

        this.point = new Phaser.Math.Vector2(250, 0);
        this.point2 = new Phaser.Math.Vector2(250, 0);

        this.text = this.add.text(30, 30, '');

        this.input.on('pointermove', pointer =>
        {
            this.point2.copy(pointer);

            this.point2.x -= 400;
            this.point2.y -= 300;
        });
    }

    update ()
    {
        this.graphics.clear();

        this.angle += 0.005;

        // vector starting at 0/0
        this.point.setTo(Math.cos(this.angle) * 250, Math.sin(this.angle) * 250);

        // drawn from the center (as if center was 0/0)
        this.graphics.lineBetween(400, 300, 400 + this.point.x, 300 + this.point.y);

        this.graphics.lineStyle(2, 0x00aa00);
        this.graphics.lineBetween(400, 300, 400 + this.point2.x, 300 + this.point2.y);

        const cross = this.point.cross(this.point2);

        const area = this.point.length() * this.point2.length();

        const angleBetween = Math.asin(cross / area);

        this.text.setText([
            `Cross product: ${cross}`,
            `Normalized cross product: ${cross / area}`,
            `Sinus of the angle between vectors: ${Phaser.Math.RadToDeg(angleBetween)}`,
            `Green vector is on the ${cross > 0 ? 'right' : 'left'}`
        ].join('\n'));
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


// ========== [geom > point] equals ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        const points = [];

        for (let i = 0; i < 100; i++)
        {
            const x = Phaser.Math.Between(1, 40) * 20;
            const y = Phaser.Math.Between(1, 30) * 20;
            points.push(new Phaser.Math.Vector2(x, y));
        }

        const pointerPoint = new Phaser.Math.Vector2();

        this.input.on('pointermove', pointer =>
        {

            // round position to 20 pixels
            const x = Math.round(pointer.x / 20) * 20;
            const y = Math.round(pointer.y / 20) * 20;

            pointerPoint.setTo(x, y);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            let strokeRed = false;

            for (let i = 0; i < points.length; i++)
            {
                graphics.fillPointShape(points[i], 15);
                strokeRed = strokeRed || pointerPoint.equals(points[i]);
            }

            if (strokeRed)
            {
                graphics.fillStyle(0xaa0000);
            }
            else
            {
                graphics.fillStyle(0x0000aa);
            }

            graphics.fillPointShape(pointerPoint, 15);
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


// ========== [geom > point] floor ==========
class Example extends Phaser.Scene
{
    y = 100;
    graphics;
    text2;
    text1;
    point2;
    point1;

    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        this.point1 = new Phaser.Math.Vector2(300, 100);
        this.point2 = new Phaser.Math.Vector2(500, 100);

        this.text1 = this.add.text(100, 50, '');
        this.text2 = this.add.text(500, 50, '');
    }

    update ()
    {
        this.y += 0.05;

        this.point1.y = this.point2.y = this.y;

        this.point2.floor();

        this.text1.setText(`y: ${this.point1.y}`);
        this.text2.setText(`y: ${this.point2.y}`);

        this.graphics.clear();
        this.graphics.fillPointShape(this.point1, 20);
        this.graphics.fillPointShape(this.point2, 20);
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


// ========== [geom > point] get centroid ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x2266aa }, fillStyle: { color: 0x2266aa } });

        const points = [
            new Phaser.Math.Vector2(Math.random() * 300, Math.random() * 200),
            new Phaser.Math.Vector2(Math.random() * 400 + 400, Math.random() * 200),
            new Phaser.Math.Vector2(Math.random() * 400 + 400, Math.random() * 200 + 200),
            new Phaser.Math.Vector2(Math.random() * 400, Math.random() * 300 + 300),
            new Phaser.Math.Vector2(Math.random() * 400, Math.random() * 300 + 300)
        ];

        this.input.on('pointermove', pointer =>
        {
            points[0].copy(pointer);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokePoints(points, true);

            const centroid = Phaser.Math.GetCentroid(points);

            graphics.fillPointShape(centroid, 20);

            graphics.lineStyle(1, 0x2266aa);

            for (let i = 0; i < points.length; i++)
            {
                graphics.lineBetween(points[i].x, points[i].y, centroid.x, centroid.y);
            }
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


// ========== [geom > point] get magnitude sq ==========
class Example extends Phaser.Scene
{
    a = 0;
    points;
    point;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        this.point = new Phaser.Math.Vector2();

        this.points = [];

        for (let i = 0; i < 45; i++)
        {
            const x = Math.random() * 800;
            const y = Math.random() * 600;
            this.points.push(new Phaser.Math.Vector2(x, y));
        }
    }

    update ()
    {
        this.graphics.clear();

        this.a += 0.005;

        this.point.x = 400 - Math.cos(this.a) * 400;
        this.point.y = 300 - Math.sin(this.a * 4) * 300;

        for (let i = 0; i < this.points.length; i++)
        {
            const temp = this.point.clone();

            temp.x -= this.points[i].x;
            temp.y -= this.points[i].y;
            const magnitudeSquared = temp.lengthSq();

            if (magnitudeSquared < 30 * 30)
            {
                this.graphics.lineStyle(2, 0xaa0000);
            }
            else
            {
                this.graphics.lineStyle(2, 0x0000aa);
            }

            this.graphics.strokeCircle(this.points[i].x, this.points[i].y, 30);
        }

        this.graphics.fillPointShape(this.point, 5);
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


// ========== [geom > point] get magnitude ==========
class Example extends Phaser.Scene
{
    create ()
    {

        const graphics = this.add.graphics({ lineStyle: { width: 1, color: 0x2266aa }, fillStyle: { color: 0x2266aa } });

        const point = new Phaser.Math.Vector2(400, 300);

        const text = this.add.text(50, 50, '');

        this.input.on('pointermove', pointer =>
        {

            point.copy(pointer);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.fillPointShape(point, 20);

            graphics.lineBetween(0, 0, point.x, point.y);

            const magnitude = point.length();

            text.setText(`Point Magnitude: ${magnitude}`);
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


// ========== [geom > point] get rectangle from points ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x2266aa }, fillStyle: { color: 0x2266aa } });

        const points = [
            new Phaser.Math.Vector2(Math.random() * 400 + 200, Math.random() * 300 + 150),
            new Phaser.Math.Vector2(Math.random() * 400 + 200, Math.random() * 300 + 150),
            new Phaser.Math.Vector2(Math.random() * 400 + 200, Math.random() * 300 + 150)
        ];

        this.input.on('pointermove', pointer =>
        {

            points[0].copy(pointer);

            redraw();
        });

        this.input.on('pointerdown', pointer =>
        {

            points.push(new Phaser.Math.Vector2(pointer.x, pointer.y));

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            const rect = Phaser.Math.GetVec2Bounds(points);

            graphics.strokeRectShape(rect);

            for (let i = 0; i < points.length; i++)
            {
                graphics.fillPointShape(points[i], 5);
            }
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


// ========== [geom > point] interpolate ==========
class Example extends Phaser.Scene
{
    t = 0.5;
    interpolatedPoint;
    point2;
    point1;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 3, color: 0x2266aa }, fillStyle: { color: 0x2266aa } });

        this.point1 = new Phaser.Math.Vector2(400, 300);

        this.point2 = new Phaser.Math.Vector2(550, 300);

        this.interpolatedPoint = this.point1.clone().lerp(this.point2, this.t);

        this.input.on('pointermove', pointer =>
        {

            this.point2.copy(pointer);

        });
    }

    update ()
    {
        this.graphics.clear();

        this.t = (this.t + 0.01) % 1;

        this.interpolatedPoint = this.point1.clone().lerp(this.point2, this.t);

        this.graphics.fillPointShape(this.point1, 20);
        this.graphics.fillPointShape(this.point2, 20);

        this.graphics.fillStyle(0x00aa00);
        this.graphics.fillPointShape(this.interpolatedPoint, 20);

        this.graphics.lineBetween(this.point1.x, this.point1.y, this.point2.x, this.point2.y);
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


// ========== [geom > point] invert ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        const point = new Phaser.Math.Vector2(400, 100);

        this.input.on('pointermove', pointer =>
        {

            point.copy(pointer);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.fillPointShape(point, 15);

            point.invert();

            graphics.fillStyle(0x00aa00);
            graphics.fillPointShape(point, 15);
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


// ========== [geom > point] negative 2 ==========
class Example extends Phaser.Scene
{
    points;
    step = 0.5;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 1, color: 0x2266aa } });

        this.points = [];
    }

    update ()
    {
        if (this.step <= Math.PI / 50)
        {
            return;
        }
        else
        {
            this.step = Math.max(this.step * 0.998, Math.PI / 50);
        }

        this.graphics.clear();

        let i = 0;

        for (let angle = 0; angle < Math.PI * 2; angle += this.step)
        {
            const point = this.points[i] || new Phaser.Math.Vector2();

            point.setTo(Math.cos(angle) * 290, Math.sin(angle) * 290);

            this.points[i] = point;

            ++i;
            this.points[i] = point.clone().negate();

            ++i;
        }

        for (let j = 0; j < this.points.length; j++)
        {
            this.points[j].x += 400;
            this.points[j].y += 300;
        }

        this.graphics.strokePoints(this.points, false);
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


// ========== [geom > point] negative ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        const point = new Phaser.Math.Vector2(450, 350);

        this.input.on('pointermove', pointer =>
        {

            point.x = pointer.x - 400;
            point.y = pointer.y - 300;

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            // draw as if 400/300 was the center
            graphics.fillPoint(400 + point.x, 300 + point.y, 15);

            point.negate();

            graphics.fillStyle(0x00aa00);
            graphics.fillPoint(400 + point.x, 300 + point.y, 15);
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


// ========== [geom > point] project unit ==========
class Example extends Phaser.Scene
{
    angle = 0;
    projectedPoint;
    point2;
    point;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x2266aa }, fillStyle: { color: 0xaa0000 } });

        // ProjectUnit assumes normalized point
        // i.e. it has magnitude of 1
        this.point = new Phaser.Math.Vector2(1, 0);

        this.point2 = new Phaser.Math.Vector2(250, 0);

        this.projectedPoint = this.point2.projectUnit(this.point);

        this.input.on('pointermove', pointer =>
        {

            this.point2.copy(pointer);

            this.point2.x -= 400;
            this.point2.y -= 300;
        });
    }

    update ()
    {
        this.graphics.clear();

        this.angle += 0.005;

        // unit vector
        this.point.setTo(Math.cos(this.angle), Math.sin(this.angle));

        // project a point on point2 on point
        this.point2.projectUnit(this.point, this.projectedPoint);

        // set magnitude to 250, because it's unit point, we can simply multiply
        this.point.x *= 250;
        this.point.y *= 250;

        // drawn from the center (as if center was 0/0)
        this.graphics.lineBetween(400, 300, 400 + this.point.x, 300 + this.point.y);

        // draw projecting point
        this.graphics.lineStyle(2, 0x00aa00);
        this.graphics.lineBetween(400, 300, 400 + this.point2.x, 300 + this.point2.y);

        // move relative to center
        this.projectedPoint.x += 400;
        this.projectedPoint.y += 300;

        this.graphics.fillPointShape(this.projectedPoint, 15);

        this.graphics.lineStyle(1, 0xaa0000);
        this.graphics.lineBetween(this.point2.x + 400, this.point2.y + 300, this.projectedPoint.x, this.projectedPoint.y);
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


// ========== [geom > point] project ==========
class Example extends Phaser.Scene
{
    angle = 0;
    projectedPoint;
    point2;
    point;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x2266aa }, fillStyle: { color: 0xaa0000 } });

        this.point = new Phaser.Math.Vector2(250, 0);
        this.point2 = new Phaser.Math.Vector2(250, 0);

        this.projectedPoint = this.point2.clone().project(this.point);

        this.input.on('pointermove', pointer =>
        {

            this.point2.copy(pointer);

            this.point2.x -= 400;
            this.point2.y -= 300;
        });
    }

    update ()
    {
        this.graphics.clear();

        this.angle += 0.005;

        // vector starting at 0/0
        this.point.setTo(Math.cos(this.angle) * 250, Math.sin(this.angle) * 250);

        // drawn from the center (as if center was 0/0)
        this.graphics.lineBetween(400, 300, 400 + this.point.x, 300 + this.point.y);

        this.graphics.lineStyle(2, 0x00aa00);
        this.graphics.lineBetween(400, 300, 400 + this.point2.x, 300 + this.point2.y);

        this.projectedPoint = this.point2.clone().project(this.point);

        // move relative to center
        this.projectedPoint.x += 400;
        this.projectedPoint.y += 300;

        this.graphics.fillPointShape(this.projectedPoint, 15);

        this.graphics.lineStyle(1, 0xaa0000);
        this.graphics.lineBetween(this.point2.x + 400, this.point2.y + 300, this.projectedPoint.x, this.projectedPoint.y);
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


// ========== [geom > point] set to ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x2266aa } });

        const point = new Phaser.Math.Vector2(400, 300);
        graphics.fillPointShape(point, 10);

        point.setTo();
        graphics.fillPointShape(point, 15);

        point.setTo(100);
        graphics.fillPointShape(point, 20);

        point.setTo(200, 100);
        graphics.fillPointShape(point, 25);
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


// ========== [geom > polygon] area ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaa6622 } });

        const points = [
            new Phaser.Math.Vector2(220, 450),
            new Phaser.Math.Vector2(200, 200),
            new Phaser.Math.Vector2(400, 300)
        ];

        const polygon = new Phaser.Geom.Polygon(points);

        const text = this.add.text(400, 50, '');

        this.input.on('pointermove', pointer =>
        {

            points[points.length - 1].copy(pointer);

            polygon.setTo(points);

            redraw();
        });

        this.input.on('pointerdown', pointer =>
        {

            points.push(points[points.length - 1].clone());

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokePoints(polygon.points, true);

            text.setText(`Polygon Area: ${polygon.area}`);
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


// ========== [geom > polygon] basic polygon ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const polygon = new Phaser.Geom.Polygon([
            400, 100,
            200, 278,
            340, 430,
            650, 80
        ]);

        const graphics = this.add.graphics({ x: 0, y: 0 });

        graphics.lineStyle(2, 0x00aa00);

        graphics.beginPath();

        graphics.moveTo(polygon.points[0].x, polygon.points[0].y);

        for (let i = 1; i < polygon.points.length; i++)
        {
            graphics.lineTo(polygon.points[i].x, polygon.points[i].y);
        }

        graphics.closePath();
        graphics.strokePath();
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


// ========== [geom > polygon] clone ==========
class Example extends Phaser.Scene
{
    polygons;
    seedPolygon;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaa6622 } });

        this.seedPolygon = new Phaser.Geom.Polygon([
            new Phaser.Math.Vector2(100, 50),
            new Phaser.Math.Vector2(150, 100),
            new Phaser.Math.Vector2(100, 150),
            new Phaser.Math.Vector2(50, 100)
        ]);

        this.input.on('pointermove', pointer =>
        {
            this.seedPolygon.points[1].x = 100 + pointer.x / 4;
            this.seedPolygon.points[1].y = 50 + pointer.y / 3;
        });

        this.polygons = [];
    }

    update ()
    {
        this.polygons.push(Phaser.Geom.Polygon.Clone(this.seedPolygon));

        this.graphics.clear();

        for (let i = 0; i < this.polygons.length; i++)
        {
            const poly = this.polygons[i];

            if (poly.points[0].x > 800)
            {
                this.polygons.splice(i--, 1);
                continue;
            }

            for (let j = 0; j < poly.points.length; j++)
            {
                poly.points[j].x += 8 + j;
                poly.points[j].y += 6 + j;
            }

            this.graphics.strokePoints(poly.points, true);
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


// ========== [geom > polygon] complex polygon ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const polygon = new Phaser.Geom.Polygon([
            0, 143,
            0, 92,
            110, 40,
            244, 4,
            330, 0,
            458, 12,
            574, 18,
            600, 79,
            594, 153,
            332, 152,
            107, 157
        ]);

        const graphics = this.add.graphics({ x: 100, y: 200 });

        graphics.lineStyle(2, 0x00aa00);

        graphics.beginPath();

        graphics.moveTo(polygon.points[0].x, polygon.points[0].y);

        for (let i = 1; i < polygon.points.length; i++)
        {
            graphics.lineTo(polygon.points[i].x, polygon.points[i].y);
        }

        graphics.closePath();
        graphics.strokePath();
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


// ========== [geom > polygon] contains point ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const polygon = new Phaser.Geom.Polygon([
            200, 150,
            400, 300,
            600, 150,
            750, 300,
            600, 450,
            200, 450,
            50, 300
        ]);

        graphics.fillStyle(0x00aa00);
        graphics.fillPoints(polygon.points, true);

        this.input.on('pointermove', pointer =>
        {

            graphics.clear();

            if (Phaser.Geom.Polygon.ContainsPoint(polygon, pointer))
            {
                graphics.fillStyle(0xaa0000);
            }
            else
            {
                graphics.fillStyle(0x00aa00);
            }

            graphics.fillPoints(polygon.points, true);

        });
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


// ========== [geom > polygon] contains ==========
class Example extends Phaser.Scene
{
    a = 0;
    graphics;
    polygon;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaa6622 } });

        this.polygon = new Phaser.Geom.Polygon([
            200, 150,
            400, 300,
            600, 150,
            750, 300,
            600, 450,
            200, 450,
            50, 300
        ]);
    }

    update ()
    {
        this.a += 0.015;

        if (this.a > Math.PI * 4)
        {
            this.a -= Math.PI * 4;
        }

        const x = 400 - Math.cos(this.a / 2) * 400;
        const y = 300 - Math.sin(this.a * 2) * 300;

        this.graphics.clear();

        this.graphics.strokePoints(this.polygon.points, true);

        if (Phaser.Geom.Polygon.Contains(this.polygon, x, y))
        {
            this.graphics.fillStyle(0xaa0000);
        }
        else
        {
            this.graphics.fillStyle(0x0000aa);
        }

        this.graphics.fillCircle(x, y, 8);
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


// ========== [geom > polygon] get aabb ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaa6622 } });

        const points = [
            new Phaser.Math.Vector2(220, 450),
            new Phaser.Math.Vector2(200, 200),
            new Phaser.Math.Vector2(400, 300)
        ];

        const polygon = new Phaser.Geom.Polygon(points);

        const aabb = Phaser.Geom.Polygon.GetAABB(polygon);

        this.input.on('pointermove', pointer =>
        {

            points[points.length - 1].copy(pointer);

            polygon.setTo(points);

            Phaser.Geom.Polygon.GetAABB(polygon, aabb);

            redraw();
        });

        this.input.on('pointerdown', pointer =>
        {

            points.push(points[points.length - 1].clone());

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokePoints(polygon.points, true);

            graphics.lineStyle(2, 0x0000aa);
            graphics.strokeRectShape(aabb);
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


// ========== [geom > polygon] get number array ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaa6622 } });

        const points = [
            new Phaser.Math.Vector2(420, 280),
            new Phaser.Math.Vector2(450, 250),
            new Phaser.Math.Vector2(470, 300)
        ];

        const polygon = new Phaser.Geom.Polygon(points);

        this.input.on('pointermove', pointer =>
        {

            points[points.length - 1].copy(pointer);

            polygon.setTo(points);

            redraw();
        });

        this.input.on('pointerdown', pointer =>
        {

            points.push(points[points.length - 1].clone());

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokePoints(polygon.points, true);

            graphics.lineStyle(2, 0x0000aa);

            const numbers = Phaser.Geom.Polygon.GetNumberArray(polygon);

            graphics.beginPath();

            // draw as if x was y and y was x
            graphics.moveTo(numbers[1], numbers[0]);

            for (let i = 0; i < numbers.length; i += 2)
            {
                graphics.lineTo(numbers[i + 1], numbers[i]);
            }

            graphics.lineTo(numbers[1], numbers[0]);

            graphics.closePath();
            graphics.strokePath();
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


// ========== [geom > polygon] get points ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        const polygon = new Phaser.Geom.Polygon([
            400, 100,
            200, 278,
            340, 430,
            650, 80
        ]);

        const points = polygon.getPoints(32);

        for (let i = 0; i < points.length; i++)
        {
            const p = points[i];

            graphics.fillRect(p.x - 4, p.y - 4, 8, 8);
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


// ========== [geom > polygon] polygon edge rays ==========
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

        const shapes = [ border, shape1, shape2, shape3, shape4, shape5, shape6, shape7, shape8, shape9, shape10, shape11, shape12 ];

        const ray = new Phaser.Geom.Line(400, 300, 400, 300);

        const debug = this.add.graphics();

        const draw = (pointer) => {

            const intersects = Phaser.Geom.Intersects.GetRaysFromPointToPolygon(pointer.worldX, pointer.worldY, shapes);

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

        draw({ worldX: 450, worldY: 200 });

        this.input.on('pointermove', pointer => draw(pointer));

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


// ========== [geom > polygon] set to ==========
class Example extends Phaser.Scene
{
    graphics;
    angle = 0;
    radius = 100;
    points;
    polygon;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaa6622 } });

        this.polygon = new Phaser.Geom.Polygon();

        this.points = [];
    }

    update ()
    {
        if (this.angle <= Math.PI * 2)
        {
            this.angle += Math.PI / 30;
            const leafSize = 150 * Math.sin((this.angle * 2) % Math.PI);

            this.points.push(400 + Math.cos(this.angle) * (this.radius + leafSize));
            this.points.push(300 + Math.sin(this.angle) * (this.radius + leafSize));

            this.polygon.setTo(this.points);

            this.graphics.clear();

            this.graphics.strokePoints(this.polygon.points);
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


// ========== [geom > rectangle] area ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaa0000 }, fillStyle: { color: 0x0000aa } });

        const rect = new Phaser.Geom.Rectangle();

        const square = new Phaser.Geom.Rectangle();

        this.input.on('pointermove', pointer =>
        {

            graphics.clear();

            rect.width = pointer.x;
            rect.height = pointer.y;

            const area = Phaser.Geom.Rectangle.Area(rect);

            square.width = square.height = Math.sqrt(area);

            graphics.fillRectShape(square);

            graphics.strokeRectShape(rect);

        });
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


// ========== [geom > rectangle] ceil all ==========
class Example extends Phaser.Scene
{
    size = 50;
    y = 0;
    graphics;
    rect2;
    rect1;

    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x0000aa } });

        this.rect1 = new Phaser.Geom.Rectangle(100, 0, 50, 50);
        this.rect2 = new Phaser.Geom.Rectangle(450, 0, 50, 50);
    }

    update ()
    {
        this.y += 0.05;
        this.size += 0.05;

        this.rect1.y = this.rect2.y = this.y;
        this.rect1.setSize(this.size);
        this.rect2.setSize(this.size);

        Phaser.Geom.Rectangle.CeilAll(this.rect2);

        this.graphics.clear();
        this.graphics.fillRectShape(this.rect1);
        this.graphics.fillRectShape(this.rect2);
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


// ========== [geom > rectangle] ceil ==========
class Example extends Phaser.Scene
{
    y = 0;
    graphics;
    rect2;
    rect1;

    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x0000aa } });

        this.rect1 = new Phaser.Geom.Rectangle(100, 0, 250, 100);
        this.rect2 = new Phaser.Geom.Rectangle(450, 0, 250, 100);
    }

    update ()
    {
        this.y += 0.05;

        this.rect1.y = this.rect2.y = this.y;

        Phaser.Geom.Rectangle.Ceil(this.rect2);

        this.graphics.clear();
        this.graphics.fillRectShape(this.rect1);
        this.graphics.fillRectShape(this.rect2);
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


// ========== [geom > rectangle] center on ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x0000aa } });

        const rect = new Phaser.Geom.Rectangle(400, 300, 1, 1);

        let angle = 0;
        let radius = 1;

        for (let i = 0; i < 73; i++)
        {
            rect.setSize(rect.width + 1);

            const spiralX = 400 + Math.cos(angle) * radius;
            const spiralY = 300 + Math.sin(angle) * radius;

            Phaser.Geom.Rectangle.CenterOn(rect, spiralX, spiralY);

            graphics.fillRectShape(rect);

            radius += 4;
            angle += rect.width / radius;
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


// ========== [geom > rectangle] clone ==========
class Example extends Phaser.Scene
{
    rectangles = [];
    seedRect;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { color: 0x0000aa }, fillStyle: { color: 0x0000aa } });

        this.seedRect = new Phaser.Geom.Rectangle(400, 300, 30, 30);

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Rectangle.CenterOn(this.seedRect, pointer.x, pointer.y);

        });
    }

    update ()
    {
        const clone = Phaser.Geom.Rectangle.Clone(this.seedRect);

        this.rectangles.push(clone);

        this.graphics.clear();

        for (let i = 0; i < this.rectangles.length; i++)
        {
            const rect = this.rectangles[i];

            Phaser.Geom.Rectangle.Inflate(rect, rect.width * 0.05, rect.height * 0.05);

            if (rect.width > 1600)
            {
                this.rectangles.splice(i--, 1);
            }
            else
            {
                this.graphics.strokeRectShape(rect);
            }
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


// ========== [geom > rectangle] contains point ==========
class Example extends Phaser.Scene
{
    a = 0;
    graphics;
    point;
    rect;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa }, fillStyle: { color: 0xaa0000 }});

        this.rect = new Phaser.Geom.Rectangle(250, 200, 300, 200);
        this.point = new Phaser.Geom.Circle(0, 0, 10);
    }

    update ()
    {
        this.a += 0.015;

        if (this.a > Math.PI * 2)
        {
            this.a -= Math.PI * 2;
        }

        this.point.x = 400 - Math.cos(this.a) * 400;
        this.point.y = 300 - Math.sin(this.a * 2) * 300;

        this.graphics.clear();
        this.graphics.strokeRectShape(this.rect);

        if (Phaser.Geom.Rectangle.ContainsPoint(this.rect, this.point))
        {
            this.graphics.fillStyle(0xaa0000);
        }
        else
        {
            this.graphics.fillStyle(0x0000aa);
        }

        this.graphics.fillCircleShape(this.point);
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


// ========== [geom > rectangle] contains rect ==========
class Example extends Phaser.Scene
{
    a = 0;
    graphics;
    rectangles;
    rect;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa }, fillStyle: { color: 0xaa0000 }});

        this.rect = new Phaser.Geom.Rectangle(0, 0, 30, 30);

        this.rectangles = [];

        for (let x = 0; x < 10; x++)
        {
            for (let y = 0; y < 10; y++)
            {
                this.rectangles.push(new Phaser.Geom.Rectangle(x * 80, y * 60, 80, 60));
            }
        }
    }

    update ()
    {
        this.a += 0.005;

        if (this.a > Math.PI * 2)
        {
            this.a -= Math.PI * 2;
        }

        this.rect.x = 370 - Math.cos(this.a) * 370;
        this.rect.y = 270 - Math.sin(this.a * 2) * 270;

        this.graphics.clear();
        this.graphics.fillRectShape(this.rect);

        // stroke blue all rectangles NOT containing rect
        this.graphics.lineStyle(1, 0x0000aa);

        for (let i = 0; i < this.rectangles.length; i++)
        {
            if (!Phaser.Geom.Rectangle.ContainsRect(this.rectangles[i], this.rect))
            {
                this.graphics.strokeRectShape(this.rectangles[i]);
            }
        }

        // stroke red all rectangles that DO contain rect
        this.graphics.lineStyle(2, 0xaa0000);

        for (let i = 0; i < this.rectangles.length; i++)
        {
            if (Phaser.Geom.Rectangle.ContainsRect(this.rectangles[i], this.rect))
            {
                this.graphics.strokeRectShape(this.rectangles[i]);
            }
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


// ========== [geom > rectangle] contains ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0xaa0000 } });

        const rect = new Phaser.Geom.Rectangle(250, 200, 300, 200);

        graphics.fillRectShape(rect);

        this.input.on('pointermove', pointer =>
        {

            graphics.clear();

            if (rect.contains(pointer.x, pointer.y))
            {
                graphics.fillStyle(0x0000aa);
            }
            else
            {
                graphics.fillStyle(0xaa0000);
            }

            graphics.fillRectShape(rect);

        });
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


// ========== [geom > rectangle] copy from ==========
class Example extends Phaser.Scene
{
    rectangles;
    pointerRect;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { color: 0x0000aa }, fillStyle: { color: 0x0000aa, alpha: 0.5 } });

        this.pointerRect = new Phaser.Geom.Rectangle(0, 0, 80, 60);

        this.rectangles = [];

        for (let x = 0; x < 10; x++)
        {
            this.rectangles[x] = [];

            for (let y = 0; y < 10; y++)
            {
                this.rectangles[x][y] = new Phaser.Geom.Rectangle(x * 80, y * 60, 80, 60);
            }
        }

        this.input.on('pointermove', pointer =>
        {
            const x = Math.floor(pointer.x / 80);
            const y = Math.floor(pointer.y / 60);

            this.pointerRect.setPosition(x * 80, y * 60);

            Phaser.Geom.Rectangle.CopyFrom(this.pointerRect, this.rectangles[x][y]);
        });
    }

    update ()
    {
        this.graphics.clear();

        this.graphics.fillRectShape(this.pointerRect);

        for (let x = 0; x < 10; x++)
        {
            for (let y = 0; y < 10; y++)
            {
                const rect = this.rectangles[x][y];

                if (rect.width > 10)
                {
                    rect.width *= 0.95;
                    rect.height *= 0.95;
                }

                this.graphics.strokeRectShape(rect);
            }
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


// ========== [geom > rectangle] create ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const rect = new Phaser.Geom.Rectangle(250, 200, 300, 200);

        const graphics = this.add.graphics({ fillStyle: { color: 0x0000ff } });

        graphics.fillRectShape(rect);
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


// ========== [geom > rectangle] decompose ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x0000aa }, lineStyle: { color: 0x0000aa } });

        const points = [];
        const rect = new Phaser.Geom.Rectangle(0, 0, 200, 150);

        this.input.on('pointerdown', () =>
        {
            Phaser.Geom.Rectangle.Decompose(rect, points);
            redraw();
        });

        this.input.on('pointermove', pointer =>
        {
            Phaser.Geom.Rectangle.CenterOn(rect, pointer.x, pointer.y);
            redraw();
        });

        function redraw ()
        {
            graphics.clear();

            graphics.strokeRectShape(rect);

            for (let i = 0; i < points.length; i++)
            {
                graphics.fillCircle(points[i].x, points[i].y, 5);
            }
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


// ========== [geom > rectangle] deflate ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        const rect = new Phaser.Geom.Rectangle(100, 100, 400, 400);

        //  The green rectangle is the original one
        graphics.strokeRectShape(rect);

        Phaser.Geom.Rectangle.Inflate(rect, -128, -128);

        //  Draw the now deflated rectangle in yellow
        graphics.lineStyle(2, 0xffff00);

        graphics.strokeRectShape(rect);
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


// ========== [geom > rectangle] equals ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const rectangles = [];

        for (let x = 0; x < 16; x++)
        {
            for (let y = 0; y < 12; y++)
            {
                const size = Phaser.Math.Between(1, 5) * 10;

                rectangles.push(new Phaser.Geom.Rectangle(x * 50, y * 50, size, size));
            }
        }

        const pointerRect = new Phaser.Geom.Rectangle(0, 0, 50, 50);

        this.input.on('pointermove', pointer =>
        {

            // round position to 25 pixels
            const x = Math.round(pointer.x / 25) * 25;
            const y = Math.round(pointer.y / 25) * 25;

            pointerRect.setPosition(x, y);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();
            graphics.lineStyle(2, 0x0000aa);

            let strokeRed = false;

            for (let i = 0; i < rectangles.length; i++)
            {
                graphics.strokeRectShape(rectangles[i]);
                strokeRed = strokeRed || Phaser.Geom.Rectangle.Equals(pointerRect, rectangles[i]);
            }

            if (strokeRed)
            {
                graphics.lineStyle(5, 0xaa0000);
            }
            else
            {
                graphics.lineStyle(5, 0x0000aa);
            }

            graphics.strokeRectShape(pointerRect);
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


// ========== [geom > rectangle] fit inside ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x0000aa }, lineStyle: { color: 0xaa0000 } });

        const rectangles = [];

        for (let x = 0; x < 4; x++)
        {
            rectangles[x] = [];
            for (let y = 0; y < 3; y++)
            {
                const width = Phaser.Math.Between(100, 200);
                const height = Phaser.Math.Between(100, 200);

                rectangles[x][y] = new Phaser.Geom.Rectangle(x * 200, y * 200, width, height);
            }
        }

        const rect = new Phaser.Geom.Rectangle(0, 0, 150, 100);

        this.input.on('pointermove', pointer =>
        {

            const x = Math.floor(pointer.x / 200);
            const y = Math.floor(pointer.y / 200);

            Phaser.Geom.Rectangle.FitInside(rect, rectangles[x][y]);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            for (let x = 0; x < 4; x++)
            {
                for (let y = 0; y < 3; y++)
                {
                    graphics.strokeRectShape(rectangles[x][y]);
                }
            }

            graphics.fillRectShape(rect);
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


// ========== [geom > rectangle] fit outside ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x0000aa }, lineStyle: { color: 0xaa0000 } });

        const rectangles = [];

        for (let x = 0; x < 4; x++)
        {
            rectangles[x] = [];
            for (let y = 0; y < 3; y++)
            {
                const width = Phaser.Math.Between(50, 100);
                const height = Phaser.Math.Between(50, 100);

                rectangles[x][y] = new Phaser.Geom.Rectangle(0, 0, width, height);
                Phaser.Geom.Rectangle.CenterOn(rectangles[x][y], x * 200, y * 200);
            }
        }

        const rect = new Phaser.Geom.Rectangle(0, 0, 150, 100);

        this.input.on('pointermove', pointer =>
        {

            const x = Math.floor(pointer.x / 200);
            const y = Math.floor(pointer.y / 200);

            Phaser.Geom.Rectangle.FitOutside(rect, rectangles[x][y]);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.fillRectShape(rect);

            for (let x = 0; x < 4; x++)
            {
                for (let y = 0; y < 3; y++)
                {
                    graphics.strokeRectShape(rectangles[x][y]);
                }
            }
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


// ========== [geom > rectangle] floor all ==========
class Example extends Phaser.Scene
{
    size = 50;
    y = 0;
    graphics;
    rect2;
    rect1;

    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x0000aa } });

        this.rect1 = new Phaser.Geom.Rectangle(100, 0, 50, 50);
        this.rect2 = new Phaser.Geom.Rectangle(450, 0, 50, 50);
    }

    update ()
    {
        this.y += 0.05;
        this.size += 0.05;

        this.rect1.y = this.rect2.y = this.y;
        this.rect1.setSize(this.size);
        this.rect2.setSize(this.size);

        Phaser.Geom.Rectangle.FloorAll(this.rect2);

        this.graphics.clear();
        this.graphics.fillRectShape(this.rect1);
        this.graphics.fillRectShape(this.rect2);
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


// ========== [geom > rectangle] floor ==========
class Example extends Phaser.Scene
{
    y = 0;
    graphics;
    rect2;
    rect1;

    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x0000aa } });

        this.rect1 = new Phaser.Geom.Rectangle(100, 0, 250, 100);
        this.rect2 = new Phaser.Geom.Rectangle(450, 0, 250, 100);
    }

    update ()
    {
        this.y += 0.05;

        this.rect1.y = this.rect2.y = this.y;

        Phaser.Geom.Rectangle.Floor(this.rect2);

        this.graphics.clear();
        this.graphics.fillRectShape(this.rect1);
        this.graphics.fillRectShape(this.rect2);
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


// ========== [geom > rectangle] from points ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa }, fillStyle: { color: 0x00aa00} });

        // we can use either 2 dimensional array, or objects with x/y properties (or mix)
        const points = [
            [ 350, 250 ],
            { x: 450, y: 350 }
        ];

        let rect;

        this.input.on('pointerdown', pointer =>
        {

            points.push(pointer.position.clone());

            redraw();

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            for (let i = 0; i < points.length; i++)
            {
                const p = points[i];

                if (Array.isArray(p))
                {
                    graphics.fillCircle(p[0], p[1], 4);
                }
                else
                {
                    graphics.fillCircle(p.x, p.y, 4);
                }
            }

            rect = Phaser.Geom.Rectangle.FromPoints(points, rect);

            graphics.strokeRectShape(rect);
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


// ========== [geom > rectangle] get aspect ratio ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa } });

        const rect = new Phaser.Geom.Rectangle(350, 250, 100, 100);

        const text = this.add.text(100, 100, '');

        this.input.on('pointermove', pointer =>
        {

            rect.width = Phaser.Math.FloorTo((pointer.x - 400) * 2, 1, 25);
            rect.height = Phaser.Math.FloorTo((pointer.y - 300) * 2, 1, 25);

            Phaser.Geom.Rectangle.CenterOn(rect, 400, 300);

            text.setText(`Aspect Ratio: ${Phaser.Geom.Rectangle.GetAspectRatio(rect)}`);

            redraw();

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokeRectShape(rect);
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


// ========== [geom > rectangle] get center ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x00aa00 }, lineStyle: { color: 0x0000aa } });

        const rectangles = [];
        const points = [];

        for (let x = 0; x < 10; x++)
        {
            for (let y = 0; y < 10; y++)
            {
                const width = Phaser.Math.Between(20, 80);
                const height = Phaser.Math.Between(15, 60);

                const rect = new Phaser.Geom.Rectangle(x * 80, y * 60, width, height);

                rectangles.push(rect);

                points.push(Phaser.Geom.Rectangle.GetCenter(rect));
            }
        }

        redraw();

        this.input.on('pointerdown', pointer =>
        {

            recalculate();

            redraw();

        });

        function recalculate ()
        {
            for (let i = 0; i < rectangles.length; i++)
            {
                const width = Phaser.Math.Between(20, 80);
                const height = Phaser.Math.Between(15, 60);

                rectangles[i].setSize(width, height);

                Phaser.Geom.Rectangle.GetCenter(rectangles[i], points[i]);
            }
        }

        function redraw ()
        {
            graphics.clear();

            graphics.lineStyle(2, 0x0000aa);

            for (let i = 0; i < rectangles.length; i++)
            {
                const rect = rectangles[i];

                graphics.strokeRectShape(rect);

                Phaser.Geom.Rectangle.GetCenter(rect, points[i]);

                graphics.fillPointShape(points[i], 5);
            }

            graphics.lineStyle(1, 0x00aa00);

            graphics.strokePoints(points);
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


// ========== [geom > rectangle] get line ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const rect = new Phaser.Geom.Rectangle(0, 0, 800, 600);

        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa } });

        let count = 0;
        const lines = [];

        while (rect.height > 5)
        {
            switch (count++ % 4)
            {
                case 0:
                    lines.push(rect.getLineA());
                    break;
                case 1:
                    lines.push(rect.getLineB());
                    break;
                case 2:
                    lines.push(rect.getLineC());
                    break;
                case 3:
                    lines.push(rect.getLineD());
                    break;
            }

            rect.width *= 0.95;
            rect.height *= 0.95;

            rect.centerX = 400;
            rect.centerY = 300;
        }

        for (let i = 0; i < lines.length - 1; i++)
        {
            const firstLine = lines[i];

            const secondLine = lines[i + 1];

            graphics.lineBetween(firstLine.x1, firstLine.y1, secondLine.x1, secondLine.y1);
            graphics.lineBetween(firstLine.x2, firstLine.y2, secondLine.x2, secondLine.y2);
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


// ========== [geom > rectangle] get point ==========
class Example extends Phaser.Scene
{
    a = 0;
    point;
    rect;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        this.rect = new Phaser.Geom.Rectangle(100, 100, 300, 180);
        this.point = new Phaser.Geom.Rectangle(0, 0, 16, 16);
    }

    update ()
    {
        this.a += 0.005;

        if (this.a > 1)
        {
            this.a = 0;
        }

        this.rect.getPoint(this.a, this.point);

        this.graphics.clear();
        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeRectShape(this.rect);

        this.graphics.fillStyle(0xff00ff);
        this.graphics.fillRect(this.point.x - 8, this.point.y - 8, this.point.width, this.point.height);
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


// ========== [geom > rectangle] get points ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 1, color: 0x00ff00 }, fillStyle: { color: 0xffff00 }});

        const rect = new Phaser.Geom.Rectangle(100, 100, 500, 400);

        graphics.strokeRectShape(rect);

        //  Get 64 points around the rectangle
        // var points = rect.getPoints(64);

        //  Every point will be 50px apart (note the 'false' given for the quantity argument)
        //  If the stepRate doesn't divide equally into the rectangle dimensions then you'll get offset values at the end
        const points = rect.getPoints(false, 50);

        for (let i = 0; i < points.length; i++)
        {
            const p = points[i];

            graphics.fillRect(p.x - 4, p.y - 4, 8, 8);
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


// ========== [geom > rectangle] get random point outside ==========
class Example extends Phaser.Scene
{
    graphics;
    rectInner;
    rectOuter;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 1, color: 0x00ff00 }, fillStyle: { color: 0xff00ff }});

        this.rectOuter = new Phaser.Geom.Rectangle(50, 100, 600, 450);
        this.rectInner = new Phaser.Geom.Rectangle(250, 200, 300, 200);

        this.plotRandomPoints();

        this.time.addEvent({ delay: 1000, callback: () => this.plotRandomPoints, loop: true });
    }

    plotRandomPoints ()
    {
        this.graphics.clear();
        this.graphics.strokeRectShape(this.rectOuter);
        this.graphics.strokeRectShape(this.rectInner);

        for (let i = 0; i < 400; i++)
        {
            const p = Phaser.Geom.Rectangle.RandomOutside(this.rectOuter, this.rectInner);

            this.graphics.fillRect(p.x, p.y, 2, 2);
        }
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


// ========== [geom > rectangle] get random point ==========
class Example extends Phaser.Scene
{
    index = 0;
    points;
    graphics;
    rect;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000ff }, fillStyle: { color: 0xff0000 }});

        this.rect = new Phaser.Geom.Rectangle(250, 200, 300, 200);

        this.points = [];

        for (let i = 0; i < 25; i++)
        {
            // if we omit a parameter, new Point instance will be created and returned
            this.points.push(this.rect.getRandomPoint());
        }
    }

    update ()
    {
        this.index = ++this.index % 25;

        // we can also supply an instance of Point that will be modified
        this.rect.getRandomPoint(this.points[this.index]);

        this.graphics.clear();
        this.graphics.strokeRectShape(this.rect);

        for (let i = 0; i < 25; i++)
        {
            const p = this.points[i];
            this.graphics.fillCircle(p.x, p.y, 4);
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


// ========== [geom > rectangle] get size ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa }, fillStyle: { color: 0x00aa00 } });

        const rect = new Phaser.Geom.Rectangle(0, 0, 100, 100);

        this.input.on('pointermove', pointer =>
        {

            rect.width = Phaser.Math.FloorTo(pointer.x, 1, 20);
            rect.height = Phaser.Math.FloorTo(pointer.y, 1, 20);

            redraw();

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokeRectShape(rect);

            graphics.fillPointShape(Phaser.Geom.Rectangle.GetSize(rect), 10);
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


// ========== [geom > rectangle] inflate ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        const rect = new Phaser.Geom.Rectangle(200, 200, 128, 128);

        //  The green rectangle is the original one
        graphics.strokeRectShape(rect);

        Phaser.Geom.Rectangle.Inflate(rect, 128, 128);

        //  Draw the now inflated rectangle in yellow
        graphics.lineStyle(2, 0xffff00);

        graphics.strokeRectShape(rect);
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


// ========== [geom > rectangle] intersection ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const rectA = new Phaser.Geom.Rectangle(0, 0, 300, 100);
        const rectB = new Phaser.Geom.Rectangle(150, 300, 500, 150);
        const rectC = new Phaser.Geom.Rectangle();

        graphics.lineStyle(1, 0xff0000);
        graphics.strokeRectShape(rectA);

        graphics.lineStyle(1, 0x00ff00);
        graphics.strokeRectShape(rectB);

        this.input.on('pointermove', pointer =>
        {

            graphics.clear();

            Phaser.Geom.Rectangle.CenterOn(rectA, pointer.x, pointer.y);

            Phaser.Geom.Rectangle.Intersection(rectA, rectB, rectC);

            graphics.lineStyle(1, 0xff0000);
            graphics.strokeRectShape(rectA);
        
            graphics.lineStyle(1, 0x00ff00);
            graphics.strokeRectShape(rectB);

            if (!rectC.isEmpty())
            {
                graphics.lineStyle(1, 0xffff00);
                graphics.strokeRectShape(rectC);
            }
        
        });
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


// ========== [geom > rectangle] is empty ==========
class Example extends Phaser.Scene
{
    direction = 1;
    rect;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { color: 0x0000ff }, fillStyle: { color: 0x0000ff }});

        this.rect = new Phaser.Geom.Rectangle(400, 300, 0, 0);
    }

    update ()
    {
        this.graphics.clear();

        this.rect.width += 2.4 * this.direction;
        this.rect.height += 1.8 * this.direction;

        if (this.rect.width * this.direction >= 200)
        {
            this.direction *= -1;
        }

        if (!this.rect.isEmpty())
        {
            this.graphics.fillRectShape(this.rect);
        }
        else
        {
            this.graphics.strokeRectShape(this.rect);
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


// ========== [geom > rectangle] marching ants ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('chunk', 'assets/sprites/chunk.png');
    }

    create ()
    {
        const rect = new Phaser.Geom.Rectangle(100, 100, 300, 180);

        //  Each point is 10px apart
        // var points = Phaser.Geom.Rectangle.MarchingAnts(rect, 10);

        //  In this version we get the points based on passing in a quantity of 64 points only
        const points = Phaser.Geom.Rectangle.MarchingAnts(rect, false, 64);

        for (let i = 0; i < points.length; i++)
        {
            this.add.image(points[i].x, points[i].y, 'chunk');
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


// ========== [geom > rectangle] merge points ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa }, fillStyle: { color: 0x00aa00} });

        const points = [];

        const rect = new Phaser.Geom.Rectangle(350, 250, 100, 100);

        this.input.on('pointerdown', pointer =>
        {

            points.push(pointer.position.clone());

            redraw();

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            for (let i = 0; i < points.length; i++)
            {
                const p = points[i];

                graphics.fillCircle(p.x, p.y, 4);
            }

            Phaser.Geom.Rectangle.MergePoints(rect, points);

            graphics.strokeRectShape(rect);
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


// ========== [geom > rectangle] merge rect ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa }, fillStyle: { color: 0x00aa00} });

        const baseRect = new Phaser.Geom.Rectangle(350, 250, 100, 100);
        const pointerRect = new Phaser.Geom.Rectangle(0, 0, 25, 25);

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Rectangle.CenterOn(pointerRect, pointer.x, pointer.y);

            redraw();

        });

        this.input.on('pointerdown', pointer =>
        {

            Phaser.Geom.Rectangle.MergeRect(baseRect, pointerRect);

            redraw();

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.fillRectShape(baseRect);

            graphics.strokeRectShape(pointerRect);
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


// ========== [geom > rectangle] merge xy ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa } });

        const rect = new Phaser.Geom.Rectangle(350, 250, 100, 100);

        this.input.on('pointerdown', pointer =>
        {

            Phaser.Geom.Rectangle.MergeXY(rect, pointer.x, pointer.y);

            redraw();

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokeRectShape(rect);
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


// ========== [geom > rectangle] offset point ==========
class Example extends Phaser.Scene
{
    rect;
    point;
    step = 0.5;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ fillStyle: { color: 0x0000aa } });

        this.rect = new Phaser.Geom.Rectangle(395, 295, 10, 10);

        this.point = new Phaser.Math.Vector2(7, 7);
    }

    update ()
    {
        if (this.rect.y < 600)
        {
            this.graphics.fillRectShape(this.rect);

            Phaser.Geom.Rectangle.OffsetPoint(this.rect, this.point);

            Phaser.Math.Rotate(this.point, this.step);

            this.step *= 0.995;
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


// ========== [geom > rectangle] offset ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa } });

        const rect = new Phaser.Geom.Rectangle(0, 290, 20, 20);

        for (let angle = 0; rect.x < 800; angle += Math.PI / 18)
        {

            graphics.strokeRectShape(rect);

            Phaser.Geom.Rectangle.Offset(rect, 20, Math.cos(angle) * 40);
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


// ========== [geom > rectangle] overlaps ==========
class Example extends Phaser.Scene
{
    a = 0;
    graphics;
    rectangles;
    rect;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa }, fillStyle: { color: 0xaa0000 }});

        this.rect = new Phaser.Geom.Rectangle(0, 0, 30, 30);

        this.rectangles = [];

        for (let x = 0; x < 10; x++)
        {
            for (let y = 0; y < 10; y++)
            {
                this.rectangles.push(new Phaser.Geom.Rectangle(x * 80, y * 60, 80, 60));
            }
        }
    }

    update ()
    {
        this.a += 0.005;

        if (this.a > Math.PI * 2)
        {
            this.a -= Math.PI * 2;
        }

        this.rect.x = 370 - Math.cos(this.a) * 370;
        this.rect.y = 270 - Math.sin(this.a * 2) * 270;

        this.graphics.clear();
        this.graphics.fillRectShape(this.rect);

        // stroke blue all rectangles NOT overlapping rect
        this.graphics.lineStyle(1, 0x0000aa);

        for (let i = 0; i < this.rectangles.length; i++)
        {
            if (!Phaser.Geom.Rectangle.Overlaps(this.rectangles[i], this.rect))
            {
                this.graphics.strokeRectShape(this.rectangles[i]);
            }
        }

        // stroke red all rectangles that DO overlap rect
        this.graphics.lineStyle(2, 0xaa0000);

        for (let i = 0; i < this.rectangles.length; i++)
        {
            if (Phaser.Geom.Rectangle.Overlaps(this.rectangles[i], this.rect))
            {
                this.graphics.strokeRectShape(this.rectangles[i]);
            }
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


// ========== [geom > rectangle] perimeter point ==========
class Example extends Phaser.Scene
{
    a = 0;
    point;
    rect;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        this.rect = new Phaser.Geom.Rectangle(32, 32, 256, 256);
        this.point = new Phaser.Geom.Rectangle(0, 0, 8, 8);
    }

    update ()
    {
        this.a++;

        Phaser.Geom.Rectangle.PerimeterPoint(this.rect, this.a, this.point);

        this.graphics.clear();

        this.graphics.strokeRectShape(this.rect);

        this.graphics.fillRect(this.point.x - 4, this.point.y - 4, this.point.width, this.point.height);

        //  Draw a line from the center of the rect to the point on the perimeter

        this.graphics.lineStyle(2, 0xffffff);
        this.graphics.beginPath();
        this.graphics.moveTo(this.rect.centerX, this.rect.centerY);
        this.graphics.lineTo(this.point.x, this.point.y);
        this.graphics.closePath();
        this.graphics.strokePath();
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


// ========== [geom > rectangle] perimeter ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa } });

        const rect = new Phaser.Geom.Rectangle(350, 250, 100, 100);

        const text = this.add.text(100, 100, '');

        this.input.on('pointermove', pointer =>
        {

            rect.width = Phaser.Math.FloorTo((pointer.x - 400) * 2, 1, 25);
            rect.height = Phaser.Math.FloorTo((pointer.y - 300) * 2, 1, 25);

            Phaser.Geom.Rectangle.CenterOn(rect, 400, 300);

            text.setText(`Perimeter : ${Phaser.Geom.Rectangle.Perimeter(rect)}`);

            redraw();

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokeRectShape(rect);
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


// ========== [geom > rectangle] properties ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const rect = new Phaser.Geom.Rectangle(250, 200, 250, 200);

        const graphics = this.add.graphics({ fillStyle: { color: 0x0000aa } });
        graphics.fillRectShape(rect);

        graphics.lineStyle(2, 0xaa0000);

        graphics.lineBetween(rect.x, rect.y - 10, rect.x + rect.width, rect.y - 10);

        graphics.lineBetween(rect.x - 10, rect.y, rect.x - 10, rect.y + rect.height);

        graphics.lineBetween(rect.left, rect.top, rect.right, rect.bottom);

        graphics.lineBetween(rect.centerX - 10, rect.centerY, rect.centerX + 10, rect.centerY);
        graphics.lineBetween(rect.centerX, rect.centerY - 10, rect.centerX, rect.centerY + 10);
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


// ========== [geom > rectangle] scale ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const rect = new Phaser.Geom.Rectangle(0, 0, 8, 6);

        const graphics = this.add.graphics({ lineStyle: { color: 0x0000aa } });

        redraw(1.2, 1.2);

        this.input.on('pointermove', pointer =>
        {
            redraw(1.05 + pointer.x / 800, 1.05 + pointer.y / 600);
        });

        function redraw (scaleX, scaleY)
        {
            graphics.clear();

            rect.setTo(0, 0, 8, 6);

            while (rect.width < 800 || rect.height < 600)
            {
                Phaser.Geom.Rectangle.CenterOn(rect, 400, 300);

                graphics.strokeRectShape(rect);

                Phaser.Geom.Rectangle.Scale(rect, scaleX, scaleY);
            }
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


// ========== [geom > rectangle] set empty ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0x0000ff }, lineStyle: { color: 0x0000aa } });

        const rectangles = [];

        for (let x = 0; x < 10; x++)
        {
            rectangles[x] = [];
            for (let y = 0; y < 10; y++)
            {
                rectangles[x][y] = new Phaser.Geom.Rectangle(x * 80, y * 60, 80, 60);
            }
        }

        this.input.on('pointerdown', pointer =>
        {
            const x = Math.floor(pointer.x / 80);
            const y = Math.floor(pointer.y / 60);

            rectangles[x][y].setEmpty();

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            for (let x = 0; x < 10; x++)
            {
                for (let y = 0; y < 10; y++)
                {
                    graphics.fillRectShape(rectangles[x][y]);
                    graphics.strokeRectShape(rectangles[x][y]);
                }
            }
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


// ========== [geom > rectangle] set position ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const rect = new Phaser.Geom.Rectangle(0, 0, 160, 120);

        rect.setPosition(240, 180);

        const graphics = this.add.graphics({ lineStyle: { color: 0xff0000 } });
        graphics.strokeRectShape(rect);

        // move right by width
        rect.x += rect.width;

        graphics.lineStyle(1, 0x00ff00);
        graphics.strokeRectShape(rect);

        // move down by height
        rect.y += rect.height;

        graphics.lineStyle(1, 0x0000ff);
        graphics.strokeRectShape(rect);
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


// ========== [geom > rectangle] set size ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const rect = new Phaser.Geom.Rectangle();

        const graphics = this.add.graphics({ lineStyle: { color: 0x0000ff } });

        for (let i = 0; i < 34; i++)
        {
            rect.setSize(i * 24, i * 18);

            graphics.strokeRectShape(rect);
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


// ========== [geom > rectangle] set to ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const rect = new Phaser.Geom.Rectangle(0, 0, 8, 6);

        const graphics = this.add.graphics({ lineStyle: { color: 0x0000ff } });

        graphics.strokeRectShape(rect);

        for (let i = 0; i < 11; i++)
        {
            rect.setTo(rect.centerX, rect.centerY, rect.width * 1.4, rect.height * 1.4);

            graphics.strokeRectShape(rect);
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


// ========== [geom > rectangle] sprite to perimeter ==========
class Example extends Phaser.Scene
{
    sprite;
    point;
    rect;
    graphics;

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('mushroom', 'assets/sprites/mushroom2.png');
    }

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        this.sprite = this.add.sprite(500, 100, 'mushroom');

        this.rect = new Phaser.Geom.Rectangle(350, 300, 200, 128);
        this.point = new Phaser.Geom.Rectangle(0, 0, 8, 8);

        this.input.on('pointermove', (pointer) =>
        {

            this.sprite.setPosition(pointer.worldX, pointer.worldY);

        });
    }

    update ()
    {
        const angle = Phaser.Math.Angle.Between(this.sprite.x, this.sprite.y, this.rect.centerX, this.rect.centerY);

        Phaser.Geom.Rectangle.PerimeterPoint(this.rect, Phaser.Math.RadToDeg(angle) + 180, this.point);

        this.graphics.clear();

        this.graphics.strokeRectShape(this.rect);

        this.graphics.fillRect(this.point.x - 4, this.point.y - 4, this.point.width, this.point.height);

        //  Draw a line from the center of the rect to the point on the perimeter

        this.graphics.lineStyle(2, 0xffffff);
        this.graphics.beginPath();
        this.graphics.moveTo(this.rect.centerX, this.rect.centerY);
        this.graphics.lineTo(this.point.x, this.point.y);
        this.graphics.closePath();
        this.graphics.strokePath();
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


// ========== [geom > rectangle] union ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x0000aa, alpha: 0.6 }, fillStyle: { color: 0x00aa00, alpha: 0.7 } });

        const baseRect = new Phaser.Geom.Rectangle(350, 250, 100, 100);
        const pointerRect = new Phaser.Geom.Rectangle(0, 0, 25, 25);

        const rectangles = [];

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Rectangle.CenterOn(pointerRect, pointer.x, pointer.y);

            redraw();

        });

        this.input.on('pointerdown', pointer =>
        {

            rectangles.push(Phaser.Geom.Rectangle.Union(baseRect, pointerRect));

            redraw();

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.fillRectShape(baseRect);

            graphics.fillRectShape(pointerRect);

            for (let i = 0; i < rectangles.length; i++)
            {
                graphics.strokeRectShape(rectangles[i]);
            }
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


// ========== [geom > triangle] area ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0xaaaa00 } });

        const triangle = new Phaser.Geom.Triangle(0, 0, 0, 600, 400, 300);

        const text = this.add.text(400, 50, '');

        this.input.on('pointermove', pointer =>
        {

            triangle.x3 = pointer.x;
            triangle.y3 = pointer.y;

            redraw();

        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.fillTriangleShape(triangle);

            const area = Phaser.Geom.Triangle.Area(triangle);

            text.setText(`Triangle Area: ${area}`);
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


// ========== [geom > triangle] bottom ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const triangle = new Phaser.Geom.Triangle.BuildEquilateral(400, 400, 200);

        graphics.lineStyle(2, 0x00aa00);

        graphics.strokeTriangleShape(triangle);

        for (let i = 0; i < 6; i++)
        {
            triangle.bottom -= 64;

            graphics.strokeTriangleShape(triangle);
        }

        graphics.lineStyle(2, 0x00ff00);

        graphics.strokeTriangleShape(triangle);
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


// ========== [geom > triangle] build equilateral ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 } });

        const triangle = new Phaser.Geom.Triangle.BuildEquilateral(400, 200, 200);

        graphics.strokeTriangleShape(triangle);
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


// ========== [geom > triangle] build from polygon ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 1, color: 0x00ff00, alpha: 1 }, x: 64, y: 64 });

        const poly = [ 0,0, 400,0, 400,400, 0,400 ]; // rectangle

        const triangles = new Phaser.Geom.Triangle.BuildFromPolygon(poly);

        for (let i = 0; i < triangles.length; i++)
        {
            graphics.strokeTriangleShape(triangles[i]);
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


// ========== [geom > triangle] build right ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 } });

        const triangle = new Phaser.Geom.Triangle.BuildRight(200, 400, 300, 200);

        graphics.strokeTriangleShape(triangle);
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


// ========== [geom > triangle] center on ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0xaaaa00 } });

        const triangle = Phaser.Geom.Triangle.BuildEquilateral(400, 300, 150);

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Triangle.Rotate(triangle, 0.05);

            Phaser.Geom.Triangle.CenterOn(triangle, pointer.x, pointer.y);

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.fillTriangleShape(triangle);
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


// ========== [geom > triangle] centroid ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xffff00 } });

        //  Create a random triangle

        const x1 = Phaser.Math.Between(100, 700);
        const y1 = Phaser.Math.Between(50, 550);

        const x2 = Phaser.Math.Between(100, 700);
        const y2 = Phaser.Math.Between(50, 550);

        const x3 = Phaser.Math.Between(100, 700);
        const y3 = Phaser.Math.Between(50, 550);

        const triangle = new Phaser.Geom.Triangle(x1, y1, x2, y2, x3, y3);

        graphics.strokeTriangleShape(triangle);

        //  Get the centroid of the triangle

        const centroid = Phaser.Geom.Triangle.Centroid(triangle);

        //  Draw lines from each point of the triangle to the centroid

        graphics.lineStyle(1, 0x00ff00);

        graphics.lineBetween(x1, y1, centroid.x, centroid.y);
        graphics.lineBetween(x2, y2, centroid.x, centroid.y);
        graphics.lineBetween(x3, y3, centroid.x, centroid.y);

        //  Draw the centroid

        graphics.fillPointShape(centroid, 4);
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


// ========== [geom > triangle] circumcenter ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff00ff } });

        //  Create a little random triangle

        const x1 = Phaser.Math.Between(300, 350);
        const y1 = Phaser.Math.Between(300, 350);

        const x2 = Phaser.Math.Between(400, 450);
        const y2 = Phaser.Math.Between(200, 300);

        const x3 = Phaser.Math.Between(500, 550);
        const y3 = Phaser.Math.Between(300, 350);

        const triangle = new Phaser.Geom.Triangle(x1, y1, x2, y2, x3, y3);

        graphics.fillTriangleShape(triangle);

        //  Get the circumcircle of the triangle

        const circumcircle = Phaser.Geom.Triangle.CircumCircle(triangle);

        //  Draw the circumcircle

        graphics.strokeCircleShape(circumcircle);

        //  Get the circumcenter of the triangle

        const circumcenter = Phaser.Geom.Triangle.CircumCenter(triangle);

        //  Draw the circumcenter

        graphics.fillStyle(0xffff00);
        graphics.fillPointShape(circumcenter, 4);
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


// ========== [geom > triangle] circumcircle ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff00ff } });

        //  Create a little random triangle

        const x1 = Phaser.Math.Between(300, 350);
        const y1 = Phaser.Math.Between(300, 350);

        const x2 = Phaser.Math.Between(400, 450);
        const y2 = Phaser.Math.Between(200, 300);

        const x3 = Phaser.Math.Between(500, 550);
        const y3 = Phaser.Math.Between(300, 350);

        const triangle = new Phaser.Geom.Triangle(x1, y1, x2, y2, x3, y3);

        graphics.fillTriangleShape(triangle);

        //  Get the circumcircle of the triangle

        const circumcircle = Phaser.Geom.Triangle.CircumCircle(triangle);

        //  Draw the circumcircle

        graphics.strokeCircleShape(circumcircle);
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


// ========== [geom > triangle] clone ==========
class Example extends Phaser.Scene
{
    triangles;
    triangle;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 4, color: 0xaaaa00, alpha: 0.6 } });

        this.triangle = new Phaser.Geom.Triangle.BuildEquilateral(200, 50, 200);

        this.triangles = [];
    }

    update ()
    {
        Phaser.Geom.Triangle.Rotate(this.triangle, 0.04);

        this.triangles.push(Phaser.Geom.Triangle.Clone(this.triangle));

        this.graphics.clear();

        this.graphics.strokeTriangleShape(this.triangle);

        for (let i = 0; i < this.triangles.length; i++)
        {
            Phaser.Geom.Triangle.Offset(this.triangles[i], 3, 1.5);

            if (this.triangles[i].left > 800)
            {
                this.triangles.splice(i--, 1);
            }
            else
            {
                this.graphics.strokeTriangleShape(this.triangles[i]);
            }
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


// ========== [geom > triangle] contains array ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ fillStyle: { color: 0xaaaa00 } });

        const triangle1 = new Phaser.Geom.Triangle.BuildEquilateral(400, 25, 300);
        const triangle2 = new Phaser.Geom.Triangle.BuildEquilateral(250, 285, 300);
        const triangle3 = new Phaser.Geom.Triangle.BuildEquilateral(550, 285, 300);

        const circle = new Phaser.Geom.Circle(400, 300, 20);

        const points = [];

        while (circle.diameter < 800)
        {
            circle.getPoints(null, 15, points);

            circle.radius += 15;
        }

        const filteredPoints = [];

        Phaser.Geom.Triangle.ContainsArray(triangle1, points, false, filteredPoints);
        Phaser.Geom.Triangle.ContainsArray(triangle2, points, false, filteredPoints);
        Phaser.Geom.Triangle.ContainsArray(triangle3, points, false, filteredPoints);

        for (let i = 0; i < filteredPoints.length; i++)
        {
            graphics.fillCircle(filteredPoints[i].x, filteredPoints[i].y, 7.5);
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


// ========== [geom > triangle] contains point ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const triangle = new Phaser.Geom.Triangle(400, 100, 100, 500, 700, 500);

        graphics.fillStyle(0x00ff00);
        graphics.fillTriangleShape(triangle);

        this.input.on('pointermove', pointer =>
        {

            graphics.clear();

            if (Phaser.Geom.Triangle.ContainsPoint(triangle, pointer))
            {
                graphics.fillStyle(0xff0000);
            }
            else
            {
                graphics.fillStyle(0x00ff00);
            }

            graphics.fillTriangleShape(triangle);

        });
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


// ========== [geom > triangle] contains ==========
class Example extends Phaser.Scene
{
    a = 0;
    graphics;
    triangle;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaaaa00 } });

        this.triangle = new Phaser.Geom.Triangle.BuildEquilateral(400, 25, 450);
    }

    update ()
    {
        this.a += 0.015;

        if (this.a > Math.PI * 4)
        {
            this.a -= Math.PI * 4;
        }

        const x = 400 - Math.cos(this.a / 2) * 400;
        const y = 300 - Math.sin(this.a * 2) * 300;

        Phaser.Geom.Triangle.Rotate(this.triangle, 0.02);

        this.graphics.clear();

        this.graphics.strokeTriangleShape(this.triangle);

        if (Phaser.Geom.Triangle.Contains(this.triangle, x, y))
        {
            this.graphics.fillStyle(0xaa0000);
        }
        else
        {
            this.graphics.fillStyle(0x0000aa);
        }

        this.graphics.fillCircle(x, y, 8);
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


// ========== [geom > triangle] copy from ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 3, color: 0xaaaa00 } });

        const pointerTriangle = new Phaser.Geom.Triangle.BuildEquilateral(100, 100, 150);

        const triangles = [];

        for (let k = 0; k < 45; k++)
        {
            triangles.push(new Phaser.Geom.Triangle());
        }

        let i = 0;

        this.input.on('pointermove', pointer =>
        {

            Phaser.Geom.Triangle.CenterOn(pointerTriangle, pointer.x, pointer.y);

            Phaser.Geom.Triangle.CopyFrom(pointerTriangle, triangles[i]);

            i = (i + 1) % triangles.length;

            graphics.clear();

            graphics.strokeTriangleShape(pointerTriangle);

            for (let j = 0; j < triangles.length; j++)
            {
                Phaser.Geom.Triangle.Rotate(triangles[j], 0.15);

                graphics.strokeTriangleShape(triangles[j]);
            }
        });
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


// ========== [geom > triangle] create triangle ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 } });

        const triangle = new Phaser.Geom.Triangle(400, 100, 100, 500, 700, 500);

        // graphics.strokeTriangleShape(triangle);

        graphics.fillTriangleShape(triangle);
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


// ========== [geom > triangle] decompose ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaaaa00 } });

        const triangle = new Phaser.Geom.Triangle.BuildEquilateral(400, 25, 300);

        const points = Phaser.Geom.Triangle.Decompose(triangle);

        let angle = 0;

        while (angle < Math.PI * 2)
        {
            Phaser.Geom.Triangle.Offset(triangle, Math.cos(angle) * 15, Math.sin(angle) * 15);

            Phaser.Geom.Triangle.Rotate(triangle, Math.PI / 20);

            Phaser.Geom.Triangle.Decompose(triangle, points);

            angle += Math.PI / 20;
        }

        graphics.strokePoints(points);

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


// ========== [geom > triangle] equals ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const triangles = [];

        for (let x = 0; x < 8; x++)
        {
            for (let y = 0; y < 6; y++)
            {
                const x1 = Phaser.Math.Between(4, 5) * 10 + x * 100;
                const y3 = Phaser.Math.Between(8, 9) * 10 + y * 100;

                const triangle = new Phaser.Geom.Triangle(
                    x1, 10 + y * 100,
                    10 + x * 100, 90 + y * 100,
                    90 + x * 100, y3);

                triangles.push(triangle);
            }
        }

        const pointerTriangle = new Phaser.Geom.Triangle(50, 10, 10, 90, 90, 90);

        this.input.on('pointermove', pointer =>
        {

            const x = Math.floor(pointer.x / 100);
            const y = Math.floor(pointer.y / 100);

            pointerTriangle.x1 = 50 + x * 100;
            pointerTriangle.y1 = 10 + y * 100;
            pointerTriangle.x2 = 10 + x * 100;
            pointerTriangle.y2 = 90 + y * 100;
            pointerTriangle.x3 = 90 + x * 100;
            pointerTriangle.y3 = 90 + y * 100;

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();
            graphics.lineStyle(2, 0xaaaa00);

            let strokeRed = false;

            for (let i = 0; i < triangles.length; i++)
            {
                graphics.strokeTriangleShape(triangles[i]);
                strokeRed = strokeRed || Phaser.Geom.Triangle.Equals(pointerTriangle, triangles[i]);
            }

            if (strokeRed)
            {
                graphics.lineStyle(5, 0xaa0000);
            }
            else
            {
                graphics.lineStyle(5, 0x0000aa);
            }

            graphics.strokeTriangleShape(pointerTriangle);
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


// ========== [geom > triangle] get line ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const triangle = new Phaser.Geom.Triangle(400, 250, 300, 350, 500, 350);

        const graphics = this.add.graphics();

        graphics.lineStyle(3, 0xaa0000);
        graphics.strokeLineShape(triangle.getLineA());

        graphics.lineStyle(3, 0x00aa00);
        graphics.strokeLineShape(triangle.getLineB());

        graphics.lineStyle(3, 0x0000aa);
        graphics.strokeLineShape(triangle.getLineC());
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


// ========== [geom > triangle] get point ==========
class Example extends Phaser.Scene
{
    a = 0;
    point;
    triangle;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xff0000 }});

        // triangle = new Phaser.Geom.Triangle.BuildEquilateral(400, 200, 300);

        // triangle = new Phaser.Geom.Triangle.BuildRight(200, 400, 300, 200);

        //  Random
        const x1 = Phaser.Math.Between(50, 400);
        const y1 = Phaser.Math.Between(50, 300);

        const x2 = Phaser.Math.Between(450, 750);
        const y2 = Phaser.Math.Between(50, 300);

        const x3 = Phaser.Math.Between(50, 750);
        const y3 = Phaser.Math.Between(350, 550);

        this.triangle = new Phaser.Geom.Triangle(x1, y1, x2, y2, x3, y3);

        this.point = new Phaser.Geom.Rectangle(0, 0, 16, 16);
    }

    update ()
    {
        this.a += 0.005;

        if (this.a > 1)
        {
            this.a = 0;
        }

        this.triangle.getPoint(this.a, this.point);

        this.graphics.clear();
        this.graphics.lineStyle(2, 0x00ff00);
        this.graphics.strokeTriangleShape(this.triangle);

        this.graphics.fillStyle(0xff00ff);
        this.graphics.fillRect(this.point.x - 8, this.point.y - 8, this.point.width, this.point.height);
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


// ========== [geom > triangle] get points ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 1, color: 0x00ff00 }, fillStyle: { color: 0xffff00 }});

        // triangle = new Phaser.Geom.Triangle.BuildEquilateral(400, 200, 300);

        // triangle = new Phaser.Geom.Triangle.BuildRight(200, 400, 300, 200);

        //  Random
        const x1 = Phaser.Math.Between(50, 400);
        const y1 = Phaser.Math.Between(50, 300);

        const x2 = Phaser.Math.Between(450, 750);
        const y2 = Phaser.Math.Between(50, 300);

        const x3 = Phaser.Math.Between(50, 750);
        const y3 = Phaser.Math.Between(350, 550);

        const triangle = new Phaser.Geom.Triangle(x1, y1, x2, y2, x3, y3);

        graphics.strokeTriangleShape(triangle);

        //  Get 64 points around the triangle
        const points = triangle.getPoints(32);

        //  Every point will be 50px apart (note the 'false' given for the quantity argument)
        //  If the stepRate doesn't divide equally into the triangle dimensions then you'll get offset values at the end
        // var points = triangle.getPoints(false, 50);

        for (let i = 0; i < points.length; i++)
        {
            const p = points[i];

            graphics.fillRect(p.x - 4, p.y - 4, 8, 8);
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


// ========== [geom > triangle] get random point ==========
class Example extends Phaser.Scene
{
    index = 0;
    points;
    graphics;
    triangle;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaaaa00 }, fillStyle: { color: 0xff0000 }});

        this.triangle = new Phaser.Geom.Triangle(400, 100, 100, 500, 700, 500);

        this.points = [];

        for (let i = 0; i < 25; i++)
        {
            // if we omit a parameter, new Point instance will be created and returned
            this.points.push(this.triangle.getRandomPoint());
        }
    }

    update ()
    {
        this.index = ++this.index % 25;

        // we can also supply an instance of Point that will be modified
        this.triangle.getRandomPoint(this.points[this.index]);

        this.graphics.clear();
        this.graphics.strokeTriangleShape(this.triangle);

        for (let i = 0; i < 25; i++)
        {
            const p = this.points[i];
            this.graphics.fillCircle(p.x, p.y, 4);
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


// ========== [geom > triangle] in center ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xffff00 } });

        //  Create a random triangle

        const x1 = Phaser.Math.Between(100, 700);
        const y1 = Phaser.Math.Between(50, 550);

        const x2 = Phaser.Math.Between(100, 700);
        const y2 = Phaser.Math.Between(50, 550);

        const x3 = Phaser.Math.Between(100, 700);
        const y3 = Phaser.Math.Between(50, 550);

        const triangle = new Phaser.Geom.Triangle(x1, y1, x2, y2, x3, y3);

        graphics.strokeTriangleShape(triangle);

        //  Get the inCenter of the triangle

        const incenter = Phaser.Geom.Triangle.InCenter(triangle);

        //  Draw lines from each point of the triangle to the center

        graphics.lineStyle(1, 0x00ff00);

        graphics.lineBetween(x1, y1, incenter.x, incenter.y);
        graphics.lineBetween(x2, y2, incenter.x, incenter.y);
        graphics.lineBetween(x3, y3, incenter.x, incenter.y);

        //  Draw the center

        graphics.fillPointShape(incenter, 4);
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


// ========== [geom > triangle] left ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const triangle = new Phaser.Geom.Triangle.BuildEquilateral(200, 200, 200);

        graphics.lineStyle(2, 0x00aa00);

        graphics.strokeTriangleShape(triangle);

        for (let i = 0; i < 6; i++)
        {
            triangle.left += 64;

            graphics.strokeTriangleShape(triangle);
        }

        graphics.lineStyle(2, 0x00ff00);

        graphics.strokeTriangleShape(triangle);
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


// ========== [geom > triangle] offset ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaaaa00 } });

        const triangle = Phaser.Geom.Triangle.BuildEquilateral(100, 225, 150);

        for (let angle = 0; triangle.left < 800; angle += Math.PI / 18)
        {

            graphics.strokeTriangleShape(triangle);

            Phaser.Geom.Triangle.Offset(triangle, 20, Math.cos(angle) * 40);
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


// ========== [geom > triangle] perimeter ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaaaa00 } });

        const triangle = new Phaser.Geom.Triangle(100, 100, 150, 500, 400, 300);

        const text = this.add.text(50, 50, '');

        this.input.on('pointermove', pointer =>
        {

            triangle.x3 = pointer.x;
            triangle.y3 = pointer.y;

            redraw();
        });

        redraw();

        function redraw ()
        {
            graphics.clear();

            graphics.strokeTriangleShape(triangle);

            text.setText(`Perimeter : ${Phaser.Geom.Triangle.Perimeter(triangle)}`);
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


// ========== [geom > triangle] random ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics({ lineStyle: { width: 2, color: 0x00ff00 }, fillStyle: { color: 0xffff00 } });

        const triangle = new Phaser.Geom.Triangle.BuildRight(200, 400, 300, 200);

        graphics.strokeTriangleShape(triangle);

        //  Draw random points within it
        for (let i = 0; i < 200; i++)
        {
            const p = Phaser.Geom.Triangle.Random(triangle);

            graphics.fillPointShape(p, 2);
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


// ========== [geom > triangle] right ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const triangle = new Phaser.Geom.Triangle.BuildEquilateral(200, 200, 200);

        graphics.lineStyle(2, 0x00aa00);

        graphics.strokeTriangleShape(triangle);

        for (let i = 0; i < 6; i++)
        {
            triangle.right += 64;

            graphics.strokeTriangleShape(triangle);
        }

        graphics.lineStyle(2, 0x00ff00);

        graphics.strokeTriangleShape(triangle);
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


// ========== [geom > triangle] rotate around point ==========
class Example extends Phaser.Scene
{
    points;
    triangles;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaaaa00 }, fillStyle: { color: 0x0000aa } });

        this.triangles = [
            Phaser.Geom.Triangle.BuildRight(175, 450, 50, 250),
            Phaser.Geom.Triangle.BuildRight(375, 450, 50, 250),
            Phaser.Geom.Triangle.BuildRight(575, 450, 50, 250),
            Phaser.Geom.Triangle.BuildEquilateral(400, 70, 50),
            Phaser.Geom.Triangle.BuildEquilateral(400, 70, 50),
            Phaser.Geom.Triangle.BuildEquilateral(400, 70, 50)
        ];

        this.points = [
            Phaser.Geom.Triangle.Centroid(this.triangles[0]),
            Phaser.Geom.Triangle.CircumCenter(this.triangles[1]),
            Phaser.Geom.Triangle.InCenter(this.triangles[2])
        ];

        Phaser.Geom.Triangle.Decompose(this.triangles[3], this.points);

    }

    update ()
    {

        this.graphics.clear();

        for (let i = 0; i < this.triangles.length; i++)
        {
            Phaser.Geom.Triangle.RotateAroundPoint(this.triangles[i], this.points[i], 0.02);

            this.graphics.strokeTriangleShape(this.triangles[i]);

            this.graphics.fillPointShape(this.points[i], 10);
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


// ========== [geom > triangle] rotate around xy ==========
class Example extends Phaser.Scene
{
    t = 0;
    rotateY = 250;
    rotateX = 350;
    triangle;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaaaa00 }, fillStyle: { color: 0x0000aa } });

        this.triangle = new Phaser.Geom.Triangle.BuildRight(200, 360, 200, 200);
    }

    update ()
    {
        this.graphics.clear();

        this.t += 0.01;

        Phaser.Geom.Triangle.RotateAroundXY(this.triangle, this.rotateX, this.rotateY, Math.sin(this.t) * 0.05);

        this.graphics.strokeTriangleShape(this.triangle);

        this.graphics.fillPoint(this.rotateX, this.rotateY, 4);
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


// ========== [geom > triangle] rotate from center ==========
class Example extends Phaser.Scene
{
    t = 0;
    triangle;
    graphics;

    create ()
    {
        this.graphics = this.add.graphics({ lineStyle: { width: 2, color: 0xaaaa00 } });

        this.triangle = new Phaser.Geom.Triangle.BuildRight(300, 360, 300, 300);
    }

    update ()
    {
        this.graphics.clear();

        this.t += 0.01;

        Phaser.Geom.Triangle.Rotate(this.triangle, Math.sin(this.t) * 0.04);

        this.graphics.strokeTriangleShape(this.triangle);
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


// ========== [geom > triangle] set to ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const triangle = new Phaser.Geom.Triangle(400, 250, 300, 350, 500, 350);

        const graphics = this.add.graphics({ lineStyle: { color: 0xaaaa00 } });

        graphics.strokeTriangleShape(triangle);

        for (let i = 0; i < 25; i++)
        {
            triangle.setTo(
                triangle.x1 * 0.97, triangle.y1 * 0.95,
                triangle.x2 * 1.05, triangle.y2 * 1.04,
                triangle.x3 * 1.02, triangle.y3 * 1.01
            );

            graphics.strokeTriangleShape(triangle);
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


// ========== [geom > triangle] top ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        const triangle = new Phaser.Geom.Triangle.BuildEquilateral(400, 30, 200);

        graphics.lineStyle(2, 0x00aa00);

        graphics.strokeTriangleShape(triangle);

        for (let i = 0; i < 6; i++)
        {
            triangle.top += 64;

            graphics.strokeTriangleShape(triangle);
        }

        graphics.lineStyle(2, 0x00ff00);

        graphics.strokeTriangleShape(triangle);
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


