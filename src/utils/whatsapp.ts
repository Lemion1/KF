import type { CatalogProduct } from '../data/catalog';
import { siteConfig } from '../data/siteConfig';

export type WhatsAppIntent =
  | 'hero'
  | 'navbar'
  | 'floating'
  | 'order-flow'
  | 'faq'
  | 'error-fallback';

export interface CustomOrderPayload {
  eventCategory: string;
  boardType: string;
  greetingText: string;
  senderName: string;
  deliverySchedule: string;
  locationAddress: string;
  hasCustomLogo?: boolean;
}

const generalIntentMessages: Record<WhatsAppIntent, string> = {
  hero: 'Halo Kak, saya mau pesan papan bunga dari Kaciow Florist. Boleh minta info harga dan jadwal kirim tercepatnya?',
  navbar:
    'Halo Kak, saya lagi lihat website Kaciow Florist dan mau tanya soal pesan papan bunga. Hari ini lagi bisa langsung diproses Kak?',
  floating:
    'Halo Admin Kaciow Florist, mau tanya dong. Untuk pesan papan bunga sekarang bisa langsung diproses?',
  'order-flow':
    'Halo Kak, saya sudah lihat cara pesannya di website dan mau lanjut order papan bunga. Boleh dibantu cek jadwal kirim dan total biayanya?',
  faq: 'Halo Kak, saya masih ada yang mau ditanyakan dulu sebelum pesan papan bunga. Boleh konsultasi sebentar?',
  'error-fallback':
    'Halo Kak, saya mau pesan papan bunga lewat WhatsApp langsung ya. Boleh info pilihan papan dan harganya?',
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encoded}`;
}

export function buildGeneralInquiryUrl(intent?: WhatsAppIntent): string {
  const baseMessage = intent
    ? generalIntentMessages[intent]
    : 'Halo Kak, saya mau tanya dan pesan papan bunga di Kaciow Florist. Boleh minta infonya?';
  return buildWhatsAppUrl(baseMessage);
}

export function buildGalleryInquiryUrl(itemTitle: string, category: string): string {
  return buildWhatsAppUrl(
    `Halo Kak, saya lihat foto "${itemTitle}" di galeri website dan suka sama tampilannya. Kalau mau pesan model serupa untuk acara ${category}, kisaran harga dan pengerjaannya gimana ya Kak?`,
  );
}

export function buildProductOrderUrl(product: CatalogProduct): string {
  const priceText = product.startingPrice.replace(/^Mulai\s+/i, 'mulai ');
  const lines = [
    `Halo Kak, saya tertarik pesan ${product.boardType} untuk acara ${product.category} (seperti ${product.name}, ${priceText}).`,
    '',
    'Kalau mau pesan sekarang, kira-kira bisa siap kirim jam berapa dan proses ordernya gimana ya Kak?',
  ];
  return buildWhatsAppUrl(lines.join('\n'));
}

export function buildCustomOrderUrl(payload: CustomOrderPayload): string {
  const lines = [
    'Halo Kak, saya mau pesan papan bunga dengan detail ini ya:',
    '',
    `Acara: ${payload.eventCategory}`,
    `Jenis Papan: ${payload.boardType}`,
    `Ucapan: ${payload.greetingText}`,
    `Pengirim: ${payload.senderName}`,
    `Jadwal Kirim: ${payload.deliverySchedule}`,
    `Lokasi Acara: ${payload.locationAddress}`,
    ...(payload.hasCustomLogo
      ? ['Logo: Ada, nanti saya kirim filenya di chat ini ya Kak']
      : []),
    '',
    'Boleh tolong dicek dulu ya Kak, sekalian info total biaya dan pembayarannya. Terima kasih Kak.',
  ];
  return buildWhatsAppUrl(lines.join('\n'));
}
