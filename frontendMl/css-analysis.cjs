const fs = require('fs');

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
  'product-detail-image': true
};

// Clases definidas en cada archivo SASS (análisis manual) - SOLO LAS ACTIVAS
const definedClasses = {
  'src/styles/Layout.sass': [
    'layout', 'header', 'header-content', 'logo', 'search-form', 
    'search-input-container', 'search-input', 'search-button', 'main-content'
  ],
  'src/styles/Button.sass': [
    'button', 'button--primary', 'button--secondary', 'button--outline'
  ],
  'src/styles/SearchResults.sass': [
    'search-results-container', 'categories', 'category-tag', 
    'category-separator', 'products-list', 'product-card', 'product-link', 
    'product-card-image', 'product-info', 'product-title', 'product-price', 
    'product-shipping', 'price-amount', 'free-shipping', 
    'loading', 'loading-spinner', 'error', 'no-results'
  ],
  'src/styles/ProductDetail.sass': [
    'product-detail-container', 'product-detail-info', 'breadcrumb', 
    'breadcrumb-link', 'breadcrumb-separator', 
    'product-detail-content', 'product-show-section', 'product-detail-image', 
    'product-detail-section', 'product-condition', 'product-title', 
    'product-rank', 'stars', 'product-sell-section', 'product-price-container', 
    'product-price', 'buy-button', 'product-description', 'thumbnail-button'
  ]
};

console.log('🔍 ANÁLISIS DE CLASES CSS NO UTILIZADAS\n');

let totalDefined = 0;
let totalUsed = 0;
let totalUnused = 0;

Object.entries(definedClasses).forEach(([filePath, classes]) => {
  console.log(`\n📁 ${filePath}:`);
  
  const unusedClasses = classes.filter(cls => !usedClasses[cls]);
  const usedClassesInFile = classes.filter(cls => usedClasses[cls]);
  
  totalDefined += classes.length;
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

console.log(`\n🧹 CLASES ELIMINADAS:`);
console.log(`   - search-header (comentada en SearchResults.sass)`);
console.log(`   - condition-badge y variantes (comentadas en SearchResults.sass)`);
console.log(`   - products-grid (comentada en SearchResults.sass)`);
console.log(`   - breadcrumb-current (comentada en ProductDetail.sass)`);
