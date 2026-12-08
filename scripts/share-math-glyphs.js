/* global hexo */
'use strict';

const MATH = /<mjx-container\b[^>]*\bjax="SVG"[^>]*>[\s\S]*?<\/mjx-container>/g;
const GLYPH = /<path data-c="([0-9A-F]+)" d="([^"]+)"((?: transform="[^"]*")?(?: style="[^"]*")?)\s*(?:\/>|><\/path>)/g;

hexo.extend.helper.register('share_math_glyphs', html => {
  // The Markdown plugin renders one equation at a time. Reuse identical paths
  // inside the completed page, where all SVG references have the same scope.
  const glyphs = new Map();
  const definitions = [];
  const content = html.replace(MATH, equation => equation.replace(GLYPH, (original, character, path, attributes) => {
    let id = glyphs.get(path);
    if (!id) {
      id = 'blog-mjx-glyph-' + (glyphs.size + 1);
      glyphs.set(path, id);
      definitions.push('<path id="' + id + '" d="' + path + '"></path>');
    }
    return '<use data-c="' + character + '" href="#' + id + '"' + attributes + '></use>';
  }));
  if (!definitions.length) return html;
  return content + '<svg aria-hidden="true" width="0" height="0" style="position:absolute;overflow:hidden"><defs>'
    + definitions.join('') + '</defs></svg>';
});
