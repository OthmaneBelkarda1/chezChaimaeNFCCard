/**
 * Popcard — white-label configuration schema.
 *
 * Every piece of client-specific data lives in `business.ts` and follows this
 * shape. Components never hard-code client data: duplicate `business.ts`,
 * change the values, rebuild, and you have a new card.
 *
 * This file must stay free of browser APIs and asset imports: it is also
 * read at build time (see vite.config.ts) to generate `/contact.vcf`.
 */


export interface BrandTheme {
  /** Page background (very light). */
  background: string
  /** Soft tinted background for sections, tiles and icon circles. */
  soft: string
  /** Main colour: buttons, icons, accent text (must keep AA contrast on the background). */
  primary: string
  /** Darker shade of `primary`, for hover and gradients. */
  primaryDark: string
  /** Light decorative accent (never used for text). */
  rose: string
  /** Text colour for titles and body copy. */
  ink: string
  /** Optional: card and button surfaces (default white, for light themes). */
  surface?: string
  /** Optional: text and icons on `primary` buttons (default white). */
  onPrimary?: string
  /** Optional: secondary text colour. */
  muted?: string
  /** Optional: hairlines and card borders. */
  line?: string
  /** Optional: ornament colour (dividers, diamonds). */
  gold?: string
  /** Optional: `dark` for a dark background (browser UI, form controls). */
  scheme?: 'light' | 'dark'
}

/** Name as written on the printed card. */
export interface LogoConfig {
  primary: string
  secondary: string
}

export interface ProfileConfig {
  /** Honorific shown before the name, e.g. "Maître". */
  honorific?: string
  firstName: string
  lastName: string
  /** Optional: hidden everywhere when absent. */
  role?: string
  /** Optional qualification shown under the role, e.g. "Ingénieur d'état en Génie Civil". */
  qualification?: string
  /** Square portrait in /public (WebP recommended), shown as the avatar. */
  photo?: string
  /**
   * Same portrait as a JPEG path in /public, embedded in the vCard at build
   * time so the photo appears in the phone's contacts.
   */
  photoJpeg?: string
}

export interface ContactConfig {
  /**
   * Optional E.164 phone number used for calls, e.g. "+212661970550".
   * When empty, every "Appeler" button disappears and the card relies on `orderUrl`.
   */
  phone?: string
  /** Human-friendly display version. */
  phoneDisplay?: string
  /**
   * Optional WhatsApp number, digits only with country code, no "+" (wa.me format).
   * ⚠️ Must be confirmed with the client before going to production.
   */
  whatsapp?: string
  /**
   * Main "write to us / order" link when the shop takes orders by direct message
   * (e.g. https://ig.me/m/<handle> for an Instagram DM). Used by the floating
   * button, and by WhatsApp-style actions when no WhatsApp number is set.
   */
  orderUrl?: string
  /** Label of the order action, e.g. "Commander". */
  orderLabel?: string
  /** Optional second number (E.164 + display), printed on the card and in the vCard. */
  phone2?: string
  phone2Display?: string
  /** Optional: hidden everywhere when empty. */
  email?: string
  /** Optional: hidden everywhere when empty. */
  website?: string
  websiteDisplay?: string
  /**
   * Optional Google Maps link of the practice (a share.google or maps.app.goo.gl
   * link works). Used for "Itinéraire" buttons; shows the location section even
   * without a postal address.
   */
  mapsUrl?: string
  /**
   * Optional exact position (WGS 84, decimal degrees), given by the client.
   * When set, "Itinéraire" guides to this point and the vCard carries GEO.
   */
  geo?: { lat: number; lng: number }
  /** Optional id (decimal cid) of the Google Maps listing: the embedded map then shows its name. */
  mapsCid?: string
  /** Optional: the address section, directions and vCard ADR are hidden when absent. */
  address?: {
    street: string
    /** Optional second line: building, floor, apartment (vCard extended address). */
    details?: string
    city: string
    country: string
    /** Optional postal code — leave empty rather than guessing. */
    postalCode?: string
  }
}

/** The honeycomb of product photos, and the WhatsApp button. */
export interface ProductsConfig {
  title: string
  subtitle: string
  /** Exactly 7 (columns of 2, 3 and 2). Photos in /public, ratio 1 : 0.866. */
  items: { title: string; photo: string }[]
  cta: string
  /** Prefilled WhatsApp message. */
  message: string
}

export interface SocialLink {
  label: string
  url: string
  /** Pick from the built-in icon set (`whatsapp` = WhatsApp channel or chat link). */
  icon: 'instagram' | 'facebook' | 'whatsapp' | 'linkedin' | 'youtube' | 'tiktok' | 'link'
  /** Short handle shown on the printed card, e.g. "@chez_chaimae_96". */
  handle?: string
}

export interface BusinessConfig {
  company: {
    name: string
    /** Optional full legal name (vCard ORG, PDF), e.g. "Chez Chaimae SARL". */
    legalName?: string
    /** One-line activity description. */
    activity: string
    slogan: string
    /** Short category line shown above the hero title. */
    eyebrow: string
  }
  logo: LogoConfig
  profile: ProfileConfig
  contact: ContactConfig
  theme: BrandTheme
  /** Photos at the top of the card, in /public: large, front (coloured edge) and small. */
  hero: { main: string; front: string; small: string }
  products: ProductsConfig
  /** Optional photo of the shop, shown in the location section. */
  shop?: { src: string; alt: string; width: number; height: number }
  share: {
    /**
     * Canonical public URL used for the QR code and sharing. When empty, the
     * URL the page was opened from is used (recommended on Vercel).
     */
    canonicalUrl: string
    title: string
    text: string
  }
  social: SocialLink[]
  seo: {
    title: string
    description: string
  }
}
