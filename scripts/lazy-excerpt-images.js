/* global hexo */
'use strict';

const EXCERPT_TAG = /<!--[\s\S]*?-->|<(script|style|textarea|title|noscript)\b[^>]*>[\s\S]*?<\/\1\s*>|<img(?=[\s/>])(?:[^"'<>]|"[^"]*"|'[^']*')*>/gi;
const ATTRIBUTE = /[^\s"'<>/=]+(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;

const dimensions = {
  "https://img.junyu33.me/blog/LFS/1.png": [726, 640],
  "https://img.junyu33.me/blog/anniversary/success.png": [409, 263],
  "https://img.junyu33.me/blog/bye2021/2021.png": [1174, 425],
  "https://img.junyu33.me/blog/bye2022/2022.png": [1212, 412],
  "https://img.junyu33.me/blog/bye2023/2023.png": [1280, 390],
  "https://img.junyu33.me/blog/bye2024/bye2024.png": [1218, 410],
  "https://img.junyu33.me/blog/bye2025/bye2025.png": [3415, 1161],
  "https://img.junyu33.me/blog/bye_baidu/1.png": [1280, 720],
  "https://img.junyu33.me/blog/ctf04/rank.jpg": [1051, 1920],
  "https://img.junyu33.me/blog/home_sheep_home/congrats.png": [1282, 994],
  "https://img.junyu33.me/blog/ielts/result.png": [860, 107],
  "https://img.junyu33.me/blog/pwn_environ/show.png": [1920, 1030],
  "https://img.junyu33.me/blog/pwn_environ2/res.png": [1080, 1920],
  "https://img.junyu33.me/blog/security01/1.png": [554, 429],
  "https://img.junyu33.me/blog/security02/1.jpg": [822, 640],
  "https://img.junyu33.me/blog/security03/res.png": [512, 437],
  "https://img.junyu33.me/blog/winkernel_environ/congrats.png": [1854, 1080]
};

hexo.extend.helper.register('lazy_excerpt_images', html => html.replace(EXCERPT_TAG, tag => {
  if (!/^<img(?=[\s/>])/i.test(tag)) return tag;
  const attributes = new Map();
  for (const attr of tag.slice(4, -1).matchAll(ATTRIBUTE)) {
    const name = attr[0].split(/[\s=]/, 1)[0].toLowerCase();
    attributes.set(name, attr[1] ?? attr[2] ?? attr[3] ?? '');
  }
  let additions = '';
  if (!attributes.has('loading') && attributes.get('fetchpriority')?.toLowerCase() !== 'high') {
    additions += ' loading="lazy"';
  }
  const src = attributes.get('src');
  const size = Object.hasOwn(dimensions, src) ? dimensions[src] : undefined;
  if (size && !attributes.has('width') && !attributes.has('height')) {
    additions += ` width="${size[0]}" height="${size[1]}"`;
  }
  return additions ? '<img' + additions + tag.slice(4) : tag;
}));
