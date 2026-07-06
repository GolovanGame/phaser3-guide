// ========== [game objects > video] change video source ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.intro;
        this.debug;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('mountains', 'assets/video/mountains.mp4', true);
        this.load.video('pumpkins', 'assets/video/pumpkins.mp4', true);
    }

    create ()
    {
        //  960 x 540
        this.intro = this.add.video(0, 0, 'pumpkins').setOrigin(0);

        this.intro.on('locked', () => {

            let message = this.add.text(480, 100, 'Click to play video', { font: '32px Courier', fill: '#00ff00' }).setShadow(1, 1).setOrigin(0.5);

            this.intro.on('unlocked', () => {

                message.destroy();

            });

        });

        this.intro.play(true);

        this.debug = this.add.text(10, 10, '', { font: '22px Courier', fill: '#ffffff' }).setShadow(1, 1);

        //  Listen for the 'play' event to create our input handler
        this.intro.once('play', () => {

            this.input.on('pointerdown', () => {

                if (this.intro.getVideoKey() === 'pumpkins')
                {
                    this.intro.changeSource('mountains', true, true);
                }
                else
                {
                    this.intro.changeSource('pumpkins', true, true);
                }

            });

        });
    }

    update ()
    {
        this.debug.setText([
            'Current Time: ' + this.intro.getCurrentTime() + ' / ' + this.intro.getDuration(),
            'Click to change video'
        ]);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 960,
    height: 540,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > video] get first video frame ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('spaceace', 'assets/video/spaceace.mp4');
        this.load.image('play', 'assets/ui/play-button.png');
    }

    create ()
    {
        const intro = this.add.video(640, 360, 'spaceace');

        //  Get the first frame of the video to display behind our Play button
        intro.getFirstFrame();

        const playButton = this.add.image(640, 360, 'play').setInteractive();

        playButton.once('pointerdown', () => {

            intro.play();

            playButton.setVisible(false);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > video] load video from url ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        //  Here we create our video Game Object and then we call `loadURL` to load the video in.
        const video = this.add.video(640, 360);

        video.loadURL('assets/video/tunnel.mp4', true);

        video.play(true);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > video] loop video ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/space3.png');
        this.load.video('astronaut', 'assets/video/astronaut.webm', true);
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const intro = this.add.video(400, 300, 'astronaut');

        intro.on('locked', () => {

            let message = this.add.text(400, 100, 'Click to play video', { font: '32px Courier', fill: '#00ff00' }).setShadow(1, 1).setOrigin(0.5);

            intro.on('unlocked', () => {

                message.destroy();

            });

        });

        let loops = 0;
        let counter = this.add.text(400, 550, 'Loops: 0', { font: '32px Courier', fill: '#ffffff' }).setOrigin(0.5);

        intro.on('loop', () => {

            loops++;

            counter.setText('Loops: ' + loops);

        });

        intro.play(true);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#00002d',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > video] multiple video instances ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('mountains', 'assets/video/mountains.mp4', true);
    }

    create ()
    {
        const vid1 = this.add.video(0, 0, 'mountains').setOrigin(0).setScale(0.5);
        const vid2 = this.add.video(480, 0, 'mountains').setOrigin(0).setScale(0.5);
        const vid3 = this.add.video(0, 270, 'mountains').setOrigin(0).setScale(0.5);
        const vid4 = this.add.video(480, 270, 'mountains').setOrigin(0).setScale(0.5);

        //  The same video playing at different offsets
        vid1.play(true);
        vid2.play(true, 8.0);
        vid3.play(true, 16.0);
        vid4.play(true, 20.0);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 960,
    height: 540,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > video] multiple videos ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('fireworks', 'assets/video/fireworks.mp4', true);
        this.load.video('pumpkins', 'assets/video/pumpkins.mp4', true);
        this.load.video('underwater', 'assets/video/underwater.mp4', true);
        this.load.video('river', 'assets/video/river.mp4', true);
    }

    create ()
    {
        const vid1 = this.add.video(0, 0, 'pumpkins').setOrigin(0, 0).play(true);

        vid1.once('play', () => {

            vid1.setDisplaySize(400, 300);

        });

        const vid2 = this.add.video(400, 0, 'fireworks').setOrigin(0, 0).play(true);

        vid2.once('play', () => {

            vid2.setDisplaySize(400, 300);

        });

        const vid3 = this.add.video(0, 300, 'underwater').setOrigin(0, 0).play(true);

        vid3.once('play', () => {

            vid3.setDisplaySize(400, 300);

        });

        const vid4 = this.add.video(400, 300, 'river').setOrigin(0, 0).play(true);

        vid4.once('play', () => {

            vid4.setDisplaySize(400, 300);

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

let game = new Phaser.Game(config);


// ========== [game objects > video] on complete event ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('flight', 'assets/video/endless-flight.mp4', true);
    }

    create ()
    {
        const intro = this.add.video(400, 300, 'flight');

        intro.on('complete', () => {

            let message = this.add.text(400, 30, 'Video Completed - Click to restart', { font: '22px Courier', fill: '#ffffff' }).setOrigin(0.5);

            this.input.once('pointerdown', () => {

                message.destroy();

                intro.play();

            });

        });

        intro.play();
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


// ========== [game objects > video] play video ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('spaceace', 'assets/video/spaceace.mp4');
    }

    create ()
    {
        const intro = this.add.video(640, 360, 'spaceace');

        //  Depending on browser settings video playback is locked
        //  from autoplaying because this video has audio.

        //  Catch the event here. Playback will start
        //  as soon as you click on the game (regardless if you have a
        //  click handler or not). Here we use it to display a message.

        intro.on('locked', () => {

            let message = this.add.text(640, 100, 'Click to play video', { font: '32px Courier', fill: '#00ff00' }).setShadow(1, 1).setOrigin(0.5);

            intro.on('unlocked', () => {

                message.destroy();

            });

        });

        intro.play();

        //  Listen for the 'play' event to create our pause/resume handler
        intro.once('play', () => {

            this.input.on('pointerdown', () => {

                if (intro.isPlaying())
                {
                    intro.pause();
                }
                else
                {
                    intro.resume();
                }

            });

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > video] stream video from webcam ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/pics/purple-bars.jpg');
        this.load.image('monitor', 'assets/pics/commodore1084.png');
    }

    create ()
    {
        this.add.image(440, 340, 'bg');

        const text = this.add.text(440, 40, 'Connecting to Webcam ...', { font: '32px Courier', fill: '#00ff00' }).setShadow(1, 1).setDepth(1).setOrigin(0.5);

        const video = this.add.video(82, 76).setOrigin(0).setVisible(false);

        video.on('locked', () => {
            text.setText('Click to unlock video');
        });

        video.on('play', () => {
            text.setVisible(false);
        });

        video.once('created', () => {

            //  Resize the video stream to fit our monitor once the texture has been created
            video.setDisplaySize(716, 504).setVisible(true);

        });

        navigator.mediaDevices.getUserMedia({ video: true, audio: false }).then((stream) => {

            video.loadMediaStream(stream, true);

            video.play();

        })
        .catch((err) => {

            text.setText(`Error: ${err}`);

        });

        this.add.image(440, 340, 'monitor');
    }
}

const config = {
    type: Phaser.AUTO,
    width: 880,
    height: 680,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > video] transparent video ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.analyser;
        this.dataArray;
        this.bufferLength;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('robot', 'assets/video/robot-dance.webm');
        this.load.audio('tune', 'assets/audio/aquakitty-kittyrock.m4a');
        this.load.glsl('gridback', 'assets/shaders/gridback.frag');
    }

    create ()
    {
        const text = this.add.text(10, 10, 'Click to start', { font: '16px Courier', fill: '#00ff00' });

        let analyser = this.sound.context.createAnalyser();

        this.sound.masterVolumeNode.connect(analyser);

        analyser.connect(this.sound.context.destination);

        analyser.smoothingTimeConstant = 1;

        this.bufferLength = analyser.frequencyBinCount;

        this.dataArray = new Uint8Array(this.bufferLength);

        this.analyser = analyser;

        this.input.once('pointerdown', () => {

            text.destroy();

            this.sound.play('tune', { loop: true });

            // this.add.shader('GridBack', 512, 300, 1024, 600);
            this.add.shader({
                name: 'GridBack',
                fragmentKey: 'gridback',
                initialUniforms: {
                    resolution: [ 1024, 600 ]
                },
                setupUniforms: (setUniform, drawingContext) => {
                    setUniform('time', this.game.loop.getDuration());
                }
            }, 512, 300, 1024, 600);

            this.graphics = this.add.graphics();

            this.add.video(512, 300, 'robot').play(true);

        });
    }

    update ()
    {
        if (!this.graphics)
        {
            return;
        }

        this.analyser.getByteTimeDomainData(this.dataArray);

        this.graphics.clear();
        this.graphics.lineStyle(2, 0x00ff00);

        this.graphics.beginPath();

        var sliceWidth = 1024 / this.bufferLength;
        var x = 0;

        for (var i = 0; i < this.bufferLength; i++)
        {
            var v = this.dataArray[i] / 128;
            var y = v * 300;

            if (i === 0)
            {
                this.graphics.moveTo(x, y);
            }
            else
            {
                this.graphics.lineTo(x, y);
            }

            x += sliceWidth;
        }

        this.graphics.lineTo(1024, 300);

        this.graphics.stroke();
    }

}

const config = {
    type: Phaser.AUTO,
    width: 1024,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > video] video as shader texture ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('trainSequence', 'assets/video/train512x256.mp4', true);
        this.load.image('noise', 'assets/tests/rgba-noise-medium.png');
        this.load.glsl('hue-shift', 'assets/shaders/hue-shift.frag');
    }

    create ()
    {
        const video = this.add.video(400, 300, 'trainSequence').setVisible(false);

        //  We're using this texture as a shader input.
        video.saveTexture('train');

        video.play(true);

        video.once('textureready', () => {

            this.add.shader({
                name: 'Hue Shift',
                fragmentKey: 'hue-shift',
                initialUniforms: {
                    resolution: [ this.scale.width, this.scale.height ],
                    iChannel0: 0,
                    iChannel1: 1
                },
                setupUniforms: (setUniform, drawingContext) => {
                    setUniform('time', this.game.loop.getDuration());
                }
            }, 400, 300, 800, 600, [ 'train', 'noise' ]);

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

let game = new Phaser.Game(config);


// ========== [game objects > video] video controls ==========
// #module
import Button from '../../libs/ui/Button.js';
import HorizontalSlider from '../../libs/ui/HorizontalSlider.js';

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.t;
        this.video;
        this.slider;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('ui', 'assets/ui/dark-ui.png', 'assets/ui/dark-ui.json');
        this.load.video('fireworks', 'assets/video/fireworks.mp4', true);
    }

    create ()
    {
        this.video = this.add.video(400, 300, 'fireworks').setLoop(true);

        this.t = this.add.text(10, 10, '', { font: '16px Courier', fill: '#00ff00' }).setShadow(1, 1);

        const button = new Button({
            scene: this,
            x: 400,
            y: 480,
            texture: 'ui',
            label: {
                text: 'Play',
                font: 'Arial',
                color: '#ffffff',
                size: 24
            },
            out: 'button-active',
            over: {
                background: 'button-over',
                label: { color: '#ffff00' }
            },
            down: {
                background: 'button-down',
                label: { color: '#ff0000' }
            }
        });

        button.on('pointerdown', () => {

            if (this.video.isPlaying())
            {
                this.video.setPaused(true);

                button.setLabel('Resume');

            }
            else if (this.video.isPaused())
            {
                this.video.setPaused(false);

                button.setLabel('Pause');
            }
            else
            {
                this.video.play(true);

                button.setLabel('Pause');
            }

        });

        this.slider = new HorizontalSlider({
            scene: this,
            x: 400,
            y: 500,
            texture: 'ui',
            min: 0,
            max: 1,
            track: {
                emptyFrame: 'track-empty',
                fullFrame: 'track-red',
                y: 55
            },
            slider: {
                upFrame: 'slider-white',
                downFrame: 'slider-red',
                y: 32,
                left: 8,
                right: 542
            },
        });

        this.slider.on('update', (slider, value) => {

            if (this.video.isPaused())
            {
                this.video.seekTo(value);
            }

        });
    }

    update ()
    {
        this.t.setText(this.video.getProgress());

        if (this.video.isPlaying())
        {
            this.slider.setSlider(this.video.getProgress());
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

let game = new Phaser.Game(config);


// ========== [game objects > video] video set current time ==========
// #module
import Button from '../../libs/ui/Button.js';

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.debug;
        this.intro;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('spaceace', 'assets/video/spaceace.mp4', true);
        this.load.atlas('ui', 'assets/ui/dark-ui.png', 'assets/ui/dark-ui.json');
    }

    create ()
    {
        this.intro = this.add.video(640, 360, 'spaceace').play(true);

        this.debug = this.add.text(640, 30, '', { font: '32px Courier', fill: '#00ff00' }).setShadow(1, 1).setOrigin(0.5);

        const button1 = new Button({
            scene: this, texture: 'ui',
            x: 1152, y: 650,
            label: {
                text: '+5 seconds',
                font: 'Arial', color: '#ffffff', size: 22
            },
            out: 'button-active',
            over: 'button-over',
            down: 'button-down'
        });

        button1.on('pointerdown', () => {

            this.intro.setPaused(true);
            this.intro.setCurrentTime('+5');

        });

        const button2 = new Button({
            scene: this, texture: 'ui',
            x: 928, y: 650,
            label: {
                text: '+1 second',
                font: 'Arial', color: '#ffffff', size: 22
            },
            out: 'button-active',
            over: 'button-over',
            down: 'button-down'
        });

        button2.on('pointerdown', () => {

            this.intro.setPaused(true);
            this.intro.setCurrentTime('+1');

        });

        const button3 = new Button({
            scene: this, texture: 'ui',
            x: 128, y: 650,
            label: {
                text: '-5 seconds',
                font: 'Arial', color: '#ffffff', size: 22
            },
            out: 'button-active',
            over: 'button-over',
            down: 'button-down'
        });

        button3.on('pointerdown', () => {

            this.intro.setPaused(true);
            this.intro.setCurrentTime('-5');

        });

        const button4 = new Button({
            scene: this, texture: 'ui',
            x: 352, y: 650,
            label: {
                text: '-1 second',
                font: 'Arial', color: '#ffffff', size: 22
            },
            out: 'button-active',
            over: 'button-over',
            down: 'button-down'
        });

        button4.on('pointerdown', () => {

            this.intro.setPaused(true);
            this.intro.setCurrentTime('-1');

        });

    }

    update ()
    {
        this.debug.setText('Current Time: ' + this.intro.getCurrentTime() + ' / ' + this.intro.getDuration());
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > video] video snapshot area ==========
// #module
import Button from '../../libs/ui/Button.js';

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('spaceace', 'assets/video/spaceace.mp4', true);
        this.load.atlas('ui', 'assets/ui/dark-ui.png', 'assets/ui/dark-ui.json');
    }

    create ()
    {
        const intro = this.add.video(0, 0, 'spaceace').setOrigin(0);

        intro.play(true);

        const grabImage = this.add.image(32, 32).setOrigin(0);

        const area = this.add.rectangle(0, 0, 320, 180).setStrokeStyle(1, 0x00ff00);

        this.input.on('pointermove', (pointer) => {

            const x = Phaser.Math.Clamp(pointer.x, 160, 1120);
            const y = Phaser.Math.Clamp(pointer.y, 90, 630);

            area.setPosition(x, y);

        });

        this.input.on('pointerdown', (pointer) => {

            const x = Phaser.Math.Clamp(pointer.x, 160, 1120);
            const y = Phaser.Math.Clamp(pointer.y, 90, 630);

            area.setPosition(x, y);

            let snap = intro.snapshotArea(area.x - 160, area.y - 90, 320, 180);

            grabImage.setTexture(snap);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    antialiasGL: false,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > video] video snapshot ==========
// #module
import Button from '../../libs/ui/Button.js';

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('spaceace', 'assets/video/spaceace.mp4', true);
        this.load.atlas('ui', 'assets/ui/dark-ui.png', 'assets/ui/dark-ui.json');
    }

    create ()
    {
        const intro = this.add.video(0, 0, 'spaceace').setScale(0.5).setOrigin(0);

        intro.play(true);

        const speed1 = new Button({
            scene: this, texture: 'ui',
            x: 1152, y: 410,
            label: {
                text: 'x2 Speed',
                font: 'Arial', color: '#ffffff', size: 22
            },
            out: 'button-active',
            over: 'button-over',
            down: 'button-down'
        });

        speed1.on('pointerdown', () => {

            intro.setPlaybackRate(2);

        });

        const speed2 = new Button({
            scene: this, texture: 'ui',
            x: 928, y: 410,
            label: {
                text: 'x1 Speed',
                font: 'Arial', color: '#ffffff', size: 22
            },
            out: 'button-active',
            over: 'button-over',
            down: 'button-down'
        });

        speed2.on('pointerdown', () => {

            intro.setPlaybackRate(1);

        });

        const speed3 = new Button({
            scene: this, texture: 'ui',
            x: 704, y: 410,
            label: {
                text: 'x0.5 Speed',
                font: 'Arial', color: '#ffffff', size: 22
            },
            out: 'button-active',
            over: 'button-over',
            down: 'button-down'
        });

        speed3.on('pointerdown', () => {

            intro.setPlaybackRate(0.5);

        });

        // const grabImage = this.add.image(640, 0).setScale(0.5).setOrigin(0);
        const grabImage = this.add.image(640, 0).setOrigin(0);

        const grab = new Button({
            scene: this, texture: 'ui',
            x: 128, y: 410,
            label: {
                text: 'Take Snapshot',
                font: 'Arial', color: '#ffffff', size: 22
            },
            out: 'button-active',
            over: 'button-over',
            down: 'button-down'
        });

        grab.on('pointerdown', () => {

            let snap = intro.snapshot(1280 / 2, 720 / 2);

            grabImage.setTexture(snap);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 470,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > video] video to sprites ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.rt;
        this.gos = [];
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('skeletonSequence', 'assets/video/skeleton.webm', true);
        this.load.audio('tune', 'assets/audio/mag-overkill.m4a');
        this.load.glsl('Fire Buffer A', 'assets/shaders/fire-buffer-a.frag');
        this.load.glsl('Fire Buffer B', 'assets/shaders/fire-buffer-b.frag');
        this.load.glsl('Fire', 'assets/shaders/fire.frag');
        this.load.image('graveyard', 'assets/tests/graveyard.png');
    }

    create ()
    {
        const text = this.add.text(400, 300, 'Click to start', { font: '24px Courier', fill: '#00ff00' }).setOrigin(0.5);

        this.input.once('pointerdown', () => {

            text.destroy();

            this.buildScene();

            this.sound.play('tune', { loop: true });

        });
    }

    buildScene ()
    {
        //  Here's the Dynamic Texture
        this.rt = this.textures.addDynamicTexture('videoBuffer', 1024, 1024);

        //  The Fire Buffer A shader.
        this.bufferA = this.add.shader({
            name: 'Fire Buffer A',
            fragmentKey: 'Fire Buffer A',
            initialUniforms: {
                iChannel0: 0,
                iChannel1: 1
            },
            setupUniforms: (setUniform, drawingContext) => {
                setUniform('time', this.game.loop.getDuration());
            }
        }, 0, 0, 1024, 1024).setRenderToTexture("FireBufferA");

        //  The Fire Buffer B shader.
        this.bufferB = this.add.shader({
            name: 'Fire Buffer B',
            fragmentKey: 'Fire Buffer B',
            initialUniforms: {
                iChannel0: 0,
                iChannel1: 1
            }
        }, 0, 0, 1024, 1024).setRenderToTexture("FireBufferB");

        //  The final shader. It will render to a texture called 'FireShader'
        //  and will use the two buffers as its input textures.
        this.shader = this.add.shader({
            name: 'Fire',
            fragmentKey: 'Fire',
            initialUniforms: {
                iChannel0: 0,
                iChannel1: 1
            }
        }, 0, 0, 1024, 1024).setRenderToTexture('FireShader');

        //  Hook the sampler2D uniforms up for the multi-pass:

        this.bufferA.setTextures([ 'videoBuffer', 'FireBufferB' ]);
        this.bufferB.setTextures([ 'FireShader', 'FireBufferA' ]);
        this.shader.setTextures([ 'FireBufferA', 'FireBufferB' ]);

        //  This image just holds the output of the Shader so we can see it on-screen
        this.add.image(400, 216, 'graveyard');

        this.add.image(0, 0, 'FireShader').setOrigin(0);

        this.vid = this.add.video(400, 350, 'skeletonSequence').setDepth(1);

        this.vid.saveTexture('skeleton');

        this.vid.play(true);

        this.vid.once('textureready', () => {

            for (let i = 0; i < 11; i++)
            {
                let skelly = this.add.image(80 * i, 250, 'skeleton').setScale(0.2);

                //  Blends the skeleton feet nicely into the background
                skelly.setAlpha(1, 1, 0.2, 0.2);
            }

            for (let i = 0; i < 10; i++)
            {
                let skelly = this.add.image(100 * i, 380, 'skeleton').setScale(0.5);

                //  Blends the skeleton feet nicely into the background
                skelly.setAlpha(1, 1, 0.2, 0.2);
            }

        });
    }

    update ()
    {
        if (this.rt)
        {
            this.rt.clear();
            this.rt.draw(this.vid, 0, 0);
            this.rt.render();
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

let game = new Phaser.Game(config);


// ========== [game objects > video] video transition ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.effect1;
        this.effect2;

        this.transition;
        this.transitionIn = false;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('fireworks', 'assets/video/fireworks.mp4', true);
        this.load.video('transition', 'assets/video/colorful-smoke-transition.webm', true);
        this.load.glsl('Ghosts', 'assets/shaders/ghosts.frag');
    }

    create ()
    {
        //  Our two effects - a shader and a video

        this.effect1 = this.add.shader({
            name: 'Ghosts',
            fragmentKey: 'Ghosts',
            initialUniforms: {
                resolution: [ 1024, 600 ]
            },
            setupUniforms: (setUniform, drawingContext) => {
                setUniform('time', this.game.loop.getDuration());
            }
        }, 512, 300, 1024, 600);
        this.effect2 = this.add.video(512, 300, 'fireworks').play(true).setVisible(false);

        //  The transition video, it's a transparent WebM, so will only work in browsers that support this

        this.transition = this.add.video(512, 300, 'transition');

        let startTransition = () => {

            this.time.addEvent({
                delay: 3000,
                callback: () => {
                    this.transitionIn = true;
                    this.transition.play();
                }
            });

        };

        this.transition.on('complete', startTransition);

        startTransition();
    }

    update ()
    {
        //  In the video the transition is fully covering the screen at 50% through,
        //  so at that point, we swap the two effects over:

        if (this.transitionIn && this.transition.getProgress() >= 0.5)
        {
            if (!this.effect1.visible)
            {
                this.effect1.setVisible(true);
                this.effect2.setVisible(false);
            }
            else
            {
                this.effect1.setVisible(false);
                this.effect2.setVisible(true);
            }

            this.transitionIn = false;
        }
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1024,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > video] change video source ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.intro;
        this.debug;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('mountains', 'assets/video/mountains.mp4', true);
        this.load.video('pumpkins', 'assets/video/pumpkins.mp4', true);
    }

    create ()
    {
        //  960 x 540
        this.intro = this.add.video(0, 0, 'pumpkins').setOrigin(0);

        this.intro.on('locked', () => {

            let message = this.add.text(480, 100, 'Click to play video', { font: '32px Courier', fill: '#00ff00' }).setShadow(1, 1).setOrigin(0.5);

            this.intro.on('unlocked', () => {

                message.destroy();

            });

        });

        this.intro.play(true);

        this.debug = this.add.text(10, 10, '', { font: '22px Courier', fill: '#ffffff' }).setShadow(1, 1);

        //  Listen for the 'play' event to create our input handler
        this.intro.once('play', () => {

            this.input.on('pointerdown', () => {

                if (this.intro.getVideoKey() === 'pumpkins')
                {
                    this.intro.changeSource('mountains', true, true);
                }
                else
                {
                    this.intro.changeSource('pumpkins', true, true);
                }

            });

        });
    }

    update ()
    {
        this.debug.setText([
            'Current Time: ' + this.intro.getCurrentTime() + ' / ' + this.intro.getDuration(),
            'Click to change video'
        ]);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 960,
    height: 540,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > video] get first video frame ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('spaceace', 'assets/video/spaceace.mp4');
        this.load.image('play', 'assets/ui/play-button.png');
    }

    create ()
    {
        const intro = this.add.video(640, 360, 'spaceace');

        //  Get the first frame of the video to display behind our Play button
        intro.getFirstFrame();

        const playButton = this.add.image(640, 360, 'play').setInteractive();

        playButton.once('pointerdown', () => {

            intro.play();

            playButton.setVisible(false);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    backgroundColor: '#2d2d2d',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > video] load video from url ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    create ()
    {
        //  Here we create our video Game Object and then we call `loadURL` to load the video in.
        const video = this.add.video(640, 360);

        video.loadURL('assets/video/tunnel.mp4', true);

        video.play(true);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > video] loop video ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/space3.png');
        this.load.video('astronaut', 'assets/video/astronaut.webm', true);
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        const intro = this.add.video(400, 300, 'astronaut');

        intro.on('locked', () => {

            let message = this.add.text(400, 100, 'Click to play video', { font: '32px Courier', fill: '#00ff00' }).setShadow(1, 1).setOrigin(0.5);

            intro.on('unlocked', () => {

                message.destroy();

            });

        });

        let loops = 0;
        let counter = this.add.text(400, 550, 'Loops: 0', { font: '32px Courier', fill: '#ffffff' }).setOrigin(0.5);

        intro.on('loop', () => {

            loops++;

            counter.setText('Loops: ' + loops);

        });

        intro.play(true);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#00002d',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > video] multiple video instances ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('mountains', 'assets/video/mountains.mp4', true);
    }

    create ()
    {
        const vid1 = this.add.video(0, 0, 'mountains').setOrigin(0).setScale(0.5);
        const vid2 = this.add.video(480, 0, 'mountains').setOrigin(0).setScale(0.5);
        const vid3 = this.add.video(0, 270, 'mountains').setOrigin(0).setScale(0.5);
        const vid4 = this.add.video(480, 270, 'mountains').setOrigin(0).setScale(0.5);

        //  The same video playing at different offsets
        vid1.play(true);
        vid2.play(true, 8.0);
        vid3.play(true, 16.0);
        vid4.play(true, 20.0);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 960,
    height: 540,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > video] multiple videos ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('fireworks', 'assets/video/fireworks.mp4', true);
        this.load.video('pumpkins', 'assets/video/pumpkins.mp4', true);
        this.load.video('underwater', 'assets/video/underwater.mp4', true);
        this.load.video('river', 'assets/video/river.mp4', true);
    }

    create ()
    {
        const vid1 = this.add.video(0, 0, 'pumpkins').setOrigin(0, 0).play(true);

        vid1.once('play', () => {

            vid1.setDisplaySize(400, 300);

        });

        const vid2 = this.add.video(400, 0, 'fireworks').setOrigin(0, 0).play(true);

        vid2.once('play', () => {

            vid2.setDisplaySize(400, 300);

        });

        const vid3 = this.add.video(0, 300, 'underwater').setOrigin(0, 0).play(true);

        vid3.once('play', () => {

            vid3.setDisplaySize(400, 300);

        });

        const vid4 = this.add.video(400, 300, 'river').setOrigin(0, 0).play(true);

        vid4.once('play', () => {

            vid4.setDisplaySize(400, 300);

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

let game = new Phaser.Game(config);


// ========== [game objects > video] on complete event ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('flight', 'assets/video/endless-flight.mp4', true);
    }

    create ()
    {
        const intro = this.add.video(400, 300, 'flight');

        intro.on('complete', () => {

            let message = this.add.text(400, 30, 'Video Completed - Click to restart', { font: '22px Courier', fill: '#ffffff' }).setOrigin(0.5);

            this.input.once('pointerdown', () => {

                message.destroy();

                intro.play();

            });

        });

        intro.play();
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


// ========== [game objects > video] play video ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('spaceace', 'assets/video/spaceace.mp4');
    }

    create ()
    {
        const intro = this.add.video(640, 360, 'spaceace');

        //  Depending on browser settings video playback is locked
        //  from autoplaying because this video has audio.

        //  Catch the event here. Playback will start
        //  as soon as you click on the game (regardless if you have a
        //  click handler or not). Here we use it to display a message.

        intro.on('locked', () => {

            let message = this.add.text(640, 100, 'Click to play video', { font: '32px Courier', fill: '#00ff00' }).setShadow(1, 1).setOrigin(0.5);

            intro.on('unlocked', () => {

                message.destroy();

            });

        });

        intro.play();

        //  Listen for the 'play' event to create our pause/resume handler
        intro.once('play', () => {

            this.input.on('pointerdown', () => {

                if (intro.isPlaying())
                {
                    intro.pause();
                }
                else
                {
                    intro.resume();
                }

            });

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > video] stream video from webcam ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/pics/purple-bars.jpg');
        this.load.image('monitor', 'assets/pics/commodore1084.png');
    }

    create ()
    {
        this.add.image(440, 340, 'bg');

        const text = this.add.text(440, 40, 'Connecting to Webcam ...', { font: '32px Courier', fill: '#00ff00' }).setShadow(1, 1).setDepth(1).setOrigin(0.5);

        const video = this.add.video(82, 76).setOrigin(0).setVisible(false);

        video.on('locked', () => {
            text.setText('Click to unlock video');
        });

        video.on('play', () => {
            text.setVisible(false);
        });

        video.once('created', () => {

            //  Resize the video stream to fit our monitor once the texture has been created
            video.setDisplaySize(716, 504).setVisible(true);

        });

        navigator.mediaDevices.getUserMedia({ video: true, audio: false }).then((stream) => {

            video.loadMediaStream(stream, true);

            video.play();

        })
        .catch((err) => {

            text.setText(`Error: ${err}`);

        });

        this.add.image(440, 340, 'monitor');
    }
}

const config = {
    type: Phaser.AUTO,
    width: 880,
    height: 680,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > video] transparent video ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.analyser;
        this.dataArray;
        this.bufferLength;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('robot', 'assets/video/robot-dance.webm');
        this.load.audio('tune', 'assets/audio/aquakitty-kittyrock.m4a');
        this.load.glsl('gridback', 'assets/shaders/gridback.frag');
    }

    create ()
    {
        const text = this.add.text(10, 10, 'Click to start', { font: '16px Courier', fill: '#00ff00' });

        let analyser = this.sound.context.createAnalyser();

        this.sound.masterVolumeNode.connect(analyser);

        analyser.connect(this.sound.context.destination);

        analyser.smoothingTimeConstant = 1;

        this.bufferLength = analyser.frequencyBinCount;

        this.dataArray = new Uint8Array(this.bufferLength);

        this.analyser = analyser;

        this.input.once('pointerdown', () => {

            text.destroy();

            this.sound.play('tune', { loop: true });

            // this.add.shader('GridBack', 512, 300, 1024, 600);
            this.add.shader({
                name: 'GridBack',
                fragmentKey: 'gridback',
                initialUniforms: {
                    resolution: [ 1024, 600 ]
                },
                setupUniforms: (setUniform, drawingContext) => {
                    setUniform('time', this.game.loop.getDuration());
                }
            }, 512, 300, 1024, 600);

            this.graphics = this.add.graphics();

            this.add.video(512, 300, 'robot').play(true);

        });
    }

    update ()
    {
        if (!this.graphics)
        {
            return;
        }

        this.analyser.getByteTimeDomainData(this.dataArray);

        this.graphics.clear();
        this.graphics.lineStyle(2, 0x00ff00);

        this.graphics.beginPath();

        var sliceWidth = 1024 / this.bufferLength;
        var x = 0;

        for (var i = 0; i < this.bufferLength; i++)
        {
            var v = this.dataArray[i] / 128;
            var y = v * 300;

            if (i === 0)
            {
                this.graphics.moveTo(x, y);
            }
            else
            {
                this.graphics.lineTo(x, y);
            }

            x += sliceWidth;
        }

        this.graphics.lineTo(1024, 300);

        this.graphics.stroke();
    }

}

const config = {
    type: Phaser.AUTO,
    width: 1024,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > video] video as shader texture ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('trainSequence', 'assets/video/train512x256.mp4', true);
        this.load.image('noise', 'assets/tests/rgba-noise-medium.png');
        this.load.glsl('hue-shift', 'assets/shaders/hue-shift.frag');
    }

    create ()
    {
        const video = this.add.video(400, 300, 'trainSequence').setVisible(false);

        //  We're using this texture as a shader input.
        video.saveTexture('train');

        video.play(true);

        video.once('textureready', () => {

            this.add.shader({
                name: 'Hue Shift',
                fragmentKey: 'hue-shift',
                initialUniforms: {
                    resolution: [ this.scale.width, this.scale.height ],
                    iChannel0: 0,
                    iChannel1: 1
                },
                setupUniforms: (setUniform, drawingContext) => {
                    setUniform('time', this.game.loop.getDuration());
                }
            }, 400, 300, 800, 600, [ 'train', 'noise' ]);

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

let game = new Phaser.Game(config);


// ========== [game objects > video] video controls ==========
// #module
import Button from '../../libs/ui/Button.js';
import HorizontalSlider from '../../libs/ui/HorizontalSlider.js';

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.t;
        this.video;
        this.slider;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.atlas('ui', 'assets/ui/dark-ui.png', 'assets/ui/dark-ui.json');
        this.load.video('fireworks', 'assets/video/fireworks.mp4', true);
    }

    create ()
    {
        this.video = this.add.video(400, 300, 'fireworks').setLoop(true);

        this.t = this.add.text(10, 10, '', { font: '16px Courier', fill: '#00ff00' }).setShadow(1, 1);

        const button = new Button({
            scene: this,
            x: 400,
            y: 480,
            texture: 'ui',
            label: {
                text: 'Play',
                font: 'Arial',
                color: '#ffffff',
                size: 24
            },
            out: 'button-active',
            over: {
                background: 'button-over',
                label: { color: '#ffff00' }
            },
            down: {
                background: 'button-down',
                label: { color: '#ff0000' }
            }
        });

        button.on('pointerdown', () => {

            if (this.video.isPlaying())
            {
                this.video.setPaused(true);

                button.setLabel('Resume');

            }
            else if (this.video.isPaused())
            {
                this.video.setPaused(false);

                button.setLabel('Pause');
            }
            else
            {
                this.video.play(true);

                button.setLabel('Pause');
            }

        });

        this.slider = new HorizontalSlider({
            scene: this,
            x: 400,
            y: 500,
            texture: 'ui',
            min: 0,
            max: 1,
            track: {
                emptyFrame: 'track-empty',
                fullFrame: 'track-red',
                y: 55
            },
            slider: {
                upFrame: 'slider-white',
                downFrame: 'slider-red',
                y: 32,
                left: 8,
                right: 542
            },
        });

        this.slider.on('update', (slider, value) => {

            if (this.video.isPaused())
            {
                this.video.seekTo(value);
            }

        });
    }

    update ()
    {
        this.t.setText(this.video.getProgress());

        if (this.video.isPlaying())
        {
            this.slider.setSlider(this.video.getProgress());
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

let game = new Phaser.Game(config);


// ========== [game objects > video] video set current time ==========
// #module
import Button from '../../libs/ui/Button.js';

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.debug;
        this.intro;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('spaceace', 'assets/video/spaceace.mp4', true);
        this.load.atlas('ui', 'assets/ui/dark-ui.png', 'assets/ui/dark-ui.json');
    }

    create ()
    {
        this.intro = this.add.video(640, 360, 'spaceace').play(true);

        this.debug = this.add.text(640, 30, '', { font: '32px Courier', fill: '#00ff00' }).setShadow(1, 1).setOrigin(0.5);

        const button1 = new Button({
            scene: this, texture: 'ui',
            x: 1152, y: 650,
            label: {
                text: '+5 seconds',
                font: 'Arial', color: '#ffffff', size: 22
            },
            out: 'button-active',
            over: 'button-over',
            down: 'button-down'
        });

        button1.on('pointerdown', () => {

            this.intro.setPaused(true);
            this.intro.setCurrentTime('+5');

        });

        const button2 = new Button({
            scene: this, texture: 'ui',
            x: 928, y: 650,
            label: {
                text: '+1 second',
                font: 'Arial', color: '#ffffff', size: 22
            },
            out: 'button-active',
            over: 'button-over',
            down: 'button-down'
        });

        button2.on('pointerdown', () => {

            this.intro.setPaused(true);
            this.intro.setCurrentTime('+1');

        });

        const button3 = new Button({
            scene: this, texture: 'ui',
            x: 128, y: 650,
            label: {
                text: '-5 seconds',
                font: 'Arial', color: '#ffffff', size: 22
            },
            out: 'button-active',
            over: 'button-over',
            down: 'button-down'
        });

        button3.on('pointerdown', () => {

            this.intro.setPaused(true);
            this.intro.setCurrentTime('-5');

        });

        const button4 = new Button({
            scene: this, texture: 'ui',
            x: 352, y: 650,
            label: {
                text: '-1 second',
                font: 'Arial', color: '#ffffff', size: 22
            },
            out: 'button-active',
            over: 'button-over',
            down: 'button-down'
        });

        button4.on('pointerdown', () => {

            this.intro.setPaused(true);
            this.intro.setCurrentTime('-1');

        });

    }

    update ()
    {
        this.debug.setText('Current Time: ' + this.intro.getCurrentTime() + ' / ' + this.intro.getDuration());
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > video] video snapshot area ==========
// #module
import Button from '../../libs/ui/Button.js';

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('spaceace', 'assets/video/spaceace.mp4', true);
        this.load.atlas('ui', 'assets/ui/dark-ui.png', 'assets/ui/dark-ui.json');
    }

    create ()
    {
        const intro = this.add.video(0, 0, 'spaceace').setOrigin(0);

        intro.play(true);

        const grabImage = this.add.image(32, 32).setOrigin(0);

        const area = this.add.rectangle(0, 0, 320, 180).setStrokeStyle(1, 0x00ff00);

        this.input.on('pointermove', (pointer) => {

            const x = Phaser.Math.Clamp(pointer.x, 160, 1120);
            const y = Phaser.Math.Clamp(pointer.y, 90, 630);

            area.setPosition(x, y);

        });

        this.input.on('pointerdown', (pointer) => {

            const x = Phaser.Math.Clamp(pointer.x, 160, 1120);
            const y = Phaser.Math.Clamp(pointer.y, 90, 630);

            area.setPosition(x, y);

            let snap = intro.snapshotArea(area.x - 160, area.y - 90, 320, 180);

            grabImage.setTexture(snap);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    antialiasGL: false,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > video] video snapshot ==========
// #module
import Button from '../../libs/ui/Button.js';

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('spaceace', 'assets/video/spaceace.mp4', true);
        this.load.atlas('ui', 'assets/ui/dark-ui.png', 'assets/ui/dark-ui.json');
    }

    create ()
    {
        const intro = this.add.video(0, 0, 'spaceace').setScale(0.5).setOrigin(0);

        intro.play(true);

        const speed1 = new Button({
            scene: this, texture: 'ui',
            x: 1152, y: 410,
            label: {
                text: 'x2 Speed',
                font: 'Arial', color: '#ffffff', size: 22
            },
            out: 'button-active',
            over: 'button-over',
            down: 'button-down'
        });

        speed1.on('pointerdown', () => {

            intro.setPlaybackRate(2);

        });

        const speed2 = new Button({
            scene: this, texture: 'ui',
            x: 928, y: 410,
            label: {
                text: 'x1 Speed',
                font: 'Arial', color: '#ffffff', size: 22
            },
            out: 'button-active',
            over: 'button-over',
            down: 'button-down'
        });

        speed2.on('pointerdown', () => {

            intro.setPlaybackRate(1);

        });

        const speed3 = new Button({
            scene: this, texture: 'ui',
            x: 704, y: 410,
            label: {
                text: 'x0.5 Speed',
                font: 'Arial', color: '#ffffff', size: 22
            },
            out: 'button-active',
            over: 'button-over',
            down: 'button-down'
        });

        speed3.on('pointerdown', () => {

            intro.setPlaybackRate(0.5);

        });

        // const grabImage = this.add.image(640, 0).setScale(0.5).setOrigin(0);
        const grabImage = this.add.image(640, 0).setOrigin(0);

        const grab = new Button({
            scene: this, texture: 'ui',
            x: 128, y: 410,
            label: {
                text: 'Take Snapshot',
                font: 'Arial', color: '#ffffff', size: 22
            },
            out: 'button-active',
            over: 'button-over',
            down: 'button-down'
        });

        grab.on('pointerdown', () => {

            let snap = intro.snapshot(1280 / 2, 720 / 2);

            grabImage.setTexture(snap);

        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 470,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [game objects > video] video to sprites ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.rt;
        this.gos = [];
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('skeletonSequence', 'assets/video/skeleton.webm', true);
        this.load.audio('tune', 'assets/audio/mag-overkill.m4a');
        this.load.glsl('Fire Buffer A', 'assets/shaders/fire-buffer-a.frag');
        this.load.glsl('Fire Buffer B', 'assets/shaders/fire-buffer-b.frag');
        this.load.glsl('Fire', 'assets/shaders/fire.frag');
        this.load.image('graveyard', 'assets/tests/graveyard.png');
    }

    create ()
    {
        const text = this.add.text(400, 300, 'Click to start', { font: '24px Courier', fill: '#00ff00' }).setOrigin(0.5);

        this.input.once('pointerdown', () => {

            text.destroy();

            this.buildScene();

            this.sound.play('tune', { loop: true });

        });
    }

    buildScene ()
    {
        //  Here's the Dynamic Texture
        this.rt = this.textures.addDynamicTexture('videoBuffer', 1024, 1024);

        //  The Fire Buffer A shader.
        this.bufferA = this.add.shader({
            name: 'Fire Buffer A',
            fragmentKey: 'Fire Buffer A',
            initialUniforms: {
                iChannel0: 0,
                iChannel1: 1
            },
            setupUniforms: (setUniform, drawingContext) => {
                setUniform('time', this.game.loop.getDuration());
            }
        }, 0, 0, 1024, 1024).setRenderToTexture("FireBufferA");

        //  The Fire Buffer B shader.
        this.bufferB = this.add.shader({
            name: 'Fire Buffer B',
            fragmentKey: 'Fire Buffer B',
            initialUniforms: {
                iChannel0: 0,
                iChannel1: 1
            }
        }, 0, 0, 1024, 1024).setRenderToTexture("FireBufferB");

        //  The final shader. It will render to a texture called 'FireShader'
        //  and will use the two buffers as its input textures.
        this.shader = this.add.shader({
            name: 'Fire',
            fragmentKey: 'Fire',
            initialUniforms: {
                iChannel0: 0,
                iChannel1: 1
            }
        }, 0, 0, 1024, 1024).setRenderToTexture('FireShader');

        //  Hook the sampler2D uniforms up for the multi-pass:

        this.bufferA.setTextures([ 'videoBuffer', 'FireBufferB' ]);
        this.bufferB.setTextures([ 'FireShader', 'FireBufferA' ]);
        this.shader.setTextures([ 'FireBufferA', 'FireBufferB' ]);

        //  This image just holds the output of the Shader so we can see it on-screen
        this.add.image(400, 216, 'graveyard');

        this.add.image(0, 0, 'FireShader').setOrigin(0);

        this.vid = this.add.video(400, 350, 'skeletonSequence').setDepth(1);

        this.vid.saveTexture('skeleton');

        this.vid.play(true);

        this.vid.once('textureready', () => {

            for (let i = 0; i < 11; i++)
            {
                let skelly = this.add.image(80 * i, 250, 'skeleton').setScale(0.2);

                //  Blends the skeleton feet nicely into the background
                skelly.setAlpha(1, 1, 0.2, 0.2);
            }

            for (let i = 0; i < 10; i++)
            {
                let skelly = this.add.image(100 * i, 380, 'skeleton').setScale(0.5);

                //  Blends the skeleton feet nicely into the background
                skelly.setAlpha(1, 1, 0.2, 0.2);
            }

        });
    }

    update ()
    {
        if (this.rt)
        {
            this.rt.clear();
            this.rt.draw(this.vid, 0, 0);
            this.rt.render();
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

let game = new Phaser.Game(config);


// ========== [game objects > video] video transition ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();

        this.effect1;
        this.effect2;

        this.transition;
        this.transitionIn = false;
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.video('fireworks', 'assets/video/fireworks.mp4', true);
        this.load.video('transition', 'assets/video/colorful-smoke-transition.webm', true);
        this.load.glsl('Ghosts', 'assets/shaders/ghosts.frag');
    }

    create ()
    {
        //  Our two effects - a shader and a video

        this.effect1 = this.add.shader({
            name: 'Ghosts',
            fragmentKey: 'Ghosts',
            initialUniforms: {
                resolution: [ 1024, 600 ]
            },
            setupUniforms: (setUniform, drawingContext) => {
                setUniform('time', this.game.loop.getDuration());
            }
        }, 512, 300, 1024, 600);
        this.effect2 = this.add.video(512, 300, 'fireworks').play(true).setVisible(false);

        //  The transition video, it's a transparent WebM, so will only work in browsers that support this

        this.transition = this.add.video(512, 300, 'transition');

        let startTransition = () => {

            this.time.addEvent({
                delay: 3000,
                callback: () => {
                    this.transitionIn = true;
                    this.transition.play();
                }
            });

        };

        this.transition.on('complete', startTransition);

        startTransition();
    }

    update ()
    {
        //  In the video the transition is fully covering the screen at 50% through,
        //  so at that point, we swap the two effects over:

        if (this.transitionIn && this.transition.getProgress() >= 0.5)
        {
            if (!this.effect1.visible)
            {
                this.effect1.setVisible(true);
                this.effect2.setVisible(false);
            }
            else
            {
                this.effect1.setVisible(false);
                this.effect2.setVisible(true);
            }

            this.transitionIn = false;
        }
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1024,
    height: 600,
    backgroundColor: '#000000',
    parent: 'phaser-example',
    scene: Example
};

let game = new Phaser.Game(config);


