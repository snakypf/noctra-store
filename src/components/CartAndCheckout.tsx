import React, { useState } from 'react';
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Sparkles,
  ShieldCheck,
  CreditCard,
  CheckCircle2,
  ArrowRight,
  Lock,
  Truck,
} from 'lucide-react';
import {
  Currency,
  Language,
  LensColor,
  PackageTier,
  StoreSettings,
  formatPrice,
  translations,
} from '../data/storeConfig';

export interface CartItem {
  id: string;
  lensColor: LensColor;
  packageTier: PackageTier;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onUpgradeToKit: (id: string) => void;
  onProceedToCheckout: () => void;
  lang: Language;
  currency: Currency;
  settings: StoreSettings;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onUpgradeToKit,
  onProceedToCheckout,
  lang,
  currency,
  settings,
}) => {
  if (!isOpen) return null;

  const t = translations[lang].cart;

  const getUnitPriceUSD = (tier: PackageTier) =>
    tier === 'kit' ? settings.priceKitUSD : settings.priceSoloUSD;

  const subtotalUSD = items.reduce(
    (sum, item) => sum + getUnitPriceUSD(item.packageTier) * item.quantity,
    0
  );

  const remainingForFreeShippingUSD = Math.max(
    0,
    settings.freeShippingThresholdUSD - subtotalUSD
  );
  const shippingProgress = Math.min(
    100,
    (subtotalUSD / settings.freeShippingThresholdUSD) * 100
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-md bg-[#0E0E10] border-l border-[#1F1F24] h-full flex flex-col justify-between shadow-2xl">
        {/* Top Bar */}
        <div>
          <div className="p-5 border-b border-[#1F1F24] flex items-center justify-between bg-[#060606]">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-[#E81C24]" />
              <h3 className="vizen-heading font-bold text-base text-[#F8F8FA]">
                {t.title}
              </h3>
              <span className="px-2 py-0.5 rounded-full text-xs vizen-mono bg-[#1F1F24] text-[#F8F8FA]">
                {items.reduce((acc, i) => acc + i.quantity, 0)}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#8E8E93] hover:text-[#F8F8FA] hover:bg-[#1F1F24] transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Bar */}
          <div className="px-5 py-3 bg-[#121215] border-b border-[#1F1F24]">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-[#D4D4D8] flex items-center gap-1.5 font-medium">
                <Truck className="w-3.5 h-3.5 text-[#E81C24]" />
                {remainingForFreeShippingUSD === 0
                  ? t.freeShippingUnlocked
                  : t.freeShippingRemaining.replace(
                      '{amount}',
                      formatPrice(remainingForFreeShippingUSD, currency, settings.mxnRate)
                    )}
              </span>
              <span className="vizen-mono text-[11px] text-[#8E8E93]">
                {Math.round(shippingProgress)}%
              </span>
            </div>
            <div className="w-full h-1.5 bg-[#1F1F24] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#E81C24] transition-all duration-300"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-2xl bg-[#121215] border border-[#1F1F24] flex items-center justify-center text-[#8E8E93] mb-4">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <p className="vizen-heading font-semibold text-base text-[#F8F8FA] mb-1">
                {t.emptyTitle}
              </p>
              <p className="text-xs text-[#8E8E93] max-w-xs">{t.emptySub}</p>
            </div>
          ) : (
            items.map((item) => {
              const unitUSD = getUnitPriceUSD(item.packageTier);
              const imgSrc =
                item.lensColor === 'red'
                  ? settings.redStudioImg
                  : settings.amberStudioImg;

              return (
                <div
                  key={item.id}
                  className="p-4 rounded-xl bg-[#060606] border border-[#1F1F24] space-y-3"
                >
                  <div className="flex gap-3.5">
                    <img
                      src={imgSrc}
                      alt="VIZEN Eyewear"
                      className="w-20 h-16 object-cover rounded-lg border border-[#1F1F24] bg-[#0E0E10]"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span
                            className="inline-block text-[10px] vizen-mono uppercase px-2 py-0.5 rounded mb-1"
                            style={{
                              backgroundColor:
                                item.lensColor === 'red'
                                  ? 'rgba(232,28,36,0.15)'
                                  : 'rgba(255,122,0,0.15)',
                              color: item.lensColor === 'red' ? '#E81C24' : '#FF7A00',
                            }}
                          >
                            {item.lensColor === 'red'
                              ? lang === 'es'
                                ? 'Lente Rojo 550nm'
                                : 'Red Lens 550nm'
                              : lang === 'es'
                              ? 'Lente Ámbar 450nm'
                              : 'Amber Lens 450nm'}
                          </span>
                          <h4 className="font-semibold text-sm text-[#F8F8FA] leading-snug">
                            {item.packageTier === 'kit'
                              ? lang === 'es'
                                ? 'VIZEN + Kit Completo (4 Piezas)'
                                : 'VIZEN + Full 4-Piece Kit'
                              : lang === 'es'
                              ? 'VIZEN Lentes Solos'
                              : 'VIZEN Glasses Only'}
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(item.id)}
                          className="text-[#8E8E93] hover:text-[#E81C24] transition p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center rounded-lg bg-[#121215] border border-[#27272E]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            className="p-1.5 text-[#8E8E93] hover:text-[#F8F8FA]"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-xs vizen-mono text-[#F8F8FA]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            className="p-1.5 text-[#8E8E93] hover:text-[#F8F8FA]"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="vizen-mono font-bold text-sm text-[#F8F8FA]">
                          {formatPrice(
                            unitUSD * item.quantity,
                            currency,
                            settings.mxnRate
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 1-Click Upsell to Full Kit if user selected Solo */}
                  {item.packageTier === 'solo' && (
                    <button
                      type="button"
                      onClick={() => onUpgradeToKit(item.id)}
                      className="w-full py-2 px-3 rounded-lg bg-[#E81C24]/10 hover:bg-[#E81C24]/20 border border-[#E81C24]/30 flex items-center justify-between text-xs text-[#F8F8FA] transition"
                    >
                      <span className="flex items-center gap-1.5 font-medium">
                        <Sparkles className="w-3.5 h-3.5 text-[#E81C24]" />
                        {t.upgradeToKit}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#E81C24]" />
                    </button>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Footer Summary & Checkout Button */}
        {items.length > 0 && (
          <div className="p-5 border-t border-[#1F1F24] bg-[#060606] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#8E8E93] text-xs">
                <span>{t.shipping}</span>
                <span className="vizen-mono text-[#10B981]">
                  {remainingForFreeShippingUSD === 0
                    ? t.free
                    : formatPrice(4, currency, settings.mxnRate)}
                </span>
              </div>
              <div className="flex justify-between font-bold text-base text-[#F8F8FA]">
                <span>{t.subtotal}</span>
                <span className="vizen-mono text-[#E81C24]">
                  {formatPrice(
                    subtotalUSD + (remainingForFreeShippingUSD === 0 ? 0 : 4),
                    currency,
                    settings.mxnRate
                  )}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full vizen-btn-primary py-3.5 px-5 text-sm flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>{t.checkoutBtn}</span>
            </button>

            <p className="text-[11px] text-center text-[#8E8E93] flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
              <span>{t.secureNote}</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onClearCart: () => void;
  lang: Language;
  currency: Currency;
  settings: StoreSettings;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  onClearCart,
  lang,
  currency,
  settings,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'spei'>(
    'card'
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [orderCompleted, setOrderCompleted] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  if (!isOpen) return null;

  const t = translations[lang].checkout;

  const getUnitPriceUSD = (tier: PackageTier) =>
    tier === 'kit' ? settings.priceKitUSD : settings.priceSoloUSD;

  const subtotalUSD = items.reduce(
    (sum, item) => sum + getUnitPriceUSD(item.packageTier) * item.quantity,
    0
  );
  const shippingUSD = subtotalUSD >= settings.freeShippingThresholdUSD ? 0 : 4;
  const totalUSD = subtotalUSD + shippingUSD;

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const randomId = `VZ-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(randomId);
    setOrderCompleted(true);
    onClearCart();
  };

  const handleCloseModal = () => {
    setOrderCompleted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="w-full max-w-xl bg-[#0E0E10] border border-[#1F1F24] rounded-2xl overflow-hidden shadow-2xl my-8">
        {/* Header */}
        <div className="px-6 py-4 bg-[#060606] border-b border-[#1F1F24] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Lock className="w-4 h-4 text-[#E81C24]" />
            <h3 className="vizen-heading font-bold text-base text-[#F8F8FA]">
              {t.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={handleCloseModal}
            className="p-1.5 rounded-lg text-[#8E8E93] hover:text-[#F8F8FA]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {orderCompleted ? (
          <div className="p-8 text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-[#10B981]/15 border border-[#10B981]/40 flex items-center justify-center text-[#10B981] mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <div>
              <span className="vizen-mono text-xs text-[#E81C24] uppercase tracking-widest">
                ORDEN #{orderNumber}
              </span>
              <h4 className="vizen-heading text-2xl font-bold text-[#F8F8FA] mt-1">
                {t.orderSuccessTitle}
              </h4>
              <p className="text-sm text-[#8E8E93] max-w-md mx-auto mt-2 leading-relaxed">
                {t.orderSuccessSub}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCloseModal}
              className="vizen-btn-primary py-3 px-8 text-sm"
            >
              {t.closeBtn}
            </button>
          </div>
        ) : (
          <form onSubmit={handleCompleteOrder} className="p-6 space-y-6">
            {/* Shipping Info */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#8E8E93]">
                {t.contactInfo}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  required
                  type="text"
                  placeholder={t.namePlaceholder}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#060606] border border-[#1F1F24] text-xs text-[#F8F8FA] focus:border-[#E81C24] outline-none"
                />
                <input
                  required
                  type="email"
                  placeholder={t.emailPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#060606] border border-[#1F1F24] text-xs text-[#F8F8FA] focus:border-[#E81C24] outline-none"
                />
              </div>
              <input
                required
                type="text"
                placeholder={t.addressPlaceholder}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#060606] border border-[#1F1F24] text-xs text-[#F8F8FA] focus:border-[#E81C24] outline-none"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  type="text"
                  placeholder={t.cityPlaceholder}
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#060606] border border-[#1F1F24] text-xs text-[#F8F8FA] focus:border-[#E81C24] outline-none"
                />
                <input
                  required
                  type="text"
                  placeholder={t.zipPlaceholder}
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#060606] border border-[#1F1F24] text-xs text-[#F8F8FA] focus:border-[#E81C24] outline-none"
                />
              </div>
            </div>

            {/* Payment Method Tabs */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#8E8E93]">
                {t.paymentMethod}
              </h4>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                    paymentMethod === 'card'
                      ? 'bg-[#E81C24]/15 border-[#E81C24] text-[#F8F8FA]'
                      : 'bg-[#060606] border-[#1F1F24] text-[#8E8E93]'
                  }`}
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>Card</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('paypal')}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition ${
                    paymentMethod === 'paypal'
                      ? 'bg-[#E81C24]/15 border-[#E81C24] text-[#F8F8FA]'
                      : 'bg-[#060606] border-[#1F1F24] text-[#8E8E93]'
                  }`}
                >
                  PayPal / ApplePay
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('spei')}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition ${
                    paymentMethod === 'spei'
                      ? 'bg-[#E81C24]/15 border-[#E81C24] text-[#F8F8FA]'
                      : 'bg-[#060606] border-[#1F1F24] text-[#8E8E93]'
                  }`}
                >
                  SPEI / OXXO
                </button>
              </div>

              {paymentMethod === 'card' && (
                <div className="space-y-3 pt-2">
                  <input
                    required
                    type="text"
                    placeholder={t.cardNumber}
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#060606] border border-[#1F1F24] text-xs vizen-mono text-[#F8F8FA] focus:border-[#E81C24] outline-none"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      required
                      type="text"
                      placeholder={t.expiry}
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      className="px-3.5 py-2.5 rounded-xl bg-[#060606] border border-[#1F1F24] text-xs vizen-mono text-[#F8F8FA] focus:border-[#E81C24] outline-none"
                    />
                    <input
                      required
                      type="text"
                      placeholder={t.cvc}
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value)}
                      className="px-3.5 py-2.5 rounded-xl bg-[#060606] border border-[#1F1F24] text-xs vizen-mono text-[#F8F8FA] focus:border-[#E81C24] outline-none"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'paypal' && (
                <div className="p-4 rounded-xl bg-[#060606] border border-[#1F1F24] text-xs text-[#8E8E93]">
                  {lang === 'es'
                    ? 'Al confirmar serás conectado de forma segura con tu cuenta Express de PayPal o Apple Pay sin cargos adicionales.'
                    : 'Upon confirmation you will complete instant authorization via PayPal or Apple Pay Express.'}
                </div>
              )}

              {paymentMethod === 'spei' && (
                <div className="p-4 rounded-xl bg-[#060606] border border-[#1F1F24] text-xs text-[#8E8E93]">
                  {lang === 'es'
                    ? 'Recibirás tu CLABE interbancaria SPEI o código de barras OXXO Pay con acreditación inmediata en pesos mexicanos (MXN).'
                    : 'You will receive an instant SPEI transfer CLABE or OXXO Pay barcode in Mexican Pesos (MXN).'}
                </div>
              )}
            </div>

            {/* Order Total & Submit */}
            <div className="pt-4 border-t border-[#1F1F24] flex items-center justify-between">
              <div>
                <span className="block text-xs text-[#8E8E93]">Total a pagar:</span>
                <span className="vizen-mono text-xl font-bold text-[#F8F8FA]">
                  {formatPrice(totalUSD, currency, settings.mxnRate)}
                </span>
              </div>
              <button
                type="submit"
                className="vizen-btn-primary py-3.5 px-7 text-sm flex items-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{t.payNowBtn}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
