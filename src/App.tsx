import React, { useState } from 'react';
import {
  ShoppingBag,
  ShieldCheck,
  Check,
  Star,
  Sliders,
  ArrowRight,
  Eye,
  Moon,
  Sun,
  Package,
  Plus,
  CheckCircle2,
  ZoomIn,
  X,
} from 'lucide-react';
import { VizenLogo, VizenSunEmblem } from './components/VizenLogo';
import { Eyewear3DViewer } from './components/Eyewear3DViewer';
import {
  CartDrawer,
  CheckoutModal,
  CartItem,
} from './components/CartAndCheckout';
import { ShopifyEditorDrawer } from './components/ShopifyEditorDrawer';
import {
  Currency,
  Language,
  LensColor,
  PackageTier,
  StoreSettings,
  defaultStoreSettings,
  formatPrice,
  translations,
  verifiedReviews,
  ReviewItem,
} from './data/storeConfig';

export function App() {
  // Global Store State
  const [lang, setLang] = useState<Language>('es');
  const [currency, setCurrency] = useState<Currency>('USD');
  const [settings, setSettings] = useState<StoreSettings>(defaultStoreSettings);

  // Hero Studio Photo Switcher (No 3D on entry!)
  const [heroLensPreview, setHeroLensPreview] = useState<LensColor>('red');

  // Page-wide Circadian Lens Vision Simulator ('off' | 'amber' | 'red')
  const [visionFilter, setVisionFilter] = useState<'off' | 'amber' | 'red'>('off');

  // Purchase Configurator State (Where the compact 3D model lives)
  const [selectedLens, setSelectedLens] = useState<LensColor>('red');
  const [selectedTier, setSelectedTier] = useState<PackageTier>('kit');
  const [configQty, setConfigQty] = useState<number>(1);
  const [addedToast, setAddedToast] = useState<boolean>(false);

  // Cart & Checkout State
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 'red-kit',
      lensColor: 'red',
      packageTier: 'kit',
      quantity: 1,
    },
  ]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);

  // Shopify Customizer Drawer
  const [isShopifyEditorOpen, setIsShopifyEditorOpen] = useState<boolean>(false);

  // Studio Lightbox Photo Modal
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    title: string;
    subtitle: string;
  } | null>(null);

  // Reviews Filter & New Review State
  const [reviewFilter, setReviewFilter] = useState<'all' | LensColor>('all');
  const [reviewsList, setReviewsList] = useState<ReviewItem[]>(verifiedReviews);
  const [showReviewForm, setShowReviewForm] = useState<boolean>(false);
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewCity, setNewReviewCity] = useState('');
  const [newReviewLens, setNewReviewLens] = useState<LensColor>('red');
  const [newReviewTitle, setNewReviewTitle] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');

  const t = translations[lang];

  // Cart Handlers
  const handleAddToCart = (
    lens: LensColor = selectedLens,
    tier: PackageTier = selectedTier,
    qty: number = configQty,
    openDrawer: boolean = true
  ) => {
    const itemId = `${lens}-${tier}`;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === itemId);
      if (existing) {
        return prev.map((i) =>
          i.id === itemId ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [
        ...prev,
        {
          id: itemId,
          lensColor: lens,
          packageTier: tier,
          quantity: qty,
        },
      ];
    });

    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2200);
    if (openDrawer) {
      setIsCartOpen(true);
    }
  };

  const handleDirectBuyNow = () => {
    handleAddToCart(selectedLens, selectedTier, configQty, false);
    setIsCheckoutOpen(true);
  };

  const handleUpdateCartQty = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleUpgradeCartItemToKit = (id: string) => {
    setCartItems((prev) => {
      const target = prev.find((i) => i.id === id);
      if (!target) return prev;
      const newId = `${target.lensColor}-kit`;
      const filtered = prev.filter((i) => i.id !== id);
      const existingKit = filtered.find((i) => i.id === newId);
      if (existingKit) {
        return filtered.map((i) =>
          i.id === newId
            ? { ...i, quantity: i.quantity + target.quantity }
            : i
        );
      }
      return [
        ...filtered,
        {
          id: newId,
          lensColor: target.lensColor,
          packageTier: 'kit',
          quantity: target.quantity,
        },
      ];
    });
  };

  const handleAddReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewAuthor.trim() || !newReviewComment.trim()) return;
    const created: ReviewItem = {
      id: `rev-custom-${Date.now()}`,
      author: newReviewAuthor,
      location: newReviewCity || (lang === 'es' ? 'México' : 'USA'),
      roleEs: 'Cliente Verificado VIZEN',
      roleEn: 'Verified VIZEN Customer',
      lensBought: newReviewLens,
      packageBought: 'kit',
      rating: 5,
      dateEs: 'Hoy',
      dateEn: 'Just now',
      titleEs: newReviewTitle || 'Excelente calidad y descanso',
      titleEn: newReviewTitle || 'Outstanding quality and deep sleep',
      commentEs: newReviewComment,
      commentEn: newReviewComment,
      metricBadgeEs: 'Compra Verificada',
      metricBadgeEn: 'Verified Purchase',
    };
    setReviewsList([created, ...reviewsList]);
    setNewReviewAuthor('');
    setNewReviewCity('');
    setNewReviewTitle('');
    setNewReviewComment('');
    setShowReviewForm(false);
  };

  const totalCartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const currentUnitPriceUSD =
    selectedTier === 'kit' ? settings.priceKitUSD : settings.priceSoloUSD;

  const filteredReviews =
    reviewFilter === 'all'
      ? reviewsList
      : reviewsList.filter((r) => r.lensBought === reviewFilter);

  return (
    <div className="min-h-screen bg-[#060606] text-[#F8F8FA] relative selection:bg-[#E81C24] selection:text-white">
      {/* Page-Wide Circadian Lens Filter Simulator Overlay */}
      {visionFilter !== 'off' && (
        <div
          className="fixed inset-0 pointer-events-none z-40 transition-colors duration-500"
          style={{
            backgroundColor:
              visionFilter === 'red'
                ? 'rgba(232, 28, 36, 0.24)'
                : 'rgba(255, 122, 0, 0.18)',
            mixBlendMode: 'multiply',
          }}
        />
      )}

      {/* Top Announcement Bar */}
      <div className="bg-[#0E0E10] border-b border-[#1F1F24] py-2 px-4 text-center">
        <div className="vizen-container flex items-center justify-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E81C24] animate-pulse" />
          <p className="vizen-mono text-[11px] tracking-wider text-[#D4D4D8] uppercase">
            {lang === 'es' ? settings.announcementEs : settings.announcementEn}
          </p>
        </div>
      </div>

      {/* Sticky Minimalist Header */}
      <header className="sticky top-0 z-30 bg-[#060606]/90 backdrop-blur-xl border-b border-[#1F1F24]">
        <div className="vizen-container h-20 flex items-center justify-between gap-4">
          {/* Brand Logo Wrapper strictly constrained to max-width: 160px !important */}
          <VizenLogo
            customLogoUrl={settings.customLogoUrl}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          />

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#8E8E93]">
            <a
              href="#estudio"
              className="hover:text-[#F8F8FA] transition-colors"
            >
              {t.nav.studio}
            </a>
            <a
              href="#espectro"
              className="hover:text-[#F8F8FA] transition-colors"
            >
              {t.nav.science}
            </a>
            <a
              href="#comprar"
              className="text-[#F8F8FA] hover:text-[#E81C24] transition-colors flex items-center gap-1.5 font-semibold"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#E81C24]" />
              {t.nav.shop}
            </a>
            <a href="#el-kit" className="hover:text-[#F8F8FA] transition-colors">
              {t.nav.kit}
            </a>
            <a
              href="#resenas"
              className="hover:text-[#F8F8FA] transition-colors"
            >
              {t.nav.reviews}
            </a>
          </nav>

          {/* Right Controls: Language, Currency, Shopify Editor, Cart */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Pill (ES / EN) */}
            <div className="inline-flex items-center rounded-lg bg-[#0E0E10] border border-[#1F1F24] p-0.5">
              <button
                type="button"
                onClick={() => setLang('es')}
                className={`px-2 py-1 rounded-md text-[11px] vizen-mono font-semibold transition ${
                  lang === 'es'
                    ? 'bg-[#E81C24] text-white'
                    : 'text-[#8E8E93] hover:text-[#F8F8FA]'
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-1 rounded-md text-[11px] vizen-mono font-semibold transition ${
                  lang === 'en'
                    ? 'bg-[#E81C24] text-white'
                    : 'text-[#8E8E93] hover:text-[#F8F8FA]'
                }`}
              >
                EN
              </button>
            </div>

            {/* Currency Pill (USD / MXN) */}
            <div className="inline-flex items-center rounded-lg bg-[#0E0E10] border border-[#1F1F24] p-0.5">
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`px-2 py-1 rounded-md text-[11px] vizen-mono font-semibold transition ${
                  currency === 'USD'
                    ? 'bg-[#1F1F24] text-[#F8F8FA]'
                    : 'text-[#8E8E93] hover:text-[#F8F8FA]'
                }`}
              >
                USD
              </button>
              <button
                type="button"
                onClick={() => setCurrency('MXN')}
                className={`px-2 py-1 rounded-md text-[11px] vizen-mono font-semibold transition ${
                  currency === 'MXN'
                    ? 'bg-[#1F1F24] text-[#F8F8FA]'
                    : 'text-[#8E8E93] hover:text-[#F8F8FA]'
                }`}
              >
                MXN
              </button>
            </div>

            {/* Shopify Editor Button */}
            <button
              type="button"
              onClick={() => setIsShopifyEditorOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0E0E10] hover:bg-[#18181D] border border-[#1F1F24] text-xs font-medium text-[#D4D4D8] transition"
              title="Shopify Live Editor & Liquid Code"
            >
              <Sliders className="w-3.5 h-3.5 text-[#E81C24]" />
              <span className="hidden md:inline">{t.nav.shopifyMode}</span>
            </button>

            {/* Cart Trigger Button */}
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#E81C24] hover:bg-[#F5232B] text-white text-xs font-semibold transition shadow-lg shadow-[#E81C24]/25"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="vizen-mono">{totalCartCount}</span>
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================================
          1. HERO SECTION — Clean Minimalist Editorial + Authentic Studio Photos
          (NO 3D Model on Entry as requested!)
      ===================================================================== */}
      <section className="relative pt-10 pb-20 md:py-20 border-b border-[#1F1F24] overflow-hidden">
        {/* Subtle Ambient Radial Glow */}
        <div
          className="vizen-glow-orb pointer-events-none absolute -top-32 right-1/4 w-[460px] h-[460px] rounded-full blur-[130px]"
          style={{
            background:
              heroLensPreview === 'red'
                ? 'radial-gradient(circle, rgba(232,28,36,0.18) 0%, rgba(6,6,6,0) 70%)'
                : 'radial-gradient(circle, rgba(255,122,0,0.18) 0%, rgba(6,6,6,0) 70%)',
          }}
        />

        <div className="vizen-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Editorial Copy & Call to Action */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0E0E10] border border-[#1F1F24]">
                <VizenSunEmblem size={18} />
                <span className="vizen-mono text-[11px] uppercase tracking-[0.16em] text-[#D4D4D8]">
                  {t.hero.badge}
                </span>
              </div>

              <h1 className="vizen-heading text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-[#F8F8FA] leading-[1.06]">
                {lang === 'es' ? settings.heroTitleEs : settings.heroTitleEn}
              </h1>

              <p className="text-base sm:text-lg text-[#8E8E93] leading-relaxed max-w-xl">
                {lang === 'es' ? settings.heroSubEs : settings.heroSubEn}
              </p>

              {/* Price Preview Pills ($22 Solo / $27 Full Kit) */}
              <div className="grid grid-cols-2 gap-3 max-w-md pt-1">
                <a
                  href="#comprar"
                  onClick={() => setSelectedTier('solo')}
                  className="p-3.5 rounded-xl bg-[#0E0E10] hover:bg-[#141418] border border-[#1F1F24] transition group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#8E8E93]">
                      {lang === 'es' ? 'Lentes Solos' : 'Glasses Only'}
                    </span>
                    <span className="vizen-mono text-[10px] text-[#8E8E93] group-hover:text-[#F8F8FA]">
                      →
                    </span>
                  </div>
                  <div className="vizen-mono text-lg font-bold text-[#F8F8FA] mt-1">
                    {formatPrice(settings.priceSoloUSD, currency, settings.mxnRate)}
                  </div>
                </a>

                <a
                  href="#comprar"
                  onClick={() => setSelectedTier('kit')}
                  className="p-3.5 rounded-xl bg-[#0E0E10] hover:bg-[#141418] border border-[#E81C24]/50 transition group relative overflow-hidden"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#F8F8FA]">
                      {lang === 'es' ? 'Lentes + Kit 4 Pzs' : 'Glasses + 4-Pc Kit'}
                    </span>
                    <span className="px-1.5 py-0.5 rounded text-[9px] vizen-mono bg-[#E81C24] text-white font-semibold">
                      PRO
                    </span>
                  </div>
                  <div className="vizen-mono text-lg font-bold text-[#E81C24] mt-1">
                    {formatPrice(settings.priceKitUSD, currency, settings.mxnRate)}
                  </div>
                </a>
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#comprar"
                  className="vizen-btn-primary py-3.5 px-7 text-sm inline-flex items-center gap-2.5"
                >
                  <span>{t.hero.ctaShop}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#estudio"
                  className="vizen-btn-secondary py-3.5 px-6 text-sm inline-flex items-center gap-2"
                >
                  <span>{t.hero.ctaGallery}</span>
                </a>
              </div>

              {/* Minimalist Technical Highlights */}
              <div className="pt-4 border-t border-[#1F1F24] grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#8E8E93]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#E81C24] shrink-0" />
                  <span>{t.hero.specFrame}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#E81C24] shrink-0" />
                  <span>{t.hero.specWeight}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#E81C24] shrink-0" />
                  <span>{t.hero.specFilter}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Studio Product Photography Switcher (No 3D here!) */}
            <div className="lg:col-span-6">
              <div className="vizen-surface-card p-4 sm:p-6 relative overflow-hidden">
                {/* Top Bar inside Photo Showcase */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="vizen-mono text-xs text-[#8E8E93]">
                    {t.hero.lensSwitchLabel}
                  </span>
                  <div className="inline-flex rounded-xl bg-[#060606] border border-[#1F1F24] p-1 gap-1">
                    <button
                      type="button"
                      onClick={() => setHeroLensPreview('red')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                        heroLensPreview === 'red'
                          ? 'bg-[#E81C24] text-white'
                          : 'text-[#8E8E93] hover:text-[#F8F8FA]'
                      }`}
                    >
                      <span className="w-2 h-2 rounded-full bg-white" />
                      <span>{t.hero.redName}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroLensPreview('amber')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                        heroLensPreview === 'amber'
                          ? 'bg-[#FF7A00] text-[#060606]'
                          : 'text-[#8E8E93] hover:text-[#F8F8FA]'
                      }`}
                    >
                      <span className="w-2 h-2 rounded-full bg-[#060606]" />
                      <span>{t.hero.amberName}</span>
                    </button>
                  </div>
                </div>

                {/* Main Studio Product Photograph */}
                <div className="relative rounded-xl overflow-hidden bg-[#060606] border border-[#1F1F24] aspect-[16/10] group">
                  <img
                    src={
                      heroLensPreview === 'red'
                        ? settings.redStudioImg
                        : settings.amberStudioImg
                    }
                    alt={
                      heroLensPreview === 'red'
                        ? 'VIZEN Red 550nm Studio Eyewear'
                        : 'VIZEN Amber 450nm Studio Eyewear'
                    }
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setLightboxImage({
                        src:
                          heroLensPreview === 'red'
                            ? settings.redStudioImg
                            : settings.amberStudioImg,
                        title:
                          heroLensPreview === 'red'
                            ? t.hero.redName
                            : t.hero.amberName,
                        subtitle:
                          heroLensPreview === 'red'
                            ? t.hero.redTag
                            : t.hero.amberTag,
                      })
                    }
                    className="absolute top-3 right-3 p-2 rounded-lg bg-[#060606]/80 hover:bg-[#060606] text-[#F8F8FA] border border-[#1F1F24] transition"
                    title="Zoom Studio Photo"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>

                  {/* Bottom Spec Overlay Pill */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3.5 py-2 rounded-lg bg-[#060606]/85 backdrop-blur-md border border-[#1F1F24]">
                    <span className="text-xs font-medium text-[#F8F8FA]">
                      {heroLensPreview === 'red' ? t.hero.redTag : t.hero.amberTag}
                    </span>
                    <a
                      href="#comprar"
                      onClick={() => setSelectedLens(heroLensPreview)}
                      className="vizen-mono text-[11px] font-semibold underline"
                      style={{
                        color: heroLensPreview === 'red' ? '#E81C24' : '#FF7A00',
                      }}
                    >
                      {lang === 'es' ? 'Ver en 3D →' : 'Inspect in 3D →'}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. STUDIO PRODUCT & KIT GALLERY (#estudio)
          Strictly authentic studio product photos of the glasses & kit — zero AI people
      ===================================================================== */}
      <section id="estudio" className="py-20 border-b border-[#1F1F24]">
        <div className="vizen-container space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="vizen-mono text-xs uppercase tracking-[0.2em] text-[#E81C24]">
              {t.gallery.eyebrow}
            </span>
            <h2 className="vizen-heading text-3xl sm:text-4xl font-bold text-[#F8F8FA]">
              {t.gallery.title}
            </h2>
            <p className="text-sm sm:text-base text-[#8E8E93] leading-relaxed">
              {t.gallery.subtitle}
            </p>
          </div>

          {/* Ordered 2x2 Minimalist Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: Red Lens Studio Photo */}
            <div className="vizen-surface-card overflow-hidden group flex flex-col justify-between">
              <div
                onClick={() =>
                  setLightboxImage({
                    src: settings.redStudioImg,
                    title: t.gallery.card1Title,
                    subtitle: t.gallery.card1Sub,
                  })
                }
                className="relative aspect-[16/10] bg-[#060606] overflow-hidden cursor-pointer"
              >
                <img
                  src={settings.redStudioImg}
                  alt={t.gallery.card1Title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#060606]/85 border border-[#1F1F24] vizen-mono text-[11px] text-[#E81C24]">
                  550nm • NIGHT RED
                </span>
              </div>
              <div className="p-6 flex items-start justify-between gap-4">
                <div>
                  <h3 className="vizen-heading text-lg font-bold text-[#F8F8FA]">
                    {t.gallery.card1Title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#8E8E93] mt-1">
                    {t.gallery.card1Sub}
                  </p>
                </div>
                <a
                  href="#comprar"
                  onClick={() => setSelectedLens('red')}
                  className="shrink-0 px-3 py-1.5 rounded-lg bg-[#121215] hover:bg-[#E81C24] text-xs font-semibold text-[#F8F8FA] border border-[#27272E] transition"
                >
                  {lang === 'es' ? 'Elegir' : 'Select'}
                </a>
              </div>
            </div>

            {/* Card 2: Amber Lens Studio Photo */}
            <div className="vizen-surface-card vizen-surface-card-amber overflow-hidden group flex flex-col justify-between">
              <div
                onClick={() =>
                  setLightboxImage({
                    src: settings.amberStudioImg,
                    title: t.gallery.card2Title,
                    subtitle: t.gallery.card2Sub,
                  })
                }
                className="relative aspect-[16/10] bg-[#060606] overflow-hidden cursor-pointer"
              >
                <img
                  src={settings.amberStudioImg}
                  alt={t.gallery.card2Title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#060606]/85 border border-[#1F1F24] vizen-mono text-[11px] text-[#FF7A00]">
                  450nm • CIRCADIAN AMBER
                </span>
              </div>
              <div className="p-6 flex items-start justify-between gap-4">
                <div>
                  <h3 className="vizen-heading text-lg font-bold text-[#F8F8FA]">
                    {t.gallery.card2Title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#8E8E93] mt-1">
                    {t.gallery.card2Sub}
                  </p>
                </div>
                <a
                  href="#comprar"
                  onClick={() => setSelectedLens('amber')}
                  className="shrink-0 px-3 py-1.5 rounded-lg bg-[#121215] hover:bg-[#FF7A00] hover:text-[#060606] text-xs font-semibold text-[#F8F8FA] border border-[#27272E] transition"
                >
                  {lang === 'es' ? 'Elegir' : 'Select'}
                </a>
              </div>
            </div>

            {/* Card 3: Complete 4-Piece Kit Flat-Lay Photo */}
            <div
              id="el-kit"
              className="vizen-surface-card overflow-hidden group flex flex-col justify-between"
            >
              <div
                onClick={() =>
                  setLightboxImage({
                    src: settings.kitStudioImg,
                    title: t.gallery.card3Title,
                    subtitle: t.gallery.card3Sub,
                  })
                }
                className="relative aspect-[16/10] bg-[#060606] overflow-hidden cursor-pointer"
              >
                <img
                  src={settings.kitStudioImg}
                  alt={t.gallery.card3Title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#060606]/85 border border-[#1F1F24] vizen-mono text-[11px] text-[#F8F8FA]">
                  KIT COMPLETO • 4 PIEZAS
                </span>
              </div>
              <div className="p-6 flex items-start justify-between gap-4">
                <div>
                  <h3 className="vizen-heading text-lg font-bold text-[#F8F8FA]">
                    {t.gallery.card3Title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#8E8E93] mt-1">
                    {t.gallery.card3Sub}
                  </p>
                </div>
                <a
                  href="#comprar"
                  onClick={() => setSelectedTier('kit')}
                  className="shrink-0 px-3 py-1.5 rounded-lg bg-[#121215] hover:bg-[#E81C24] text-xs font-semibold text-[#F8F8FA] border border-[#27272E] transition"
                >
                  {formatPrice(settings.priceKitUSD, currency, settings.mxnRate)}
                </a>
              </div>
            </div>

            {/* Card 4: Macro Frame & Hinge Detail Photo */}
            <div className="vizen-surface-card overflow-hidden group flex flex-col justify-between">
              <div
                onClick={() =>
                  setLightboxImage({
                    src: settings.macroStudioImg,
                    title: t.gallery.card4Title,
                    subtitle: t.gallery.card4Sub,
                  })
                }
                className="relative aspect-[16/10] bg-[#060606] overflow-hidden cursor-pointer"
              >
                <img
                  src={settings.macroStudioImg}
                  alt={t.gallery.card4Title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#060606]/85 border border-[#1F1F24] vizen-mono text-[11px] text-[#8E8E93]">
                  MACRO • 5-BARREL HINGE
                </span>
              </div>
              <div className="p-6 flex items-start justify-between gap-4">
                <div>
                  <h3 className="vizen-heading text-lg font-bold text-[#F8F8FA]">
                    {t.gallery.card4Title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#8E8E93] mt-1">
                    {t.gallery.card4Sub}
                  </p>
                </div>
                <span className="vizen-mono text-xs text-[#8E8E93] shrink-0">
                  23g Matte
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. INTERACTIVE 3D PURCHASE CONFIGURATOR (#comprar)
          Compact 3D Wayfarer Model ONLY when buying + $22 Solo & $27 Kit options
      ===================================================================== */}
      <section
        id="comprar"
        className="py-20 border-b border-[#1F1F24] bg-gradient-to-b from-[#060606] via-[#0B0B0E] to-[#060606]"
      >
        <div className="vizen-container space-y-10">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="vizen-mono text-xs uppercase tracking-[0.2em] text-[#E81C24]">
              {t.configurator.eyebrow}
            </span>
            <h2 className="vizen-heading text-3xl sm:text-4xl font-bold text-[#F8F8FA]">
              {t.configurator.title}
            </h2>
            <p className="text-sm sm:text-base text-[#8E8E93]">
              {t.configurator.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column (5 cols): Compact 3D Interactive Eyewear Model + Studio Reference Strip */}
            <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-28">
              <div className="vizen-surface-card p-4 sm:p-5 space-y-4">
                <Eyewear3DViewer
                  lensColor={selectedLens}
                  packageTier={selectedTier}
                  stageHintText={t.configurator.stageHint}
                  autoRotateOnText={t.configurator.autoRotateOn}
                  autoRotateOffText={t.configurator.autoRotateOff}
                  resetViewText={t.configurator.resetView}
                />

                {/* Real Studio Photo Reference Strip below the 3D viewer */}
                <div className="pt-2 border-t border-[#1F1F24] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={
                        selectedLens === 'red'
                          ? settings.redStudioImg
                          : settings.amberStudioImg
                      }
                      alt="Selected Lens"
                      className="w-12 h-9 object-cover rounded border border-[#27272E]"
                    />
                    {selectedTier === 'kit' && (
                      <img
                        src={settings.kitStudioImg}
                        alt="4-Piece Kit"
                        className="w-12 h-9 object-cover rounded border border-[#27272E]"
                      />
                    )}
                    <div className="text-xs">
                      <div className="font-semibold text-[#F8F8FA]">
                        {selectedLens === 'red'
                          ? t.configurator.redOptionTitle
                          : t.configurator.amberOptionTitle}
                      </div>
                      <div className="text-[11px] text-[#8E8E93]">
                        {selectedTier === 'kit'
                          ? t.configurator.kitTitle
                          : t.configurator.soloTitle}
                      </div>
                    </div>
                  </div>
                  <div className="vizen-mono font-bold text-base text-[#E81C24]">
                    {formatPrice(currentUnitPriceUSD, currency, settings.mxnRate)}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column (7 cols): Step 1 (Lens Color) + Step 2 ($22 Solo vs $27 Kit) */}
            <div className="lg:col-span-7 space-y-6">
              {/* STEP 1: Select Lens Color (Red vs Amber) */}
              <div className="vizen-surface-card p-6 space-y-4">
                <h3 className="vizen-heading font-bold text-base text-[#F8F8FA]">
                  {t.configurator.step1}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {/* Red Lens Card */}
                  <button
                    type="button"
                    onClick={() => setSelectedLens('red')}
                    className={`p-4 rounded-xl border text-left transition flex flex-col justify-between ${
                      selectedLens === 'red'
                        ? 'bg-[#E81C24]/10 border-[#E81C24] shadow-lg shadow-[#E81C24]/10'
                        : 'bg-[#060606] border-[#1F1F24] hover:border-[#3F3F46]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="inline-flex items-center gap-2 font-bold text-sm text-[#F8F8FA]">
                        <span
                          className="w-3.5 h-3.5 rounded-full bg-[#E81C24]"
                          style={{ boxShadow: '0 0 8px #E81C24' }}
                        />
                        {t.configurator.redOptionTitle}
                      </span>
                      {selectedLens === 'red' && (
                        <Check className="w-4 h-4 text-[#E81C24]" />
                      )}
                    </div>
                    <p className="text-xs text-[#8E8E93] leading-relaxed">
                      {t.configurator.redOptionDesc}
                    </p>
                  </button>

                  {/* Amber Lens Card */}
                  <button
                    type="button"
                    onClick={() => setSelectedLens('amber')}
                    className={`p-4 rounded-xl border text-left transition flex flex-col justify-between ${
                      selectedLens === 'amber'
                        ? 'bg-[#FF7A00]/10 border-[#FF7A00] shadow-lg shadow-[#FF7A00]/10'
                        : 'bg-[#060606] border-[#1F1F24] hover:border-[#3F3F46]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="inline-flex items-center gap-2 font-bold text-sm text-[#F8F8FA]">
                        <span
                          className="w-3.5 h-3.5 rounded-full bg-[#FF7A00]"
                          style={{ boxShadow: '0 0 8px #FF7A00' }}
                        />
                        {t.configurator.amberOptionTitle}
                      </span>
                      {selectedLens === 'amber' && (
                        <Check className="w-4 h-4 text-[#FF7A00]" />
                      )}
                    </div>
                    <p className="text-xs text-[#8E8E93] leading-relaxed">
                      {t.configurator.amberOptionDesc}
                    </p>
                  </button>
                </div>
              </div>

              {/* STEP 2: Two Dedicated Purchase Apartados ($22 Solo vs $27 Kit) */}
              <div className="vizen-surface-card p-6 space-y-4">
                <h3 className="vizen-heading font-bold text-base text-[#F8F8FA]">
                  {t.configurator.step2}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* APARTADO 1: Lentes Solos ($22 USD) */}
                  <div
                    onClick={() => setSelectedTier('solo')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') setSelectedTier('solo');
                    }}
                    className={`p-5 rounded-xl border transition cursor-pointer flex flex-col justify-between ${
                      selectedTier === 'solo'
                        ? 'bg-[#141418] border-[#F8F8FA] shadow-lg'
                        : 'bg-[#060606] border-[#1F1F24] hover:border-[#3F3F46]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="vizen-mono text-[10px] uppercase px-2 py-0.5 rounded bg-[#1F1F24] text-[#8E8E93]">
                          {t.configurator.soloBadge}
                        </span>
                        <span className="vizen-mono text-xl font-bold text-[#F8F8FA]">
                          {formatPrice(
                            settings.priceSoloUSD,
                            currency,
                            settings.mxnRate
                          )}
                        </span>
                      </div>

                      <h4 className="vizen-heading font-bold text-base text-[#F8F8FA] mt-2">
                        {t.configurator.soloTitle}
                      </h4>
                      <p className="text-xs text-[#8E8E93] mt-1 leading-relaxed">
                        {t.configurator.soloDesc}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-[#1F1F24] pt-3">
                        {t.configurator.soloItems.map((item, idx) => (
                          <li
                            key={idx}
                            className="text-xs text-[#D4D4D8] flex items-center gap-2"
                          >
                            <Check className="w-3.5 h-3.5 text-[#8E8E93] shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[#1F1F24] flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#8E8E93]">
                        {selectedTier === 'solo'
                          ? lang === 'es'
                            ? '✓ Opción seleccionada'
                            : '✓ Selected option'
                          : lang === 'es'
                          ? 'Seleccionar Solos'
                          : 'Select Solo'}
                      </span>
                    </div>
                  </div>

                  {/* APARTADO 2: Lentes + Kit Completo 4 Piezas ($27 USD) */}
                  <div
                    onClick={() => setSelectedTier('kit')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') setSelectedTier('kit');
                    }}
                    className={`p-5 rounded-xl border transition cursor-pointer flex flex-col justify-between relative ${
                      selectedTier === 'kit'
                        ? 'bg-[#E81C24]/10 border-[#E81C24] shadow-xl shadow-[#E81C24]/15'
                        : 'bg-[#060606] border-[#1F1F24] hover:border-[#E81C24]/50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="vizen-mono text-[10px] uppercase px-2 py-0.5 rounded bg-[#E81C24] text-white font-semibold">
                          {t.configurator.kitBadge}
                        </span>
                        <span className="vizen-mono text-xl font-bold text-[#E81C24]">
                          {formatPrice(
                            settings.priceKitUSD,
                            currency,
                            settings.mxnRate
                          )}
                        </span>
                      </div>

                      <h4 className="vizen-heading font-bold text-base text-[#F8F8FA] mt-2">
                        {t.configurator.kitTitle}
                      </h4>
                      <p className="text-xs text-[#8E8E93] mt-1 leading-relaxed">
                        {t.configurator.kitDesc}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-[#1F1F24] pt-3">
                        {t.configurator.kitItems.map((item, idx) => (
                          <li
                            key={idx}
                            className="text-xs text-[#F8F8FA] flex items-start gap-2"
                          >
                            <Check className="w-3.5 h-3.5 text-[#E81C24] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[#1F1F24] flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#E81C24]">
                        {selectedTier === 'kit'
                          ? lang === 'es'
                            ? '✓ Kit Completo seleccionado'
                            : '✓ Full Kit selected'
                          : lang === 'es'
                          ? 'Seleccionar Kit (+ $5 USD)'
                          : 'Select Full Kit (+ $5 USD)'}
                      </span>
                      <Package className="w-4 h-4 text-[#E81C24]" />
                    </div>
                  </div>
                </div>

                {/* Quantity & Add to Cart / Direct Checkout Buttons */}
                <div className="pt-4 border-t border-[#1F1F24] space-y-3">
                  <div className="flex flex-col sm:flex-row gap-3">
                    {/* Quantity Selector */}
                    <div className="inline-flex items-center justify-between sm:justify-center rounded-xl bg-[#060606] border border-[#1F1F24] px-3 py-2">
                      <button
                        type="button"
                        onClick={() => setConfigQty((q) => Math.max(1, q - 1))}
                        className="px-2.5 py-1 text-sm text-[#8E8E93] hover:text-[#F8F8FA]"
                      >
                        −
                      </button>
                      <span className="px-4 vizen-mono text-sm font-bold text-[#F8F8FA]">
                        {configQty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setConfigQty((q) => q + 1)}
                        className="px-2.5 py-1 text-sm text-[#8E8E93] hover:text-[#F8F8FA]"
                      >
                        +
                      </button>
                    </div>

                    {/* Add to Cart Button */}
                    <button
                      type="button"
                      onClick={() =>
                        handleAddToCart(selectedLens, selectedTier, configQty, true)
                      }
                      className={`flex-1 py-3.5 px-6 text-sm flex items-center justify-center gap-2 ${
                        selectedLens === 'amber'
                          ? 'vizen-btn-amber'
                          : 'vizen-btn-primary'
                      }`}
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>
                        {t.configurator.addToCart} •{' '}
                        {formatPrice(
                          currentUnitPriceUSD * configQty,
                          currency,
                          settings.mxnRate
                        )}
                      </span>
                    </button>

                    {/* Instant Express Buy Button */}
                    <button
                      type="button"
                      onClick={handleDirectBuyNow}
                      className="vizen-btn-secondary py-3.5 px-5 text-xs sm:text-sm font-semibold"
                    >
                      {t.configurator.buyNow}
                    </button>
                  </div>

                  {addedToast && (
                    <div className="p-2.5 rounded-lg bg-[#10B981]/15 border border-[#10B981]/40 text-xs text-[#10B981] text-center font-medium">
                      {lang === 'es'
                        ? '✓ Producto agregado a tu carrito VIZEN'
                        : '✓ Added to your VIZEN bag'}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs text-[#8E8E93]">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                      {t.configurator.inStock}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-[#E81C24]" />
                      {t.configurator.guarantee}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. SPECTRAL SCIENCE & INTERACTIVE LENS SIMULATOR (#espectro)
      ===================================================================== */}
      <section id="espectro" className="py-20 border-b border-[#1F1F24]">
        <div className="vizen-container space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="vizen-mono text-xs uppercase tracking-[0.2em] text-[#E81C24]">
                {t.science.eyebrow}
              </span>
              <h2 className="vizen-heading text-3xl sm:text-4xl font-bold text-[#F8F8FA]">
                {t.science.title}
              </h2>
              <p className="text-sm sm:text-base text-[#8E8E93] leading-relaxed">
                {t.science.subtitle}
              </p>
            </div>

            {/* Interactive Page Vision Filter Simulator */}
            <div className="p-4 rounded-2xl bg-[#0E0E10] border border-[#1F1F24] space-y-2.5">
              <div className="flex items-center gap-2 text-xs text-[#D4D4D8] font-medium">
                <Eye className="w-4 h-4 text-[#E81C24]" />
                <span>{t.science.simToggleLabel}</span>
              </div>
              <div className="inline-flex rounded-xl bg-[#060606] border border-[#1F1F24] p-1 gap-1">
                <button
                  type="button"
                  onClick={() => setVisionFilter('off')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    visionFilter === 'off'
                      ? 'bg-[#1F1F24] text-[#F8F8FA]'
                      : 'text-[#8E8E93] hover:text-[#F8F8FA]'
                  }`}
                >
                  {t.science.simOff}
                </button>
                <button
                  type="button"
                  onClick={() => setVisionFilter('amber')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    visionFilter === 'amber'
                      ? 'bg-[#FF7A00] text-[#060606]'
                      : 'text-[#8E8E93] hover:text-[#F8F8FA]'
                  }`}
                >
                  {t.science.simAmber}
                </button>
                <button
                  type="button"
                  onClick={() => setVisionFilter('red')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    visionFilter === 'red'
                      ? 'bg-[#E81C24] text-white'
                      : 'text-[#8E8E93] hover:text-[#F8F8FA]'
                  }`}
                >
                  {t.science.simRed}
                </button>
              </div>
            </div>
          </div>

          {/* Spectral Comparison Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Amber 450nm Card */}
            <div className="vizen-surface-card vizen-surface-card-amber p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF7A00]/15 text-[#FF7A00] vizen-mono text-xs font-semibold">
                  <Sun className="w-3.5 h-3.5" />
                  VIZEN AMBER • 450nm
                </span>
                <span className="vizen-mono text-xs text-[#8E8E93]">
                  6:00 PM – 9:30 PM
                </span>
              </div>
              <h3 className="vizen-heading text-2xl font-bold text-[#F8F8FA]">
                {lang === 'es'
                  ? 'Ámbar Circadiano: Productividad y Gaming sin Fatiga'
                  : 'Circadian Amber: Evening Focus & Gaming Without Strain'}
              </h3>
              <p className="text-sm text-[#8E8E93] leading-relaxed">
                {lang === 'es'
                  ? 'Bloquea el 94% del pico de luz azul artificial emitida por monitores, smartphones y luces LED manteniendo una percepción cálida y nítida para trabajar, programar o ver series.'
                  : 'Blocks 94% of harsh artificial blue light spikes emitted by monitors, smartphones, and LED bulbs while maintaining warm, crisp contrast for coding, reading, or gaming.'}
              </p>
              <div className="space-y-2 pt-2">
                <div className="flex justify-between text-xs vizen-mono">
                  <span className="text-[#D4D4D8]">
                    {lang === 'es'
                      ? 'Bloqueo Espectro Azul (380–450nm)'
                      : 'Blue Spectrum Block (380–450nm)'}
                  </span>
                  <span className="text-[#FF7A00] font-bold">94.0%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#1F1F24] overflow-hidden">
                  <div className="h-full bg-[#FF7A00] w-[94%]" />
                </div>
              </div>
            </div>

            {/* Red 550nm Card */}
            <div className="vizen-surface-card p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E81C24]/15 text-[#E81C24] vizen-mono text-xs font-semibold">
                  <Moon className="w-3.5 h-3.5" />
                  VIZEN RED • 550nm
                </span>
                <span className="vizen-mono text-xs text-[#8E8E93]">
                  9:00 PM – {lang === 'es' ? 'Dormir' : 'Bedtime'}
                </span>
              </div>
              <h3 className="vizen-heading text-2xl font-bold text-[#F8F8FA]">
                {lang === 'es'
                  ? 'Rojo Nocturno: Liberación Total de Melatonina'
                  : 'Night Red: Maximum Melatonin & Deep REM Recovery'}
              </h3>
              <p className="text-sm text-[#8E8E93] leading-relaxed">
                {lang === 'es'
                  ? 'Bloquea el 99.8% tanto de la luz azul como de la luz verde (hasta 550nm). Simula la oscuridad total para tu cerebro incluso si usas el celular o hay luces encendidas en casa.'
                  : 'Blocks 99.8% of both blue and green wavelengths up to 550nm. Signals immediate biological darkness to your brain even while scrolling or walking under bright room lights.'}
              </p>
              <div className="space-y-2 pt-2">
                <div className="flex justify-between text-xs vizen-mono">
                  <span className="text-[#D4D4D8]">
                    {lang === 'es'
                      ? 'Bloqueo Azul + Verde (380–550nm)'
                      : 'Blue + Green Block (380–550nm)'}
                  </span>
                  <span className="text-[#E81C24] font-bold">99.8%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#1F1F24] overflow-hidden">
                  <div className="h-full bg-[#E81C24] w-[99.8%]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. VERIFIED CUSTOMER REVIEWS (#resenas)
      ===================================================================== */}
      <section id="resenas" className="py-20 border-b border-[#1F1F24]">
        <div className="vizen-container space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <span className="vizen-mono text-xs uppercase tracking-[0.2em] text-[#E81C24]">
                {t.reviews.eyebrow}
              </span>
              <h2 className="vizen-heading text-3xl sm:text-4xl font-bold text-[#F8F8FA]">
                {t.reviews.title}
              </h2>
              <p className="text-sm text-[#8E8E93]">{t.reviews.subtitle}</p>
            </div>

            {/* Filter & Write Review Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-xl bg-[#0E0E10] border border-[#1F1F24] p-1">
                <button
                  type="button"
                  onClick={() => setReviewFilter('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    reviewFilter === 'all'
                      ? 'bg-[#1F1F24] text-[#F8F8FA]'
                      : 'text-[#8E8E93]'
                  }`}
                >
                  {lang === 'es' ? 'Todas' : 'All'}
                </button>
                <button
                  type="button"
                  onClick={() => setReviewFilter('red')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    reviewFilter === 'red'
                      ? 'bg-[#E81C24] text-white'
                      : 'text-[#8E8E93]'
                  }`}
                >
                  Red 550nm
                </button>
                <button
                  type="button"
                  onClick={() => setReviewFilter('amber')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    reviewFilter === 'amber'
                      ? 'bg-[#FF7A00] text-[#060606]'
                      : 'text-[#8E8E93]'
                  }`}
                >
                  Amber 450nm
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowReviewForm((prev) => !prev)}
                className="vizen-btn-secondary py-2 px-3.5 text-xs inline-flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5 text-[#E81C24]" />
                <span>{lang === 'es' ? 'Escribir reseña' : 'Write a review'}</span>
              </button>
            </div>
          </div>

          {/* Optional Add Review Form */}
          {showReviewForm && (
            <form
              onSubmit={handleAddReviewSubmit}
              className="vizen-surface-card p-6 space-y-4 max-w-2xl"
            >
              <h4 className="vizen-heading font-bold text-base text-[#F8F8FA]">
                {lang === 'es'
                  ? 'Comparte tu experiencia con VIZEN'
                  : 'Share your VIZEN experience'}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  required
                  type="text"
                  placeholder={lang === 'es' ? 'Tu nombre' : 'Your name'}
                  value={newReviewAuthor}
                  onChange={(e) => setNewReviewAuthor(e.target.value)}
                  className="px-3 py-2 rounded-lg bg-[#060606] border border-[#1F1F24] text-xs text-[#F8F8FA]"
                />
                <input
                  type="text"
                  placeholder={lang === 'es' ? 'Ciudad / País' : 'City / Country'}
                  value={newReviewCity}
                  onChange={(e) => setNewReviewCity(e.target.value)}
                  className="px-3 py-2 rounded-lg bg-[#060606] border border-[#1F1F24] text-xs text-[#F8F8FA]"
                />
                <select
                  value={newReviewLens}
                  onChange={(e) => setNewReviewLens(e.target.value as LensColor)}
                  className="px-3 py-2 rounded-lg bg-[#060606] border border-[#1F1F24] text-xs text-[#F8F8FA]"
                >
                  <option value="red">VIZEN Red 550nm</option>
                  <option value="amber">VIZEN Amber 450nm</option>
                </select>
              </div>
              <input
                type="text"
                placeholder={
                  lang === 'es'
                    ? 'Título de tu comentario'
                    : 'Headline for your review'
                }
                value={newReviewTitle}
                onChange={(e) => setNewReviewTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#060606] border border-[#1F1F24] text-xs text-[#F8F8FA]"
              />
              <textarea
                required
                rows={3}
                placeholder={
                  lang === 'es'
                    ? '¿Cómo te ayudaron los lentes VIZEN a dormir o descansar la vista?'
                    : 'How did VIZEN help your sleep or evening eye strain?'
                }
                value={newReviewComment}
                onChange={(e) => setNewReviewComment(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#060606] border border-[#1F1F24] text-xs text-[#F8F8FA]"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowReviewForm(false)}
                  className="px-4 py-2 rounded-lg text-xs text-[#8E8E93]"
                >
                  {lang === 'es' ? 'Cancelar' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="vizen-btn-primary py-2 px-5 text-xs"
                >
                  {lang === 'es' ? 'Publicar reseña' : 'Post review'}
                </button>
              </div>
            </form>
          )}

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredReviews.map((rev) => (
              <div
                key={rev.id}
                className="vizen-surface-card p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-[#E81C24]">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-3.5 h-3.5 fill-[#E81C24] text-[#E81C24]"
                        />
                      ))}
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10.5px] vizen-mono bg-[#121215] border border-[#27272E] text-[#D4D4D8]">
                      {lang === 'es' ? rev.metricBadgeEs : rev.metricBadgeEn}
                    </span>
                  </div>

                  <h3 className="vizen-heading font-bold text-base text-[#F8F8FA]">
                    “{lang === 'es' ? rev.titleEs : rev.titleEn}”
                  </h3>

                  <p className="text-xs sm:text-sm text-[#8E8E93] leading-relaxed">
                    {lang === 'es' ? rev.commentEs : rev.commentEn}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#1F1F24] flex items-center justify-between text-xs">
                  <div>
                    <div className="font-semibold text-[#F8F8FA] flex items-center gap-1.5">
                      <span>{rev.author}</span>
                      <span className="text-[10px] text-[#10B981] font-normal flex items-center gap-0.5">
                        <CheckCircle2 className="w-3 h-3" />
                        {t.reviews.verifiedBadge}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#8E8E93]">
                      {lang === 'es' ? rev.roleEs : rev.roleEn} • {rev.location}
                    </div>
                  </div>

                  <span
                    className="vizen-mono text-[10.5px] px-2 py-0.5 rounded"
                    style={{
                      backgroundColor:
                        rev.lensBought === 'red'
                          ? 'rgba(232,28,36,0.12)'
                          : 'rgba(255,122,0,0.12)',
                      color: rev.lensBought === 'red' ? '#E81C24' : '#FF7A00',
                    }}
                  >
                    {rev.lensBought === 'red' ? 'Red 550nm' : 'Amber 450nm'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. MINIMALIST FOOTER (Strictly NO Social Media Links as requested)
      ===================================================================== */}
      <footer className="py-14 bg-[#060606] text-xs text-[#8E8E93]">
        <div className="vizen-container space-y-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="space-y-3">
              <VizenLogo customLogoUrl={settings.customLogoUrl} />
              <p className="text-xs text-[#8E8E93] max-w-sm leading-relaxed">
                {lang === 'es'
                  ? 'Óptica circadiana de alto rendimiento. Lentes de acetato negro mate con filtrado espectral Rojo (550nm) y Ámbar (450nm).'
                  : 'High-performance circadian optics. Matte black acetate eyewear with Red (550nm) and Amber (450nm) spectral filtration.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <a href="#estudio" className="hover:text-[#F8F8FA] transition">
                {t.nav.studio}
              </a>
              <a href="#espectro" className="hover:text-[#F8F8FA] transition">
                {t.nav.science}
              </a>
              <a href="#comprar" className="hover:text-[#F8F8FA] transition">
                {t.nav.shop}
              </a>
              <a href="#resenas" className="hover:text-[#F8F8FA] transition">
                {t.nav.reviews}
              </a>
              <button
                type="button"
                onClick={() => setIsShopifyEditorOpen(true)}
                className="text-[#E81C24] hover:underline font-medium flex items-center gap-1"
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>{t.nav.shopifyMode} (.liquid)</span>
              </button>
            </div>
          </div>

          <div className="pt-8 border-t border-[#1F1F24] flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="vizen-mono text-[11px]">
              © {new Date().getFullYear()} {settings.brandName}.{' '}
              {lang === 'es'
                ? 'Todos los derechos reservados.'
                : 'All rights reserved.'}
            </p>
            <div className="flex items-center gap-2 vizen-mono text-[10.5px] text-[#8E8E93]">
              <span className="px-2 py-1 rounded bg-[#0E0E10] border border-[#1F1F24]">
                VISA / MASTERCARD
              </span>
              <span className="px-2 py-1 rounded bg-[#0E0E10] border border-[#1F1F24]">
                AMEX
              </span>
              <span className="px-2 py-1 rounded bg-[#0E0E10] border border-[#1F1F24]">
                PAYPAL
              </span>
              <span className="px-2 py-1 rounded bg-[#0E0E10] border border-[#1F1F24]">
                SPEI / OXXO
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Studio Photo Lightbox Modal */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full bg-[#0E0E10] border border-[#1F1F24] rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="px-5 py-3.5 bg-[#060606] border-b border-[#1F1F24] flex items-center justify-between">
              <div>
                <h4 className="vizen-heading font-bold text-sm text-[#F8F8FA]">
                  {lightboxImage.title}
                </h4>
                <p className="text-xs text-[#8E8E93]">{lightboxImage.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="p-1.5 rounded-lg text-[#8E8E93] hover:text-[#F8F8FA]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.title}
              className="w-full max-h-[75vh] object-contain bg-[#060606]"
            />
          </div>
        </div>
      )}

      {/* Slide-Over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateCartQty}
        onRemove={handleRemoveCartItem}
        onUpgradeToKit={handleUpgradeCartItemToKit}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        lang={lang}
        currency={currency}
        settings={settings}
      />

      {/* Interactive Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        onClearCart={() => setCartItems([])}
        lang={lang}
        currency={currency}
        settings={settings}
      />

      {/* Live Shopify Customizer & .liquid Exporter Drawer */}
      <ShopifyEditorDrawer
        isOpen={isShopifyEditorOpen}
        onClose={() => setIsShopifyEditorOpen(false)}
        settings={settings}
        onUpdateSettings={setSettings}
        lang={lang}
      />
    </div>
  );
}
export default App;
