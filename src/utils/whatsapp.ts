import type { CatalogProduct } from '../data/catalog';
import { siteConfig } from '../data/siteConfig';

export interface CustomOrderPayload {
  eventCategory: string;
  boardType: string;
  greetingText: string;
  senderName: string;
  deliverySchedule: string;
  locationAddress: string;
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encoded}`;
}

export function buildGeneralInquiryUrl(context?: string): string {
  const baseMessage = context
    ? `Halo Kaciow Florist Pekanbaru, saya ingin konsultasi pemesanan papan bunga (${context}).`
    : 'Halo Kaciow Florist Pekanbaru, saya ingin memesan papan bunga. Mohon info ketersediaan dan estimasi kirimnya.';
  return buildWhatsAppUrl(baseMessage);
}

export function buildProductOrderUrl(product: CatalogProduct): string {
  const lines = [
    'Halo Kaciow Florist Pekanbaru, saya ingin pesan papan bunga dengan detail berikut:',
    '',
    `Kode Produk: ${product.code}`,
    `Model: ${product.name}`,
    `Kategori Acara: ${product.category}`,
    `Jenis Rangka: ${product.boardType} (${product.dimensions})`,
    '',
    'Mohon info jadwal pengerjaan tercepat dan detail pembayarannya. Terima kasih.',
  ];
  return buildWhatsAppUrl(lines.join('\n'));
}

export function buildCustomOrderUrl(payload: CustomOrderPayload): string {
  const lines = [
    'Halo Kaciow Florist Pekanbaru, saya ingin membuat pesanan papan bunga:',
    '',
    `Kategori Acara: ${payload.eventCategory}`,
    `Jenis Papan: ${payload.boardType}`,
    `Teks Ucapan: ${payload.greetingText}`,
    `Nama Pengirim / Instansi: ${payload.senderName}`,
    `Tanggal & Jam Kirim: ${payload.deliverySchedule}`,
    `Lokasi / Alamat Acara: ${payload.locationAddress}`,
    '',
    'Mohon konfirmasi total biaya dan proses pengerjaannya. Terima kasih.',
  ];
  return buildWhatsAppUrl(lines.join('\n'));
}
