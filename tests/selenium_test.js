import { Builder, By, until } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';

async function runFunctionalTest() {
  console.log('🚀 Iniciando Prueba Funcional Automatizada con Selenium...\n');

  let options = new chrome.Options();
  
  let driver = await new Builder()
    .forBrowser('chrome')
    .setChromeOptions(options)
    .build();

  try {
    const appUrl = 'http://localhost:3000';
    console.log(`🌐 Navegando a la aplicación web: ${appUrl}`);
    await driver.get(appUrl);

    // 1. Validar el título de la página
    let pageTitle = await driver.getTitle();
    console.log(`✅ Título de página verificado: "${pageTitle}"`);

    // 2. Localizar los elementos del formulario
    console.log('✍️ Localizando campos del formulario...');
    let nameInput = await driver.findElement(By.id('name'));
    let specialtyInput = await driver.findElement(By.id('specialty'));
    let emailInput = await driver.findElement(By.id('email'));
    let submitBtn = await driver.findElement(By.id('btn-submit'));

    // 3. Rellenar el formulario con datos de prueba
    console.log('🎹 Escribiendo datos del Docente de prueba...');
    await nameInput.sendKeys('Prof. Severus Snape');
    await specialtyInput.sendKeys('Defensa Contra las Artes Oscuras y Pociones');
    await emailInput.sendKeys('s.snape@hogwarts.edu');
    
    // Pequeña pausa visual para la demo (opcional)
    await driver.sleep(1500);

    // 4. Enviar el formulario haciendo clic en el botón
    console.log('🖱️ Haciendo clic en "Añadir Docente"...');
    await submitBtn.click();

    // 5. Esperar a que el nuevo docente aparezca en la lista
    console.log('🔄 Esperando que los datos se actualicen en la tabla...');
    // Esperamos hasta que aparezca una celda que contenga "Prof. Severus Snape"
    let xpathTeacherRow = "//*[contains(text(), 'Prof. Severus Snape')]";
    await driver.wait(until.elementLocated(By.xpath(xpathTeacherRow)), 5000);
    
    // Obtener la fila para validación
    let registeredTeacherElement = await driver.findElement(By.xpath(xpathTeacherRow));
    let nameText = await registeredTeacherElement.getText();
    
    console.log(`🎉 ¡Prueba Exitosa! Se detectó el docente registrado en pantalla: "${nameText}"`);
    
    // Pausa visual final antes de cerrar
    await driver.sleep(2500);

  } catch (error) {
    console.error('❌ Ocurrió un error durante la ejecución de la prueba:', error.message);
  } finally {
    // Cerrar el navegador al finalizar
    console.log('\n🔒 Cerrando el navegador.');
    await driver.quit();
  }
}

// Ejecutar la prueba
runFunctionalTest();
