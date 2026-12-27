import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const CAPTURES_DIR = process.env.CAPTURES_DIR || '';

async function maybeCapture(page: import('@playwright/test').Page, filename: string, fullPage = false) {
  if (!CAPTURES_DIR) return;
  fs.mkdirSync(CAPTURES_DIR, { recursive: true });
  await page.screenshot({ path: path.join(CAPTURES_DIR, filename), fullPage });
}

test.describe('Portfolio — contraintes, animations et responsive', () => {
  test('1440px : intro <= 4s, skip visible à t=0, cadres bleus, visite guidée, sourire fin de page', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on('pageerror', (err) => consoleErrors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    // Tout le texte est déjà dans le DOM dès le chargement (même pendant l'intro)
    const initialText = await page.evaluate(() => document.body.textContent || '');
    expect(initialText).toContain('MELDI.');
    expect(initialText).toContain('Tracce');
    expect(initialText).toContain('Cafélune');
    expect(initialText).toContain('Health Tracking Platform');
    expect(initialText).toContain('Maze Runner');
    expect(initialText).not.toMatch(/06\s?17|59\s?79\s?70/);
    expect(initialText).not.toContain('Marseille');
    expect(initialText).not.toContain('Portrait à venir');

    // Aucun son ni balise audio
    expect(await page.locator('audio, video').count()).toBe(0);

    // Un seul <canvas> pour les curseurs
    await expect(page.locator('canvas')).toHaveCount(1);

    // Bouton "Passer l'animation" visible dès la première seconde
    await expect(page.getByTestId('skip-animation-btn')).toBeVisible({ timeout: 900 });
    await page.waitForTimeout(550);
    await maybeCapture(page, '01-intro-burst-1440.png');

    // Phase de dessin des cadres bleus du Hero (~1.6s)
    await page.waitForTimeout(1050);
    await maybeCapture(page, '02-intro-build-1440.png');

    // Fin de l'intro en moins de 4s
    await expect(page.getByTestId('intro-overlay')).toHaveCount(0, { timeout: 2400 });
    await page.waitForTimeout(1800);
    await maybeCapture(page, '03-hero-ready-1440.png');

    // Zéro défilement horizontal
    const overflow1440 = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow1440).toBe(false);

    // Barre de contrôle : vitesse 1x -> 2x & visite guidée interrompue par geste utilisateur
    const speedBtn = page.getByTestId('speed-toggle-btn');
    await expect(speedBtn).toHaveText('1x');
    await speedBtn.click();
    await expect(speedBtn).toHaveText('2x');
    await speedBtn.click();
    await expect(speedBtn).toHaveText('1x');

    const tourBtn = page.getByTestId('tour-toggle-btn');
    const yBefore = await page.evaluate(() => window.scrollY);
    await tourBtn.click();
    await expect(tourBtn).toHaveAttribute('aria-pressed', 'true');
    await page.waitForTimeout(500);
    const yDuring = await page.evaluate(() => window.scrollY);
    expect(yDuring).toBeGreaterThan(yBefore + 30);

    // Interruption immédiate par un geste molette utilisateur
    await page.mouse.wheel(0, 20);
    await expect(tourBtn).toHaveAttribute('aria-pressed', 'false');

    // Scroll vers Projets pour observer la construction des cartes
    await page.locator('#projets').scrollIntoViewIfNeeded();
    await page.waitForTimeout(260);
    await maybeCapture(page, '04-scroll-build-1440.png');

    // Onglets Tracce & code réel
    await page.getByRole('tab', { name: /Code/i }).click();
    await expect(page.locator('#panel-code')).toContainText('export function haversine');

    // Fin de page : sourire des curseurs + Contact + CV PDF 200
    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'auto' }));
    await page.waitForTimeout(1300);
    await maybeCapture(page, '05-contact-smiley-1440.png');

    const pdfRes = await page.request.get('/CV-Meldi-AHISSOU.pdf');
    expect(pdfRes.status()).toBe(200);

    // Intro jouée une seule fois par session (reload ne rejoue pas intro-overlay)
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(250);
    await expect(page.getByTestId('intro-overlay')).toHaveCount(0);

    // Sélecteur de langue FR -> EN
    await page.getByRole('button', { name: 'EN', exact: true }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('#projets h2')).toHaveText('Featured Projects');

    expect(consoleErrors).toEqual([]);
  });

  test('Bouton Passer l’animation révèle tout immédiatement', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.getByTestId('skip-animation-btn').click();
    await expect(page.getByTestId('intro-overlay')).toHaveCount(0);
    await expect(page.locator('canvas')).toHaveCount(0);
    const pendingCount = await page.locator('[data-layer-state="pending"]').count();
    expect(pendingCount).toBe(0);
  });

  test('768px (tablette) : aucun défilement horizontal et barre propre', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(3300);
    await maybeCapture(page, '06-tablet-768.png');

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow).toBe(false);
  });

  test('375px (mobile) : <= 6 curseurs et aucun défilement horizontal', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const canvas = page.getByTestId('cursor-canvas');
    await expect(canvas).toHaveCount(1);
    const cursorCount = Number(await canvas.getAttribute('data-cursor-count'));
    expect(cursorCount).toBeGreaterThan(0);
    expect(cursorCount).toBeLessThanOrEqual(6);

    await page.waitForTimeout(3300);
    await maybeCapture(page, '07-mobile-375.png');

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow).toBe(false);
  });

  test('prefers-reduced-motion : aucune animation, page complète immédiate', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    await expect(page.getByTestId('intro-overlay')).toHaveCount(0);
    await expect(page.locator('canvas')).toHaveCount(0);
    await expect(page.getByTestId('animation-control-bar')).toHaveCount(0);

    const pendingCount = await page.locator('[data-layer-state="pending"]').count();
    expect(pendingCount).toBe(0);
    await expect(page.locator('h1')).toBeVisible();
  });
});
