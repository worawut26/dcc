"use client";
import Navbar from "../../components/Navbar";
import FloatingContact from "../../components/FloatingContact";
import Image from "next/image";

const brands = [
  { name: "Acer", logo: "/brands/Acer.png" },
  { name: "ASUS", logo: "/brands/asus.png" },
  { name: "APC", logo: "/brands/apc.png" },
  { name: "AMD", logo: "/brands/amd.png" },
  { name: "Adobe", logo: "/brands/Adobe.png" },
  { name: "Autodesk", logo: "/brands/Autodesk.png" },
  { name: "Bitdefender", logo: "/brands/Bitdefender.png" },
  { name: "BenQ", logo: "/brands/BenQ.png" },
  { name: "Canon", logo: "/brands/Canon.png" },
  { name: "Cisco", logo: "/brands/Cisco.png" },
  { name: "Deli", logo: "/brands/Deli.png" },
  { name: "Dahua", logo: "/brands/Dahua.png" },
  { name: "DELL", logo: "/brands/Dell.png" },
  { name: "Delta", logo: "/brands/Delta.png" },
  { name: "D-link", logo: "/brands/D-Link.png" },
  { name: "ESET", logo: "/brands/ESET.png" },
  { name: "Eizo", logo: "/brands/Eizo.png" },
  { name: "Epson", logo: "/brands/Epson.png" },
  { name: "Fortinet", logo: "/brands/Fortinet.png" },
  { name: "Fujitsu", logo: "/brands/Fujitsu.png" },
  { name: "Gigabyte", logo: "/brands/Gigabyte.png" },
  { name: "HP", logo: "/brands/HP.png" },
  { name: "Hikvision", logo: "/brands/Hikvision.png" },
  { name: "Honeywell", logo: "/brands/Honeywell.png" },
  { name: "Huawei", logo: "/brands/huawei.png" },
  { name: "intel", logo: "/brands/Intel.png" },
  { name: "inno3d", logo: "/brands/inno3d.png" },
  { name: "Kingston", logo: "/brands/kingston.png" },
  { name: "Kaspersky", logo: "/brands/Kaspersky.png" },
  { name: "Kodak", logo: "/brands/Kodak.png" },
  { name: "Lenovo", logo: "/brands/Lenovo.png" },
  { name: "Logitech", logo: "/brands/Logitech.png" },
  { name: "LG", logo: "/brands/LG.png" },
  { name: "MSI", logo: "/brands/Msi.png" },
  { name: "Microsoft", logo: "/brands/Microsoft.png" },
  { name: "Manhattan", logo: "/brands/Manhattan.png" },
  { name: "NVIDIA", logo: "/brands/NVIDIA.png" },
  { name: "Pantum", logo: "/brands/Pantum.png" },
  { name: "Poly", logo: "/brands/Poly.png" },
  { name: "QNAP", logo: "/brands/QNAP.png" },
  { name: "Ricoh", logo: "/brands/Ricoh.png" },
  { name: "Rapoo", logo: "/brands/rapoo.png" },
  { name: "Razer", logo: "/brands/Razer.png" },
  { name: "Supermicro", logo: "/brands/Supermicro.png" },
  { name: "Synology", logo: "/brands/synology.png" },
  { name: "seagate", logo: "/brands/Seagate.png" },
  { name: "sandisk", logo: "/brands/SanDisk.png" },
  { name: "samsung", logo: "/brands/Samsung.png" },
  { name: "TP-LINK", logo: "/brands/TP-Link.png" },
  { name: "TSC", logo: "/brands/TSC.png" },
  { name: "Thermaltake", logo: "/brands/Thermaltake.png" },
  { name: "viewsonic", logo: "/brands/ViewSonic.png" },
  { name: "Vmware", logo: "/brands/vmware.png" },
  { name: "WD", logo: "/brands/WD.png" },
  { name: "Wacom", logo: "/brands/Wacom.png" },
  { name: "Zowie", logo: "/brands/Zowie.png" },
  { name: "Zircon", logo: "/brands/Zircon.png" },
  { name: "Zebra", logo: "/brands/ZEBRA.png" },
];

export default function PartnerPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* HERO SECTION */}
      <section className="pt-40 pb-20 px-6 bg-gradient-to-b from-[#F0F4F8] to-white">
        <div className="max-w-[1200px] mx-auto text-center">
          <h1 className="text-[48px] md:text-[64px] font-[800] text-[#003d7a] mb-6 leading-tight">
            พันธมิตรและแบรนด์ชั้นนำ
          </h1>
          <p className="text-[18px] md:text-[20px] text-[#666] max-w-[1000px] mx-auto leading-[1.6]">
            เราเป็นตัวแทนจำหน่ายและพันธมิตรกับแบรนด์ไอทีชั้นนำระดับโลก เพื่อส่งมอบโซลูชั่นที่ดีที่สุดให้กับคุณ
          </p>
        </div>
      </section>

      {/* BRANDS GRID */}
      <section className="py-20 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 md:gap-12">
            {brands.map((brand, i) => (
              <div
                key={i}
                className="group flex items-center justify-center p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#00a8e8]/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative w-full aspect-[3/2] flex items-center justify-center">
                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 25vw, 16vw"
                    className="object-contain grayscale group-hover:grayscale-0 transition-all duration-500 opacity-70 group-hover:opacity-100"
                    priority={i < 12}
                    loading={i < 12 ? "eager" : "lazy"}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-20 px-6 bg-[#0A1628] text-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center">
            <p className="text-white/50 text-[14px]">
              © 2026 DYNAMIC COMPUTER CO.,LTD. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Contact Button */}
      <FloatingContact />
    </main>
  );
}
