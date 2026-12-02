import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

function loadAssetHelper(apiUrl = 'https://botbuilder-api.onrender.com') {
  const module = { exports: {} };
  const source = readFileSync(
    new URL('../src/utils/asset-helper.ts', import.meta.url),
    'utf8',
  ).replace('import.meta.env.VITE_API_URL', JSON.stringify(apiUrl));
  const code = ts.transpileModule(source, {
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.CommonJS,
      esModuleInterop: true,
    },
  }).outputText;

  const resolve = (specifier) => ({
    __esModule: true,
    default: `/assets/bundled-${specifier.split('/').pop()}`,
  });

  runInNewContext(code, { module, exports: module.exports, require: resolve, URL });
  return module.exports.resolveAssetUrl;
}

const resolveAssetUrl = loadAssetHelper();

test('resolves legacy Vite-hashed relative and absolute URLs stored in production DB', () => {
  const liveDbCases = [
    ['/assets/intro-9sWoMItA.png', '/assets/bundled-intro.webp'],
    ['https://www.botbuilderthailand.com/assets/intro-9sWoMItA.png', '/assets/bundled-intro.webp'],
    ['https://botbuilderthailand.com/assets/intro-9sWoMItA.png', '/assets/bundled-intro.webp'],
    ['http://localhost:9000/src/assets/landing/intro.png', '/assets/bundled-intro.webp'],
    ['/assets/playlearn-CXl3_ofV.png', '/assets/bundled-playlearn.webp'],
    ['/assets/roboticcamp-Chm8WIuH.png', '/assets/bundled-roboticcamp.webp'],
    ['/assets/precompete-C2IK2FBA.png', '/assets/bundled-precompete.webp'],
    ['/assets/cretificate-21izQCuo.jpg', '/assets/bundled-cretificate.webp'],
    ['/assets/promotions-BcImz5zF.png', '/assets/bundled-promotions.webp'],
    ['/assets/happyplaytime-C2WH1yGP.png', '/assets/bundled-happyplaytime.webp'],
    ['/assets/exploringspace-B_oHUTgI.png', '/assets/bundled-exploringspace.webp'],
    ['/assets/takeaway-eHlJeEA5.png', '/assets/bundled-takeaway.webp'],
    ['/assets/takegreen-DJACmYAO.png', '/assets/bundled-takegreen.webp'],
    ['/assets/logo-Ds7BmQn-.png', '/assets/bundled-logo.png'],
    ['/assets/Bot%20Builder-390-AbCd1234.jpg', '/assets/bundled-bot-builder-390.webp'],
    ['/src/assets/landing/intro.png', '/assets/bundled-intro.webp'],
    ['/src/assets/landing/Bot Builder-390.jpg', '/assets/bundled-bot-builder-390.webp'],
  ];

  for (const [input, expected] of liveDbCases) {
    assert.equal(resolveAssetUrl(input), expected, `Failed for ${input}`);
  }
});

test('normalizes /api/uploads/ and /uploads/ paths across environments while preserving external URLs', () => {
  assert.equal(
    resolveAssetUrl('/api/uploads/img-12345.webp'),
    'https://botbuilder-api.onrender.com/api/uploads/img-12345.webp',
  );
  assert.equal(
    resolveAssetUrl('http://localhost:3000/api/uploads/img-12345.webp'),
    'https://botbuilder-api.onrender.com/api/uploads/img-12345.webp',
  );
  assert.equal(
    resolveAssetUrl('http://localhost:3000/uploads/images/img-12345.png'),
    'https://botbuilder-api.onrender.com/uploads/images/img-12345.png',
  );
  assert.equal(
    resolveAssetUrl('/uploads/logo-12345678.png'),
    'https://botbuilder-api.onrender.com/uploads/logo-12345678.png',
  );
  assert.equal(
    resolveAssetUrl('https://images.unsplash.com/photo-123'),
    'https://images.unsplash.com/photo-123',
  );
  assert.equal(resolveAssetUrl('data:image/png;base64,abc'), 'data:image/png;base64,abc');
  assert.equal(resolveAssetUrl('blob:https://example.com/1'), 'blob:https://example.com/1');
  assert.equal(resolveAssetUrl(''), '');
});
