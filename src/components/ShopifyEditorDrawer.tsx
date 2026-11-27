import React, { useState } from 'react';
import {
  X,
  Sliders,
  Code2,
  Copy,
  Check,
  Download,
  RotateCcw,
  Sparkles,
  Image as ImageIcon,
  DollarSign,
  Type,
} from 'lucide-react';
import { StoreSettings, defaultStoreSettings, Language } from '../data/storeConfig';

interface ShopifyEditorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  settings: StoreSettings;
  onUpdateSettings: (newSettings: StoreSettings) => void;
  lang: Language;
}

export const ShopifyEditorDrawer: React.FC<ShopifyEditorDrawerProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  lang,
}) => {
  const [activeTab, setActiveTab] = useState<'visual' | 'liquid'>('visual');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleField = <K extends keyof StoreSettings>(
    key: K,
    value: StoreSettings[K]
  ) => {
    onUpdateSettings({
      ...settings,
      [key]: value,
    });
  };

  const generateShopifyLiquidCode = () => {
    return `{% comment %}
  VIZEN — Circadian Night Eyewear Flagship Shopify OS 2.0 Section
  Instructions: Create a new section in Shopify Admin -> Themes -> Edit Code -> sections/vizen-landing.liquid
  All CSS properties include !important to cleanly override base theme styles.
{% endcomment %}

<style>
  .vizen-shopify-root * {
    box-sizing: border-box !important;
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif !important;
  }
  .vizen-shopify-root {
    background-color: #060606 !important;
    color: #F8F8FA !important;
    padding: 0 !important;
    margin: 0 !important;
    width: 100% !important;
  }
  .vizen-logo-wrapper {
    max-width: 160px !important;
    width: 100% !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 10px !important;
  }
  .vizen-container {
    max-width: 1280px !important;
    margin: 0 auto !important;
    padding: 0 24px !important;
  }
  .vizen-card {
    background: #0E0E10 !important;
    border: 1px solid #1F1F24 !important;
    border-radius: 16px !important;
    padding: 24px !important;
  }
  .vizen-btn-red {
    background: #E81C24 !important;
    color: #FFFFFF !important;
    border-radius: 12px !important;
    padding: 14px 28px !important;
    font-weight: 700 !important;
    border: 1px solid #FF3B42 !important;
    cursor: pointer !important;
    text-decoration: none !important;
    display: inline-block !important;
  }
</style>

<section class="vizen-shopify-root">
  <div class="vizen-container" style="padding-top: 24px !important; padding-bottom: 64px !important;">
    <header style="display: flex !important; justify-content: space-between !important; align-items: center !important; padding-bottom: 32px !important; border-bottom: 1px solid #1F1F24 !important;">
      <a href="{{ routes.root_url }}" class="vizen-logo-wrapper">
        {% if section.settings.logo_image != blank %}
          <img src="{{ section.settings.logo_image | image_url: width: 160 }}" alt="{{ section.settings.brand_name }}" style="max-width: 160px !important; height: auto !important;" />
        {% else %}
          <span style="font-weight: 800 !important; letter-spacing: 0.18em !important; color: #F8F8FA !important; font-size: 20px !important;">{{ section.settings.brand_name }}</span>
        {% endif %}
      </a>
    </header>

    <div style="display: grid !important; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)) !important; gap: 40px !important; align-items: center !important; margin-top: 48px !important;">
      <div>
        <h1 style="font-size: 44px !important; line-height: 1.08 !important; font-weight: 700 !important; color: #F8F8FA !important; margin-bottom: 16px !important;">
          {{ section.settings.hero_heading }}
        </h1>
        <p style="font-size: 17px !important; line-height: 1.6 !important; color: #8E8E93 !important; margin-bottom: 28px !important;">
          {{ section.settings.hero_subheading }}
        </p>
        <div style="display: flex !important; gap: 16px !important; flex-wrap: wrap !important;">
          <a href="#vizen-buy-box" class="vizen-btn-red">{{ section.settings.cta_label }}</a>
        </div>
      </div>
      <div class="vizen-card">
        {% if section.settings.product_red_image != blank %}
          <img src="{{ section.settings.product_red_image | image_url: width: 900 }}" alt="VIZEN Eyewear" style="width: 100% !important; border-radius: 12px !important;" />
        {% endif %}
      </div>
    </div>

    <div id="vizen-buy-box" style="margin-top: 72px !important; display: grid !important; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)) !important; gap: 24px !important;">
      <div class="vizen-card">
        <h3 style="font-size: 22px !important; color: #F8F8FA !important;">Lentes Solos (Rojo / Ámbar)</h3>
        <p style="font-size: 28px !important; font-weight: 700 !important; color: #E81C24 !important;">\${{ section.settings.price_solo_usd }} USD</p>
      </div>
      <div class="vizen-card" style="border-color: #E81C24 !important;">
        <h3 style="font-size: 22px !important; color: #F8F8FA !important;">Lentes + Kit Completo (4 Piezas)</h3>
        <p style="font-size: 28px !important; font-weight: 700 !important; color: #E81C24 !important;">\${{ section.settings.price_kit_usd }} USD</p>
      </div>
    </div>
  </div>
</section>

{% schema %}
{
  "name": "VIZEN Night Eyewear",
  "settings": [
    {
      "type": "text",
      "id": "brand_name",
      "label": "Brand Name",
      "default": "${settings.brandName}"
    },
    {
      "type": "image_picker",
      "id": "logo_image",
      "label": "Custom Logo (Max-Width 160px)"
    },
    {
      "type": "text",
      "id": "hero_heading",
      "label": "Hero Heading",
      "default": "${settings.heroTitleEs.replace(/"/g, '\\"')}"
    },
    {
      "type": "textarea",
      "id": "hero_subheading",
      "label": "Hero Subheading",
      "default": "${settings.heroSubEs.replace(/"/g, '\\"')}"
    },
    {
      "type": "text",
      "id": "cta_label",
      "label": "Button Label",
      "default": "Configurar mis VIZEN"
    },
    {
      "type": "number",
      "id": "price_solo_usd",
      "label": "Glasses Only Price (USD)",
      "default": ${settings.priceSoloUSD}
    },
    {
      "type": "number",
      "id": "price_kit_usd",
      "label": "Glasses + Full Kit Price (USD)",
      "default": ${settings.priceKitUSD}
    },
    {
      "type": "image_picker",
      "id": "product_red_image",
      "label": "Red Lens Studio Photo"
    },
    {
      "type": "image_picker",
      "id": "product_amber_image",
      "label": "Amber Lens Studio Photo"
    }
  ],
  "presets": [
    {
      "name": "VIZEN Night Eyewear Landing"
    }
  ]
}
{% endschema %}`;
  };

  const handleCopyLiquid = () => {
    navigator.clipboard.writeText(generateShopifyLiquidCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadLiquid = () => {
    const blob = new Blob([generateShopifyLiquidCode()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vizen-night-eyewear.liquid';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-md bg-[#0E0E10] border-l border-[#1F1F24] h-full flex flex-col shadow-2xl">
        {/* Top Header */}
        <div className="p-4 border-b border-[#1F1F24] flex items-center justify-between bg-[#060606]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E81C24]/15 border border-[#E81C24]/40 flex items-center justify-center text-[#E81C24]">
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <h3 className="vizen-heading font-bold text-sm text-[#F8F8FA]">
                {lang === 'es' ? 'Personalizador Shopify VIZEN' : 'VIZEN Shopify Customizer'}
              </h3>
              <p className="text-[11px] text-[#8E8E93]">
                {lang === 'es'
                  ? 'Edita textos, precios e imágenes en vivo'
                  : 'Edit texts, prices & studio photos live'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#8E8E93] hover:text-[#F8F8FA] hover:bg-[#1F1F24] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="grid grid-cols-2 gap-1 p-2 bg-[#060606] border-b border-[#1F1F24]">
          <button
            type="button"
            onClick={() => setActiveTab('visual')}
            className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition ${
              activeTab === 'visual'
                ? 'bg-[#E81C24] text-white'
                : 'text-[#8E8E93] hover:text-[#F8F8FA]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{lang === 'es' ? 'Editor Visual en Vivo' : 'Live Visual Editor'}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('liquid')}
            className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition ${
              activeTab === 'liquid'
                ? 'bg-[#E81C24] text-white'
                : 'text-[#8E8E93] hover:text-[#F8F8FA]'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>{lang === 'es' ? 'Código Shopify (.liquid)' : 'Shopify Code (.liquid)'}</span>
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {activeTab === 'visual' ? (
            <>
              {/* Pricing Block */}
              <div className="space-y-3 p-4 rounded-xl bg-[#060606] border border-[#1F1F24]">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#F8F8FA] uppercase tracking-wider">
                  <DollarSign className="w-3.5 h-3.5 text-[#E81C24]" />
                  <span>{lang === 'es' ? 'Precios y Moneda' : 'Pricing & Currency'}</span>
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  <div>
                    <label className="block text-[11px] text-[#8E8E93] mb-1">
                      Solos (USD)
                    </label>
                    <input
                      type="number"
                      value={settings.priceSoloUSD}
                      onChange={(e) =>
                        handleField('priceSoloUSD', Number(e.target.value) || 22)
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#121215] border border-[#27272E] text-xs text-[#F8F8FA]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#8E8E93] mb-1">
                      Con Kit (USD)
                    </label>
                    <input
                      type="number"
                      value={settings.priceKitUSD}
                      onChange={(e) =>
                        handleField('priceKitUSD', Number(e.target.value) || 27)
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#121215] border border-[#27272E] text-xs text-[#F8F8FA]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#8E8E93] mb-1">
                      Tasa USD→MXN
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      value={settings.mxnRate}
                      onChange={(e) =>
                        handleField('mxnRate', Number(e.target.value) || 20)
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#121215] border border-[#27272E] text-xs text-[#F8F8FA]"
                    />
                  </div>
                </div>
              </div>

              {/* Headlines Block */}
              <div className="space-y-3 p-4 rounded-xl bg-[#060606] border border-[#1F1F24]">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#F8F8FA] uppercase tracking-wider">
                  <Type className="w-3.5 h-3.5 text-[#E81C24]" />
                  <span>{lang === 'es' ? 'Textos Principales' : 'Main Headlines'}</span>
                </div>

                <div>
                  <label className="block text-[11px] text-[#8E8E93] mb-1">
                    {lang === 'es' ? 'Título Principal (ES)' : 'Hero Title (ES)'}
                  </label>
                  <input
                    type="text"
                    value={settings.heroTitleEs}
                    onChange={(e) => handleField('heroTitleEs', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#121215] border border-[#27272E] text-xs text-[#F8F8FA]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-[#8E8E93] mb-1">
                    {lang === 'es' ? 'Título Principal (EN)' : 'Hero Title (EN)'}
                  </label>
                  <input
                    type="text"
                    value={settings.heroTitleEn}
                    onChange={(e) => handleField('heroTitleEn', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#121215] border border-[#27272E] text-xs text-[#F8F8FA]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-[#8E8E93] mb-1">
                    {lang === 'es' ? 'Barra de Anuncio (ES)' : 'Announcement Bar (ES)'}
                  </label>
                  <input
                    type="text"
                    value={settings.announcementEs}
                    onChange={(e) => handleField('announcementEs', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#121215] border border-[#27272E] text-xs text-[#F8F8FA]"
                  />
                </div>
              </div>

              {/* Images & Logo Block */}
              <div className="space-y-3 p-4 rounded-xl bg-[#060606] border border-[#1F1F24]">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#F8F8FA] uppercase tracking-wider">
                  <ImageIcon className="w-3.5 h-3.5 text-[#E81C24]" />
                  <span>
                    {lang === 'es'
                      ? 'Logo (Max 160px) y Fotos de Producto'
                      : 'Logo (Max 160px) & Studio Photos'}
                  </span>
                </div>

                <div>
                  <label className="block text-[11px] text-[#8E8E93] mb-1">
                    {lang === 'es'
                      ? 'URL de Logo Personalizado (vacío = Sol Rojo VIZEN oficial)'
                      : 'Custom Logo URL (empty = Official VIZEN Red Sun)'}
                  </label>
                  <input
                    type="text"
                    placeholder="https://cdn.shopify.com/..."
                    value={settings.customLogoUrl}
                    onChange={(e) => handleField('customLogoUrl', e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg bg-[#121215] border border-[#27272E] text-xs text-[#F8F8FA]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-[#8E8E93] mb-1">
                    URL Foto Estudio Lente Rojo
                  </label>
                  <input
                    type="text"
                    value={settings.redStudioImg}
                    onChange={(e) => handleField('redStudioImg', e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg bg-[#121215] border border-[#27272E] text-xs text-[#F8F8FA]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-[#8E8E93] mb-1">
                    URL Foto Estudio Lente Ámbar
                  </label>
                  <input
                    type="text"
                    value={settings.amberStudioImg}
                    onChange={(e) => handleField('amberStudioImg', e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg bg-[#121215] border border-[#27272E] text-xs text-[#F8F8FA]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-[#8E8E93] mb-1">
                    URL Foto Kit Completo 4 Piezas
                  </label>
                  <input
                    type="text"
                    value={settings.kitStudioImg}
                    onChange={(e) => handleField('kitStudioImg', e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg bg-[#121215] border border-[#27272E] text-xs text-[#F8F8FA]"
                  />
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-[#060606] border border-[#1F1F24] text-xs text-[#8E8E93] leading-relaxed">
                {lang === 'es'
                  ? 'Este archivo .liquid incluye el schema editable de Shopify OS 2.0, el max-width: 160px !important en el contenedor del logo y todas las reglas CSS con !important para sobrescribir cualquier plantilla de Shopify.'
                  : 'This .liquid file includes the editable Shopify OS 2.0 schema, max-width: 160px !important on the logo wrapper, and all CSS rules marked with !important to override any Shopify theme.'}
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleCopyLiquid}
                  className="flex-1 vizen-btn-primary py-2.5 px-3 text-xs flex items-center justify-center gap-2"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>
                    {copied
                      ? lang === 'es'
                        ? '¡Código Copiado!'
                        : 'Code Copied!'
                      : lang === 'es'
                      ? 'Copiar .liquid'
                      : 'Copy .liquid'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadLiquid}
                  className="vizen-btn-secondary py-2.5 px-3 text-xs flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Descargar</span>
                </button>
              </div>

              <pre className="p-3 rounded-xl bg-[#060606] border border-[#1F1F24] text-[10.5px] vizen-mono text-[#D4D4D8] overflow-x-auto max-h-[380px]">
                {generateShopifyLiquidCode()}
              </pre>
            </div>
          )}
        </div>

        {/* Footer Reset */}
        <div className="p-4 border-t border-[#1F1F24] bg-[#060606] flex items-center justify-between">
          <button
            type="button"
            onClick={() => onUpdateSettings(defaultStoreSettings)}
            className="inline-flex items-center gap-1.5 text-xs text-[#8E8E93] hover:text-[#F8F8FA] transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{lang === 'es' ? 'Restaurar valores' : 'Reset defaults'}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-[#1F1F24] hover:bg-[#2C2C35] text-xs font-semibold text-[#F8F8FA] transition"
          >
            {lang === 'es' ? 'Listo' : 'Done'}
          </button>
        </div>
      </div>
    </div>
  );
};
