const fs = require('fs');
const path = require('path');

// Clases utilizadas en los componentes (extraídas del análisis manual)
const usedClasses = {
  // Layout.sass
  'layout': true,
  'header': true,
  'header-content': true,
  'logo': true,
  'search-form': true,
  'search-input-container': true,
  'search-input': true,
  'search-button': true,
  'main-content': true,

  // Button.sass
  'button': true,
  'button--primary': true,
  'button--secondary': true,
  'button--outline': true,

  // SearchResults.sass
  'search-results-container': true,
  'categories': true,
  'category-tag': true,
  'category-separator': true,
  'products-list': true,
  'product-card': true,
  'product-link': true,
  'product-card-image': true,
  'product-info': true,
  'product-title': true,
  'product-price': true,
  'product-shipping': true,
  'price-amount': true,
  'free-shipping': true,
  'loading': true,
  'loading-spinner': true,
  'error': true,
  'no-results': true,

  // ProductDetail.sass
  'product-detail-container': true,
  'product-detail-info': true,
  'breadcrumb': true,
  'breadcrumb-link': true,
  'breadcrumb-separator': true,
  'product-detail-content': true,
  'product-show-section': true,
  'product-detail-section': true,
  'product-condition': true,
  'product-rank': true,
  'product-sell-section': true,
  'product-price-container': true,
  'product-price': true,
  'buy-button': true,
  'product-description': true,
  'thumbnail-button': true,

  // Clases adicionales encontradas
  'link': true,
  'back-link': true,
  'no-product': true,
  'stars': true,
  'condition-badge': true,
  'condition-badge.new': true,
  'condition-badge.used': true,
  'search-header': true,
  'products-grid': true,
  'breadcrumb-current': true,
  'product-detail-image': true
};

// Función para extraer clases de un archivo SASS
function extractClassesFromSass(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const classes = new Set();
    
    // Buscar clases CSS (que empiecen con .)
    const classMatches = content.match(/\.([a-zA-Z0-9_-]+)(?:\s*\{|(?:\.[a-zA-Z0-9_-]+))/g);
    
    if (classMatches) {
      classMatches.forEach(match => {
        // Limpiar el match
        let className = match.replace(/[{}]/g, '').trim();
        
        // Manejar clases anidadas y modificadores
        if (className.includes('&--')) {
          // Es un modificador BEM
          const baseClass = className.split('&--')[0].replace('.', '');
          const modifier = className.split('&--')[1];
          classes.add(`${baseClass}--${modifier}`);
        } else if (className.includes('&.')) {
          // Es una clase anidada
          const baseClass = className.split('&.')[0].replace('.', '');
          const nestedClass = className.split('&.')[1];
          classes.add(`${baseClass}.${nestedClass}`);
        } else if (className.includes('.')) {
          // Es una clase con selector
          classes.add(className.replace('.', ''));
        } else {
          // Es una clase simple
          classes.add(className.replace('.', ''));
        }
      });
    }
    
    return Array.from(classes);
  } catch (error) {
    console.error(`Error leyendo ${filePath}:`, error.message);
    return [];
  }
}

// Analizar cada archivo SASS
const sassFiles = [
  'src/styles/Layout.sass',
  'src/styles/Button.sass', 
  'src/styles/SearchResults.sass',
  'src/styles/ProductDetail.sass'
];

console.log('🔍 ANÁLISIS DE CLASES CSS NO UTILIZADAS\n');

let totalDefined = 0;
let totalUsed = 0;
let totalUnused = 0;

sassFiles.forEach(filePath => {
  console.log(`\n📁 ${filePath}:`);
  
  const definedClasses = extractClassesFromSass(filePath);
  const unusedClasses = definedClasses.filter(cls => !usedClasses[cls]);
  const usedClassesInFile = definedClasses.filter(cls => usedClasses[cls]);
  
  totalDefined += definedClasses.length;
  totalUsed += usedClassesInFile.length;
  totalUnused += unusedClasses.length;
  
  console.log(`   ✅ Clases utilizadas (${usedClassesInFile.length}):`);
  usedClassesInFile.forEach(cls => {
    console.log(`      - ${cls}`);
  });
  
  if (unusedClasses.length > 0) {
    console.log(`   ❌ Clases NO utilizadas (${unusedClasses.length}):`);
    unusedClasses.forEach(cls => {
      console.log(`      - ${cls}`);
    });
  } else {
    console.log(`   ✅ Todas las clases están siendo utilizadas`);
  }
});

console.log(`\n📊 RESUMEN:`);
console.log(`   Total de clases definidas: ${totalDefined}`);
console.log(`   Total de clases utilizadas: ${totalUsed}`);
console.log(`   Total de clases no utilizadas: ${totalUnused}`);
console.log(`   Porcentaje de uso: ${((totalUsed / totalDefined) * 100).toFixed(1)}%`);

if (totalUnused > 0) {
  console.log(`\n💡 RECOMENDACIONES:`);
  console.log(`   - Considera eliminar las clases no utilizadas para reducir el tamaño del CSS`);
  console.log(`   - Usa herramientas como PurgeCSS para automatizar este proceso`);
  console.log(`   - Revisa si hay clases que se usan dinámicamente (con template strings)`);
} else {
  console.log(`\n🎉 ¡Excelente! Todas las clases CSS están siendo utilizadas.`);
}
