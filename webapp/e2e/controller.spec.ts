import { expect, test } from '@playwright/test';

test('keeps pan and tilt below the camera on phones and over the feed on wider screens', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Dog Monitor' })).toBeVisible();

  const feed = page.getByRole('img', { name: /sample camera view/i });
  const joystick = page.getByRole('region', { name: 'Pan / tilt' });
  const panButton = page.getByRole('button', { name: 'Pan / tilt' });
  const mic = page.getByRole('button', { name: 'Mic muted' });

  await expect(joystick).toBeVisible();
  await expect(mic).toBeDisabled();
  await expect(panButton).toBeHidden();
  await expect(mic).toBeInViewport();
  const mobileFeed = (await feed.boundingBox())!;
  const mobileJoystick = (await joystick.boundingBox())!;
  expect(mobileJoystick.y).toBeGreaterThanOrEqual(mobileFeed.y + mobileFeed.height);

  await page.setViewportSize({ width: 768, height: 900 });
  await expect(panButton).toBeVisible();
  await expect(feed).toBeVisible();
  expect(await feed.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  const desktopFeed = (await feed.boundingBox())!;
  const desktopJoystick = (await joystick.boundingBox())!;
  expect(desktopJoystick.y).toBeGreaterThan(desktopFeed.y);
  expect(desktopJoystick.y + desktopJoystick.height).toBeLessThan(desktopFeed.y + desktopFeed.height);
  expect(desktopJoystick.x).toBeGreaterThan(desktopFeed.x + desktopFeed.width / 2);
});
