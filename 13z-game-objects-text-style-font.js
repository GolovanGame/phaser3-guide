// ========== [game objects > text] align text ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        graphics.lineStyle(1, 0xffffff, 1);
        graphics.lineBetween(200, 0, 200, 600);

        //  Align only works with multi-lined text.

        this.add.text(200, 100, 'Case shrugged.\nThe girl to his right giggled and nudged him.', { color: '#00ff00', align: 'left' });
        this.add.text(200, 200, 'Case shrugged.\nThe girl to his right giggled and nudged him.', { color: '#00ff00', align: 'right' });
        this.add.text(200, 300, 'Case shrugged.\nThe girl to his right giggled and nudged him.', { color: '#00ff00', align: 'center' });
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


// ========== [game objects > text] basic text ==========
class Example extends Phaser.Scene
{
    create ()
    {
        //  Default text with no style settings
        this.add.text(100, 100, 'Phaser');

        //  Pass in a basic style object with the constructor
        this.add.text(100, 200, 'Phaser', { fontFamily: 'Arial', fontSize: 64, color: '#00ff00' });

        //  Or chain calls like this:
        this.add.text(100, 400, 'Phaser').setFontFamily('Arial').setFontSize(64).setColor('#ffff00');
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


// ========== [game objects > text] change text ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const title = this.add.text(100, 200, 'Static Text Object', { fontFamily: 'Arial', fontSize: 64, color: '#00ff00' });

        this.input.once('pointerdown', () =>
        {

            //  You can set the text proprety directly like this:
            title.text = 'Hello world';

            //  Or use the setText method if you need method chaining:
            title.setText('Hello world');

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


// ========== [game objects > text] create from config ==========
class Example extends Phaser.Scene
{
    text;

    create ()
    {
        //  Implicit values
        const config1 = {
            x: 100,
            y: 100,
            text: 'Text\nGame Object\nCreated from config',
            style: {
                fontSize: '64px',
                fontFamily: 'Arial',
                color: '#ffffff',
                align: 'center',
                backgroundColor: '#ff00ff',
                shadow: {
                    color: '#000000',
                    fill: true,
                    offsetX: 2,
                    offsetY: 2,
                    blur: 8
                }
            }
        };

        this.make.text(config1);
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


// ========== [game objects > text] custom webfont ==========
class Example extends Phaser.Scene
{
    init ()
    {
        //  Inject our CSS
        const element = document.createElement('style');

        document.head.appendChild(element);

        const sheet = element.sheet;

        let styles = '@font-face { font-family: "troika"; src: url("assets/fonts/ttf/troika.otf") format("opentype"); }\n';

        sheet.insertRule(styles, 0);

        styles = '@font-face { font-family: "Caroni"; src: url("assets/fonts/ttf/caroni.otf") format("opentype"); }';

        sheet.insertRule(styles, 0);
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.script('webfont', 'https://ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js');
    }

    create ()
    {
        const add = this.add;
        const input = this.input;

        WebFont.load({
            custom: {
                families: [ 'troika', 'Caroni' ]
            },
            active: function ()
            {
                add.text(32, 32, 'The face of the\nmoon was in\nshadow.', { fontFamily: 'troika', fontSize: 80, color: '#ff0000' }).setShadow(2, 2, '#333333', 2, false, true);

                add.text(150, 350, 'Waves flung themselves\nat the blue evening.', { fontFamily: 'Caroni', fontSize: 64, color: '#5656ee' });
            }
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    backgroundColor: '#efefef',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > text] emojis ==========
class Example extends Phaser.Scene
{
    create ()
    {
        //  How this renders depends entirely on the browser, each does it a little differently
        //  Note that the fill color value is ignored for most emoji (as you'd expect)
        this.add.text(0, 60, '😜🍩🏄🕹💖🧟', { fontFamily: 'Arial', fontSize: 96, fill: '#ff0000' });
        this.add.text(0, 260, '🥪🤬🧠💩🤖👩‍💻', { fontFamily: 'Arial', fontSize: 96, fill: '#ff0000' });

        //  Here is how to embed an emoji using a unicode sequence instead:
        //  For more details see http://crocodillon.com/blog/parsing-emoji-unicode-in-javascript
        this.add.text(0, 460, '\ud83d\ude03', { fontFamily: 'Arial', fontSize: 96, fill: '#ff0000' });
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


// ========== [game objects > text] google webfont ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/gradient28.png');
        this.load.script('webfont', 'https://ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const add = this.add;
        const input = this.input;

        WebFont.load({
            google: {
                families: [ 'Freckle Face', 'Finger Paint', 'Nosifer' ]
            },
            active: function ()
            {
                add.text(16, 0, 'The face of the\nmoon was in\nshadow.', { fontFamily: 'Freckle Face', fontSize: 80, color: '#ffffff' }).setShadow(2, 2, '#333333', 2, false, true);
                add.text(250, 450, 'Waves flung themselves\nat the blue evening.', { fontFamily: 'Finger Paint', fontSize: 40, color: '#5656ee' });

                const t = add.text(330, 200, 'R.I.P', { fontFamily: 'Nosifer', fontSize: 150, color: '#ff3434' });

                input.once('pointerdown', () =>
                {
                    t.setFontSize(64);
                });
            }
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


// ========== [game objects > text] italic text ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.add.text(100, 20, 'Without Padding');

        this.add.text(100, 100, 'Phaser').setFontSize(64).setFontStyle('bold italic').setFontFamily('Arial').setBackgroundColor('#0000ff');
        this.add.text(100, 200, '继续').setFontSize(64).setFontStyle('bold italic').setFontFamily('Open Sans').setBackgroundColor('#0000ff');

        this.add.text(450, 20, 'With Padding');

        this.add.text(450, 100, 'Phaser').setFontSize(64).setFontStyle('bold italic').setFontFamily('Arial').setPadding({ right: 16 }).setBackgroundColor('#0000ff');
        this.add.text(450, 200, '继续').setFontSize(64).setFontStyle('bold italic').setFontFamily('Open Sans').setPadding({ right: 16 }).setBackgroundColor('#0000ff');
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


// ========== [game objects > text] line spacing ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const content = [
            'The sky above the port was the color of television, tuned to a dead channel.',
            '`It\'s not like I\'m using,\' Case heard someone say, as he shouldered his way ',
            'through the crowd around the door of the Chat. `It\'s like my body\'s developed',
            'this massive drug deficiency.\' It was a Sprawl voice and a Sprawl joke.',
            'The Chatsubo was a bar for professional expatriates; you could drink there for',
            'a week and never hear two words in Japanese.',
            '',
            'Ratz was tending bar, his prosthetic arm jerking monotonously as he filled a tray',
            'of glasses with draft Kirin. He saw Case and smiled, his teeth a webwork of',
            'East European steel and brown decay. Case found a place at the bar, between the',
            'unlikely tan on one of Lonny Zone\'s whores and the crisp naval uniform of a tall',
            'African whose cheekbones were ridged with precise rows of tribal scars. `Wage was',
            'in here early, with two joeboys,\' Ratz said, shoving a draft across the bar with',
            'his good hand. `Maybe some business with you, Case?\''
        ];

        this.add.text(100, 60, content, { fontFamily: 'Arial', color: '#00ff00', lineSpacing: 10 });

        //  Or you can set it like this:

        // var t = this.add.text(100, 60, content, { fontFamily: 'Arial', color: '#00ff00' });
        // t.setLineSpacing(10);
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


// ========== [game objects > text] multi line text with alignment ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const content = [
            'The sky above the port was the color of television, tuned to a dead channel.',
            '`It\'s not like I\'m using,\' Case heard someone say, as he shouldered his way ',
            'through the crowd around the door of the Chat. `It\'s like my body\'s developed',
            'this massive drug deficiency.\' It was a Sprawl voice and a Sprawl joke.',
            'The Chatsubo was a bar for professional expatriates; you could drink there for',
            'a week and never hear two words in Japanese.',
            '',
            'Ratz was tending bar, his prosthetic arm jerking monotonously as he filled a tray',
            'of glasses with draft Kirin. He saw Case and smiled, his teeth a webwork of',
            'East European steel and brown decay. Case found a place at the bar, between the',
            'unlikely tan on one of Lonny Zone\'s whores and the crisp naval uniform of a tall',
            'African whose cheekbones were ridged with precise rows of tribal scars. `Wage was',
            'in here early, with two joeboys,\' Ratz said, shoving a draft across the bar with',
            'his good hand. `Maybe some business with you, Case?\'',
            '',
            'Case shrugged. The girl to his right giggled and nudged him.',
            'The bartender\'s smile widened. His ugliness was the stuff of legend. In an age of',
            'affordable beauty, there was something heraldic about his lack of it. The antique',
            'arm whined as he reached for another mug.',
            '',
            '',
            'From Neuromancer by William Gibson'
        ];

        this.add.text(100, 100, content, { fontFamily: 'Arial', color: '#00ff00', align: 'right' });
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > text] multi line text ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const content = [
            'The sky above the port was the color of television, tuned to a dead channel.',
            '`It\'s not like I\'m using,\' Case heard someone say, as he shouldered his way ',
            'through the crowd around the door of the Chat. `It\'s like my body\'s developed',
            'this massive drug deficiency.\' It was a Sprawl voice and a Sprawl joke.',
            'The Chatsubo was a bar for professional expatriates; you could drink there for',
            'a week and never hear two words in Japanese.',
            '',
            'Ratz was tending bar, his prosthetic arm jerking monotonously as he filled a tray',
            'of glasses with draft Kirin. He saw Case and smiled, his teeth a webwork of',
            'East European steel and brown decay. Case found a place at the bar, between the',
            'unlikely tan on one of Lonny Zone\'s whores and the crisp naval uniform of a tall',
            'African whose cheekbones were ridged with precise rows of tribal scars. `Wage was',
            'in here early, with two joeboys,\' Ratz said, shoving a draft across the bar with',
            'his good hand. `Maybe some business with you, Case?\'',
            '',
            'Case shrugged. The girl to his right giggled and nudged him.',
            'The bartender\'s smile widened. His ugliness was the stuff of legend. In an age of',
            'affordable beauty, there was something heraldic about his lack of it. The antique',
            'arm whined as he reached for another mug.',
            '',
            '',
            'From Neuromancer by William Gibson'
        ];

        this.add.text(100, 100, content, { fontFamily: 'Arial', color: '#00ff00' });
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > text] padding from config ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const style = {
            fontSize: '32px',
            fontFamily: 'Arial',
            color: '#ffffff',
            backgroundColor: '#ff00ff'
        };

        //  No padding
        const config0 = {
            x: 100,
            y: 50,
            text: 'Padding Test',
            style: style
        };

        this.make.text(config0);

        //  16px padding around the whole Text object
        const config1 = {
            x: 100,
            y: 150,
            padding: 16,
            text: 'Padding Test',
            style: style
        };

        this.make.text(config1);

        //  32px padding on the left/right, 0 on the top/bottom
        const config2 = {
            x: 100,
            y: 250,
            padding: {
                x: 32
            },
            text: 'Padding Test',
            style: style
        };

        this.make.text(config2);

        //  32px padding on the left/right, 16 on the top/bottom
        const config3 = {
            x: 100,
            y: 350,
            padding: {
                x: 32,
                y: 16
            },
            text: 'Padding Test',
            style: style
        };

        this.make.text(config3);

        //  Variable padding around all edges
        const config4 = {
            x: 100,
            y: 450,
            padding: {
                left: 64,
                right: 16,
                top: 20,
                bottom: 40
            },
            text: 'Padding Test',
            style: style
        };

        this.make.text(config4);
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


// ========== [game objects > text] right origin ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        graphics.lineStyle(1, 0xffffff, 1);
        graphics.lineBetween(400, 0, 400, 600);

        this.add.text(400, 200, 'His ugliness was the stuff of legend.', { color: '#00ff00' });

        //  To right-align a _single_ line of text, use the origin:
        this.add.text(400, 400, 'His ugliness was the stuff of legend.', { color: '#00ff00' }).setOrigin(1, 0);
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


// ========== [game objects > text] right to left text ==========
class Example extends Phaser.Scene
{
    create ()
    {
        // Simple Sentence with punctuation.
        const str1 = 'این یک آزمایش است.';

        // Few sentences with punctuation and numerals. 
        const str2 = '۱ آزمایش. 2 آزمایش، سه آزمایش & Foo آزمایش!';

        // Needs implicit bidi marks to display correctly.
        const str3 = 'آزمایش برای Foo Ltd. و Bar Inc. باشد که آزموده شود.';

        // Implicit bidi marks added; "Foo Ltd.&lrm; و Bar Inc.&lrm;"
        const str4 = 'آزمایش برای Foo Ltd.‎ و Bar Inc.‎ باشد که آزموده شود.';

        this.add.text(700, 100, str1, { fontFamily: 'Arial', fontSize: 32, color: '#000000', rtl: true });
        this.add.text(700, 200, str2, { fontFamily: 'Arial', fontSize: 32, color: '#000000', rtl: true });
        this.add.text(700, 300, str3, { fontFamily: 'Arial', fontSize: 32, color: '#000000', rtl: true });
        this.add.text(700, 400, str4, { fontFamily: 'Arial', fontSize: 32, color: '#000000', rtl: true });
    }
}

const config = {
    type: Phaser.CANVAS,
    backgroundColor: '#efefef',
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > text] set test string ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.add.text(100, 100, '⎝ example text', {
            fontSize: '48px',
            fontFamily: 'Arial',
            color: '#ffffff',
            backgroundColor: '#ff00ff',
            testString: 'abc'
        }).setStroke('#111111', 6);

        this.add.text(100, 200, '⎝ example text', {
            fontSize: '48px',
            fontFamily: 'Arial',
            color: '#ffffff',
            backgroundColor: '#ff00ff',
            testString: '⎝|MÉqgy'
        }).setStroke('#111111', 6);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    backgroundColor: '#8E8E8E',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > text] shadow stroke styles ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('lulu', 'assets/pics/shocktroopers-lulu2.png');
    }

    create ()
    {
        this.add.image(790, 600, 'lulu').setOrigin(1);
        
        const text1 = this.add.text(20, 50, 'Shadow Stroke', { fontFamily: 'Arial Black', fontSize: 74, color: '#c51b7d' });
        text1.setStroke('#de77ae', 16);

        //  Apply the shadow to the Stroke only
        text1.setShadow(2, 2, '#333333', 2, true, false);

        const text2 = this.add.text(20, 180, 'Shadow Fill', { fontFamily: 'Arial Black', fontSize: 74, color: '#c51b7d' });
        text2.setStroke('#de77ae', 16);

        //  Apply the shadow to the Fill only
        text2.setShadow(2, 2, '#333333', 2, false, true);

        const text3 = this.add.text(20, 310, 'Shadow Both', { fontFamily: 'Arial Black', fontSize: 74, color: '#c51b7d' });
        text3.setStroke('#de77ae', 16);

        //  Apply the shadow to the Stroke and the Fill (this is the default)
        text3.setShadow(2, 2, '#333333', 2, true, true);

        const text4 = this.add.text(20, 440, 'Shadow None', { fontFamily: 'Arial Black', fontSize: 74, color: '#c51b7d' });
        text4.setStroke('#de77ae', 16);

        //  Apply the shadow to neither stroke nor fill, if you don't need a shadow then don't call setShadow at all :)
        text4.setShadow(2, 2, '#333333', 2, false, false);
    }
}

const config = {
    type: Phaser.CANVAS,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    backgroundColor: 0xbdbdbd,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > text] simple text button ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const button = this.add.text(400, 300, 'Play Game', {
            fontFamily: 'Arial',
            fontSize: '32px',
            color: '#ffffff',
            align: 'center',
            fixedWidth: 260,
            backgroundColor: '#2d2d2d'
        }).setPadding(32).setOrigin(0.5);

        button.setInteractive({ useHandCursor: true });

        button.on('pointerover', () => {
            button.setBackgroundColor('#8d8d8d');
        });

        button.on('pointerout', () => {
            button.setBackgroundColor('#2d2d2d');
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


// ========== [game objects > text] speech bubble ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('akira', 'assets/pics/akira.jpg');
    }

    create ()
    {
        this.add.image(400, 350, 'akira').setScale(0.7);

        this.createSpeechBubble(20, 20, 320, 160, '“Twin ceramic rotor drives on each wheel! And these look like computer controlled anti-lock brakes! Wow, 200 horses at 12,000 rpm!”');

        this.createSpeechBubble(370, 120, 400, 180, '“Kaneda, you\'ve always been a pain in the ass, you know. You\'ve been telling me what to do since we were kids. You always treat me like a kid. You always show up and start bossing me around, and don\'t you deny it!”');

        this.createSpeechBubble(70, 400, 250, 100, '“And now you\'re a boss, too... of this pile of rubble.”');
    }

    createSpeechBubble (x, y, width, height, quote)
    {
        const bubbleWidth = width;
        const bubbleHeight = height;
        const bubblePadding = 10;
        const arrowHeight = bubbleHeight / 4;

        const bubble = this.add.graphics({ x: x, y: y });

        //  Bubble shadow
        bubble.fillStyle(0x222222, 0.5);
        bubble.fillRoundedRect(6, 6, bubbleWidth, bubbleHeight, 16);

        //  Bubble color
        bubble.fillStyle(0xffffff, 1);

        //  Bubble outline line style
        bubble.lineStyle(4, 0x565656, 1);

        //  Bubble shape and outline
        bubble.strokeRoundedRect(0, 0, bubbleWidth, bubbleHeight, 16);
        bubble.fillRoundedRect(0, 0, bubbleWidth, bubbleHeight, 16);

        //  Calculate arrow coordinates
        const point1X = Math.floor(bubbleWidth / 7);
        const point1Y = bubbleHeight;
        const point2X = Math.floor((bubbleWidth / 7) * 2);
        const point2Y = bubbleHeight;
        const point3X = Math.floor(bubbleWidth / 7);
        const point3Y = Math.floor(bubbleHeight + arrowHeight);

        //  Bubble arrow shadow
        bubble.lineStyle(4, 0x222222, 0.5);
        bubble.lineBetween(point2X - 1, point2Y + 6, point3X + 2, point3Y);

        //  Bubble arrow fill
        bubble.fillTriangle(point1X, point1Y, point2X, point2Y, point3X, point3Y);
        bubble.lineStyle(2, 0x565656, 1);
        bubble.lineBetween(point2X, point2Y, point3X, point3Y);
        bubble.lineBetween(point1X, point1Y, point3X, point3Y);

        const content = this.add.text(0, 0, quote, { fontFamily: 'Arial', fontSize: 20, color: '#000000', align: 'center', wordWrap: { width: bubbleWidth - (bubblePadding * 2) } });

        const b = content.getBounds();

        content.setPosition(bubble.x + (bubbleWidth / 2) - (b.width / 2), bubble.y + (bubbleHeight / 2) - (b.height / 2));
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


// ========== [game objects > text > tests] word wrap ==========
class Example extends Phaser.Scene
{
    testsPassed = 0;
    totalTests = 0;

    create ()
    {
        const text = this.make.text({
            x: 400,
            y: 300,
            text: '  The   sky above the port was the color of television, tuned to a dead channel.',
            origin: 0.5,
            style: {
                font: 'bold 30px Arial',
                fill: 'white'
            }
        });

        // --- DEFAULTS ---
        this.assert('Word wrap width should be null', text.style.wordWrapWidth === null);
        this.assert('Advanced word wrap should be false', text.style.wordWrapUseAdvanced === false);
        this.assert('Word wrap callback should be null', text.style.wordWrapCallback === null);
        this.assert('Word wrap callback scope should be null', text.style.wordWrapCallbackScope === null);
        this.assert('Wrapped text should be one line', text.getWrappedText().length === 1);

        {
            // --- BASIC WIDTH WRAPPING ---
            text.setWordWrapWidth(200, false);
            let lines = text.getWrappedText();
            this.assert('Wrapped text should be multiple lines', lines.length > 1);
            this.assert('First line should not be trimmed', lines[0].startsWith(' '));
            this.assert('First line not have whitespace collapsed', lines[0].includes('The   sky'));
            text.setWordWrapWidth(null);
        }

        {
            // --- DISABLING WRAPPING AFTER ENABLING IT ---
            text.setWordWrapWidth(200, false);
            text.setWordWrapWidth(null);
            this.assert('Wrapped text should be one line', text.getWrappedText().length === 1);
        }

        {
            // --- ADVANCED WIDTH WRAPPING ---
            text.setWordWrapWidth(200, true);
            let lines = text.getWrappedText();
            this.assert('Wrapped text should be multiple lines', lines.length > 1);
            this.assert('First line should be trimmed', !lines[0].startsWith(' '));
            this.assert('First line have whitespace collapsed', lines[0].includes('The sky'));
            text.setWordWrapWidth(null);
        }

        {
            // --- WRAPPING CALLBACK, RETURNING ARRAY ---
            text.setWordWrapCallback(function (string, textObject)
            {
                this.assert('Second argument should be the text gameobject', text === textObject);
                this.assert('Scope should match the given scope object', this.testObject === true);
                return [ '1', '2' ];
            }, { testObject: true, assert: this.assert });
            let lines = text.getWrappedText();
            this.assert('Wrapped text should be exactly two lines', lines.length === 2);
            this.assert('Wrapped text should be ["1", "2"]', lines[0] === '1' && lines[1] === '2');
            text.setWordWrapCallback(null);
        }

        {
            // --- WRAPPING CALLBACK, RETURNING STRING ---
            text.setWordWrapCallback(() => '1\n2');
            let lines = text.getWrappedText();
            this.assert('Wrapped text should be exactly two lines', lines.length === 2);
            this.assert('Wrapped text should be ["1", "2"]', lines[0] === '1' && lines[1] === '2');
            text.setWordWrapCallback(null);
        }

        {
            // --- DISABLING WRAPPING CALLBACK AFTER ENABLING IT ---
            text.setWordWrapCallback(text => text, { testObject: true });
            text.setWordWrapCallback(null);
            let lines = text.getWrappedText();
            this.assert('Wrapped text should be one line', lines.length === 1);
        }

        console.log(`${this.testsPassed} / ${this.totalTests} tests passed`);
    }

    assert (message, condition)
    {
        this.totalTests++;
        if (condition) { this.testsPassed++; }
        console.assert(condition, message);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#0072bc',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > text] text bounds ==========
class Example extends Phaser.Scene
{
    c = 0;
    i = 0;

    content = [
        'The sky above the port was the color of television, tuned to a dead channel.',
        '`It\'s not like I\'m using,\' Case heard someone say, as he shouldered his way ',
        'through the crowd around the door of the Chat. `It\'s like my body\'s developed',
        'this massive drug deficiency.\' It was a Sprawl voice and a Sprawl joke.',
        'The Chatsubo was a bar for professional expatriates; you could drink there for',
        'a week and never hear two words in Japanese.',
        '',
        'Ratz was tending bar, his prosthetic arm jerking monotonously as he filled a tray',
        'of glasses with draft Kirin. He saw Case and smiled, his teeth a webwork of',
        'East European steel and brown decay. Case found a place at the bar, between the',
        'unlikely tan on one of Lonny Zone\'s whores and the crisp naval uniform of a tall',
        'African whose cheekbones were ridged with precise rows of tribal scars. `Wage was',
        'in here early, with two joeboys,\' Ratz said, shoving a draft across the bar with',
        'his good hand. `Maybe some business with you, Case?\'',
        '',
        'Case shrugged. The girl to his right giggled and nudged him.',
        'The bartender\'s smile widened. His ugliness was the stuff of legend. In an age of',
        'affordable beauty, there was something heraldic about his lack of it. The antique',
        'arm whined as he reached for another mug.',
        '',
        'From Neuromancer by William Gibson',
        ''
    ];

    line = this.content[0].split(' ');

    graphics;
    text3;
    text2;
    text1;

    create ()
    {
        this.text1 = this.add.text(100, 100, 'The');

        this.text2 = this.add.text(100, 200, 'The', { fontFamily: 'Arial', fontSize: 64, color: '#00ff00' });

        this.text3 = this.add.text(100, 400, 'The', { fontFamily: 'Arial Black', fontSize: 74, color: '#c51b7d' });
        this.text3.setStroke('#de77ae', 16).setShadow(2, 2, '#333333', 2, true, true);

        this.graphics = this.add.graphics();

        this.time.addEvent({
            delay: 500, callback: function ()
            {

                const word = this.getWord();

                this.text1.setText(word);
                this.text2.setText(word);
                this.text3.setText(word);

            }, callbackScope: this, loop: true
        });
    }

    update ()
    {
        this.graphics.clear();

        this.graphics.lineStyle(1, 0xff0000, 1);

        this.graphics.strokeRectShape(this.text1.getBounds());
        this.graphics.strokeRectShape(this.text2.getBounds());
        this.graphics.strokeRectShape(this.text3.getBounds());
    }

    getWord ()
    {
        this.c++;

        if (this.c === this.line.length)
        {
            this.c = 0;

            this.i++;

            if (this.i === this.content.length)
            {
                this.i = 0;
            }

            this.line = this.content[this.i].split(' ');
        }

        return this.line[this.c];
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    backgroundColor: '#8d8d8d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > text] text gradient ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('lulu', 'assets/pics/shocktroopers-lulu2.png');
    }

    create ()
    {
        this.add.image(790, 600, 'lulu').setOrigin(1);

        const text = this.add.text(25, 250, 'Gradient', { fontFamily: 'Arial Black', fontSize: 82 });
        text.setStroke('#000000', 4);

        //  Apply the gradient fill.
        const gradient = text.context.createLinearGradient(0, 0, 0, text.height);
        gradient.addColorStop(0, '#111111');
        gradient.addColorStop(0.5, '#ffffff');
        gradient.addColorStop(0.5, '#aaaaaa');
        gradient.addColorStop(1, '#111111');

        text.setFill(gradient);

    }
}

const config = {
    type: Phaser.CANVAS,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    backgroundColor: 0xbdbdbd,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > text] text key ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const t = this.add.text(100, 100, 'Phaser');

        console.log(t);
    }
}

const config = {
    type: Phaser.CANVAS,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > text] text metrics ==========
class Example extends Phaser.Scene
{
    create ()
    {

        //  If you provide the Text Metrics in the Text Config then you can
        //  avoid it having to create a canvas, draw to it, then scan the canvas,
        //  in order to calculate the metrics internally.
        const config1 = {
            x: 100,
            y: 100,
            text: 'Phaser III',
            style: {
                fontSize: '48px',
                fontFamily: 'Arial',
                color: '#ffffff',
                metrics: {
                    ascent: 45,
                    descent: 10,
                    fontSize: 55
                }
            }
        };

        const text = this.make.text(config1);

        //  You can get the metrics from a Text object by doing this:

        console.log(text.getTextMetrics());

        console.log(text.toJSON());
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


// ========== [game objects > text] text origin ==========
class Example extends Phaser.Scene
{
    i = 0;
    text;

    create ()
    {
        const graphics = this.add.graphics();

        this.text = this.add.text(400, 300, 'Phaser 3 - 0', { fontFamily: 'Arial', fontSize: 64, color: '#ffff00' });

        this.text.setOrigin(0.5);

        //  Draw grid lines

        graphics.lineStyle(2, 0x00ff00, 0.5);

        graphics.beginPath();

        graphics.moveTo(400, 0);
        graphics.lineTo(400, 600);

        graphics.moveTo(0, 300);
        graphics.lineTo(800, 300);

        graphics.strokePath();

        graphics.closePath();
    }

    update ()
    {
        this.i++;
        this.text.setText(`Phaser 3 - ${this.i.toString()}`);
        this.text.rotation += 0.01;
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


// ========== [game objects > text] text padding ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const style = {
            fontSize: '32px',
            fontFamily: 'Arial',
            color: '#ffffff',
            backgroundColor: '#ff00ff'
        };

        //  16px padding around all sides
        this.add.text(100, 10, 'Phaser', style).setPadding(16);

        //  64px horizontal padding and 16px vertical padding
        this.add.text(100, 110, 'Phaser', style).setPadding(64, 16);

        //  The same again but specified in an object
        this.add.text(100, 210, 'Phaser', style).setPadding({ x: 64, y: 16 });

        //  16px vertical padding, 48px on the left and 128px on the right
        this.add.text(100, 310, 'Phaser', style).setPadding({ y: 16, left: 48, right: 128 });

        //  32px horizontal padding, 4px on the top and 16px on the bottom
        this.add.text(100, 410, 'Phaser', style).setPadding({ x: 32, top: 4, bottom: 16 });

        //  Different values for each side
        this.add.text(100, 510, 'Phaser', style).setPadding({ left: 8, right: 128, top: 0, bottom: 32 });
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


// ========== [game objects > text] text with fallback font ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.add.text(100, 100, 'Hello World', { fontFamily: 'Verdana, "Times New Roman", Tahoma, serif', fontSize: 64, color: '#ffffff' });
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


// ========== [game objects > text] to json ==========
class Example extends Phaser.Scene
{
    create ()
    {
        //  Implicit values
        const textConfig = {
            x: 100,
            y: 100,
            text: 'Phaser 3\ntoJSON',
            style: {
                font: '64px Arial',
                fill: '#ffffff',
                align: 'center',
                backgroundColor: '#ff00ff'
            }
        };

        const text = this.make.text(textConfig);

        console.log(text.toJSON());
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


// ========== [game objects > text] word wrap by callback ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.make.text({
            x: 400,
            y: 300,
            text: 'The sky above the port was the color of television, tuned to a dead channel.',
            origin: 0.5,
            style: {
                font: 'bold 30px Arial',
                fill: 'white',
                wordWrap: { callback: this.wordWrap, scope: this }
            }
        });
    }

    wordWrap (text, textObject)
    {
        // First parameter will be the string that needs to be wrapped
        // Second parameter will be the Text game object that is being wrapped currently

        // This wrap just puts each word on a separate line, but you could inject your own
        // language-specific logic here.
        const words = text.split(' ');

        // You can return either an array of individual lines or a string with line breaks (e.g. \n) in
        // the correct place.
        return words;
    }
}

const config = {
    type: Phaser.CANVAS,
    width: 800,
    height: 600,
    backgroundColor: '#0072bc',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > text] word wrap by width ==========
class Example extends Phaser.Scene
{
    create ()
    {
        // Basic text wrapping based on width.
        this.make.text({
            x: 400,
            y: 100,
            text: 'The sky above the port was the color of television, tuned to a dead channel.',
            origin: { x: 0.5, y: 0.5 },
            style: {
                font: 'bold 25px Arial',
                fill: 'white',
                wordWrap: { width: 300 }
            }
        });

        // Basic wrap will NOT touch the whitespace in your text.
        this.make.text({
            x: 400,
            y: 250,
            text: '        Basic wrapping:        look        at        all        this        weird         space        ',
            origin: { x: 0.5, y: 0.5 },
            style: {
                font: 'bold 25px Arial',
                fill: 'white',
                wordWrap: { width: 300 }
            }
        });

        // Advanced wrap will collapse neighboring spaces into a single space and trim whitespace from
        // the start and end of each line.
        this.make.text({
            x: 400,
            y: 375,
            text: '        Advanced wrapping:        space        collapses        and        is        trimmed        ',
            origin: { x: 0.5, y: 0.5 },
            style: {
                font: 'bold 25px Arial',
                fill: 'white',
                wordWrap: { width: 300, useAdvancedWrap: true }
            }
        });

        // The advanced word wrapping algorithm will also break words that are longer than the specified
        // wrap width
        this.make.text({
            x: 400,
            y: 500,
            text: 'Long word incoming: Supercalifragilisticexpialidocious!',
            origin: { x: 0.5, y: 0.5 },
            style: {
                font: 'bold 25px Arial',
                fill: 'white',
                wordWrap: { width: 300, useAdvancedWrap: true }
            }
        });
    }
}

const config = {
    type: Phaser.CANVAS,
    width: 800,
    height: 600,
    backgroundColor: '#0072bc',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > text] align text ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        graphics.lineStyle(1, 0xffffff, 1);
        graphics.lineBetween(200, 0, 200, 600);

        //  Align only works with multi-lined text.

        this.add.text(200, 100, 'Case shrugged.\nThe girl to his right giggled and nudged him.', { color: '#00ff00', align: 'left' });
        this.add.text(200, 200, 'Case shrugged.\nThe girl to his right giggled and nudged him.', { color: '#00ff00', align: 'right' });
        this.add.text(200, 300, 'Case shrugged.\nThe girl to his right giggled and nudged him.', { color: '#00ff00', align: 'center' });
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


// ========== [game objects > text] basic text ==========
class Example extends Phaser.Scene
{
    create ()
    {
        //  Default text with no style settings
        this.add.text(100, 100, 'Phaser');

        //  Pass in a basic style object with the constructor
        this.add.text(100, 200, 'Phaser', { fontFamily: 'Arial', fontSize: 64, color: '#00ff00' });

        //  Or chain calls like this:
        this.add.text(100, 400, 'Phaser').setFontFamily('Arial').setFontSize(64).setColor('#ffff00');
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


// ========== [game objects > text] change text ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const title = this.add.text(100, 200, 'Static Text Object', { fontFamily: 'Arial', fontSize: 64, color: '#00ff00' });

        this.input.once('pointerdown', () =>
        {

            //  You can set the text proprety directly like this:
            title.text = 'Hello world';

            //  Or use the setText method if you need method chaining:
            title.setText('Hello world');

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


// ========== [game objects > text] create from config ==========
class Example extends Phaser.Scene
{
    text;

    create ()
    {
        //  Implicit values
        const config1 = {
            x: 100,
            y: 100,
            text: 'Text\nGame Object\nCreated from config',
            style: {
                fontSize: '64px',
                fontFamily: 'Arial',
                color: '#ffffff',
                align: 'center',
                backgroundColor: '#ff00ff',
                shadow: {
                    color: '#000000',
                    fill: true,
                    offsetX: 2,
                    offsetY: 2,
                    blur: 8
                }
            }
        };

        this.make.text(config1);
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


// ========== [game objects > text] custom webfont ==========
class Example extends Phaser.Scene
{
    init ()
    {
        //  Inject our CSS
        const element = document.createElement('style');

        document.head.appendChild(element);

        const sheet = element.sheet;

        let styles = '@font-face { font-family: "troika"; src: url("assets/fonts/ttf/troika.otf") format("opentype"); }\n';

        sheet.insertRule(styles, 0);

        styles = '@font-face { font-family: "Caroni"; src: url("assets/fonts/ttf/caroni.otf") format("opentype"); }';

        sheet.insertRule(styles, 0);
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.script('webfont', 'https://ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js');
    }

    create ()
    {
        const add = this.add;
        const input = this.input;

        WebFont.load({
            custom: {
                families: [ 'troika', 'Caroni' ]
            },
            active: function ()
            {
                add.text(32, 32, 'The face of the\nmoon was in\nshadow.', { fontFamily: 'troika', fontSize: 80, color: '#ff0000' }).setShadow(2, 2, '#333333', 2, false, true);

                add.text(150, 350, 'Waves flung themselves\nat the blue evening.', { fontFamily: 'Caroni', fontSize: 64, color: '#5656ee' });
            }
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    backgroundColor: '#efefef',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > text] emojis ==========
class Example extends Phaser.Scene
{
    create ()
    {
        //  How this renders depends entirely on the browser, each does it a little differently
        //  Note that the fill color value is ignored for most emoji (as you'd expect)
        this.add.text(0, 60, '😜🍩🏄🕹💖🧟', { fontFamily: 'Arial', fontSize: 96, fill: '#ff0000' });
        this.add.text(0, 260, '🥪🤬🧠💩🤖👩‍💻', { fontFamily: 'Arial', fontSize: 96, fill: '#ff0000' });

        //  Here is how to embed an emoji using a unicode sequence instead:
        //  For more details see http://crocodillon.com/blog/parsing-emoji-unicode-in-javascript
        this.add.text(0, 460, '\ud83d\ude03', { fontFamily: 'Arial', fontSize: 96, fill: '#ff0000' });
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


// ========== [game objects > text] google webfont ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/gradient28.png');
        this.load.script('webfont', 'https://ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const add = this.add;
        const input = this.input;

        WebFont.load({
            google: {
                families: [ 'Freckle Face', 'Finger Paint', 'Nosifer' ]
            },
            active: function ()
            {
                add.text(16, 0, 'The face of the\nmoon was in\nshadow.', { fontFamily: 'Freckle Face', fontSize: 80, color: '#ffffff' }).setShadow(2, 2, '#333333', 2, false, true);
                add.text(250, 450, 'Waves flung themselves\nat the blue evening.', { fontFamily: 'Finger Paint', fontSize: 40, color: '#5656ee' });

                const t = add.text(330, 200, 'R.I.P', { fontFamily: 'Nosifer', fontSize: 150, color: '#ff3434' });

                input.once('pointerdown', () =>
                {
                    t.setFontSize(64);
                });
            }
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


// ========== [game objects > text] italic text ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.add.text(100, 20, 'Without Padding');

        this.add.text(100, 100, 'Phaser').setFontSize(64).setFontStyle('bold italic').setFontFamily('Arial').setBackgroundColor('#0000ff');
        this.add.text(100, 200, '继续').setFontSize(64).setFontStyle('bold italic').setFontFamily('Open Sans').setBackgroundColor('#0000ff');

        this.add.text(450, 20, 'With Padding');

        this.add.text(450, 100, 'Phaser').setFontSize(64).setFontStyle('bold italic').setFontFamily('Arial').setPadding({ right: 16 }).setBackgroundColor('#0000ff');
        this.add.text(450, 200, '继续').setFontSize(64).setFontStyle('bold italic').setFontFamily('Open Sans').setPadding({ right: 16 }).setBackgroundColor('#0000ff');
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


// ========== [game objects > text] line spacing ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const content = [
            'The sky above the port was the color of television, tuned to a dead channel.',
            '`It\'s not like I\'m using,\' Case heard someone say, as he shouldered his way ',
            'through the crowd around the door of the Chat. `It\'s like my body\'s developed',
            'this massive drug deficiency.\' It was a Sprawl voice and a Sprawl joke.',
            'The Chatsubo was a bar for professional expatriates; you could drink there for',
            'a week and never hear two words in Japanese.',
            '',
            'Ratz was tending bar, his prosthetic arm jerking monotonously as he filled a tray',
            'of glasses with draft Kirin. He saw Case and smiled, his teeth a webwork of',
            'East European steel and brown decay. Case found a place at the bar, between the',
            'unlikely tan on one of Lonny Zone\'s whores and the crisp naval uniform of a tall',
            'African whose cheekbones were ridged with precise rows of tribal scars. `Wage was',
            'in here early, with two joeboys,\' Ratz said, shoving a draft across the bar with',
            'his good hand. `Maybe some business with you, Case?\''
        ];

        this.add.text(100, 60, content, { fontFamily: 'Arial', color: '#00ff00', lineSpacing: 10 });

        //  Or you can set it like this:

        // var t = this.add.text(100, 60, content, { fontFamily: 'Arial', color: '#00ff00' });
        // t.setLineSpacing(10);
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


// ========== [game objects > text] multi line text with alignment ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const content = [
            'The sky above the port was the color of television, tuned to a dead channel.',
            '`It\'s not like I\'m using,\' Case heard someone say, as he shouldered his way ',
            'through the crowd around the door of the Chat. `It\'s like my body\'s developed',
            'this massive drug deficiency.\' It was a Sprawl voice and a Sprawl joke.',
            'The Chatsubo was a bar for professional expatriates; you could drink there for',
            'a week and never hear two words in Japanese.',
            '',
            'Ratz was tending bar, his prosthetic arm jerking monotonously as he filled a tray',
            'of glasses with draft Kirin. He saw Case and smiled, his teeth a webwork of',
            'East European steel and brown decay. Case found a place at the bar, between the',
            'unlikely tan on one of Lonny Zone\'s whores and the crisp naval uniform of a tall',
            'African whose cheekbones were ridged with precise rows of tribal scars. `Wage was',
            'in here early, with two joeboys,\' Ratz said, shoving a draft across the bar with',
            'his good hand. `Maybe some business with you, Case?\'',
            '',
            'Case shrugged. The girl to his right giggled and nudged him.',
            'The bartender\'s smile widened. His ugliness was the stuff of legend. In an age of',
            'affordable beauty, there was something heraldic about his lack of it. The antique',
            'arm whined as he reached for another mug.',
            '',
            '',
            'From Neuromancer by William Gibson'
        ];

        this.add.text(100, 100, content, { fontFamily: 'Arial', color: '#00ff00', align: 'right' });
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > text] multi line text ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const content = [
            'The sky above the port was the color of television, tuned to a dead channel.',
            '`It\'s not like I\'m using,\' Case heard someone say, as he shouldered his way ',
            'through the crowd around the door of the Chat. `It\'s like my body\'s developed',
            'this massive drug deficiency.\' It was a Sprawl voice and a Sprawl joke.',
            'The Chatsubo was a bar for professional expatriates; you could drink there for',
            'a week and never hear two words in Japanese.',
            '',
            'Ratz was tending bar, his prosthetic arm jerking monotonously as he filled a tray',
            'of glasses with draft Kirin. He saw Case and smiled, his teeth a webwork of',
            'East European steel and brown decay. Case found a place at the bar, between the',
            'unlikely tan on one of Lonny Zone\'s whores and the crisp naval uniform of a tall',
            'African whose cheekbones were ridged with precise rows of tribal scars. `Wage was',
            'in here early, with two joeboys,\' Ratz said, shoving a draft across the bar with',
            'his good hand. `Maybe some business with you, Case?\'',
            '',
            'Case shrugged. The girl to his right giggled and nudged him.',
            'The bartender\'s smile widened. His ugliness was the stuff of legend. In an age of',
            'affordable beauty, there was something heraldic about his lack of it. The antique',
            'arm whined as he reached for another mug.',
            '',
            '',
            'From Neuromancer by William Gibson'
        ];

        this.add.text(100, 100, content, { fontFamily: 'Arial', color: '#00ff00' });
    }
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > text] padding from config ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const style = {
            fontSize: '32px',
            fontFamily: 'Arial',
            color: '#ffffff',
            backgroundColor: '#ff00ff'
        };

        //  No padding
        const config0 = {
            x: 100,
            y: 50,
            text: 'Padding Test',
            style: style
        };

        this.make.text(config0);

        //  16px padding around the whole Text object
        const config1 = {
            x: 100,
            y: 150,
            padding: 16,
            text: 'Padding Test',
            style: style
        };

        this.make.text(config1);

        //  32px padding on the left/right, 0 on the top/bottom
        const config2 = {
            x: 100,
            y: 250,
            padding: {
                x: 32
            },
            text: 'Padding Test',
            style: style
        };

        this.make.text(config2);

        //  32px padding on the left/right, 16 on the top/bottom
        const config3 = {
            x: 100,
            y: 350,
            padding: {
                x: 32,
                y: 16
            },
            text: 'Padding Test',
            style: style
        };

        this.make.text(config3);

        //  Variable padding around all edges
        const config4 = {
            x: 100,
            y: 450,
            padding: {
                left: 64,
                right: 16,
                top: 20,
                bottom: 40
            },
            text: 'Padding Test',
            style: style
        };

        this.make.text(config4);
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


// ========== [game objects > text] right origin ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const graphics = this.add.graphics();

        graphics.lineStyle(1, 0xffffff, 1);
        graphics.lineBetween(400, 0, 400, 600);

        this.add.text(400, 200, 'His ugliness was the stuff of legend.', { color: '#00ff00' });

        //  To right-align a _single_ line of text, use the origin:
        this.add.text(400, 400, 'His ugliness was the stuff of legend.', { color: '#00ff00' }).setOrigin(1, 0);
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


// ========== [game objects > text] right to left text ==========
class Example extends Phaser.Scene
{
    create ()
    {
        // Simple Sentence with punctuation.
        const str1 = 'این یک آزمایش است.';

        // Few sentences with punctuation and numerals. 
        const str2 = '۱ آزمایش. 2 آزمایش، سه آزمایش & Foo آزمایش!';

        // Needs implicit bidi marks to display correctly.
        const str3 = 'آزمایش برای Foo Ltd. و Bar Inc. باشد که آزموده شود.';

        // Implicit bidi marks added; "Foo Ltd.&lrm; و Bar Inc.&lrm;"
        const str4 = 'آزمایش برای Foo Ltd.‎ و Bar Inc.‎ باشد که آزموده شود.';

        this.add.text(700, 100, str1, { fontFamily: 'Arial', fontSize: 32, color: '#000000', rtl: true });
        this.add.text(700, 200, str2, { fontFamily: 'Arial', fontSize: 32, color: '#000000', rtl: true });
        this.add.text(700, 300, str3, { fontFamily: 'Arial', fontSize: 32, color: '#000000', rtl: true });
        this.add.text(700, 400, str4, { fontFamily: 'Arial', fontSize: 32, color: '#000000', rtl: true });
    }
}

const config = {
    type: Phaser.CANVAS,
    backgroundColor: '#efefef',
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > text] set test string ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.add.text(100, 100, '⎝ example text', {
            fontSize: '48px',
            fontFamily: 'Arial',
            color: '#ffffff',
            backgroundColor: '#ff00ff',
            testString: 'abc'
        }).setStroke('#111111', 6);

        this.add.text(100, 200, '⎝ example text', {
            fontSize: '48px',
            fontFamily: 'Arial',
            color: '#ffffff',
            backgroundColor: '#ff00ff',
            testString: '⎝|MÉqgy'
        }).setStroke('#111111', 6);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    backgroundColor: '#8E8E8E',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > text] shadow stroke styles ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('lulu', 'assets/pics/shocktroopers-lulu2.png');
    }

    create ()
    {
        this.add.image(790, 600, 'lulu').setOrigin(1);
        
        const text1 = this.add.text(20, 50, 'Shadow Stroke', { fontFamily: 'Arial Black', fontSize: 74, color: '#c51b7d' });
        text1.setStroke('#de77ae', 16);

        //  Apply the shadow to the Stroke only
        text1.setShadow(2, 2, '#333333', 2, true, false);

        const text2 = this.add.text(20, 180, 'Shadow Fill', { fontFamily: 'Arial Black', fontSize: 74, color: '#c51b7d' });
        text2.setStroke('#de77ae', 16);

        //  Apply the shadow to the Fill only
        text2.setShadow(2, 2, '#333333', 2, false, true);

        const text3 = this.add.text(20, 310, 'Shadow Both', { fontFamily: 'Arial Black', fontSize: 74, color: '#c51b7d' });
        text3.setStroke('#de77ae', 16);

        //  Apply the shadow to the Stroke and the Fill (this is the default)
        text3.setShadow(2, 2, '#333333', 2, true, true);

        const text4 = this.add.text(20, 440, 'Shadow None', { fontFamily: 'Arial Black', fontSize: 74, color: '#c51b7d' });
        text4.setStroke('#de77ae', 16);

        //  Apply the shadow to neither stroke nor fill, if you don't need a shadow then don't call setShadow at all :)
        text4.setShadow(2, 2, '#333333', 2, false, false);
    }
}

const config = {
    type: Phaser.CANVAS,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    backgroundColor: 0xbdbdbd,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > text] simple text button ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const button = this.add.text(400, 300, 'Play Game', {
            fontFamily: 'Arial',
            fontSize: '32px',
            color: '#ffffff',
            align: 'center',
            fixedWidth: 260,
            backgroundColor: '#2d2d2d'
        }).setPadding(32).setOrigin(0.5);

        button.setInteractive({ useHandCursor: true });

        button.on('pointerover', () => {
            button.setBackgroundColor('#8d8d8d');
        });

        button.on('pointerout', () => {
            button.setBackgroundColor('#2d2d2d');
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


// ========== [game objects > text] speech bubble ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('akira', 'assets/pics/akira.jpg');
    }

    create ()
    {
        this.add.image(400, 350, 'akira').setScale(0.7);

        this.createSpeechBubble(20, 20, 320, 160, '“Twin ceramic rotor drives on each wheel! And these look like computer controlled anti-lock brakes! Wow, 200 horses at 12,000 rpm!”');

        this.createSpeechBubble(370, 120, 400, 180, '“Kaneda, you\'ve always been a pain in the ass, you know. You\'ve been telling me what to do since we were kids. You always treat me like a kid. You always show up and start bossing me around, and don\'t you deny it!”');

        this.createSpeechBubble(70, 400, 250, 100, '“And now you\'re a boss, too... of this pile of rubble.”');
    }

    createSpeechBubble (x, y, width, height, quote)
    {
        const bubbleWidth = width;
        const bubbleHeight = height;
        const bubblePadding = 10;
        const arrowHeight = bubbleHeight / 4;

        const bubble = this.add.graphics({ x: x, y: y });

        //  Bubble shadow
        bubble.fillStyle(0x222222, 0.5);
        bubble.fillRoundedRect(6, 6, bubbleWidth, bubbleHeight, 16);

        //  Bubble color
        bubble.fillStyle(0xffffff, 1);

        //  Bubble outline line style
        bubble.lineStyle(4, 0x565656, 1);

        //  Bubble shape and outline
        bubble.strokeRoundedRect(0, 0, bubbleWidth, bubbleHeight, 16);
        bubble.fillRoundedRect(0, 0, bubbleWidth, bubbleHeight, 16);

        //  Calculate arrow coordinates
        const point1X = Math.floor(bubbleWidth / 7);
        const point1Y = bubbleHeight;
        const point2X = Math.floor((bubbleWidth / 7) * 2);
        const point2Y = bubbleHeight;
        const point3X = Math.floor(bubbleWidth / 7);
        const point3Y = Math.floor(bubbleHeight + arrowHeight);

        //  Bubble arrow shadow
        bubble.lineStyle(4, 0x222222, 0.5);
        bubble.lineBetween(point2X - 1, point2Y + 6, point3X + 2, point3Y);

        //  Bubble arrow fill
        bubble.fillTriangle(point1X, point1Y, point2X, point2Y, point3X, point3Y);
        bubble.lineStyle(2, 0x565656, 1);
        bubble.lineBetween(point2X, point2Y, point3X, point3Y);
        bubble.lineBetween(point1X, point1Y, point3X, point3Y);

        const content = this.add.text(0, 0, quote, { fontFamily: 'Arial', fontSize: 20, color: '#000000', align: 'center', wordWrap: { width: bubbleWidth - (bubblePadding * 2) } });

        const b = content.getBounds();

        content.setPosition(bubble.x + (bubbleWidth / 2) - (b.width / 2), bubble.y + (bubbleHeight / 2) - (b.height / 2));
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


// ========== [game objects > text > tests] word wrap ==========
class Example extends Phaser.Scene
{
    testsPassed = 0;
    totalTests = 0;

    create ()
    {
        const text = this.make.text({
            x: 400,
            y: 300,
            text: '  The   sky above the port was the color of television, tuned to a dead channel.',
            origin: 0.5,
            style: {
                font: 'bold 30px Arial',
                fill: 'white'
            }
        });

        // --- DEFAULTS ---
        this.assert('Word wrap width should be null', text.style.wordWrapWidth === null);
        this.assert('Advanced word wrap should be false', text.style.wordWrapUseAdvanced === false);
        this.assert('Word wrap callback should be null', text.style.wordWrapCallback === null);
        this.assert('Word wrap callback scope should be null', text.style.wordWrapCallbackScope === null);
        this.assert('Wrapped text should be one line', text.getWrappedText().length === 1);

        {
            // --- BASIC WIDTH WRAPPING ---
            text.setWordWrapWidth(200, false);
            let lines = text.getWrappedText();
            this.assert('Wrapped text should be multiple lines', lines.length > 1);
            this.assert('First line should not be trimmed', lines[0].startsWith(' '));
            this.assert('First line not have whitespace collapsed', lines[0].includes('The   sky'));
            text.setWordWrapWidth(null);
        }

        {
            // --- DISABLING WRAPPING AFTER ENABLING IT ---
            text.setWordWrapWidth(200, false);
            text.setWordWrapWidth(null);
            this.assert('Wrapped text should be one line', text.getWrappedText().length === 1);
        }

        {
            // --- ADVANCED WIDTH WRAPPING ---
            text.setWordWrapWidth(200, true);
            let lines = text.getWrappedText();
            this.assert('Wrapped text should be multiple lines', lines.length > 1);
            this.assert('First line should be trimmed', !lines[0].startsWith(' '));
            this.assert('First line have whitespace collapsed', lines[0].includes('The sky'));
            text.setWordWrapWidth(null);
        }

        {
            // --- WRAPPING CALLBACK, RETURNING ARRAY ---
            text.setWordWrapCallback(function (string, textObject)
            {
                this.assert('Second argument should be the text gameobject', text === textObject);
                this.assert('Scope should match the given scope object', this.testObject === true);
                return [ '1', '2' ];
            }, { testObject: true, assert: this.assert });
            let lines = text.getWrappedText();
            this.assert('Wrapped text should be exactly two lines', lines.length === 2);
            this.assert('Wrapped text should be ["1", "2"]', lines[0] === '1' && lines[1] === '2');
            text.setWordWrapCallback(null);
        }

        {
            // --- WRAPPING CALLBACK, RETURNING STRING ---
            text.setWordWrapCallback(() => '1\n2');
            let lines = text.getWrappedText();
            this.assert('Wrapped text should be exactly two lines', lines.length === 2);
            this.assert('Wrapped text should be ["1", "2"]', lines[0] === '1' && lines[1] === '2');
            text.setWordWrapCallback(null);
        }

        {
            // --- DISABLING WRAPPING CALLBACK AFTER ENABLING IT ---
            text.setWordWrapCallback(text => text, { testObject: true });
            text.setWordWrapCallback(null);
            let lines = text.getWrappedText();
            this.assert('Wrapped text should be one line', lines.length === 1);
        }

        console.log(`${this.testsPassed} / ${this.totalTests} tests passed`);
    }

    assert (message, condition)
    {
        this.totalTests++;
        if (condition) { this.testsPassed++; }
        console.assert(condition, message);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#0072bc',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > text] text bounds ==========
class Example extends Phaser.Scene
{
    c = 0;
    i = 0;

    content = [
        'The sky above the port was the color of television, tuned to a dead channel.',
        '`It\'s not like I\'m using,\' Case heard someone say, as he shouldered his way ',
        'through the crowd around the door of the Chat. `It\'s like my body\'s developed',
        'this massive drug deficiency.\' It was a Sprawl voice and a Sprawl joke.',
        'The Chatsubo was a bar for professional expatriates; you could drink there for',
        'a week and never hear two words in Japanese.',
        '',
        'Ratz was tending bar, his prosthetic arm jerking monotonously as he filled a tray',
        'of glasses with draft Kirin. He saw Case and smiled, his teeth a webwork of',
        'East European steel and brown decay. Case found a place at the bar, between the',
        'unlikely tan on one of Lonny Zone\'s whores and the crisp naval uniform of a tall',
        'African whose cheekbones were ridged with precise rows of tribal scars. `Wage was',
        'in here early, with two joeboys,\' Ratz said, shoving a draft across the bar with',
        'his good hand. `Maybe some business with you, Case?\'',
        '',
        'Case shrugged. The girl to his right giggled and nudged him.',
        'The bartender\'s smile widened. His ugliness was the stuff of legend. In an age of',
        'affordable beauty, there was something heraldic about his lack of it. The antique',
        'arm whined as he reached for another mug.',
        '',
        'From Neuromancer by William Gibson',
        ''
    ];

    line = this.content[0].split(' ');

    graphics;
    text3;
    text2;
    text1;

    create ()
    {
        this.text1 = this.add.text(100, 100, 'The');

        this.text2 = this.add.text(100, 200, 'The', { fontFamily: 'Arial', fontSize: 64, color: '#00ff00' });

        this.text3 = this.add.text(100, 400, 'The', { fontFamily: 'Arial Black', fontSize: 74, color: '#c51b7d' });
        this.text3.setStroke('#de77ae', 16).setShadow(2, 2, '#333333', 2, true, true);

        this.graphics = this.add.graphics();

        this.time.addEvent({
            delay: 500, callback: function ()
            {

                const word = this.getWord();

                this.text1.setText(word);
                this.text2.setText(word);
                this.text3.setText(word);

            }, callbackScope: this, loop: true
        });
    }

    update ()
    {
        this.graphics.clear();

        this.graphics.lineStyle(1, 0xff0000, 1);

        this.graphics.strokeRectShape(this.text1.getBounds());
        this.graphics.strokeRectShape(this.text2.getBounds());
        this.graphics.strokeRectShape(this.text3.getBounds());
    }

    getWord ()
    {
        this.c++;

        if (this.c === this.line.length)
        {
            this.c = 0;

            this.i++;

            if (this.i === this.content.length)
            {
                this.i = 0;
            }

            this.line = this.content[this.i].split(' ');
        }

        return this.line[this.c];
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    backgroundColor: '#8d8d8d',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > text] text gradient ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('lulu', 'assets/pics/shocktroopers-lulu2.png');
    }

    create ()
    {
        this.add.image(790, 600, 'lulu').setOrigin(1);

        const text = this.add.text(25, 250, 'Gradient', { fontFamily: 'Arial Black', fontSize: 82 });
        text.setStroke('#000000', 4);

        //  Apply the gradient fill.
        const gradient = text.context.createLinearGradient(0, 0, 0, text.height);
        gradient.addColorStop(0, '#111111');
        gradient.addColorStop(0.5, '#ffffff');
        gradient.addColorStop(0.5, '#aaaaaa');
        gradient.addColorStop(1, '#111111');

        text.setFill(gradient);

    }
}

const config = {
    type: Phaser.CANVAS,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    backgroundColor: 0xbdbdbd,
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > text] text key ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const t = this.add.text(100, 100, 'Phaser');

        console.log(t);
    }
}

const config = {
    type: Phaser.CANVAS,
    width: 800,
    height: 600,
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > text] text metrics ==========
class Example extends Phaser.Scene
{
    create ()
    {

        //  If you provide the Text Metrics in the Text Config then you can
        //  avoid it having to create a canvas, draw to it, then scan the canvas,
        //  in order to calculate the metrics internally.
        const config1 = {
            x: 100,
            y: 100,
            text: 'Phaser III',
            style: {
                fontSize: '48px',
                fontFamily: 'Arial',
                color: '#ffffff',
                metrics: {
                    ascent: 45,
                    descent: 10,
                    fontSize: 55
                }
            }
        };

        const text = this.make.text(config1);

        //  You can get the metrics from a Text object by doing this:

        console.log(text.getTextMetrics());

        console.log(text.toJSON());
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


// ========== [game objects > text] text origin ==========
class Example extends Phaser.Scene
{
    i = 0;
    text;

    create ()
    {
        const graphics = this.add.graphics();

        this.text = this.add.text(400, 300, 'Phaser 3 - 0', { fontFamily: 'Arial', fontSize: 64, color: '#ffff00' });

        this.text.setOrigin(0.5);

        //  Draw grid lines

        graphics.lineStyle(2, 0x00ff00, 0.5);

        graphics.beginPath();

        graphics.moveTo(400, 0);
        graphics.lineTo(400, 600);

        graphics.moveTo(0, 300);
        graphics.lineTo(800, 300);

        graphics.strokePath();

        graphics.closePath();
    }

    update ()
    {
        this.i++;
        this.text.setText(`Phaser 3 - ${this.i.toString()}`);
        this.text.rotation += 0.01;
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


// ========== [game objects > text] text padding ==========
class Example extends Phaser.Scene
{
    create ()
    {
        const style = {
            fontSize: '32px',
            fontFamily: 'Arial',
            color: '#ffffff',
            backgroundColor: '#ff00ff'
        };

        //  16px padding around all sides
        this.add.text(100, 10, 'Phaser', style).setPadding(16);

        //  64px horizontal padding and 16px vertical padding
        this.add.text(100, 110, 'Phaser', style).setPadding(64, 16);

        //  The same again but specified in an object
        this.add.text(100, 210, 'Phaser', style).setPadding({ x: 64, y: 16 });

        //  16px vertical padding, 48px on the left and 128px on the right
        this.add.text(100, 310, 'Phaser', style).setPadding({ y: 16, left: 48, right: 128 });

        //  32px horizontal padding, 4px on the top and 16px on the bottom
        this.add.text(100, 410, 'Phaser', style).setPadding({ x: 32, top: 4, bottom: 16 });

        //  Different values for each side
        this.add.text(100, 510, 'Phaser', style).setPadding({ left: 8, right: 128, top: 0, bottom: 32 });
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


// ========== [game objects > text] text with fallback font ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.add.text(100, 100, 'Hello World', { fontFamily: 'Verdana, "Times New Roman", Tahoma, serif', fontSize: 64, color: '#ffffff' });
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


// ========== [game objects > text] to json ==========
class Example extends Phaser.Scene
{
    create ()
    {
        //  Implicit values
        const textConfig = {
            x: 100,
            y: 100,
            text: 'Phaser 3\ntoJSON',
            style: {
                font: '64px Arial',
                fill: '#ffffff',
                align: 'center',
                backgroundColor: '#ff00ff'
            }
        };

        const text = this.make.text(textConfig);

        console.log(text.toJSON());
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


// ========== [game objects > text] word wrap by callback ==========
class Example extends Phaser.Scene
{
    create ()
    {
        this.make.text({
            x: 400,
            y: 300,
            text: 'The sky above the port was the color of television, tuned to a dead channel.',
            origin: 0.5,
            style: {
                font: 'bold 30px Arial',
                fill: 'white',
                wordWrap: { callback: this.wordWrap, scope: this }
            }
        });
    }

    wordWrap (text, textObject)
    {
        // First parameter will be the string that needs to be wrapped
        // Second parameter will be the Text game object that is being wrapped currently

        // This wrap just puts each word on a separate line, but you could inject your own
        // language-specific logic here.
        const words = text.split(' ');

        // You can return either an array of individual lines or a string with line breaks (e.g. \n) in
        // the correct place.
        return words;
    }
}

const config = {
    type: Phaser.CANVAS,
    width: 800,
    height: 600,
    backgroundColor: '#0072bc',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


// ========== [game objects > text] word wrap by width ==========
class Example extends Phaser.Scene
{
    create ()
    {
        // Basic text wrapping based on width.
        this.make.text({
            x: 400,
            y: 100,
            text: 'The sky above the port was the color of television, tuned to a dead channel.',
            origin: { x: 0.5, y: 0.5 },
            style: {
                font: 'bold 25px Arial',
                fill: 'white',
                wordWrap: { width: 300 }
            }
        });

        // Basic wrap will NOT touch the whitespace in your text.
        this.make.text({
            x: 400,
            y: 250,
            text: '        Basic wrapping:        look        at        all        this        weird         space        ',
            origin: { x: 0.5, y: 0.5 },
            style: {
                font: 'bold 25px Arial',
                fill: 'white',
                wordWrap: { width: 300 }
            }
        });

        // Advanced wrap will collapse neighboring spaces into a single space and trim whitespace from
        // the start and end of each line.
        this.make.text({
            x: 400,
            y: 375,
            text: '        Advanced wrapping:        space        collapses        and        is        trimmed        ',
            origin: { x: 0.5, y: 0.5 },
            style: {
                font: 'bold 25px Arial',
                fill: 'white',
                wordWrap: { width: 300, useAdvancedWrap: true }
            }
        });

        // The advanced word wrapping algorithm will also break words that are longer than the specified
        // wrap width
        this.make.text({
            x: 400,
            y: 500,
            text: 'Long word incoming: Supercalifragilisticexpialidocious!',
            origin: { x: 0.5, y: 0.5 },
            style: {
                font: 'bold 25px Arial',
                fill: 'white',
                wordWrap: { width: 300, useAdvancedWrap: true }
            }
        });
    }
}

const config = {
    type: Phaser.CANVAS,
    width: 800,
    height: 600,
    backgroundColor: '#0072bc',
    parent: 'phaser-example',
    scene: Example
};

const game = new Phaser.Game(config);


