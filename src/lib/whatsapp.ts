import type { Product } from '@/types/product';
import { formatIDR } from './utils';

const DEFAULT_WA_NUMBER = '6281210015224';

export function getWhatsAppNumber() {
  return process.env.NEXT_PUBLIC_VARINDO_WHATSAPP || DEFAULT_WA_NUMBER;
}

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(message)}`;
}

export function buildProductEnquiryMessage(product: Product) {
  return [
    'Halo Admin Varindo, saya tertarik dengan produk berikut:',
    '',
    `Produk: *${product.name}*`,
    `Harga: *${formatIDR(product.price)}* (Termasuk PPN)`,
    '',
    'Terima kasih.',
  ].join('\n');
}
