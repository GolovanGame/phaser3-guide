// ========== [filters > custom wipe filter] reveal bottom to top ==========
// #module

import FilterWipe from "./assets/rendernodes/FilterWipe.js";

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

        const sprite = this.add.image(400, 300, 'pyramid');

        // const fx = sprite.preFX.addReveal(0.1, 1, 1);
        const wipe = new FilterWipe.Controller(this.cameras.main);
        sprite.enableFilters();
        sprite.filters.internal.add(wipe);
        wipe.setRevealEffect();
        wipe.setBottomToTop();

        this.tweens.add({
            targets: wipe,
            progress: 1,
            repeatDelay: 1000,
            hold: 1000,
            yoyo: true,
            repeat: -1,
            duration: 2000
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#0a0067',
    parent: 'phaser-example',
    scene: Example,
    renderNodes: {
        FilterWipe: FilterWipe.Filter
    }
};

let game = new Phaser.Game(config);


// ========== [filters > custom wipe filter] reveal left to right ==========
// #module

import FilterWipe from "./assets/rendernodes/FilterWipe.js";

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

        const sprite = this.add.image(400, 300, 'pyramid');

        const wipe = new FilterWipe.Controller(this.cameras.main);
        sprite.enableFilters();
        sprite.filters.internal.add(wipe);
        wipe.setRevealEffect();
        wipe.setLeftToRight();

        this.tweens.add({
            targets: wipe,
            progress: 1,
            repeatDelay: 1000,
            hold: 1000,
            yoyo: true,
            repeat: -1,
            duration: 2000
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#0a0067',
    parent: 'phaser-example',
    scene: Example,
    renderNodes: {
        FilterWipe: FilterWipe.Filter
    }
};

let game = new Phaser.Game(config);


// ========== [filters > custom wipe filter] reveal right to left ==========
// #module

import FilterWipe from "./assets/rendernodes/FilterWipe.js";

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

        const sprite = this.add.image(400, 300, 'pyramid');

        const wipe = new FilterWipe.Controller(this.cameras.main);
        sprite.enableFilters();
        sprite.filters.internal.add(wipe);
        wipe.setRevealEffect();
        wipe.setRightToLeft();

        this.tweens.add({
            targets: wipe,
            progress: 1,
            repeatDelay: 1000,
            hold: 1000,
            yoyo: true,
            repeat: -1,
            duration: 2000
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#0a0067',
    parent: 'phaser-example',
    scene: Example,
    renderNodes: {
        FilterWipe: FilterWipe.Filter
    }
};

let game = new Phaser.Game(config);


// ========== [filters > custom wipe filter] reveal text ==========
// #module

import FilterWipe from "./assets/rendernodes/FilterWipe.js";

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/pics/spacey.jpg');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        let line = 0;

        const message = [
            'Welcome to the',
            'Phaser 3 Wipe FX',
            'Using Text PreFX',
            'and a Tween'
        ];

        const text = this.add.text(400, 300, message[line], { fontFamily: 'Arial Black', fontSize: 80 });

        const gradient = text.context.createLinearGradient(0, 0, 0, text.height);

        gradient.addColorStop(0, '#f26522');
        gradient.addColorStop(0.5, '#fff200');
        gradient.addColorStop(0.5, '#f7941d');
        gradient.addColorStop(1, '#ed1c24');

        text.setFill(gradient);
        text.setOrigin(0.5, 0.5);

        const wipe = new FilterWipe.Controller(this.cameras.main);
        text.enableFilters();
        text.filters.internal.add(wipe);
        wipe.setRevealEffect();
        wipe.setLeftToRight();

        this.tweens.add({
            targets: wipe,
            progress: 1,
            hold: 500,
            duration: 3000,
            repeat: -1,
            onRepeat: () => {

                line++;

                if (line === message.length)
                {
                    line = 0;
                }

                text.setText(message[line]);

                wipe.progress = 0;

            }
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#00002d',
    parent: 'phaser-example',
    scene: Example,
    renderNodes: {
        FilterWipe: FilterWipe.Filter
    }
};

let game = new Phaser.Game(config);


// ========== [filters > custom wipe filter] reveal top to bottom ==========
// #module

import FilterWipe from "./assets/rendernodes/FilterWipe.js";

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

        const sprite = this.add.image(400, 300, 'pyramid');

        const wipe = new FilterWipe.Controller(this.cameras.main);
        sprite.enableFilters();
        sprite.filters.internal.add(wipe);
        wipe.setRevealEffect();
        wipe.setTopToBottom();

        this.tweens.add({
            targets: wipe,
            progress: 1,
            repeatDelay: 1000,
            hold: 1000,
            yoyo: true,
            repeat: -1,
            duration: 2000
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#0a0067',
    parent: 'phaser-example',
    scene: Example,
    renderNodes: {
        FilterWipe: FilterWipe.Filter
    }
};

let game = new Phaser.Game(config);


// ========== [filters > custom wipe filter] reveal bottom to top ==========
// #module

import FilterWipe from "./assets/rendernodes/FilterWipe.js";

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

        const sprite = this.add.image(400, 300, 'pyramid');

        // const fx = sprite.preFX.addReveal(0.1, 1, 1);
        const wipe = new FilterWipe.Controller(this.cameras.main);
        sprite.enableFilters();
        sprite.filters.internal.add(wipe);
        wipe.setRevealEffect();
        wipe.setBottomToTop();

        this.tweens.add({
            targets: wipe,
            progress: 1,
            repeatDelay: 1000,
            hold: 1000,
            yoyo: true,
            repeat: -1,
            duration: 2000
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#0a0067',
    parent: 'phaser-example',
    scene: Example,
    renderNodes: {
        FilterWipe: FilterWipe.Filter
    }
};

let game = new Phaser.Game(config);


// ========== [filters > custom wipe filter] reveal left to right ==========
// #module

import FilterWipe from "./assets/rendernodes/FilterWipe.js";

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

        const sprite = this.add.image(400, 300, 'pyramid');

        const wipe = new FilterWipe.Controller(this.cameras.main);
        sprite.enableFilters();
        sprite.filters.internal.add(wipe);
        wipe.setRevealEffect();
        wipe.setLeftToRight();

        this.tweens.add({
            targets: wipe,
            progress: 1,
            repeatDelay: 1000,
            hold: 1000,
            yoyo: true,
            repeat: -1,
            duration: 2000
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#0a0067',
    parent: 'phaser-example',
    scene: Example,
    renderNodes: {
        FilterWipe: FilterWipe.Filter
    }
};

let game = new Phaser.Game(config);


// ========== [filters > custom wipe filter] reveal right to left ==========
// #module

import FilterWipe from "./assets/rendernodes/FilterWipe.js";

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

        const sprite = this.add.image(400, 300, 'pyramid');

        const wipe = new FilterWipe.Controller(this.cameras.main);
        sprite.enableFilters();
        sprite.filters.internal.add(wipe);
        wipe.setRevealEffect();
        wipe.setRightToLeft();

        this.tweens.add({
            targets: wipe,
            progress: 1,
            repeatDelay: 1000,
            hold: 1000,
            yoyo: true,
            repeat: -1,
            duration: 2000
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#0a0067',
    parent: 'phaser-example',
    scene: Example,
    renderNodes: {
        FilterWipe: FilterWipe.Filter
    }
};

let game = new Phaser.Game(config);


// ========== [filters > custom wipe filter] reveal text ==========
// #module

import FilterWipe from "./assets/rendernodes/FilterWipe.js";

class Example extends Phaser.Scene
{
    constructor ()
    {
        super();
    }

    preload ()
    {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('bg', 'assets/pics/spacey.jpg');
    }

    create ()
    {
        this.add.image(400, 300, 'bg');

        let line = 0;

        const message = [
            'Welcome to the',
            'Phaser 3 Wipe FX',
            'Using Text PreFX',
            'and a Tween'
        ];

        const text = this.add.text(400, 300, message[line], { fontFamily: 'Arial Black', fontSize: 80 });

        const gradient = text.context.createLinearGradient(0, 0, 0, text.height);

        gradient.addColorStop(0, '#f26522');
        gradient.addColorStop(0.5, '#fff200');
        gradient.addColorStop(0.5, '#f7941d');
        gradient.addColorStop(1, '#ed1c24');

        text.setFill(gradient);
        text.setOrigin(0.5, 0.5);

        const wipe = new FilterWipe.Controller(this.cameras.main);
        text.enableFilters();
        text.filters.internal.add(wipe);
        wipe.setRevealEffect();
        wipe.setLeftToRight();

        this.tweens.add({
            targets: wipe,
            progress: 1,
            hold: 500,
            duration: 3000,
            repeat: -1,
            onRepeat: () => {

                line++;

                if (line === message.length)
                {
                    line = 0;
                }

                text.setText(message[line]);

                wipe.progress = 0;

            }
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#00002d',
    parent: 'phaser-example',
    scene: Example,
    renderNodes: {
        FilterWipe: FilterWipe.Filter
    }
};

let game = new Phaser.Game(config);


// ========== [filters > custom wipe filter] reveal top to bottom ==========
// #module

import FilterWipe from "./assets/rendernodes/FilterWipe.js";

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

        const sprite = this.add.image(400, 300, 'pyramid');

        const wipe = new FilterWipe.Controller(this.cameras.main);
        sprite.enableFilters();
        sprite.filters.internal.add(wipe);
        wipe.setRevealEffect();
        wipe.setTopToBottom();

        this.tweens.add({
            targets: wipe,
            progress: 1,
            repeatDelay: 1000,
            hold: 1000,
            yoyo: true,
            repeat: -1,
            duration: 2000
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#0a0067',
    parent: 'phaser-example',
    scene: Example,
    renderNodes: {
        FilterWipe: FilterWipe.Filter
    }
};

let game = new Phaser.Game(config);


