const assert = require('assert');

const page = async (baseUrl) => (await fetch(baseUrl)).text();

module.exports = {
  'page has every section': async ({ baseUrl }) => {
    const html = await page(baseUrl);
    for (const id of ['home', 'work', 'about', 'now', 'contact']) assert.ok(html.includes(`id="${id}"`), id);
  },
  'all projects are listed': async ({ baseUrl }) => {
    const html = await page(baseUrl);
    for (const name of ['Dabaar', 'editorial-muse', 'Curious Bright', 'Privora', 'Makarios']) assert.ok(html.includes(name), name);
  },
  'contact links work': async ({ baseUrl }) => {
    const html = await page(baseUrl);
    for (const href of ['mailto:segunolonade03@gmail.com', 'github.com/preshdevops', 'linkedin.com/in/precious-olonade', 'preciouswrites.vercel.app']) {
      assert.ok(html.includes(href), href);
    }
  },
  'spotify route maps the current track': async ({ baseUrl }) => {
    const data = await (await fetch(`${baseUrl}/api/spotify`)).json();
    assert.strictEqual(data.isPlaying, true);
    assert.strictEqual(data.title, 'Mockingbird');
  },
};
