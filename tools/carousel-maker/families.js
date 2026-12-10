/* ══════════════════════════════════════════════════════════════════
   Carousel Maker — stock families
   Families that ship with the tool (not browser-localStorage imports).
   Registered at load; re-registered on window load so a stale
   localStorage copy of the same id can never override the repo version.

   Sources: `~/Documents/linkedin-roots-carousel/carousel-themes/*.json`
   (jp-standard, ltsl-sermon) and the refined LTSL brand family
   (Bebas Neue caps + Inter, themes paper/mend/navy).

   To add a family: append its cfg (id/label/subtitle/handle/logo/
   logoStyle/fonts/themes) to CAROUSEL_STOCK_FAMILIES below. The shape
   is identical to the app's Import-template JSON.
   ══════════════════════════════════════════════════════════════════ */
window.CAROUSEL_STOCK_FAMILIES = [
  /* ── JP — Standard (personal brand: navy, white, gold) ─────────── */
  {
    id: 'jp-standard',
    label: 'JP — Standard',
    subtitle: 'Navy, white, gold',
    handle: '@jonathanpay',
    logo: 'assets/logos/jp-full.png',
    logoStyle: 'height:36px;max-width:160px;object-fit:contain',
    fonts: {
      headingFamily: "'Open Sans','Helvetica Neue',sans-serif",
      bodyFamily: "'Open Sans','Helvetica Neue',sans-serif",
      googleFonts: 'Open+Sans:ital,wght@0,400;0,600;0,700;0,800;1,700;1,800'
    },
    themes: {
      navy: {
        label: 'Navy', swatch: '#2c3d50', bg: '#2c3d50', bgAlt: '#1f2d3d',
        text: '#ffffff', textMuted: 'rgba(255,255,255,0.72)',
        accent: '#dfb81f', accentText: '#2c3d50', rule: 'rgba(255,255,255,0.14)'
      },
      white: {
        label: 'White', swatch: '#ffffff', bg: '#ffffff', bgAlt: '#f3efe4',
        text: '#2c3d50', textMuted: 'rgba(44,61,80,0.65)',
        accent: '#8b7417', accentText: '#2c3d50', rule: 'rgba(44,61,80,0.12)'
      },
      gold: {
        label: 'Gold', swatch: '#dfb81f', bg: '#dfb81f', bgAlt: '#c9a418',
        text: '#2c3d50', textMuted: 'rgba(44,61,80,0.75)',
        accent: '#2c3d50', accentText: '#ffffff', rule: 'rgba(44,61,80,0.2)'
      }
    }
  },

  /* ── LTSL — Sermon (deck language for social: ink, parchment, gold) ── */
  {
    id: 'ltsl-sermon',
    label: 'LTSL — Sermon',
    subtitle: 'Ink, parchment, gold',
    handle: '@livingthescandalouslife',
    logo: 'ltsl-ring',
    logoStyle: 'height:36px;max-width:160px;object-fit:contain',
    fonts: {
      headingFamily: "'Cormorant Garamond', Georgia, serif",
      bodyFamily: "'Karla', sans-serif",
      googleFonts: 'Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Karla:wght@400;500;600;700'
    },
    themes: {
      ink: {
        label: 'Ink', swatch: '#17140F', bg: '#17140F', bgAlt: '#241E16',
        text: '#F4EEE2', textMuted: '#DCD3C3',
        accent: '#C8963E', accentText: '#17140F', rule: 'rgba(244,238,226,0.14)'
      },
      parchment: {
        label: 'Parchment', swatch: '#F4EEE2', bg: '#F4EEE2', bgAlt: '#E8E0D0',
        text: '#17140F', textMuted: '#6E6455',
        accent: '#96703A', accentText: '#F4EEE2', rule: 'rgba(23,20,15,0.15)'
      },
      warm: {
        label: 'Warm ground', swatch: '#241E16', bg: '#241E16', bgAlt: '#17140F',
        text: '#F4EEE2', textMuted: '#C9BFAE',
        accent: '#E0B463', accentText: '#17140F', rule: 'rgba(244,238,226,0.12)'
      }
    }
  },

  /* ── LTSL — Brand (refined publication brand: paper, mend, navy) ─── */
  {
    id: 'ltsl-brand',
    label: 'LTSL — Brand',
    subtitle: 'Paper, navy, one gold mend',
    handle: '@livingthescandalouslife',
    logo: 'ltsl-ring',
    logoStyle: 'height:36px;max-width:160px;object-fit:contain',
    fonts: {
      // Bebas Neue is caps-only: type headlines in UPPERCASE.
      // The engine forces weight 800/900 on headings; Bebas ships 400 only,
      // so bold is synthesised. Barlow Condensed is the hardened fallback
      // (web-loaded) in case Bebas is unavailable — never Impact.
      headingFamily: "'Bebas Neue', 'Barlow Condensed', Impact, 'Arial Narrow', sans-serif",
      bodyFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      googleFonts: 'Bebas+Neue&family=Barlow+Condensed:wght@600;700&family=Inter:wght@400;500;600;700'
    },
    themes: {
      paper: {
        label: 'Paper', swatch: '#FAFAFA', bg: '#FAFAFA', bgAlt: '#EBEBEB',
        text: '#1E1B4B', textMuted: '#4F4F4F',
        accent: '#1E1B4B', accentText: '#FAFAFA', rule: 'rgba(30, 27, 75, 0.18)'
      },
      mend: {
        label: 'Mend', swatch: '#D9BA45', bg: '#FAFAFA', bgAlt: '#EBEBEB',
        text: '#1E1B4B', textMuted: '#4F4F4F',
        accent: '#D9BA45', accentText: '#1E1B4B', rule: 'rgba(217, 186, 69, 0.55)'
      },
      navy: {
        label: 'Navy', swatch: '#1E1B4B', bg: '#1E1B4B', bgAlt: '#2C2956',
        text: '#E9E8F0', textMuted: '#C4C1D9',
        accent: '#D9BA45', accentText: '#1E1B4B', rule: 'rgba(233, 232, 240, 0.18)'
      }
    }
  },

  /* ── LTSL — Brand (Classic) — the earlier system-sans version, kept
        so Jon's own exploration isn't lost. Superseded by ltsl-brand. ── */
  {
    id: 'ltsl-brand-classic',
    label: 'LTSL — Brand (Classic)',
    subtitle: 'System sans, navy paper',
    handle: 'livingthescandalouslife.substack.com',
    logo: 'ltsl-ring',
    logoStyle: 'height:36px;max-width:160px;object-fit:contain',
    fonts: {
      headingFamily: "'SF Pro Display', -apple-system, system-ui, 'Inter', 'Helvetica Neue', sans-serif",
      bodyFamily: "'SF Pro Display', -apple-system, system-ui, 'Inter', 'Helvetica Neue', sans-serif",
      googleFonts: 'Inter:wght@400;600;700;800'
    },
    themes: {
      navy: {
        label: 'Navy', swatch: '#1E1B4B', bg: '#1E1B4B', bgAlt: '#2C2956',
        text: '#E9E8F0', textMuted: 'rgba(233,232,240,0.72)',
        accent: '#D9BA45', accentText: '#363737', rule: 'rgba(233,232,240,0.16)'
      },
      paper: {
        label: 'Paper', swatch: '#FAFAFA', bg: '#FAFAFA', bgAlt: '#EBEBEB',
        text: '#363737', textMuted: '#4F4F4F',
        accent: '#1E1B4B', accentText: '#E9E8F0', rule: 'rgba(54,55,55,0.14)'
      }
    }
  },

  /* ── HEM — Brand (Holistic Email Marketing, the consultancy) ──────
        Colours from holisticemailmarketing.com (logo.svg and theme
        main.css, read 2026-12-10): logo orange #F6921E, red #BE1E2D,
        green #8CC03F, grey #6D6E70, ink #231F20; site navy #2F3689 and
        sky blue #4AA4DB. The site sets headings in Effra (a paid face)
        with Lato as its own fallback, body in Open Sans — so Lato here.
        Navy carries the white-text logo; the other grounds the normal one. */
  {
    id: 'hem-brand',
    label: 'HEM — Brand',
    subtitle: 'Holistic Email Marketing: white, navy, logo colours',
    handle: 'holisticemailmarketing.com',
    logo: 'assets/logos/hem-full.svg',
    logoStyle: 'height:30px;max-width:150px;object-fit:contain',
    fonts: {
      headingFamily: "'Lato', 'Helvetica Neue', Arial, sans-serif",
      bodyFamily: "'Open Sans', 'Helvetica Neue', Arial, sans-serif",
      googleFonts: 'Lato:wght@400;700;900&family=Open+Sans:wght@400;600;700'
    },
    themes: {
      white: {
        label: 'White', swatch: '#FFFFFF', bg: '#FFFFFF', bgAlt: '#F7F7F7',
        text: '#231F20', textMuted: '#555555',
        accent: '#BE1E2D', accentText: '#FFFFFF', rule: 'rgba(35,31,32,0.12)'
      },
      navy: {
        label: 'Navy', swatch: '#2F3689', bg: '#2F3689', bgAlt: '#252A6C',
        text: '#FFFFFF', textMuted: 'rgba(255,255,255,0.78)',
        accent: '#F6921E', accentText: '#231F20', rule: 'rgba(255,255,255,0.16)',
        logo: 'assets/logos/hem-full-inv.svg'
      },
      sky: {
        label: 'Sky', swatch: '#4AA4DB', bg: '#4AA4DB', bgAlt: '#3B93CA',
        text: '#14183F', textMuted: 'rgba(20,24,63,0.78)',
        accent: '#2F3689', accentText: '#FFFFFF', rule: 'rgba(20,24,63,0.18)'
      },
      green: {
        label: 'Green', swatch: '#8CC03F', bg: '#8CC03F', bgAlt: '#7DAF33',
        text: '#231F20', textMuted: 'rgba(35,31,32,0.78)',
        accent: '#2F3689', accentText: '#FFFFFF', rule: 'rgba(35,31,32,0.18)'
      },
      orange: {
        label: 'Orange', swatch: '#F6921E', bg: '#F6921E', bgAlt: '#E5830F',
        text: '#231F20', textMuted: 'rgba(35,31,32,0.8)',
        accent: '#2F3689', accentText: '#FFFFFF', rule: 'rgba(35,31,32,0.18)'
      }
    }
  },

  /* ── Kath Pay — three families, one system ─────────────────────────
        Drawn from the choices already made for Kath's video thumbnails
        in Canva, not from kathpay.com, which has no deliberate identity.
        Montserrat (From the Hammock lettering) is body type in all three;
        lavender ties Signature to Behind the Brands.
        Accents contrast in hue with the ground, never a lighter or darker
        tint of it: orange/gold (Signature), teal (Hammock), pink (Brands). Canva's script and
        condensed faces are stood in for by Kaushan Script and Anton. */
  {
    id: 'kath-signature',
    label: 'Kath Pay — Signature',
    subtitle: 'Everyday: plum navy, lavender, orange and gold',
    handle: 'kathpay.com',
    logo: '',
    logoStyle: 'height:34px;max-width:150px;object-fit:contain',
    fonts: {
      headingFamily: "'Montserrat', 'Helvetica Neue', Arial, sans-serif",
      headingWeight: 700,
      bodyFamily: "'Montserrat', 'Helvetica Neue', Arial, sans-serif",
      googleFonts: 'Montserrat:wght@400;500;600;700;800'
    },
    themes: {
      white: {
        label: 'White', swatch: '#FFFFFF', bg: '#FFFFFF', bgAlt: '#F3F0FC',
        text: '#2A2358', textMuted: '#5F5A7D',
        accent: '#B84A00', accentText: '#FFFFFF', rule: 'rgba(42,35,88,0.14)'
      },
      navy: {
        label: 'Plum navy', swatch: '#2A2358', bg: '#2A2358', bgAlt: '#382C62',
        text: '#FFFFFF', textMuted: 'rgba(255,255,255,0.76)',
        accent: '#FFC145', accentText: '#2A2358', rule: 'rgba(255,255,255,0.16)'
      },
      lavender: {
        label: 'Lavender', swatch: '#D6C9FE', bg: '#D6C9FE', bgAlt: '#C7B7F8',
        text: '#2A2358', textMuted: 'rgba(42,35,88,0.78)',
        accent: '#8F3500', accentText: '#FFFFFF', rule: 'rgba(42,35,88,0.18)'
      }
    }
  },

  {
    id: 'kath-hammock',
    label: 'Kath — From the Hammock',
    subtitle: 'Warm neutrals with teal, handwritten',
    handle: 'From the Hammock',
    logo: '',
    logoStyle: 'height:34px;max-width:150px;object-fit:contain',
    fonts: {
      headingFamily: "'Kaushan Script', 'Segoe Script', cursive",
      headingWeight: 400,
      headingScale: 1.35,
      bodyFamily: "'Montserrat', 'Helvetica Neue', Arial, sans-serif",
      googleFonts: 'Kaushan+Script&family=Montserrat:wght@400;500;600;700;800'
    },
    themes: {
      hammock: {
        label: 'Hammock brown', swatch: '#4A3B35', bg: '#4A3B35', bgAlt: '#5C4A41',
        text: '#FFFFFF', textMuted: 'rgba(255,255,255,0.80)',
        accent: '#6FD6D2', accentText: '#2E231F', rule: 'rgba(255,255,255,0.18)'
      },
      cream: {
        label: 'Cream', swatch: '#F8F3EC', bg: '#F8F3EC', bgAlt: '#EDE3D6',
        text: '#3B2D28', textMuted: '#6E5D54',
        accent: '#0B6E70', accentText: '#FFFFFF', rule: 'rgba(59,45,40,0.15)'
      },
      sand: {
        label: 'Sand', swatch: '#D3C1AC', bg: '#D3C1AC', bgAlt: '#C5B09A',
        text: '#33261F', textMuted: 'rgba(51,38,31,0.80)',
        accent: '#07555A', accentText: '#FFFFFF', rule: 'rgba(51,38,31,0.18)'
      }
    }
  },

  {
    id: 'kath-brands',
    label: 'Kath — Behind the Brands',
    subtitle: 'Plum navy, hot pink, mint',
    handle: 'Brains Behind the Brands',
    logo: '',
    logoStyle: 'height:34px;max-width:150px;object-fit:contain',
    fonts: {
      headingFamily: "'Anton', 'Oswald', Impact, sans-serif",
      headingWeight: 400,
      headingScale: 1.2,
      bodyFamily: "'Montserrat', 'Helvetica Neue', Arial, sans-serif",
      googleFonts: 'Anton&family=Montserrat:wght@400;500;600;700;800'
    },
    themes: {
      night: {
        label: 'Night', swatch: '#2A2358', bg: '#2A2358', bgAlt: '#382C62',
        text: '#FFFFFF', textMuted: '#D6C9FE',
        accent: '#FF5C8D', accentText: '#1D1840', rule: 'rgba(214,201,254,0.22)'
      },
      lavender: {
        label: 'Lavender', swatch: '#D6C9FE', bg: '#D6C9FE', bgAlt: '#C7B7F8',
        text: '#2A2358', textMuted: 'rgba(42,35,88,0.80)',
        accent: '#A8004A', accentText: '#FFFFFF', rule: 'rgba(42,35,88,0.18)'
      },
      mint: {
        label: 'Mint', swatch: '#D4EEE2', bg: '#D4EEE2', bgAlt: '#C1E4D4',
        text: '#0B3D2A', textMuted: '#2F5C4A',
        accent: '#B5004F', accentText: '#FFFFFF', rule: 'rgba(0,108,63,0.2)'
      }
    }
  }
];

(function registerStockFamilies() {
  function run() {
    var T = window.CarouselTemplates;
    if (!T || typeof T.registerCustomFamily !== 'function') return;
    window.CAROUSEL_STOCK_FAMILIES.forEach(function (cfg) {
      try {
        T.registerCustomFamily(cfg);
      } catch (e) {
        console.warn('stock family failed to register:', cfg && cfg.id, e);
      }
    });
  }
  run();                                   // templates.js is loaded before this file
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run, { once: true });
  }
  window.addEventListener('load', run);    // last write wins over stale localStorage copies
})();
