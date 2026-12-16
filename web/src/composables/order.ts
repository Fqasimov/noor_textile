import { API } from "@/data/products";

export type OrderLine = { product_id: string; qty: number };
export type OrderForm = { name: string; phone: string; zoneId: string; address: string; note: string };
export type PlacedOrder = { id: string; code: string; total_minor: number; delivery_fee_minor: number };

export class OrderError extends Error {
  constructor(
    message: string,
    /** Field → first message, from the API's validation response. */
    readonly fields: Record<string, string> = {},
    /** Products the shop can no longer sell (out of stock, switched off, no price). */
    readonly unavailable: string[] = [],
  ) {
    super(message);
  }
}

/** True when the site is connected to the shop's API; otherwise orders go to WhatsApp only. */
export const ordersOnline = () => !!API;

/**
 * Places a website order. The server prices it from its own tables; the client only
 * says which products and how many, so nothing typed or tampered with here can
 * change what is charged. The order then appears in the CMS (Sifarişlər).
 */
export async function placeOrder(lines: OrderLine[], form: OrderForm): Promise<PlacedOrder> {
  const res = await fetch(`${API}/api/orders/web`, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json", "X-Client": "web" },
    body: JSON.stringify({
      lines,
      zone_id: form.zoneId,
      contact_name: form.name.trim(),
      contact_phone: form.phone.trim(),
      address_line: form.address.trim() || null,
      note: form.note.trim() || null,
    }),
  }).catch(() => null);

  if (!res) throw new OrderError("Şəbəkə xətası. İnterneti yoxlayın və ya WhatsApp ilə sifariş edin.");
  const body = await res.json().catch(() => null);
  if (res.ok) return body as PlacedOrder;

  const fields = Object.fromEntries(Object.entries((body?.errors ?? {}) as Record<string, string[]>).map(([k, v]) => [k, v[0]]));
  const unavailable = (body?.unavailable_product_ids ?? []) as string[];
  if (res.status === 429) throw new OrderError("Çox sayda cəhd. Bir az sonra yenidən yoxlayın və ya WhatsApp ilə yazın.");
  if (unavailable.length) throw new OrderError("Bəzi məhsullar artıq satışda deyil. Səbətdən çıxarıb yenidən cəhd edin.", fields, unavailable);
  throw new OrderError(Object.values(fields)[0] ?? "Sifariş göndərilmədi. Məlumatları yoxlayın.", fields);
}
