const fs = require('fs');

// Análisis del archivo index.sass
console.log('🔍 ANÁLISIS DE ESTILOS EN index.sass\n');

// Estilos definidos en index.sass y su uso
const indexSassStyles = {
  // Selectores principales
  '#root': {
    defined: true,
    used: false, // No se usa en componentes React
    description: 'Contenedor principal de la app'
  },
  ':root': {
    defined: true,
    used: false, // Variables CSS globales
    description: 'Variables CSS globales'
  },
  'body': {
    defined: true,
    used: true, // Se aplica automáticamente
    description: 'Estilos del body'
  },
  'h1': {
    defined: true,
    used: false, // No se usa h1 con estos estilos específicos
    description: 'Estilos para h1'
  },
  'button': {
    defined: true,
    used: false, // Los botones usan clases específicas
    description: 'Estilos base para botones'
  },
  'a': {
    defined: true,
    used: false, // Los enlaces usan clases específicas
    description: 'Estilos base para enlaces'
  },
  '*': {
    defined: true,
    used: true, // Reset global
    description: 'Reset CSS global'
  },
  '.link': {
    defined: true,
    used: true, // Se usa en ProductActions, ProductPricing, ProductInfo
    description: 'Clase para enlaces'
  },
  '.back-link': {
    defined: false, // No está definida en index.sass
    used: true, // Se usa en ProductDetail
    description: 'Clase para enlaces de regreso'
  },
  
  // Propiedades específicas
  'color-scheme: light dark': {
    defined: true,
    used: false,
    description: 'Esquema de colores'
  },
  'font-synthesis: none': {
    defined: true,
    used: false,
    description: 'Síntesis de fuentes'
  },
  'text-rendering: optimizeLegibility': {
    defined: true,
    used: false,
    description: 'Optimización de texto'
  },
  '-webkit-font-smoothing: antialiased': {
    defined: true,
    used: false,
    description: 'Suavizado de fuentes WebKit'
  },
  '-moz-osx-font-smoothing: grayscale': {
    defined: true,
    used: false,
    description: 'Suavizado de fuentes Mozilla'
  },
  'place-items: center': {
    defined: true,
    used: false,
    description: 'Centrado de elementos'
  },
  'min-width: 320px': {
    defined: true,
    used: false,
    description: 'Ancho mínimo'
  },
  'min-height: 100vh': {
    defined: true,
    used: false,
    description: 'Altura mínima'
  },
  'font-size: 3.2em': {
    defined: true,
    used: false,
    description: 'Tamaño de fuente para h1'
  },
  'line-height: 1.1': {
    defined: true,
    used: false,
    description: 'Altura de línea para h1'
  },
  'border-radius: 8px': {
    defined: true,
    used: false,
    description: 'Radio de borde para botones'
  },
  'padding: 0.6em 1.2em': {
    defined: true,
    used: false,
    description: 'Padding para botones'
  },
  'transition: border-color 0.25s': {
    defined: true,
    used: false,
    description: 'Transición para botones'
  },
  'box-sizing: border-box': {
    defined: true,
    used: true, // Se aplica globalmente
    description: 'Modelo de caja'
  },
  
  // Colores
  '#646cff': {
    defined: true,
    used: false,
    description: 'Color de enlaces'
  },
  '#535bf2': {
    defined: true,
    used: false,
    description: 'Color hover de enlaces'
  },
  '#213547': {
    defined: true,
    used: false,
    description: 'Color de texto en modo claro'
  },
  '#747bff': {
    defined: true,
    used: false,
    description: 'Color hover de enlaces en modo claro'
  },
  '#1a1a1a': {
    defined: true,
    used: false,
    description: 'Color de fondo de botones'
  },
  '#f9f9f9': {
    defined: true,
    used: false,
    description: 'Color de fondo de botones en modo claro'
  },
  '#f5f5f5': {
    defined: true,
    used: false,
    description: 'Color de fondo del body'
  },
  '#3483fa': {
    defined: true,
    used: true, // Se usa en ProductInfo.tsx
    description: 'Color de enlaces .link'
  },
  '#2968c8': {
    defined: true,
    used: false,
    description: 'Color hover de .link'
  },
  '#1f4e8c': {
    defined: true,
    used: false,
    description: 'Color active de .link'
  },
  
  // Fuentes
  'Proxima Nova': {
    defined: true,
    used: false,
    description: 'Fuente principal'
  },
  'Roboto': {
    defined: true,
    used: false,
    description: 'Fuente secundaria'
  },
  'font-family-primary': {
    defined: true,
    used: false,
    description: 'Variable de fuente principal'
  }
};

console.log('📊 ESTILOS DEFINIDOS EN index.sass:\n');

let totalDefined = 0;
let totalUsed = 0;
let totalUnused = 0;

Object.entries(indexSassStyles).forEach(([style, info]) => {
  totalDefined++;
  
  if (info.used) {
    totalUsed++;
    console.log(`   ✅ ${style} - ${info.description}`);
  } else {
    totalUnused++;
    console.log(`   ❌ ${style} - ${info.description}`);
  }
});

console.log(`\n📈 RESUMEN:`);
console.log(`   Total de estilos definidos: ${totalDefined}`);
console.log(`   Total de estilos utilizados: ${totalUsed}`);
console.log(`   Total de estilos no utilizados: ${totalUnused}`);
console.log(`   Porcentaje de uso: ${((totalUsed / totalDefined) * 100).toFixed(1)}%`);

console.log(`\n💡 ANÁLISIS:`);
console.log(`   - Muchos estilos son de configuración global (CSS reset, variables, etc.)`);
console.log(`   - Los estilos de botones y enlaces base no se usan porque se usan clases específicas`);
console.log(`   - Los estilos de modo oscuro/claro no se usan activamente`);
console.log(`   - La clase .link SÍ se usa en varios componentes`);
console.log(`   - La clase .back-link se usa pero NO está definida en index.sass`);

console.log(`\n🔧 RECOMENDACIONES:`);
console.log(`   - Los estilos globales (#root, :root, body, *) son necesarios`);
console.log(`   - Se pueden eliminar los estilos de botones y enlaces base si no se usan`);
console.log(`   - Se pueden eliminar los estilos de modo oscuro si no se implementa`);
console.log(`   - Agregar la clase .back-link que se usa pero no está definida`);
console.log(`   - Considerar simplificar las fuentes si no se usan todas`);
