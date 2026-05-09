# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: shop/change-currency.spec.ts >> Change Currency @shop
- Location: tests/shop/change-currency.spec.ts:3:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('span[data-cy="product-price"]')
Expected substring: "€"
Error: strict mode violation: locator('span[data-cy="product-price"]') resolved to 5 elements:
    1) <span data-cy="product-price">…</span> aka getByText('€ 309.55')
    2) <span data-cy="product-price">€ 154.80</span> aka getByRole('link', { name: 'Solar System Color Imager €' })
    3) <span data-cy="product-price">€ 90.19</span> aka getByRole('link', { name: 'National Park Foundation' })
    4) <span data-cy="product-price">€ 51.13</span> aka getByRole('link', { name: 'Red Flashlight €' })
    5) <span data-cy="product-price">€ 185.71</span> aka getByRole('link', { name: 'Roof Binoculars €' })

Call log:
  - Expect "toContainText" with timeout 5000ms
  - waiting for locator('span[data-cy="product-price"]')
    3 × locator resolved to <span data-cy="product-price">…</span>
      - unexpected value "$ 0.00"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - banner [ref=e3]:
      - navigation [ref=e4]:
        - generic [ref=e5]:
          - link [ref=e6] [cursor=pointer]:
            - /url: /
            - img [ref=e7]
          - generic [ref=e8]:
            - generic [ref=e10]:
              - generic [ref=e11]: €
              - combobox [ref=e12] [cursor=pointer]:
                - option "AUD"
                - option "BGN"
                - option "BRL"
                - option "CAD"
                - option "CHF"
                - option "CNY"
                - option "CZK"
                - option "DKK"
                - option "EUR" [selected]
                - option "GBP"
                - option "HKD"
                - option "HRK"
                - option "HUF"
                - option "IDR"
                - option "ILS"
                - option "INR"
                - option "ISK"
                - option "JPY"
                - option "KRW"
                - option "MXN"
                - option "MYR"
                - option "NOK"
                - option "NZD"
                - option "PHP"
                - option "PLN"
                - option "RON"
                - option "RUB"
                - option "SEK"
                - option "SGD"
                - option "THB"
                - option "TRY"
                - option "USD"
                - option "ZAR"
              - img "arrow" [ref=e13]
            - img "Cart icon" [ref=e15] [cursor=pointer]
    - main [ref=e16]:
      - generic [ref=e17]:
        - generic [ref=e20]:
          - heading "Starsense Explorer Refractor Telescope" [level=5] [ref=e21]
          - paragraph [ref=e22]: The first telescope that uses your smartphone to analyze the night sky and calculate its position in real time. StarSense Explorer is ideal for beginners thanks to the app's user-friendly interface and detailed tutorials. It's like having your own personal tour guide of the night sky
          - paragraph [ref=e23]:
            - generic [ref=e24]: € 309.55
          - paragraph [ref=e25]: Quantity
          - generic [ref=e26]:
            - combobox [ref=e27] [cursor=pointer]:
              - option "1" [selected]
              - option "2"
              - option "3"
              - option "4"
              - option "5"
              - option "6"
              - option "7"
              - option "8"
              - option "9"
              - option "10"
            - img "select" [ref=e28]
          - button "cart Add To Cart" [ref=e29] [cursor=pointer]:
            - img "cart" [ref=e30]
            - text: Add To Cart
        - generic [ref=e31]:
          - region "Ask AI about this product" [ref=e32]:
            - heading "Ask AI About This Product" [level=4] [ref=e33]
            - generic [ref=e34]:
              - textbox "Question to AI" [ref=e35]:
                - /placeholder: Type a question about the product…
              - button "Ask" [disabled] [ref=e36]
            - generic [ref=e37]:
              - button "Can you summarize the product reviews?" [ref=e38] [cursor=pointer]
              - button "What age(s) is this recommended for?" [ref=e39] [cursor=pointer]
              - button "Were there any negative reviews?" [ref=e40] [cursor=pointer]
          - heading "Customer Reviews" [level=3] [ref=e42]
          - generic [ref=e43]:
            - generic [ref=e44]:
              - generic [ref=e45]: "4.6"
              - generic "4.6 out of 5 stars" [ref=e46]: ★ ★ ★ ★ ★
              - generic [ref=e47]: 5 reviews
            - generic [ref=e48]:
              - generic [ref=e49]:
                - generic [ref=e50]: 1 star
                - 'generic "1 stars: 0%" [ref=e51]'
                - generic [ref=e52]: 0%
              - generic [ref=e53]:
                - generic [ref=e54]: 2 stars
                - 'generic "2 stars: 0%" [ref=e55]'
                - generic [ref=e56]: 0%
              - generic [ref=e57]:
                - generic [ref=e58]: 3 stars
                - 'generic "3 stars: 0%" [ref=e59]'
                - generic [ref=e60]: 0%
              - generic [ref=e61]:
                - generic [ref=e62]: 4 stars
                - 'generic "4 stars: 20%" [ref=e63]'
                - generic [ref=e65]: 20%
              - generic [ref=e66]:
                - generic [ref=e67]: 5 stars
                - 'generic "5 stars: 80%" [ref=e68]'
                - generic [ref=e70]: 80%
          - list [ref=e71]:
            - listitem [ref=e72]:
              - generic [ref=e73]:
                - strong [ref=e74]: tech_astro
                - generic "5.0 out of 5 stars" [ref=e75]: ★ ★ ★ ★ ★
              - paragraph [ref=e76]: The StarSense app is revolutionary! It made finding celestial objects incredibly easy. This telescope is a game-changer for beginners.
            - listitem [ref=e77]:
              - generic [ref=e78]:
                - strong [ref=e79]: app_user
                - generic "4.5 out of 5 stars" [ref=e80]: ★ ★ ★ ★ ★
              - paragraph [ref=e81]: Amazing technology, the smartphone integration works flawlessly. I've never had so much fun exploring the night sky. Worth every penny.
            - listitem [ref=e82]:
              - generic [ref=e83]:
                - strong [ref=e84]: innovator_john
                - generic "4.0 out of 5 stars" [ref=e85]: ★ ★ ★ ★ ☆
              - paragraph [ref=e86]: Setup was a breeze, and the tutorials in the app are very helpful. The views are crisp and clear. My only minor gripe is battery drain on the phone.
            - listitem [ref=e87]:
              - generic [ref=e88]:
                - strong [ref=e89]: clear_skies
                - generic "5.0 out of 5 stars" [ref=e90]: ★ ★ ★ ★ ★
              - paragraph [ref=e91]: Finally, a telescope that takes the guesswork out of stargazing. The real-time positioning is incredibly accurate. Highly recommended for anyone new to astronomy.
            - listitem [ref=e92]:
              - generic [ref=e93]:
                - strong [ref=e94]: gadget_geek
                - generic "4.5 out of 5 stars" [ref=e95]: ★ ★ ★ ★ ★
              - paragraph [ref=e96]: Fantastic product, the app truly guides you. It's like having a personal astronomer with you. The optical quality is also very good.
        - generic [ref=e97]:
          - heading "You May Also Like" [level=3] [ref=e99]
          - generic [ref=e100]:
            - link "Solar System Color Imager € 154.80" [ref=e101] [cursor=pointer]:
              - /url: /product/0PUK6V6EV0
              - generic [ref=e104]:
                - paragraph [ref=e105]: Solar System Color Imager
                - paragraph [ref=e106]:
                  - generic [ref=e107]: € 154.80
            - link "National Park Foundation Explorascope € 90.19" [ref=e108] [cursor=pointer]:
              - /url: /product/OLJCESPC7Z
              - generic [ref=e111]:
                - paragraph [ref=e112]: National Park Foundation Explorascope
                - paragraph [ref=e113]:
                  - generic [ref=e114]: € 90.19
            - link "Red Flashlight € 51.13" [ref=e115] [cursor=pointer]:
              - /url: /product/LS4PSXUNUM
              - generic [ref=e118]:
                - paragraph [ref=e119]: Red Flashlight
                - paragraph [ref=e120]:
                  - generic [ref=e121]: € 51.13
            - link "Roof Binoculars € 185.71" [ref=e122] [cursor=pointer]:
              - /url: /product/2ZYFJ3GM2N
              - generic [ref=e125]:
                - paragraph [ref=e126]: Roof Binoculars
                - paragraph [ref=e127]:
                  - generic [ref=e128]: € 185.71
      - link "Starsense Explorer Refractor Telescope for sale. 20% off." [ref=e130] [cursor=pointer]:
        - /url: /product/66VCHSJNUP
        - paragraph [ref=e131]: Starsense Explorer Refractor Telescope for sale. 20% off.
    - contentinfo [ref=e132]:
      - generic [ref=e133]:
        - paragraph [ref=e134]: This website is hosted for demo purpose only. It is not an actual shop.
        - paragraph [ref=e135]:
          - generic [ref=e136]: "session-id: 574569d7-5024-40cf-a250-83b8edd8f123"
      - paragraph [ref=e137]:
        - text: "@ 2026 OpenTelemetry ("
        - link "Source Code" [ref=e138] [cursor=pointer]:
          - /url: https://github.com/open-telemetry/opentelemetry-demo
        - text: )
      - generic [ref=e139]: local
  - alert [ref=e140]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('Change Currency @shop', async ({ page }) => {
  4  |   // Navigate to the product page
  5  |   await page.goto('/product/66VCHSJNUP');
  6  | 
  7  |   // Change the currency to EUR
  8  |   await page.locator('select[name="currency_code"]').selectOption('EUR');
  9  | 
  10 |   // Assert that the product price is displayed in EUR
  11 |   // await expect(page.getByText('€ 309.55')).toBeVisible();
> 12 |   await expect(page.locator('span[data-cy="product-price"]')).toContainText('€');
     |                                                               ^ Error: expect(locator).toContainText(expected) failed
  13 | });
```