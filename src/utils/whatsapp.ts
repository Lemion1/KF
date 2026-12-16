import type { CatalogProduct } from '../data/catalog';
import { siteConfig } from '../data/siteConfig';
import type { DestinationScope } from '../providers/OrderDraftProvider';

export interface CustomOrderPayload {
  eventCategory: string;
  boardType: string;
  greetingText: string;
  senderName: string;
  deliverySchedule: string;
  locationAddress: string;
  productCode?: string;
  productName?: string;
  destinationScope?: DestinationScope;
  pekanbaruArea?: string;
  includeLogo?: boolean;
  needInvoice?: boolean;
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
    '*REFERENSI KATALOG*',
    `- Kode Produk: ${product.code}`,
    `- Model: ${product.name}`,
    `- Kategori Acara: ${product.category}`,
    `- Jenis Rangka: ${product.boardType} (${product.dimensions})`,
    '',
    'Mohon info jadwal pengerjaan tercepat dan detail pembayarannya. Terima kasih.',
  ];
  return buildWhatsAppUrl(lines.join('\n'));
}

export function buildCustomCategoryInquiryUrl(category: string, boardType: string): string {
  const categoryLabel = category === 'Semua' ? 'Umum' : category;
  const boardLabel = boardType === 'Semua Ukuran' ? 'Custom Ukuran' : boardType;
  const lines = [
    'Halo Kaciow Florist Pekanbaru, saya ingin pesan papan bunga custom dengan detail:',
    '',
    `- Kategori Acara: ${categoryLabel}`,
    `- Jenis Papan: ${boardLabel}`,
    '',
    'Mohon rekomendasi model yang tersedia beserta estimasi pengerjaannya. Terima kasih.',
  ];
  return buildWhatsAppUrl(lines.join('\n'));
}

export function buildCustomOrderMessage(payload: CustomOrderPayload): string {
  const destinationLabel =
    payload.destinationScope === 'luar-kota'
      ? 'Luar Kota / Seluruh Indonesia (via Partner Florist)'
      : payload.pekanbaruArea
        ? `Pekanbaru (Area ${payload.pekanbaruArea})`
        : 'Area Pekanbaru';

  const detailLines = [
    '*DETAIL PESANAN*',
    `- Kategori Acara: ${payload.eventCategory}`,
    `- Jenis Papan: ${payload.boardType}`,
  ];

  if (payload.productCode && payload.productName) {
    detailLines.push(`- Referensi Model: ${payload.productCode} (${payload.productName})`);
  }

  detailLines.push(
    `- Pasang Logo Instansi: ${payload.includeLogo ? 'Ya (file logo akan dikirim di chat)' : 'Tidak'}`,
    `- Kwitansi / Invoice Kantor: ${payload.needInvoice ? 'Ya, mohon disiapkan' : 'Tidak perlu'}`,
  );

  const boardContentLines = [
    '*ISI PAPAN*',
    `- Teks Ucapan: ${payload.greetingText.trim() || '[Belum diisi]'}`,
    `- Nama Pengirim / Instansi: ${payload.senderName.trim() || '[Belum diisi]'}`,
  ];

  const shippingLines = [
    '*PENGIRIMAN*',
    `- Wilayah Tujuan: ${destinationLabel}`,
    `- Tanggal & Jam Kirim: ${payload.deliverySchedule.trim() || '[Belum diisi]'}`,
    `- Alamat / Lokasi Acara: ${payload.locationAddress.trim() || '[Belum diisi]'}`,
  ];

  const lines = [
    'Halo Kaciow Florist Pekanbaru, saya ingin membuat pesanan papan bunga:',
    '',
    ...detailLines,
    '',
    ...boardContentLines,
    '',
    ...shippingLines,
    '',
    'Mohon konfirmasi total biaya, jadwal pengerjaan, dan proses pembayarannya. Terima kasih.',
  ];

  return lines.join('\n');
}

export function buildCustomOrderUrl(payload: CustomOrderPayload): string {
  return buildWhatsAppUrl(buildCustomOrderMessage(payload));
}
