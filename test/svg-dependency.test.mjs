import { createRequire } from 'node:module';
import { test } from 'node:test';
import assert from 'node:assert/strict';

test('optimizes SVG styles with the patched selector parser', () => {
  const require = createRequire(import.meta.url);
  const astroRequire = createRequire(require.resolve('astro/package.json'));
  const { optimize } = astroRequire('svgo');
  const result = optimize('<svg xmlns="http://www.w3.org/2000/svg"><style>.a { fill: red }</style><path class="a" d="M0 0h10v10z"/></svg>');
  assert.match(result.data, /red/);
});
