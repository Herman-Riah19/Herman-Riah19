import { getAllBlogs } from "@/app/[locale]/(content)/blog/blog.action";
import { test, expect } from "@playwright/test";

const locales = ["en", "fr"];
const expectedFirstPosts = [
  "2.dev_opencode",
  "nestjs-angular-releases",
  "4.dev_turborepo",
];

for (const locale of locales) {
  test(`Blog page renders correctly in ${locale}`, async ({ page }) => {
    await page.goto(`/${locale}/blog`);
    const blogs = getAllBlogs();

    expect(blogs.slice(0, 3).map((blog) => blog.fileName)).toEqual(
      expectedFirstPosts,
    );

    const blogCards = page.locator("section.grid > a");
    for (let index = 0; index < expectedFirstPosts.length; index++) {
      await expect(blogCards.nth(index)).toHaveAttribute(
        "href",
        `/${locale}/blog/${expectedFirstPosts[index]}`,
      );
    }
    
    for (let i = 0; i < blogs.length; i++) {
      await expect(page.getByTestId(`blog-card-title-${blogs[i].title}`)).toBeVisible();
      await expect(page.getByTestId(`blog-card-description-${blogs[i].title}`)).toBeVisible();
    }
  });
}

test("NestJS and Angular article displays its generated banner", async ({ page }) => {
  const response = await page.goto("/fr/blog/nestjs-angular-releases", {
    waitUntil: "domcontentloaded",
  });
  const banner = page.locator(
    'img[src="/assets/blog/nestjs-angular-releases.svg"]',
  );

  expect(response?.status()).toBe(200);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "NestJS 12 et Angular 22 : les nouveautés à connaître",
    }),
  ).toBeVisible();
  await expect(banner).toBeVisible();
  await expect
    .poll(() => banner.evaluate((image) => image.naturalWidth))
    .toBeGreaterThan(0);
});
