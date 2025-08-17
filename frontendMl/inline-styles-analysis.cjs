console.log('🔍 ANÁLISIS DE ESTILOS INLINE EN EL PROYECTO\n');

const inlineStyles = {
  'Layout.tsx': [
    {
      line: 49,
      component: 'Search (lucide-react)',
      styles: {
        display: "flex",
        marginLeft: "auto"
      },
      description: 'Icono de búsqueda centrado'
    }
  ],
  
  'ProductListItem.tsx': [
    {
      line: 16,
      component: 'Link',
      styles: {
        display: "flex",
        justifyContent: "flex-start"
      },
      description: 'Enlace del producto con flexbox'
    }
  ],
  
  'ProductActions.tsx': [
    {
      line: 24,
      component: 'div',
      styles: {
        fontSize: "12px",
        marginTop: "1rem"
      },
      description: 'Contenedor del vendedor'
    },
    {
      line: 26,
      component: 'a.link',
      styles: {
        fontSize: "12px"
      },
      description: 'Enlace del vendedor'
    },
    {
      line: 29,
      component: 'div',
      styles: {
        fontWeight: "600",
        color: "#333",
        fontSize: "14px"
      },
      description: 'Contador de ventas'
    },
    {
      line: 35,
      component: 'div',
      styles: {
        fontSize: "12px"
      },
      description: 'Información de facturación'
    }
  ],
  
  'ProductInfo.tsx': [
    {
      line: 33,
      component: 'div.product-condition',
      styles: {
        display: "flex",
        alignItems: "center",
        width: "100%"
      },
      description: 'Contenedor de condición y botón favorito'
    },
    {
      line: 36,
      component: 'button',
      styles: {
        display: "flex",
        marginLeft: "auto",
        background: "transparent"
      },
      description: 'Botón de favorito'
    },
    {
      line: 55,
      component: 'div',
      styles: {
        marginBottom: "1rem"
      },
      description: 'Contenedor del precio'
    },
    {
      line: 56,
      component: 'div',
      styles: {
        fontSize: "2.2rem",
        fontWeight: "600",
        color: "#333"
      },
      description: 'Precio principal'
    },
    {
      line: 61,
      component: 'div',
      styles: {
        fontSize: "12px",
        marginBottom: "0.25rem"
      },
      description: 'Texto de precio sin impuestos'
    },
    {
      line: 64,
      component: 'a.link',
      styles: {
        fontSize: "12px"
      },
      description: 'Enlace de medios de pago'
    },
    {
      line: 67,
      component: 'span',
      styles: {
        fontWeight: "600"
      },
      description: 'Color del producto'
    }
  ],
  
  'ProductPricing.tsx': [
    {
      line: 23,
      component: 'div',
      styles: {
        display: "flex",
        justifyContent: "flex-end",
        fontWeight: "600",
        color: "#333",
        fontSize: "14px"
      },
      description: 'Etiqueta "Mejor precio"'
    },
    {
      line: 35,
      component: 'div',
      styles: {
        fontSize: "12px"
      },
      description: 'Texto de precio sin impuestos'
    },
    {
      line: 40,
      component: 'div',
      styles: {
        fontSize: "16px",
        lineHeight: "1.3",
        marginBottom: "0.5rem"
      },
      description: 'Contenedor de envío gratis'
    },
    {
      line: 45,
      component: 'span',
      styles: {
        color: '#00a650',
        fontWeight: "600"
      },
      description: 'Texto "Llega gratis"'
    },
    {
      line: 50,
      component: 'div',
      styles: {
        fontSize: "16px",
        lineHeight: "1.3",
        marginBottom: "2px"
      },
      description: 'Contenedor de retiro gratis'
    },
    {
      line: 55,
      component: 'span',
      styles: {
        color: '#00a650',
        fontWeight: "600"
      },
      description: 'Texto "Retira gratis"'
    },
    {
      line: 58,
      component: 'a.link',
      styles: {
        fontSize: "12px"
      },
      description: 'Enlace "Ver en el mapa"'
    },
    {
      line: 61,
      component: 'div',
      styles: {
        marginTop: "1rem",
        marginBottom: "1rem"
      },
      description: 'Contenedor de stock'
    },
    {
      line: 62,
      component: 'div',
      styles: {
        fontWeight: "600",
        color: "#333"
      },
      description: 'Título "Stock disponible"'
    },
    {
      line: 69,
      component: 'span',
      styles: {
        fontWeight: "600",
        color: "#333"
      },
      description: 'Cantidad de unidades'
    },
    {
      line: 73,
      component: 'span',
      styles: {
        fontSize: "12px"
      },
      description: 'Texto de unidades disponibles'
    }
  ]
};

console.log('📊 RESUMEN DE ESTILOS INLINE:\n');

let totalFiles = 0;
let totalStyles = 0;
let totalProperties = 0;

Object.entries(inlineStyles).forEach(([fileName, styles]) => {
  totalFiles++;
  console.log(`📁 ${fileName}:`);
  console.log(`   ${styles.length} elementos con estilos inline`);
  
  styles.forEach((style, index) => {
    totalStyles++;
    const propertyCount = Object.keys(style.styles).length;
    totalProperties += propertyCount;
    
    console.log(`   ${index + 1}. ${style.component} (línea ${style.line})`);
    console.log(`      Propiedades: ${propertyCount}`);
    console.log(`      Descripción: ${style.description}`);
    console.log(`      Estilos: ${JSON.stringify(style.styles, null, 8)}`);
    console.log('');
  });
});

console.log(`📈 ESTADÍSTICAS:`);
console.log(`   Archivos con estilos inline: ${totalFiles}`);
console.log(`   Elementos con estilos inline: ${totalStyles}`);
console.log(`   Propiedades CSS totales: ${totalProperties}`);

console.log(`\n💡 ANÁLISIS:`);
console.log(`   - Los estilos inline se usan principalmente para:`);
console.log(`     • Tamaños de fuente (fontSize: "12px", "14px", "16px", "2.2rem")`);
console.log(`     • Colores específicos (#333, #00a650, #3483fa)`);
console.log(`     • Espaciado (marginTop, marginBottom)`);
console.log(`     • Layout con flexbox (display: "flex", justifyContent)`);
console.log(`     • Peso de fuente (fontWeight: "600")`);

console.log(`\n🔧 RECOMENDACIONES:`);
console.log(`   - Considerar mover estilos comunes a clases CSS:`);
console.log(`     • Tamaños de fuente pequeños (.text-sm, .text-xs)`);
console.log(`     • Colores de marca (.text-primary, .text-success)`);
console.log(`     • Espaciado (.mt-4, .mb-4)`);
console.log(`     • Layout (.flex, .flex-end)`);
console.log(`   - Mantener estilos inline solo para casos específicos y únicos`);
console.log(`   - Crear variables CSS para colores y tamaños reutilizables`);
