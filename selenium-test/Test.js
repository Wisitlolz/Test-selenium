const { Builder, By, Key, until } = require('selenium-webdriver');

(async function buyOnSauceDemo() {
  let driver = await new Builder().forBrowser('chrome').build();

  try {
    // 1. เปิดเว็บ
    await driver.get('https://www.saucedemo.com/');
    await driver.sleep(3000);

    // 2. ล็อกอิน
    await driver.findElement(By.id('user-name')).sendKeys('standard_user');
    await driver.findElement(By.id('password')).sendKeys('secret_sauce', Key.RETURN);
    await driver.sleep(3000);

    // 3. รอหน้า Products โหลด
    await driver.wait(until.titleContains('Swag Labs'), 10000);
    await driver.sleep(3000);

    // 4. เพิ่มสินค้า
    await driver.findElement(By.id('add-to-cart-sauce-labs-backpack')).click();
    await driver.sleep(3000);

    // 5. เปิดตะกร้า
    await driver.findElement(By.className('shopping_cart_link')).click();
    await driver.sleep(3000);

    // 6. คลิก Checkout
    await driver.findElement(By.id('checkout')).click();
    await driver.sleep(3000);

    // 7. กรอกข้อมูลลูกค้า
    await driver.findElement(By.id('first-name')).sendKeys('Test');
    await driver.findElement(By.id('last-name')).sendKeys('User');
    await driver.findElement(By.id('postal-code')).sendKeys('10110');
    await driver.sleep(3000);
    await driver.findElement(By.id('continue')).click();
    await driver.sleep(3000);

    // 8. ยืนยันการสั่งซื้อ
    await driver.findElement(By.id('finish')).click();
    await driver.sleep(3000);

    // 9. ตรวจสอบข้อความยืนยัน
    const completeMsg = await driver.findElement(By.className('complete-header')).getText();
    console.log('Order status:', completeMsg); // ควรได้ "THANK YOU FOR YOUR ORDER"

    await driver.sleep(3000);
  } finally {
    await driver.quit();
  }
})();
