import { FormEvent, useState } from 'react';
import { CheckCircle2, Info, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import {
  CartItem,
  OrderFormValues,
  OrderRecord,
  PageRoute,
  Product,
} from '../types/store';
import { formatPrice, isValidUzPhone, sanitizeInput } from '../utils/security';
import { SneakerVisual } from './SneakerVisual';

interface CartCheckoutViewProps {
  cartItems: CartItem[];
  products: Product[];
  orders: OrderRecord[];
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  onPlaceOrder: (order: OrderRecord) => void;
  onNavigate: (page: PageRoute) => void;
}

const FREE_SHIPPING_THRESHOLD = 1200000;
const STANDARD_DELIVERY_FEE = 35000;

export function CartCheckoutView({
  cartItems,
  products,
  orders,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onPlaceOrder,
  onNavigate,
}: CartCheckoutViewProps) {
  const [form, setForm] = useState<OrderFormValues>({
    fullName: '',
    phone: '+998 ',
    city: 'Toshkent shahri',
    address: '',
    deliveryMethod: 'courier',
    paymentMethod: 'cash_on_delivery',
    note: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof OrderFormValues, string>>>({});
  const [submittedOrder, setSubmittedOrder] = useState<OrderRecord | null>(null);

  const resolvedItems = cartItems
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      const color =
        product.colors.find((c) => c.id === item.selectedColorId) ?? product.colors[0];
      return { item, product, color };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = resolvedItems.reduce(
    (sum, entry) => sum + entry.product.price * entry.item.quantity,
    0
  );

  const deliveryFee =
    resolvedItems.length === 0 ||
    form.deliveryMethod === 'pickup' ||
    subtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_DELIVERY_FEE;

  const total = subtotal + deliveryFee;

  const validateAndSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (resolvedItems.length === 0) return;

    const cleanName = sanitizeInput(form.fullName, 80);
    const cleanPhone = sanitizeInput(form.phone, 24);
    const cleanCity = sanitizeInput(form.city, 60);
    const cleanAddress = sanitizeInput(form.address, 180);
    const cleanNote = sanitizeInput(form.note, 220);

    const nextErrors: Partial<Record<keyof OrderFormValues, string>> = {};

    if (cleanName.length < 3) {
      nextErrors.fullName = 'Ism va familiyangizni to‘liq kiriting (kamida 3 ta belgi).';
    }
    if (!isValidUzPhone(cleanPhone)) {
      nextErrors.phone =
        'Telefon raqamini to‘g‘ri formatda kiriting (masalan: +998 90 123 45 67).';
    }
    if (cleanCity.length < 2) {
      nextErrors.city = 'Shahar yoki viloyat nomini kiriting.';
    }
    if (form.deliveryMethod === 'courier' && cleanAddress.length < 5) {
      nextErrors.address = 'Yetkazib berish manzilini aniqroq kiriting.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const orderNumber = `SZ-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder: OrderRecord = {
      orderNumber,
      createdAt: new Date().toLocaleString('uz-UZ'),
      customerName: cleanName,
      phone: cleanPhone,
      city: cleanCity,
      address:
        form.deliveryMethod === 'pickup'
          ? 'Do‘kondan olib ketish (Toshkent, Amir Temur shoh ko‘chasi 42)'
          : cleanAddress,
      deliveryMethod: form.deliveryMethod,
      paymentMethod: form.paymentMethod,
      items: resolvedItems.map(({ item, product, color }) => ({
        productId: product.id,
        name: product.name,
        sku: product.sku,
        size: item.selectedSize,
        colorName: color.name,
        quantity: item.quantity,
        unitPrice: product.price,
      })),
      subtotal,
      deliveryFee,
      total,
      statusText: 'Buyurtma so‘rovi qabul qilindi (to‘lov onlayn yechilmagan)',
    };

    onPlaceOrder(newOrder);
    onClearCart();
    setSubmittedOrder(newOrder);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
      <div className="pb-8 border-b border-zinc-200 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-zinc-500">Sneaker Zone · Savatcha</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 mt-1">
            Savatcha va buyurtma rasmiylashtirish
          </h1>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('catalog')}
          className="text-xs font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
        >
          Katalogga qaytish
        </button>
      </div>

      {/* Submitted Order Receipt */}
      {submittedOrder && (
        <div className="mt-8 p-6 sm:p-8 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-5">
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <h2 className="font-display text-xl font-bold text-zinc-950">
                Buyurtma so‘rovi qabul qilindi — #{submittedOrder.orderNumber}
              </h2>
              <p className="text-sm text-zinc-600 mt-1">
                Rahmat, <span className="font-semibold">{submittedOrder.customerName}</span>!
                Buyurtma tafsilotlari brauzeringiz xotirasiga saqlandi.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-xs text-amber-900">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong className="font-semibold">Muhim eslatma:</strong> Ushbu do‘kon
              namunaviy loyiha bo‘lgani sababli haqiqiy bank karta to‘lovi yoki server
              tranzaksiyasi amalga oshirilmadi. To‘lov faqat mahsulot yetkazib berilganda
              (naqd yoki terminal orqali) tasdiqlanadi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs border-t border-zinc-200 pt-4">
            <div className="space-y-1">
              <p className="text-zinc-500">Mijoz va aloqa</p>
              <p className="font-semibold text-zinc-900">
                {submittedOrder.customerName} · {submittedOrder.phone}
              </p>
              <p className="text-zinc-600">
                {submittedOrder.city}, {submittedOrder.address}
              </p>
            </div>
            <div className="space-y-1 md:text-right">
              <p className="text-zinc-500">Jami summa (to‘lov topshirishda)</p>
              <p className="font-mono text-lg font-bold text-zinc-950 tabular-nums">
                {formatPrice(submittedOrder.total)}
              </p>
              <p className="text-zinc-500">{submittedOrder.createdAt}</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Cart & Checkout Grid */}
      {resolvedItems.length === 0 ? (
        !submittedOrder && (
          <div className="mt-10 py-16 px-6 text-center rounded-2xl border border-zinc-200 bg-zinc-50 space-y-3">
            <ShoppingBag className="w-10 h-10 text-zinc-300 mx-auto" aria-hidden="true" />
            <p className="font-display text-xl font-bold text-zinc-950">
              Savatchangiz bo‘sh
            </p>
            <p className="text-sm text-zinc-500 max-w-md mx-auto">
              Yoqtirgan krossovkalaringizni katalogdan tanlab, savatchaga qo‘shing.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="mt-2 inline-flex items-center px-5 py-2.5 rounded-lg bg-zinc-950 text-white text-xs font-semibold hover:bg-blue-600 transition-colors"
            >
              Krossovkalarni ko‘rish
            </button>
          </div>
        )
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Cart Items List */}
          <div className="lg:col-span-7 space-y-4">
            {resolvedItems.map(({ item, product, color }) => (
              <div
                key={item.key}
                className="flex flex-col sm:flex-row gap-4 p-4 rounded-xl border border-zinc-200 bg-white"
              >
                <div className="w-full sm:w-32 aspect-[4/3] rounded-lg overflow-hidden bg-[#ECEDF0] shrink-0">
                  <SneakerVisual product={product} activeColor={color} />
                </div>

                <div className="flex-1 flex flex-col justify-between gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-zinc-500">
                        {product.brandStyle} · {product.category}
                      </p>
                      <h2 className="font-display text-base font-bold text-zinc-950">
                        {product.name}
                      </h2>
                      <p className="text-xs text-zinc-600 mt-1">
                        Rang: <span className="font-medium">{color.name}</span> · O‘lcham:{' '}
                        <span className="font-mono font-semibold">{item.selectedSize} EU</span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.key)}
                      aria-label={`${product.name}ni savatchadan o‘chirish`}
                      className="p-2 rounded-lg text-zinc-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-2 border-t border-zinc-100">
                    <div className="inline-flex items-center border border-zinc-200 rounded-lg">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.key, -1)}
                        aria-label="Sonini kamaytirish"
                        className="w-8 h-8 inline-flex items-center justify-center text-zinc-700 hover:bg-zinc-100"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-9 text-center font-mono text-xs font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.key, 1)}
                        aria-label="Sonini oshirish"
                        className="w-8 h-8 inline-flex items-center justify-center text-zinc-700 hover:bg-zinc-100"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="font-mono text-sm font-bold text-zinc-950 tabular-nums">
                        {formatPrice(product.price * item.quantity)}
                      </p>
                      {item.quantity > 1 && (
                        <p className="font-mono text-[11px] text-zinc-400 tabular-nums">
                          {formatPrice(product.price)} × {item.quantity}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Summary & Validated Order Form */}
          <div className="lg:col-span-5 p-6 rounded-2xl border border-zinc-200 bg-zinc-50 space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-zinc-950">
                Buyurtma ma’lumotlari
              </h2>
              <p className="text-xs text-zinc-500 mt-1">
                Ma’lumotlaringizni kiriting. Onlayn karta yechilishi mavjud emas.
              </p>
            </div>

            {/* Totals Breakdown */}
            <div className="space-y-2.5 text-sm pb-4 border-b border-zinc-200">
              <div className="flex justify-between text-zinc-600">
                <span>Mahsulotlar qiymati</span>
                <span className="font-mono font-medium text-zinc-900 tabular-nums">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-zinc-600">
                <span>Yetkazib berish</span>
                <span className="font-mono font-medium text-zinc-900 tabular-nums">
                  {deliveryFee === 0 ? 'Bepul' : formatPrice(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-zinc-950 pt-2 border-t border-zinc-200">
                <span>Jami to‘lov</span>
                <span className="font-mono tabular-nums">{formatPrice(total)}</span>
              </div>
            </div>

            {/* Order Form */}
            <form onSubmit={validateAndSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="order-fullname"
                  className="block text-xs font-semibold text-zinc-800 mb-1.5"
                >
                  Ism va familiya *
                </label>
                <input
                  id="order-fullname"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  maxLength={80}
                  placeholder="Masalan: Jasur Karimov"
                  className="w-full h-10 px-3.5 rounded-lg border border-zinc-200 bg-white text-sm text-zinc-950 focus:outline-none focus:border-zinc-950"
                />
                {errors.fullName && (
                  <p className="text-xs text-rose-600 mt-1">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="order-phone"
                  className="block text-xs font-semibold text-zinc-800 mb-1.5"
                >
                  Telefon raqami *
                </label>
                <input
                  id="order-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  maxLength={24}
                  placeholder="+998 90 123 45 67"
                  className="w-full h-10 px-3.5 rounded-lg border border-zinc-200 bg-white text-sm font-mono text-zinc-950 focus:outline-none focus:border-zinc-950"
                />
                {errors.phone && (
                  <p className="text-xs text-rose-600 mt-1">{errors.phone}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="order-city"
                    className="block text-xs font-semibold text-zinc-800 mb-1.5"
                  >
                    Shahar / Viloyat *
                  </label>
                  <input
                    id="order-city"
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    maxLength={60}
                    className="w-full h-10 px-3.5 rounded-lg border border-zinc-200 bg-white text-sm text-zinc-950 focus:outline-none focus:border-zinc-950"
                  />
                  {errors.city && (
                    <p className="text-xs text-rose-600 mt-1">{errors.city}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="order-delivery"
                    className="block text-xs font-semibold text-zinc-800 mb-1.5"
                  >
                    Yetkazish usuli
                  </label>
                  <select
                    id="order-delivery"
                    value={form.deliveryMethod}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        deliveryMethod: e.target.value as 'courier' | 'pickup',
                      })
                    }
                    className="w-full h-10 px-3 rounded-lg border border-zinc-200 bg-white text-xs font-semibold text-zinc-950 focus:outline-none focus:border-zinc-950"
                  >
                    <option value="courier">Kuryer orqali</option>
                    <option value="pickup">Do‘kondan olib ketish</option>
                  </select>
                </div>
              </div>

              {form.deliveryMethod === 'courier' && (
                <div>
                  <label
                    htmlFor="order-address"
                    className="block text-xs font-semibold text-zinc-800 mb-1.5"
                  >
                    Aniq manzil *
                  </label>
                  <input
                    id="order-address"
                    type="text"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    maxLength={180}
                    placeholder="Tuman, ko‘cha, uy va xonadon raqami"
                    className="w-full h-10 px-3.5 rounded-lg border border-zinc-200 bg-white text-sm text-zinc-950 focus:outline-none focus:border-zinc-950"
                  />
                  {errors.address && (
                    <p className="text-xs text-rose-600 mt-1">{errors.address}</p>
                  )}
                </div>
              )}

              <div>
                <label
                  htmlFor="order-payment"
                  className="block text-xs font-semibold text-zinc-800 mb-1.5"
                >
                  To‘lov turi (topshirish vaqtida)
                </label>
                <select
                  id="order-payment"
                  value={form.paymentMethod}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      paymentMethod: e.target.value as
                        | 'cash_on_delivery'
                        | 'card_on_delivery',
                    })
                  }
                  className="w-full h-10 px-3 rounded-lg border border-zinc-200 bg-white text-xs font-semibold text-zinc-950 focus:outline-none focus:border-zinc-950"
                >
                  <option value="cash_on_delivery">Naqd pul (yetkazib berilganda)</option>
                  <option value="card_on_delivery">
                    Bank kartasi (kuryer terminali orqali)
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="order-note"
                  className="block text-xs font-semibold text-zinc-800 mb-1.5"
                >
                  Qo‘shimcha izoh (ixtiyoriy)
                </label>
                <textarea
                  id="order-note"
                  rows={2}
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  maxLength={220}
                  placeholder="Masalan: Soat 18:00 dan keyin qo‘ng‘iroq qiling"
                  className="w-full p-3 rounded-lg border border-zinc-200 bg-white text-sm text-zinc-950 focus:outline-none focus:border-zinc-950 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full h-11 rounded-lg bg-zinc-950 hover:bg-blue-600 text-white text-sm font-semibold transition-colors"
              >
                Buyurtma so‘rovini yuborish
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Local Saved Order History */}
      {orders.length > 0 && (
        <div className="mt-14 pt-10 border-t border-zinc-200">
          <h2 className="font-display text-xl font-bold text-zinc-950">
            Oxirgi buyurtma so‘rovlari (mahalliy xotira)
          </h2>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {orders.slice(0, 4).map((ord) => (
              <div
                key={ord.orderNumber}
                className="p-4 rounded-xl border border-zinc-200 bg-white flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-zinc-950">
                    #{ord.orderNumber}
                  </span>
                  <span className="text-zinc-500">{ord.createdAt}</span>
                </div>
                <p className="text-xs text-zinc-600">{ord.statusText}</p>
                <div className="flex items-center justify-between text-xs pt-2 border-t border-zinc-100">
                  <span className="text-zinc-500">
                    {ord.items.reduce((s, i) => s + i.quantity, 0)} ta juft
                  </span>
                  <span className="font-mono font-bold text-zinc-950 tabular-nums">
                    {formatPrice(ord.total)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
