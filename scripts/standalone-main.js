/* global hexo */
'use strict';

const { text } = require('node:stream/consumers');

// The standalone 404 page opts out of the theme layout.
hexo.extend.filter.register('after_generate', async () => {
  const page = hexo.route.get('404.html');
  if (!page) return;

  const html = await text(page);
  if (/<main\b/i.test(html)) return;
  const wrapped = html.replace(/(<body\b[^>]*>)([\s\S]*?)(<\/body>)/i, '$1<main>$2</main>$3');
  if (wrapped !== html) hexo.route.set('404.html', wrapped);
});
