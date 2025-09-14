const { Bench } = require('tinybench');
const { Window } = require('happy-dom');
const { JSDOM } = require('jsdom');

const bench = new Bench({
    iterations: 10_000,
});

const HTML = '<div><span>Hello World</span></div>';

bench.add('JSDOM', () => {
    const dom = new JSDOM(HTML);
}).add('Happy DOM', () => {
    const window = new Window();
    window.document.body.innerHTML = HTML;
});

bench.run().then(() => {
    console.table(bench.table());
});
