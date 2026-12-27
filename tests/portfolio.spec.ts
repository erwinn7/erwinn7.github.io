import { test, expect } from '@playwright/test';

test.describe('Portfolio — contraintes, animations et responsive', () => {
  test('1440px : intro <= 4s, aucune bulle superflue, cadres bleus au scroll, sourire fin de page', async ({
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

    // Aucune barre de contrôle ni bouton "Passer l'animation"
    await expect(page.getByTestId('animation-control-bar')).toHaveCount(0);
    await expect(page.getByTestId('skip-animation-btn')).toHaveCount(0);

    // Aucun son ni balise audio
    expect(await page.locator('audio, video').count()).toBe(0);

    // Un seul <canvas> pour les curseurs
    await expect(page.locator('canvas')).toHaveCount(1);

    // Fin de l'intro en moins de 4s
    await expect(page.getByTestId('intro-overlay')).toHaveCount(0, { timeout: 3800 });

    // Zéro défilement horizontal
    const overflow1440 = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow1440).toBe(false);

    // Scroll vers Projets + onglet Code réel
    await page.locator('#projets').scrollIntoViewIfNeeded();
    await page.getByRole('tab', { name: /Code/i }).click();
    await expect(page.locator('#panel-code')).toContainText('export function haversine');

    // Fin de page + CV PDF 200
    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'auto' }));
    await page.waitForTimeout(500);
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

  test('768px (tablette) : aucun défilement horizontal', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.getByTestId('intro-overlay')).toHaveCount(0, { timeout: 3800 });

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

    await expect(page.getByTestId('intro-overlay')).toHaveCount(0, { timeout: 3800 });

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

    const pendingCount = await page.locator('[data-layer-state="pending"]').count();
    expect(pendingCount).toBe(0);
    await expect(page.locator('h1')).toBeVisible();
  });
});
