// ========== [display > color] brighten ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        const color1 = new Phaser.Display.Color(150, 0, 0);
        const color2 = new Phaser.Display.Color(150, 0, 0);

        const rect1 = this.add.rectangle(200, 300, 200, 400, color1.color);
        const rect2 = this.add.rectangle(420, 300, 200, 400, color2.color);

        this.input.on('pointerup', function () {

            //  brighten the color by 10%
            color2.brighten(10);

            rect2.setFillStyle(color2.color);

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


// ========== [display > color] darken ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        const color1 = new Phaser.Display.Color(255, 0, 0);
        const color2 = new Phaser.Display.Color(255, 0, 0);

        const rect1 = this.add.rectangle(200, 300, 200, 400, color1.color);
        const rect2 = this.add.rectangle(420, 300, 200, 400, color2.color);

        this.input.on('pointerup', function () {

            //  darken the color by 10%
            color2.darken(10);

            rect2.setFillStyle(color2.color);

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


// ========== [display > color] hex to color ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {

        const color1 = Phaser.Display.Color.HexStringToColor('#ff00ff');
        console.log(color1);

        const color2 = Phaser.Display.Color.HexStringToColor('#0155dd');
        console.log(color2);

        const color3 = Phaser.Display.Color.HexStringToColor('#03f');
        console.log(color3);

        const color4 = Phaser.Display.Color.HexStringToColor('#FFAAEE');
        console.log(color4);
    }

}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > color] integer to color ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create() {

        //  All should equal Color 255, 238, 221 (alpha 255)
        const color1 = Phaser.Display.Color.ValueToColor(0xffeedd);
        console.log(color1);

        const color2 = Phaser.Display.Color.ValueToColor('#ffeedd');
        console.log(color2);

        const color3 = Phaser.Display.Color.ValueToColor('#fed');
        console.log(color3);

        const color4 = Phaser.Display.Color.ValueToColor('rgb(255, 238, 221)');
        console.log(color4);

    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > color] interpolate color rgb vs hsv ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        // Two colors, quite separate in hue.
        const red = new Phaser.Display.Color(255, 96, 96);
        const blue = new Phaser.Display.Color(32, 96, 192);

        const steps = 32;

        for (let i = 0; i < steps; i++)
        {
            // RGB interpolation loses saturation in the middle.
            const interRGB = Phaser.Display.Color.Interpolate.ColorWithColor(red, blue, steps, i);

            // HSV interpolation maintains saturation and value.
            const interHSV = Phaser.Display.Color.Interpolate.ColorWithColor(red, blue, steps, i, true);

            // Positive hue interpolation forces hue to avoid the shorter rotation through purple.
            const interHSVIncrease = Phaser.Display.Color.Interpolate.ColorWithColor(red, blue, steps, i, true, 1);

            const x = (i + 1) * (this.scale.width) / (steps + 2);

            this.add.rectangle(x, 180, 32, 32, interRGB.color);
            this.add.rectangle(x, 360, 32, 32, interHSV.color);
            this.add.rectangle(x, 540, 32, 32, interHSVIncrease.color);

            const style = { fontFamily: 'sans-serif', fontSize: 24, fontColor: 0xffffff };
            this.add.text(64, 220, "RGB interpolation", style);
            this.add.text(64, 400, "HSV nearest interpolation", style);
            this.add.text(64, 580, "HSV positive interpolation", style);
        }
    }

}

const config = {
    width: 1280,
    height: 720,
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > color] lighten ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }
    create ()
    {
        const color1 = new Phaser.Display.Color(100, 0, 0);
        const color2 = new Phaser.Display.Color(100, 0, 0);

        const rect1 = this.add.rectangle(200, 300, 200, 400, color1.color);
        const rect2 = this.add.rectangle(420, 300, 200, 400, color2.color);

        this.input.on('pointerup', function () {

            //  lighten the color by 10%
            color2.lighten(10);

            rect2.setFillStyle(color2.color);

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


// ========== [display > color] random color ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        const color = new Phaser.Display.Color();
        for (let i = 0; i < 100; i++)
        {
            color.random(50);
            this.add.rectangle(400, i * 6, 800, 6, color.color);
        }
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


// ========== [display > color] random gray ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        const color = new Phaser.Display.Color();

        for (let i = 0; i < 100; i++)
        {
            color.randomGray(50);
            this.add.rectangle(400, i * 6, 800, 6, color.color);
        }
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


// ========== [display > color] rgb to color ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create() {
        const color1 = Phaser.Display.Color.RGBStringToColor('rgb(255, 155, 55)');
        console.log(color1);

        const color2 = Phaser.Display.Color.RGBStringToColor('rgba(255, 155, 55, 0.5)');
        console.log(color2);

        const color3 = Phaser.Display.Color.RGBStringToColor('rgba(345, 50, 100, 2.5)');
        console.log(color3);

        const color4 = Phaser.Display.Color.RGBStringToColor('rgb(50, -50, 50)');
        console.log(color4);

        const color5 = Phaser.Display.Color.RGBStringToColor('RGB(255, 0, 255)');
        console.log(color5);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > color] brighten ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        const color1 = new Phaser.Display.Color(150, 0, 0);
        const color2 = new Phaser.Display.Color(150, 0, 0);

        const rect1 = this.add.rectangle(200, 300, 200, 400, color1.color);
        const rect2 = this.add.rectangle(420, 300, 200, 400, color2.color);

        this.input.on('pointerup', function () {

            //  brighten the color by 10%
            color2.brighten(10);

            rect2.setFillStyle(color2.color);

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


// ========== [display > color] darken ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        const color1 = new Phaser.Display.Color(255, 0, 0);
        const color2 = new Phaser.Display.Color(255, 0, 0);

        const rect1 = this.add.rectangle(200, 300, 200, 400, color1.color);
        const rect2 = this.add.rectangle(420, 300, 200, 400, color2.color);

        this.input.on('pointerup', function () {

            //  darken the color by 10%
            color2.darken(10);

            rect2.setFillStyle(color2.color);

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


// ========== [display > color] hex to color ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {

        const color1 = Phaser.Display.Color.HexStringToColor('#ff00ff');
        console.log(color1);

        const color2 = Phaser.Display.Color.HexStringToColor('#0155dd');
        console.log(color2);

        const color3 = Phaser.Display.Color.HexStringToColor('#03f');
        console.log(color3);

        const color4 = Phaser.Display.Color.HexStringToColor('#FFAAEE');
        console.log(color4);
    }

}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > color] integer to color ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create() {

        //  All should equal Color 255, 238, 221 (alpha 255)
        const color1 = Phaser.Display.Color.ValueToColor(0xffeedd);
        console.log(color1);

        const color2 = Phaser.Display.Color.ValueToColor('#ffeedd');
        console.log(color2);

        const color3 = Phaser.Display.Color.ValueToColor('#fed');
        console.log(color3);

        const color4 = Phaser.Display.Color.ValueToColor('rgb(255, 238, 221)');
        console.log(color4);

    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > color] interpolate color rgb vs hsv ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        // Two colors, quite separate in hue.
        const red = new Phaser.Display.Color(255, 96, 96);
        const blue = new Phaser.Display.Color(32, 96, 192);

        const steps = 32;

        for (let i = 0; i < steps; i++)
        {
            // RGB interpolation loses saturation in the middle.
            const interRGB = Phaser.Display.Color.Interpolate.ColorWithColor(red, blue, steps, i);

            // HSV interpolation maintains saturation and value.
            const interHSV = Phaser.Display.Color.Interpolate.ColorWithColor(red, blue, steps, i, true);

            // Positive hue interpolation forces hue to avoid the shorter rotation through purple.
            const interHSVIncrease = Phaser.Display.Color.Interpolate.ColorWithColor(red, blue, steps, i, true, 1);

            const x = (i + 1) * (this.scale.width) / (steps + 2);

            this.add.rectangle(x, 180, 32, 32, interRGB.color);
            this.add.rectangle(x, 360, 32, 32, interHSV.color);
            this.add.rectangle(x, 540, 32, 32, interHSVIncrease.color);

            const style = { fontFamily: 'sans-serif', fontSize: 24, fontColor: 0xffffff };
            this.add.text(64, 220, "RGB interpolation", style);
            this.add.text(64, 400, "HSV nearest interpolation", style);
            this.add.text(64, 580, "HSV positive interpolation", style);
        }
    }

}

const config = {
    width: 1280,
    height: 720,
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [display > color] lighten ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }
    create ()
    {
        const color1 = new Phaser.Display.Color(100, 0, 0);
        const color2 = new Phaser.Display.Color(100, 0, 0);

        const rect1 = this.add.rectangle(200, 300, 200, 400, color1.color);
        const rect2 = this.add.rectangle(420, 300, 200, 400, color2.color);

        this.input.on('pointerup', function () {

            //  lighten the color by 10%
            color2.lighten(10);

            rect2.setFillStyle(color2.color);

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


// ========== [display > color] random color ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        const color = new Phaser.Display.Color();
        for (let i = 0; i < 100; i++)
        {
            color.random(50);
            this.add.rectangle(400, i * 6, 800, 6, color.color);
        }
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


// ========== [display > color] random gray ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        const color = new Phaser.Display.Color();

        for (let i = 0; i < 100; i++)
        {
            color.randomGray(50);
            this.add.rectangle(400, i * 6, 800, 6, color.color);
        }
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


// ========== [display > color] rgb to color ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create() {
        const color1 = Phaser.Display.Color.RGBStringToColor('rgb(255, 155, 55)');
        console.log(color1);

        const color2 = Phaser.Display.Color.RGBStringToColor('rgba(255, 155, 55, 0.5)');
        console.log(color2);

        const color3 = Phaser.Display.Color.RGBStringToColor('rgba(345, 50, 100, 2.5)');
        console.log(color3);

        const color4 = Phaser.Display.Color.RGBStringToColor('rgb(50, -50, 50)');
        console.log(color4);

        const color5 = Phaser.Display.Color.RGBStringToColor('RGB(255, 0, 255)');
        console.log(color5);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


