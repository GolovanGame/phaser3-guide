// ========== [events] create event emitter ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('plush', 'assets/pics/profil-sad-plush.png');
    }

    create ()
    {
        //  Create our own EventEmitter instance
        var emitter = new Phaser.Events.EventEmitter();

        //  Set-up an event handler
        emitter.on('addImage', this.handler, this);

        //  Emit it a few times with varying arguments
        emitter.emit('addImage', 200, 300);
        emitter.emit('addImage', 400, 300);
        emitter.emit('addImage', 600, 300);
    }

    handler (x, y)
    {
        this.add.image(x, y, 'plush');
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


// ========== [events] emit scene event ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('neuro', 'assets/pics/neuromancer.jpg');
    }

    create ()
    {
        //  Here is our event listener, the 'handler' function. The 'this' argument is the context.
        this.events.on('chatsubo', this.handler, this);

        //  We'll use the Scenes own EventEmitter to dispatch our event
        this.events.emit('chatsubo');
    }

    handler ()
    {
        this.add.image(400, 300, 'neuro');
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


// ========== [events] emit using symbols ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('girl', 'assets/pics/manga-girl.png');
        this.load.image('plush', 'assets/pics/profil-sad-plush.png');
    }

    create ()
    {
        //  Our ES6 Symbols we'll use for both the handler and event emitter
        const plushSymbol = Symbol();
        const girlSymbol = Symbol();

        //  This handler will only be called once, no matter how many times the event fires
        this.events.once(plushSymbol, this.addPlushHandler, this);
        this.events.once(girlSymbol, this.addGirlHandler, this);

        this.events.emit(girlSymbol);
        this.events.emit(girlSymbol);
        this.events.emit(girlSymbol);

        this.events.emit(plushSymbol);
        this.events.emit(plushSymbol);
        this.events.emit(plushSymbol);
    }

    addPlushHandler ()
    {
        let x = Phaser.Math.Between(100, 700);
        let y = Phaser.Math.Between(0, 300);

        this.add.image(x, y, 'plush');
    }

    addGirlHandler ()
    {
        let x = Phaser.Math.Between(100, 700);
        let y = Phaser.Math.Between(300, 600);

        this.add.image(x, y, 'girl');
    }

}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [events] event arguments ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('plush', 'assets/pics/profil-sad-plush.png');
    }

    create ()
    {
        this.events.on('addImage', this.handler, this);

        //  The handler function will be sent 2 arguments: x and y

        this.events.emit('addImage', 200, 300);
        this.events.emit('addImage', 400, 300);
        this.events.emit('addImage', 600, 300);
    }

    handler (x, y)
    {
        this.add.image(x, y, 'plush');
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


// ========== [events] game object events ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('plush', 'assets/pics/profil-sad-plush.png');
    }

    create ()
    {
        //  All Game Objects can emit and receive events
        const plush1 = this.add.image(400, 300, 'plush');

        //  If the plush1 object emits the turnRed event, it will change itself to tint red
        plush1.on('turnRed', this.handler);

        //  Emit the event and pass over a reference to itself
        plush1.emit('turnRed', plush1);
    }

    handler (gameObject)
    {
        gameObject.setTint(0xff0000);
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


// ========== [events] listen to game object event ==========
let info;
let timer;
let alive = 0;

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/sky4.png');
        this.load.image('crate', 'assets/sprites/crate.png');
    }

    create ()
    {
        //  How many crates can you click on in 10 seconds?
        this.add.image(400, 300, 'bg');

        //  Create a bunch of images
        for (var i = 0; i < 64; i++)
        {
            var x = Phaser.Math.Between(0, 800);
            var y = Phaser.Math.Between(0, 600);

            var box = this.add.image(x, y, 'crate');

            //  Make them all input enabled
            box.setInteractive();

            //  The images will dispatch a 'clicked' event when they are clicked on
            box.on('clicked', this.clickHandler, this);

            alive++;
        }

        //  If a Game Object is clicked on, this event is fired.
        //  We can use it to emit the 'clicked' event on the game object itself.
        this.input.on('gameobjectup', function (pointer, gameObject)
        {
            gameObject.emit('clicked', gameObject);
        }, this);

        //  Display the game stats
        info = this.add.text(10, 10, '', { font: '48px Arial', fill: '#000000' });

        timer = this.time.addEvent({ delay: 10000, callback: this.gameOver, callbackScope: this });
    }

    update ()
    {
        info.setText('Alive: ' + alive + '\nTime: ' + Math.floor(10000 - timer.getElapsed()));
    }

    clickHandler (box)
    {
        alive--;

        box.off('clicked', this.clickHandler);
        box.input.enabled = false;
        box.setVisible(false);
    }

    gameOver ()
    {
        this.input.off('gameobjectup');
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


// ========== [events] once event ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('plush', 'assets/pics/profil-sad-plush.png');
    }

    create ()
    {
        //  This handler will only be called once, no matter how many times the event fires
        this.events.once('addImage', this.handler, this);

        //  We emit the event 3 times, but the handler is only called once
        this.events.emit('addImage');
        this.events.emit('addImage');
        this.events.emit('addImage');
    }

    handler ()
    {
        const x = Phaser.Math.Between(200, 600);
        const y = Phaser.Math.Between(200, 400);

        this.add.image(x, y, 'plush');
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


// ========== [events] turn off anonymous event handler ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('plush', 'assets/pics/profil-sad-plush.png');
    }

    create ()
    {
        let i = 0;

        this.events.on('addImage', function () {

            var x = Phaser.Math.Between(100, 700);
            var y = Phaser.Math.Between(100, 500);

            this.add.image(x, y, 'plush');

            i++;

            if (i === 5)
            {
                //  Remove the event after 5 calls.
                //  By not providing a handler it will clear ALL 'addImage' listeners.
                this.events.off('addImage');
            }

        }, this);

        //  Emit the event 10 times
        for (var e = 0; e < 10; e++)
        {
            this.events.emit('addImage');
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


// ========== [events] turn off event handler ==========
let i = 0;
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('plush', 'assets/pics/profil-sad-plush.png');
    }

    create ()
    {
        //  Call this handler.
        //  Within the handler it will disable itself after 5 calls.
        this.events.on('addImage', this.handler, this);

        //  Emit the event 10 times
        for (var i = 0; i < 10; i++)
        {
            this.events.emit('addImage');
        }
    }

    handler ()
    {
        const x = Phaser.Math.Between(100, 700);
        const y = Phaser.Math.Between(100, 500);

        this.add.image(x, y, 'plush');

        i++;

        if (i === 5)
        {
            this.events.off('addImage', this.handler);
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


// ========== [events] create event emitter ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('plush', 'assets/pics/profil-sad-plush.png');
    }

    create ()
    {
        //  Create our own EventEmitter instance
        var emitter = new Phaser.Events.EventEmitter();

        //  Set-up an event handler
        emitter.on('addImage', this.handler, this);

        //  Emit it a few times with varying arguments
        emitter.emit('addImage', 200, 300);
        emitter.emit('addImage', 400, 300);
        emitter.emit('addImage', 600, 300);
    }

    handler (x, y)
    {
        this.add.image(x, y, 'plush');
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


// ========== [events] emit scene event ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('neuro', 'assets/pics/neuromancer.jpg');
    }

    create ()
    {
        //  Here is our event listener, the 'handler' function. The 'this' argument is the context.
        this.events.on('chatsubo', this.handler, this);

        //  We'll use the Scenes own EventEmitter to dispatch our event
        this.events.emit('chatsubo');
    }

    handler ()
    {
        this.add.image(400, 300, 'neuro');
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


// ========== [events] emit using symbols ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('girl', 'assets/pics/manga-girl.png');
        this.load.image('plush', 'assets/pics/profil-sad-plush.png');
    }

    create ()
    {
        //  Our ES6 Symbols we'll use for both the handler and event emitter
        const plushSymbol = Symbol();
        const girlSymbol = Symbol();

        //  This handler will only be called once, no matter how many times the event fires
        this.events.once(plushSymbol, this.addPlushHandler, this);
        this.events.once(girlSymbol, this.addGirlHandler, this);

        this.events.emit(girlSymbol);
        this.events.emit(girlSymbol);
        this.events.emit(girlSymbol);

        this.events.emit(plushSymbol);
        this.events.emit(plushSymbol);
        this.events.emit(plushSymbol);
    }

    addPlushHandler ()
    {
        let x = Phaser.Math.Between(100, 700);
        let y = Phaser.Math.Between(0, 300);

        this.add.image(x, y, 'plush');
    }

    addGirlHandler ()
    {
        let x = Phaser.Math.Between(100, 700);
        let y = Phaser.Math.Between(300, 600);

        this.add.image(x, y, 'girl');
    }

}

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 800,
    height: 600,
    scene: Example
};

let game = new Phaser.Game(config);


// ========== [events] event arguments ==========
class Example extends Phaser.Scene
{
    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('plush', 'assets/pics/profil-sad-plush.png');
    }

    create ()
    {
        this.events.on('addImage', this.handler, this);

        //  The handler function will be sent 2 arguments: x and y

        this.events.emit('addImage', 200, 300);
        this.events.emit('addImage', 400, 300);
        this.events.emit('addImage', 600, 300);
    }

    handler (x, y)
    {
        this.add.image(x, y, 'plush');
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


// ========== [events] game object events ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('plush', 'assets/pics/profil-sad-plush.png');
    }

    create ()
    {
        //  All Game Objects can emit and receive events
        const plush1 = this.add.image(400, 300, 'plush');

        //  If the plush1 object emits the turnRed event, it will change itself to tint red
        plush1.on('turnRed', this.handler);

        //  Emit the event and pass over a reference to itself
        plush1.emit('turnRed', plush1);
    }

    handler (gameObject)
    {
        gameObject.setTint(0xff0000);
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


// ========== [events] listen to game object event ==========
let info;
let timer;
let alive = 0;

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/skies/sky4.png');
        this.load.image('crate', 'assets/sprites/crate.png');
    }

    create ()
    {
        //  How many crates can you click on in 10 seconds?
        this.add.image(400, 300, 'bg');

        //  Create a bunch of images
        for (var i = 0; i < 64; i++)
        {
            var x = Phaser.Math.Between(0, 800);
            var y = Phaser.Math.Between(0, 600);

            var box = this.add.image(x, y, 'crate');

            //  Make them all input enabled
            box.setInteractive();

            //  The images will dispatch a 'clicked' event when they are clicked on
            box.on('clicked', this.clickHandler, this);

            alive++;
        }

        //  If a Game Object is clicked on, this event is fired.
        //  We can use it to emit the 'clicked' event on the game object itself.
        this.input.on('gameobjectup', function (pointer, gameObject)
        {
            gameObject.emit('clicked', gameObject);
        }, this);

        //  Display the game stats
        info = this.add.text(10, 10, '', { font: '48px Arial', fill: '#000000' });

        timer = this.time.addEvent({ delay: 10000, callback: this.gameOver, callbackScope: this });
    }

    update ()
    {
        info.setText('Alive: ' + alive + '\nTime: ' + Math.floor(10000 - timer.getElapsed()));
    }

    clickHandler (box)
    {
        alive--;

        box.off('clicked', this.clickHandler);
        box.input.enabled = false;
        box.setVisible(false);
    }

    gameOver ()
    {
        this.input.off('gameobjectup');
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


// ========== [events] once event ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('plush', 'assets/pics/profil-sad-plush.png');
    }

    create ()
    {
        //  This handler will only be called once, no matter how many times the event fires
        this.events.once('addImage', this.handler, this);

        //  We emit the event 3 times, but the handler is only called once
        this.events.emit('addImage');
        this.events.emit('addImage');
        this.events.emit('addImage');
    }

    handler ()
    {
        const x = Phaser.Math.Between(200, 600);
        const y = Phaser.Math.Between(200, 400);

        this.add.image(x, y, 'plush');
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


// ========== [events] turn off anonymous event handler ==========
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('plush', 'assets/pics/profil-sad-plush.png');
    }

    create ()
    {
        let i = 0;

        this.events.on('addImage', function () {

            var x = Phaser.Math.Between(100, 700);
            var y = Phaser.Math.Between(100, 500);

            this.add.image(x, y, 'plush');

            i++;

            if (i === 5)
            {
                //  Remove the event after 5 calls.
                //  By not providing a handler it will clear ALL 'addImage' listeners.
                this.events.off('addImage');
            }

        }, this);

        //  Emit the event 10 times
        for (var e = 0; e < 10; e++)
        {
            this.events.emit('addImage');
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


// ========== [events] turn off event handler ==========
let i = 0;
class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('plush', 'assets/pics/profil-sad-plush.png');
    }

    create ()
    {
        //  Call this handler.
        //  Within the handler it will disable itself after 5 calls.
        this.events.on('addImage', this.handler, this);

        //  Emit the event 10 times
        for (var i = 0; i < 10; i++)
        {
            this.events.emit('addImage');
        }
    }

    handler ()
    {
        const x = Phaser.Math.Between(100, 700);
        const y = Phaser.Math.Between(100, 500);

        this.add.image(x, y, 'plush');

        i++;

        if (i === 5)
        {
            this.events.off('addImage', this.handler);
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


