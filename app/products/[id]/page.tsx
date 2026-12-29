import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../../../components/Navbar";
import FloatingContact from "../../../components/FloatingContact";
import { products, categoryLabels } from "../../../data/products";

export async function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

function formatPrice(price: number, priceLabel?: string): string {
  if (priceLabel) return priceLabel;
  if (price === 0) return "ติดต่อสอบถาม";
  return `฿${price.toLocaleString("th-TH")}`;
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      <Navbar />

      <div className="pt-36 pb-20 px-6">
        <div className="max-w-[1100px] mx-auto">

          {/* BREADCRUMB */}
          <nav className="flex items-center gap-2 text-[13px] text-[#888] mb-8">
            <Link href="/" className="hover:text-[#003d7a] transition">หน้าแรก</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-[#003d7a] transition">สินค้า</Link>
            <span>/</span>
            <span className="text-[#003d7a] font-[600]">{product.name}</span>
          </nav>

          {/* MAIN CARD */}
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="flex flex-col md:flex-row">

              {/* IMAGE PANEL */}
              <div className="md:w-[420px] flex-shrink-0 bg-[#F0F4F8] flex items-center justify-center p-12 min-h-[320px]">
                <div className="relative w-full max-w-[280px] aspect-square">
                  {product.badge && (
                    <span
                      className={`absolute top-0 left-0 z-10 text-[11px] font-[700] px-2.5 py-1 rounded-full ${
                        product.badge === "New"
                          ? "bg-[#003d7a] text-white"
                          : product.badge === "Hot"
                          ? "bg-[#e53e3e] text-white"
                          : "bg-[#38a169] text-white"
                      }`}
                    >
                      {product.badge}
                    </span>
                  )}
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="280px"
                    className="object-contain"
                    priority
                  />
                </div>
              </div>

              {/* DETAIL PANEL */}
              <div className="flex-1 p-8 md:p-10 flex flex-col justify-between">
                <div>
                  <span className="text-[12px] font-[700] text-[#00a8e8] uppercase tracking-widest">
                    {categoryLabels[product.category]}
                  </span>
                  <h1 className="text-[28px] md:text-[34px] font-[800] text-[#0A1628] mt-2 mb-1 leading-tight">
                    {product.name}
                  </h1>
                  <p className="text-[14px] text-[#888] mb-6 font-[500]">
                    แบรนด์: <span className="text-[#333]">{product.brand}</span>
                  </p>

                  <p className="text-[15px] text-[#555] leading-relaxed mb-8">
                    {product.description}
                  </p>

                  {/* SPECS */}
                  {product.specs && product.specs.length > 0 && (
                    <div className="mb-8">
                      <h2 className="text-[14px] font-[700] text-[#003d7a] uppercase tracking-wider mb-4">
                        สเปคหลัก
                      </h2>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {product.specs.map((s, i) => (
                          <li
                            key={i}
                            className="flex items-center gap-3 bg-[#F8FAFC] rounded-xl px-4 py-3 text-[14px] text-[#333]"
                          >
                            <span className="w-2 h-2 rounded-full bg-[#00a8e8] flex-shrink-0" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* PRICE + CTA */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-6 border-t border-gray-100">
                  <div>
                    <p className="text-[12px] text-[#aaa] mb-1">ราคา</p>
                    <p
                      className={`font-[800] leading-none ${
                        product.price === 0
                          ? "text-[18px] text-[#555]"
                          : "text-[32px] text-[#003d7a]"
                      }`}
                    >
                      {formatPrice(product.price, product.priceLabel)}
                    </p>
                  </div>
                  <div className="flex gap-3 sm:ml-auto">
                    <Link
                      href="/products"
                      className="px-6 py-3 rounded-full border border-[#003d7a] text-[#003d7a] text-[14px] font-[600] hover:bg-[#003d7a] hover:text-white transition"
                    >
                      ← กลับ
                    </Link>
                    <Link
                      href="/contact"
                      className="px-8 py-3 rounded-full bg-[#003d7a] text-white text-[14px] font-[700] hover:bg-[#0052cc] transition shadow-md"
                    >
                      สอบถามราคา / สั่งซื้อ
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RELATED PRODUCTS */}
          {related.length > 0 && (
            <div className="mt-16">
              <h2 className="text-[22px] font-[800] text-[#0A1628] mb-6">
                สินค้าในหมวดเดียวกัน
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {related.map((p) => (
                  <Link
                    key={p.id}
                    href={`/products/${p.id}`}
                    className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#00a8e8]/30 transition-all duration-300 overflow-hidden flex flex-col"
                  >
                    <div className="bg-[#F8FAFC] h-[160px] flex items-center justify-center p-6">
                      <div className="relative w-full h-full">
                        <Image
                          src={p.image}
                          alt={p.name}
                          fill
                          sizes="33vw"
                          className="object-contain group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>
                    <div className="p-5">
                      <p className="text-[11px] font-[600] text-[#00a8e8] uppercase tracking-wider mb-1">
                        {p.brand}
                      </p>
                      <h3 className="text-[14px] font-[700] text-[#1a202c] leading-snug mb-3">
                        {p.name}
                      </h3>
                      <p className={`text-[15px] font-[800] ${p.price === 0 ? "text-[#666] text-[13px]" : "text-[#003d7a]"}`}>
                        {formatPrice(p.price, p.priceLabel)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* FOOTER */}
      <footer className="py-16 px-6 bg-[#0A1628] text-white">
        <div className="max-w-[1200px] mx-auto text-center">
          <p className="text-white/50 text-[14px]">
            © 2026 DYNAMIC COMPUTER CO.,LTD. All Rights Reserved.
          </p>
        </div>
      </footer>

      <FloatingContact />
    </main>
  );
}
