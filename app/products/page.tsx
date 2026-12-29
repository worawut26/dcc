"use client";
import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import FloatingContact from "../../components/FloatingContact";
import { products, categoryLabels, type ProductCategory } from "../../data/products";

const ALL = "all";

function formatPrice(price: number, priceLabel?: string): string {
  if (priceLabel) return priceLabel;
  if (price === 0) return "ติดต่อสอบถาม";
  return `฿${price.toLocaleString("th-TH")}`;
}

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<ProductCategory | typeof ALL>(ALL);
  const [activeBrand, setActiveBrand] = useState(ALL);

  const brands = useMemo(() => {
    const set = new Set(products.map((p) => p.brand));
    return Array.from(set).sort();
  }, []);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat = activeCategory === ALL || p.category === activeCategory;
      const matchBrand = activeBrand === ALL || p.brand === activeBrand;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchCat && matchBrand && matchSearch;
    });
  }, [search, activeCategory, activeBrand]);

  const categories = Object.keys(categoryLabels) as ProductCategory[];

  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      <Navbar />

      {/* HERO */}
      <section className="pt-40 pb-16 px-6 bg-gradient-to-b from-[#003d7a] to-[#0052a3]">
        <div className="max-w-[1200px] mx-auto text-center">
          <h1 className="text-[42px] md:text-[56px] font-[800] text-white mb-4 leading-tight">
            รายการสินค้า
          </h1>
          <p className="text-[16px] md:text-[18px] text-white/80 max-w-[600px] mx-auto leading-[1.6]">
            ครอบคลุมสินค้าไอทีครบวงจร จากแบรนด์ชั้นนำระดับโลก
          </p>

          {/* SEARCH BAR */}
          <div className="mt-8 max-w-[560px] mx-auto relative">
            <input
              type="text"
              placeholder="ค้นหาสินค้า เช่น HP ProBook, Cisco, Printer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-6 py-4 pr-14 rounded-2xl text-[15px] text-[#333] bg-white shadow-xl outline-none focus:ring-2 focus:ring-[#00a8e8] transition placeholder:text-gray-400"
            />
            <span className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">
              🔍
            </span>
          </div>
        </div>
      </section>

      {/* FILTERS + CONTENT */}
      <section className="py-10 px-6">
        <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row gap-8">

          {/* SIDEBAR FILTERS */}
          <aside className="w-full lg:w-[220px] flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sticky top-[100px]">

              {/* Category */}
              <h3 className="text-[13px] font-[700] text-[#003d7a] uppercase tracking-wider mb-3">
                หมวดหมู่
              </h3>
              <ul className="flex flex-col gap-1 mb-6">
                <li>
                  <button
                    onClick={() => setActiveCategory(ALL)}
                    className={`w-full text-left text-[14px] px-3 py-2 rounded-lg transition font-[500] ${
                      activeCategory === ALL
                        ? "bg-[#003d7a] text-white"
                        : "text-[#444] hover:bg-[#F0F4F8]"
                    }`}
                  >
                    ทั้งหมด
                  </button>
                </li>
                {categories.map((cat) => (
                  <li key={cat}>
                    <button
                      onClick={() => setActiveCategory(cat)}
                      className={`w-full text-left text-[14px] px-3 py-2 rounded-lg transition font-[500] ${
                        activeCategory === cat
                          ? "bg-[#003d7a] text-white"
                          : "text-[#444] hover:bg-[#F0F4F8]"
                      }`}
                    >
                      {categoryLabels[cat]}
                    </button>
                  </li>
                ))}
              </ul>

              {/* Brand */}
              <h3 className="text-[13px] font-[700] text-[#003d7a] uppercase tracking-wider mb-3">
                แบรนด์
              </h3>
              <ul className="flex flex-col gap-1">
                <li>
                  <button
                    onClick={() => setActiveBrand(ALL)}
                    className={`w-full text-left text-[14px] px-3 py-2 rounded-lg transition font-[500] ${
                      activeBrand === ALL
                        ? "bg-[#003d7a] text-white"
                        : "text-[#444] hover:bg-[#F0F4F8]"
                    }`}
                  >
                    ทั้งหมด
                  </button>
                </li>
                {brands.map((b) => (
                  <li key={b}>
                    <button
                      onClick={() => setActiveBrand(b)}
                      className={`w-full text-left text-[14px] px-3 py-2 rounded-lg transition font-[500] ${
                        activeBrand === b
                          ? "bg-[#003d7a] text-white"
                          : "text-[#444] hover:bg-[#F0F4F8]"
                      }`}
                    >
                      {b}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* PRODUCT GRID */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-5">
              <p className="text-[14px] text-[#666]">
                พบ <span className="font-bold text-[#003d7a]">{filtered.length}</span> รายการ
              </p>
              {(activeCategory !== ALL || activeBrand !== ALL || search) && (
                <button
                  onClick={() => { setActiveCategory(ALL); setActiveBrand(ALL); setSearch(""); }}
                  className="text-[13px] text-[#00a8e8] hover:underline"
                >
                  ล้างตัวกรอง ✕
                </button>
              )}
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-24 text-[#aaa]">
                <p className="text-[48px] mb-4">🔍</p>
                <p className="text-[18px]">ไม่พบสินค้าที่ค้นหา</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.id}`}
                    className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#00a8e8]/30 transition-all duration-300 overflow-hidden flex flex-col"
                  >
                    {/* IMAGE */}
                    <div className="relative bg-[#F8FAFC] h-[180px] flex items-center justify-center p-6">
                      {product.badge && (
                        <span className={`absolute top-3 left-3 text-[11px] font-[700] px-2.5 py-1 rounded-full ${
                          product.badge === "New" ? "bg-[#003d7a] text-white" :
                          product.badge === "Hot" ? "bg-[#e53e3e] text-white" :
                          "bg-[#38a169] text-white"
                        }`}>
                          {product.badge}
                        </span>
                      )}
                      <div className="relative w-full h-full">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="(max-width: 640px) 100vw, 33vw"
                          className="object-contain group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>

                    {/* CONTENT */}
                    <div className="p-5 flex flex-col flex-1">
                      <span className="text-[11px] font-[600] text-[#00a8e8] uppercase tracking-wider mb-1">
                        {categoryLabels[product.category]}
                      </span>
                      <h3 className="text-[15px] font-[700] text-[#1a202c] leading-snug mb-2">
                        {product.name}
                      </h3>
                      <p className="text-[13px] text-[#666] leading-relaxed mb-3 flex-1">
                        {product.description}
                      </p>

                      {product.specs && (
                        <ul className="mb-4 flex flex-col gap-1">
                          {product.specs.slice(0, 3).map((s, i) => (
                            <li key={i} className="text-[12px] text-[#555] flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#00a8e8] flex-shrink-0" />
                              {s}
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
                        <span className={`text-[16px] font-[800] ${
                          product.price === 0 ? "text-[#666] text-[13px] font-[600]" : "text-[#003d7a]"
                        }`}>
                          {formatPrice(product.price, product.priceLabel)}
                        </span>
                        <span className="text-[12px] font-[600] px-4 py-2 rounded-full text-[#003d7a] group-hover:bg-[#003d7a] group-hover:text-white transition">
                          ดูรายละเอียด →
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-16 py-16 px-6 bg-[#0A1628] text-white">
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
