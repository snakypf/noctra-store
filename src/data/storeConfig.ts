export type Language = 'es' | 'en';
export type Currency = 'USD' | 'MXN';
export type LensColor = 'red' | 'amber';
export type PackageTier = 'solo' | 'kit';

export interface StoreSettings {
  brandName: string;
  priceSoloUSD: number;
  priceKitUSD: number;
  mxnRate: number;
  freeShippingThresholdUSD: number;
  customLogoUrl: string;
  redStudioImg: string;
  amberStudioImg: string;
  kitStudioImg: string;
  macroStudioImg: string;
  announcementEs: string;
  announcementEn: string;
  heroTitleEs: string;
  heroTitleEn: string;
  heroSubEs: string;
  heroSubEn: string;
}

export const defaultStoreSettings: StoreSettings = {
  brandName: 'VIZEN',
  priceSoloUSD: 22,
  priceKitUSD: 27,
  mxnRate: 20,
  freeShippingThresholdUSD: 40,
  customLogoUrl: '',
  redStudioImg: '/images/vizen-red-studio.jpg',
  amberStudioImg: '/images/vizen-amber-studio.jpg',
  kitStudioImg: '/images/vizen-kit-studio.jpg',
  macroStudioImg: '/images/vizen-macro-detail.jpg',
  announcementEs: 'ENVÍO RÁPIDO A TODO MÉXICO Y USA • GARANTÍA DE DESCANSO DE 30 NOCHES',
  announcementEn: 'FAST SHIPPING ACROSS USA & MEXICO • 30-NIGHT DEEP SLEEP GUARANTEE',
  heroTitleEs: 'Bloquea la Luz Azul. Domina tu Descanso Nocturno.',
  heroTitleEn: 'Block Artificial Blue Light. Master Your Night Recovery.',
  heroSubEs:
    'Lentes ópticos de acetato negro mate con filtrado espectral de precisión en Rojo Profundo (550nm) y Ámbar Circadiano (450nm). Diseñados para proteger tu melatonina frente a pantallas por la noche.',
  heroSubEn:
    'Matte black acetate optical eyewear engineered with precision spectral filtration in Deep Red (550nm) and Circadian Amber (450nm). Built to protect your natural melatonin against evening screens.',
};

export function formatPrice(
  usdAmount: number,
  currency: Currency,
  mxnRate: number = 20
): string {
  if (currency === 'USD') {
    return `$${usdAmount.toFixed(2)} USD`;
  }
  const mxnAmount = Math.round(usdAmount * mxnRate);
  return `$${mxnAmount.toLocaleString('es-MX')} MXN`;
}

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  roleEs: string;
  roleEn: string;
  lensBought: LensColor;
  packageBought: PackageTier;
  rating: number;
  dateEs: string;
  dateEn: string;
  titleEs: string;
  titleEn: string;
  commentEs: string;
  commentEn: string;
  metricBadgeEs: string;
  metricBadgeEn: string;
}

export const verifiedReviews: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Alejandro M.',
    location: 'CDMX, México',
    roleEs: 'Desarrollador de Software',
    roleEn: 'Software Engineer',
    lensBought: 'red',
    packageBought: 'kit',
    rating: 5,
    dateEs: 'Hace 4 días',
    dateEn: '4 days ago',
    titleEs: 'De tardar 2 horas en dormir a caer dormido en 15 minutos',
    titleEn: 'From taking 2 hours to sleep to falling asleep in 15 minutes',
    commentEs:
      'Trabajo frente a dos monitores hasta las 11 PM. Me pongo los VIZEN Rojos a las 9:30 PM y el cambio es impresionante: mis ojos dejan de arder y a los 30 minutos siento sueño pesado natural. El estuche de piel negra del kit de $27 vale totalmente la pena.',
    commentEn:
      'I work in front of dual monitors until 11 PM. I put on the Red VIZEN glasses at 9:30 PM and the difference is unreal: eye strain disappears and within 30 minutes I feel natural deep drowsiness. The black leatherette case in the $27 kit is super solid.',
    metricBadgeEs: '+48 min sueño profundo',
    metricBadgeEn: '+48 min deep sleep',
  },
  {
    id: 'rev-2',
    author: 'Sofía R.',
    location: 'Monterrey, NL',
    roleEs: 'Arquitecta y Diseñadora',
    roleEn: 'Architect & Designer',
    lensBought: 'amber',
    packageBought: 'kit',
    rating: 5,
    dateEs: 'Hace 1 semana',
    dateEn: '1 week ago',
    titleEs: 'Adiós a las migrañas nocturnas por pantallas',
    titleEn: 'Goodbye to late-night screen migraines',
    commentEs:
      'Pedí los Ámbar con el kit completo porque quería algo cómodo para leer o ver series en la noche sin que todo se viera tan oscuro. La montura negra tipo wayfarer es súper ligera, no aprieta la nariz y el acabado mate se siente de marca de lujo.',
    commentEn:
      'I ordered the Amber lenses with the full kit so I could read and watch shows at night without everything looking too dark. The matte black wayfarer frame is featherlight, never pinches the nose bridge, and feels like luxury eyewear.',
    metricBadgeEs: '0% fatiga ocular',
    metricBadgeEn: '0% eye strain',
  },
  {
    id: 'rev-3',
    author: 'Marcus V.',
    location: 'Austin, TX',
    roleEs: 'Trader & Analista Nocturno',
    roleEn: 'Night Session Trader',
    lensBought: 'red',
    packageBought: 'solo',
    rating: 5,
    dateEs: 'Hace 2 semanas',
    dateEn: '2 weeks ago',
    titleEs: 'La mejor relación calidad-precio del mercado',
    titleEn: 'Best optical quality for the price on the market',
    commentEs:
      'Había probado lentes de $120 dólares y estos VIZEN de $22 bloquean exactamente el mismo espectro azul y verde. Mi Oura Ring registró una subida de 18% en mi puntuación de descanso desde la primera semana.',
    commentEn:
      'I previously owned $120 circadian glasses and these $22 VIZEN frames block the exact same blue and green spectrum. My Oura Ring logged an 18% jump in sleep readiness score within the very first week.',
    metricBadgeEs: 'Verificado con Oura Ring',
    metricBadgeEn: 'Verified with Oura Ring',
  },
  {
    id: 'rev-4',
    author: 'Daniela C.',
    location: 'Guadalajara, JAL',
    roleEs: 'Médico Residente',
    roleEn: 'Medical Resident',
    lensBought: 'red',
    packageBought: 'kit',
    rating: 5,
    dateEs: 'Hace 3 semanas',
    dateEn: '3 weeks ago',
    titleEs: 'Indispensables después de guardias o estudio nocturno',
    titleEn: 'Essential after late shifts and night study sessions',
    commentEs:
      'Compré un par Rojo y un par Ámbar. Los Ámbar los uso desde las 7 PM mientras estudio en el iPad y los Rojos la última hora antes de apagar la luz. Duermo de corrido sin despertarme en la madrugada.',
    commentEn:
      'I bought both a Red pair and an Amber pair. I wear the Amber starting at 7 PM while studying on my iPad and switch to the Red for the final hour before bed. I sleep straight through the night without waking up at 3 AM.',
    metricBadgeEs: 'Compra doble verificada',
    metricBadgeEn: 'Verified dual purchase',
  },
];

export const translations = {
  es: {
    nav: {
      studio: 'Estudio',
      science: 'Espectro',
      shop: 'Comprar (3D)',
      kit: 'El Kit',
      reviews: 'Reseñas',
      shopifyMode: 'Editor Shopify',
    },
    hero: {
      badge: 'ÓPTICA CIRCADIANA NOCTURNA',
      ctaShop: 'Configurar mis VIZEN',
      ctaGallery: 'Ver Galería de Estudio',
      lensSwitchLabel: 'Vista de estudio en vivo:',
      redName: 'Rojo Nocturno (550nm)',
      amberName: 'Ámbar Circadiano (450nm)',
      redTag: 'Bloqueo Total 99.8% • Últimas 2h antes de dormir',
      amberTag: 'Bloqueo 94% • Tarde/Noche para trabajar o jugar',
      specFrame: 'Armazón Wayfarer Acetato Negro Mate',
      specWeight: 'Peso ultraligero: 23 gramos',
      specFilter: 'Filtro óptico real fundido en lente',
    },
    gallery: {
      eyebrow: 'FOTOGRAFÍA DE ESTUDIO REAL',
      title: 'Ingeniería Minimalista. Sin Distracciones.',
      subtitle:
        'Cada par VIZEN está fabricado en acetato negro de alta densidad con bisagras metálicas reforzadas de 5 barriles y cristales con tinte espectral auténtico.',
      card1Title: 'Lente Rojo Profundo 550nm',
      card1Sub: 'Elimina el 99.8% de la luz azul y verde que suprime tu melatonina.',
      card2Title: 'Lente Ámbar Circadiano 450nm',
      card2Sub: 'Filtra el pico dañino de pantallas LED manteniendo claridad de contraste.',
      card3Title: 'Kit Protector de 4 Piezas',
      card3Sub: 'Caja rígida negra, estuche de piel con broche, funda y paño de microfibra.',
      card4Title: 'Bisagra de Precisión & Acetato Mate',
      card4Sub: 'Ajuste ergonómico universal que no presiona las sienes.',
    },
    configurator: {
      eyebrow: 'ESTUDIO DE COMPRA INTERACTIVO 3D',
      title: 'Elige tu Lente y tu Paquete',
      subtitle:
        'Gira el modelo 3D con tu cursor o arrástralo para inspeccionar tus lentes VIZEN desde cualquier ángulo antes de agregarlos a tu carrito.',
      stageHint: 'Mueve el cursor para guiar el modelo 3D • Rotación 360° activa',
      autoRotateOn: 'Giro Auto: ON',
      autoRotateOff: 'Giro Auto: PAUSA',
      resetView: 'Centrar',
      step1: '1. Selecciona el Color del Lente',
      redOptionTitle: 'Lente Rojo (550nm)',
      redOptionDesc: 'Máxima potencia para dormir profundo. Uso de 8:30 PM a dormir.',
      amberOptionTitle: 'Lente Ámbar (450nm)',
      amberOptionDesc: 'Protección cómoda para pantallas, gaming y lectura nocturna.',
      step2: '2. Elige tu Modalidad de Compra',
      soloTitle: 'Lentes Solos',
      soloBadge: 'ESENCIAL',
      soloDesc: '1× Lentes VIZEN en acetato negro mate con empaque protector estándar.',
      soloItems: ['Lentes VIZEN (Rojo o Ámbar)', 'Empaque de seguridad'],
      kitTitle: 'Lentes + Kit Completo (4 Piezas)',
      kitBadge: 'MÁS VENDIDO • AHORRA $10',
      kitDesc:
        'Incluye tus lentes VIZEN más el kit completo de protección en color negro.',
      kitItems: [
        '1× Lentes VIZEN (Rojo o Ámbar)',
        '1× Estuche rígido de piel sintética negra con broche',
        '1× Caja minimalista de colección en negro mate',
        '1× Funda suave con cordón + Paño de microfibra negro',
      ],
      addToCart: 'Agregar al Carrito',
      buyNow: 'Comprar Ahora Directo',
      inStock: 'En stock • Envío inmediato hoy mismo',
      guarantee: 'Garantía de satisfacción de 30 noches o devolución total',
    },
    science: {
      eyebrow: 'TECNOLOGÍA ESPECTRAL',
      title: '¿Por qué elegir Rojo o Ámbar?',
      subtitle:
        'Los lentes transparentes comunes solo filtran un 15% de la luz azul. Tus fotorreceptores de melanopsina necesitan bloqueo real entre 400nm y 550nm para liberar melatonina.',
      simToggleLabel: 'Simular visión a través del lente en esta página:',
      simOff: 'Visión Normal',
      simAmber: 'Filtro Ámbar (450nm)',
      simRed: 'Filtro Rojo (550nm)',
    },
    reviews: {
      eyebrow: 'RESULTADOS COMPROBADOS',
      title: 'Lo que dicen quienes ya duermen con VIZEN',
      subtitle: 'Calificación promedio de 4.9 / 5.0 basada en +1,420 clientes verificados.',
      verifiedBadge: 'Compra Verificada',
    },
    cart: {
      title: 'Tu Carrito VIZEN',
      emptyTitle: 'Tu carrito está vacío',
      emptySub: 'Configura tus lentes Rojos o Ámbar arriba para comenzar.',
      freeShippingUnlocked: '¡Envío Express GRATIS desbloqueado!',
      freeShippingRemaining: 'Agrega {amount} más para Envío Express GRATIS',
      upgradeToKit: 'Mejorar a Kit Completo (+ $5 USD)',
      subtotal: 'Subtotal',
      shipping: 'Envío',
      free: 'GRATIS',
      checkoutBtn: 'Proceder al Pago Seguro',
      secureNote: 'Pago encriptado SSL 256-bit • Tarjetas, PayPal, Apple Pay y SPEI',
    },
    checkout: {
      title: 'Finalizar Pedido — VIZEN',
      contactInfo: '1. Datos de Envío',
      namePlaceholder: 'Nombre completo',
      emailPlaceholder: 'Correo electrónico para rastreo',
      addressPlaceholder: 'Calle, número y colonia',
      cityPlaceholder: 'Ciudad / Estado',
      zipPlaceholder: 'Código Postal',
      paymentMethod: '2. Método de Pago',
      cardTab: 'Tarjeta de Crédito / Débito',
      paypalTab: 'PayPal / Express',
      speiTab: 'SPEI / OXXO Pay (México)',
      cardNumber: 'Número de tarjeta',
      expiry: 'MM/AA',
      cvc: 'CVC',
      payNowBtn: 'Pagar Ahora',
      orderSuccessTitle: '¡Pedido Confirmado!',
      orderSuccessSub:
        'Hemos enviado tu confirmación y guía de preparación a tu correo. Tus lentes VIZEN están listos para despacho.',
      closeBtn: 'Volver a la tienda',
    },
  },
  en: {
    nav: {
      studio: 'Studio',
      science: 'Spectrum',
      shop: 'Shop (3D)',
      kit: 'The Kit',
      reviews: 'Reviews',
      shopifyMode: 'Shopify Editor',
    },
    hero: {
      badge: 'CIRCADIAN NIGHT OPTICS',
      ctaShop: 'Configure My VIZEN',
      ctaGallery: 'View Studio Gallery',
      lensSwitchLabel: 'Live studio view:',
      redName: 'Night Red (550nm)',
      amberName: 'Circadian Amber (450nm)',
      redTag: '99.8% Full Block • Final 2 hours before sleep',
      amberTag: '94% Screen Block • Evening work, gaming & reading',
      specFrame: 'Matte Black Acetate Wayfarer Frame',
      specWeight: 'Featherlight build: 23 grams',
      specFilter: 'True infused spectral optical lens',
    },
    gallery: {
      eyebrow: 'AUTHENTIC STUDIO PHOTOGRAPHY',
      title: 'Minimalist Engineering. Zero Distractions.',
      subtitle:
        'Every VIZEN frame is sculpted from high-density matte black acetate with reinforced 5-barrel metal hinges and authentic spectral-tinted optical lenses.',
      card1Title: 'Deep Red 550nm Optical Lens',
      card1Sub: 'Eliminates 99.8% of melatonin-suppressing blue and green light.',
      card2Title: 'Circadian Amber 450nm Lens',
      card2Sub: 'Filters harsh LED screen spikes while preserving crisp visual contrast.',
      card3Title: '4-Piece Protective Black Kit',
      card3Sub: 'Matte black collector box, grained leatherette snap case, pouch & cloth.',
      card4Title: 'Precision Hinge & Matte Acetate',
      card4Sub: 'Ergonomic universal fit designed for zero temple pressure.',
    },
    configurator: {
      eyebrow: 'INTERACTIVE 3D PURCHASE STUDIO',
      title: 'Choose Your Lens & Package',
      subtitle:
        'Guide the compact 3D model with your cursor or drag to inspect your VIZEN eyewear from any angle before adding to bag.',
      stageHint: 'Move cursor to guide 3D model • 360° auto-spin active',
      autoRotateOn: 'Auto-Spin: ON',
      autoRotateOff: 'Auto-Spin: PAUSED',
      resetView: 'Reset View',
      step1: '1. Select Lens Tint',
      redOptionTitle: 'Red Lens (550nm)',
      redOptionDesc: 'Maximum sleep hormone protection. Ideal 2 hours before bed.',
      amberOptionTitle: 'Amber Lens (450nm)',
      amberOptionDesc: 'Comfortable evening screen protection for work & gaming.',
      step2: '2. Choose Your Package Tier',
      soloTitle: 'Glasses Only',
      soloBadge: 'ESSENTIAL',
      soloDesc: '1× VIZEN matte black acetate eyewear in standard protective packaging.',
      soloItems: ['VIZEN Eyewear (Red or Amber)', 'Protective shipping box'],
      kitTitle: 'Glasses + Full 4-Piece Kit',
      kitBadge: 'BEST SELLER • SAVE $10',
      kitDesc:
        'Includes your VIZEN eyewear plus the complete 4-piece all-black protection kit.',
      kitItems: [
        '1× VIZEN Eyewear (Red or Amber)',
        '1× Black grained leatherette snap hard case',
        '1× Minimalist matte black collector box',
        '1× Soft drawstring pouch + Black microfiber cloth',
      ],
      addToCart: 'Add to Bag',
      buyNow: 'Instant Express Checkout',
      inStock: 'In stock • Ships out within 24 hours',
      guarantee: '30-Night Deep Sleep Guarantee or full refund',
    },
    science: {
      eyebrow: 'SPECTRAL TECHNOLOGY',
      title: 'Why Red vs. Amber?',
      subtitle:
        'Standard clear "blue light" glasses only block 15% of disruptive wavelengths. Your retinal melanopsin receptors require true 400nm–550nm filtration to trigger melatonin.',
      simToggleLabel: 'Simulate looking through VIZEN lenses on this page:',
      simOff: 'Unfiltered View',
      simAmber: 'Amber Filter (450nm)',
      simRed: 'Red Filter (550nm)',
    },
    reviews: {
      eyebrow: 'PROVEN SLEEP RESULTS',
      title: 'Trusted by Night Owls & High Performers',
      subtitle: 'Rated 4.9 / 5.0 average across 1,420+ verified sleep transformations.',
      verifiedBadge: 'Verified Buyer',
    },
    cart: {
      title: 'Your VIZEN Bag',
      emptyTitle: 'Your bag is empty',
      emptySub: 'Configure your Red or Amber eyewear above to get started.',
      freeShippingUnlocked: 'FREE Express Shipping Unlocked!',
      freeShippingRemaining: 'Add {amount} more for FREE Express Shipping',
      upgradeToKit: 'Upgrade to Full 4-Piece Kit (+ $5 USD)',
      subtotal: 'Subtotal',
      shipping: 'Shipping',
      free: 'FREE',
      checkoutBtn: 'Proceed to Secure Checkout',
      secureNote: '256-bit SSL Encrypted • Cards, PayPal, Apple Pay & Local Transfer',
    },
    checkout: {
      title: 'Complete Your Order — VIZEN',
      contactInfo: '1. Shipping Details',
      namePlaceholder: 'Full Name',
      emailPlaceholder: 'Email address for tracking',
      addressPlaceholder: 'Street address & apartment',
      cityPlaceholder: 'City / State',
      zipPlaceholder: 'Postal / ZIP Code',
      paymentMethod: '2. Payment Method',
      cardTab: 'Credit / Debit Card',
      paypalTab: 'PayPal / Express',
      speiTab: 'SPEI / OXXO Pay (MXN)',
      cardNumber: 'Card number',
      expiry: 'MM/YY',
      cvc: 'CVC',
      payNowBtn: 'Complete Payment',
      orderSuccessTitle: 'Order Confirmed!',
      orderSuccessSub:
        'We have sent your receipt and tracking link to your email. Your VIZEN eyewear is being prepared for dispatch.',
      closeBtn: 'Return to Store',
    },
  },
};
