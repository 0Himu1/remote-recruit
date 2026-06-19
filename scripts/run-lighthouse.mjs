import { mkdir, writeFile } from 'node:fs/promises';

import { launch } from 'chrome-launcher';
import lighthouse from 'lighthouse';
import desktopConfig from 'lighthouse/core/config/desktop-config.js';
import { preview } from 'vite';

const url = 'http://127.0.0.1:4173';
const minimumScore = 0.9;
const requiredCategories = ['performance', 'accessibility', 'best-practices', 'seo'];

const server = await preview({
  preview: { host: '127.0.0.1', port: 4173, strictPort: true },
});

await mkdir('reports', { recursive: true });

async function audit(name, config) {
  const chrome = await launch({
    chromeFlags: ['--headless', '--no-sandbox', '--disable-gpu'],
  });

  try {
    const result = await lighthouse(
      url,
      {
        logLevel: 'error',
        output: ['html', 'json'],
        port: chrome.port,
      },
      config,
    );

    if (!result) throw new Error(`Lighthouse did not return a ${name} result.`);

    const [html, json] = result.report;
    await Promise.all([
      writeFile(`reports/lighthouse-${name}.html`, html),
      writeFile(`reports/lighthouse-${name}.json`, json),
    ]);

    const categories = Object.fromEntries(
      Object.entries(result.lhr.categories).map(([key, category]) => [key, category.score]),
    );
    const failures = requiredCategories
      .map((key) => [key, categories[key]])
      .filter(([, score]) => score < minimumScore);

    console.log(`${name}: ${JSON.stringify(categories)}`);
    if (failures.length) {
      throw new Error(
        `${name} Lighthouse categories below 90: ${failures
          .map(([key, score]) => `${key}=${Math.round(score * 100)}`)
          .join(', ')}`,
      );
    }
  } finally {
    try {
      await chrome.kill();
    } catch (error) {
      if (error.code !== 'EPERM') console.warn(`Chrome cleanup warning: ${error.message}`);
    }
  }
}

try {
  await audit('mobile');
  await audit('desktop', desktopConfig);
} finally {
  await new Promise((resolve, reject) => {
    server.httpServer.close((error) => (error ? reject(error) : resolve()));
  });
}
