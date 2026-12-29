export type ProductCategory =
  | "notebook"
  | "desktop"
  | "printer"
  | "monitor"
  | "networking"
  | "storage"
  | "peripheral"
  | "software";

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  priceLabel?: string; // e.g. "ราคาพิเศษ" / "ติดต่อสอบถาม"
  image: string;
  description: string;
  specs?: string[];
  badge?: string; // e.g. "New", "Hot", "Sale"
}

export const categoryLabels: Record<ProductCategory, string> = {
  notebook: "โน้ตบุ๊ก",
  desktop: "เดสก์ท็อป / AIO",
  printer: "เครื่องพิมพ์",
  monitor: "จอมอนิเตอร์",
  networking: "เครือข่าย",
  storage: "อุปกรณ์จัดเก็บข้อมูล",
  peripheral: "อุปกรณ์ต่อพ่วง",
  software: "ซอฟต์แวร์",
};

export const products: Product[] = [
  // ── NOTEBOOK ──────────────────────────────────────────────────────
  {
    id: "nb-001",
    name: "HP ProBook 450 G10",
    brand: "HP",
    category: "notebook",
    price: 28900,
    image: "/brands/HP.png",
    description: "โน้ตบุ๊กสำหรับธุรกิจ ประสิทธิภาพสูง แบตเตอรี่ยาวนาน",
    specs: ["Intel Core i5-1335U", "RAM 16GB DDR4", "SSD 512GB", "15.6\" FHD"],
    badge: "Hot",
  },
  {
    id: "nb-002",
    name: "Lenovo ThinkPad E14 Gen 5",
    brand: "Lenovo",
    category: "notebook",
    price: 32500,
    image: "/brands/Lenovo.png",
    description: "ThinkPad ระดับองค์กร แข็งแกร่ง พกพาสะดวก",
    specs: ["AMD Ryzen 5 7530U", "RAM 16GB", "SSD 512GB", "14\" FHD IPS"],
  },
  {
    id: "nb-003",
    name: "ASUS ExpertBook B1 B1502",
    brand: "ASUS",
    category: "notebook",
    price: 24900,
    image: "/brands/asus.png",
    description: "โน้ตบุ๊กธุรกิจราคาคุ้มค่า รองรับ Wi-Fi 6",
    specs: ["Intel Core i5-1235U", "RAM 8GB", "SSD 256GB", "15.6\" FHD"],
  },
  {
    id: "nb-004",
    name: "Dell Latitude 5540",
    brand: "DELL",
    category: "notebook",
    price: 35900,
    image: "/brands/Dell.png",
    description: "โน้ตบุ๊กองค์กรระดับพรีเมียม รักษาความปลอดภัยสูง",
    specs: ["Intel Core i7-1365U", "RAM 16GB", "SSD 512GB", "15.6\" FHD"],
    badge: "New",
  },
  {
    id: "nb-005",
    name: "Acer TravelMate P2 TMP215",
    brand: "Acer",
    category: "notebook",
    price: 22500,
    image: "/brands/Acer.png",
    description: "โน้ตบุ๊กธุรกิจขนาดกะทัดรัด เบา พกพาง่าย",
    specs: ["Intel Core i5-1235U", "RAM 8GB", "SSD 256GB", "15.6\" FHD"],
  },

  // ── DESKTOP / AIO ─────────────────────────────────────────────────
  {
    id: "dt-001",
    name: "HP EliteDesk 800 G9 SFF",
    brand: "HP",
    category: "desktop",
    price: 29900,
    image: "/brands/HP.png",
    description: "เครื่อง Desktop ขนาดกะทัดรัดสำหรับองค์กร",
    specs: ["Intel Core i5-12500", "RAM 16GB", "SSD 512GB", "Windows 11 Pro"],
  },
  {
    id: "dt-002",
    name: "Lenovo ThinkCentre M70s Gen 4",
    brand: "Lenovo",
    category: "desktop",
    price: 26500,
    image: "/brands/Lenovo.png",
    description: "Desktop SFF ประหยัดพื้นที่ จัดการง่าย",
    specs: ["Intel Core i5-13400", "RAM 8GB", "SSD 256GB", "Windows 11 Pro"],
    badge: "New",
  },
  {
    id: "dt-003",
    name: "ASUS AiO V241 24\"",
    brand: "ASUS",
    category: "desktop",
    price: 31900,
    image: "/brands/asus.png",
    description: "All-in-One จอ 24 นิ้ว FHD ดีไซน์สวย ไม่รกโต๊ะ",
    specs: ["Intel Core i5-1235U", "RAM 8GB", "SSD 512GB", "24\" FHD Touch"],
  },

  // ── PRINTER ───────────────────────────────────────────────────────
  {
    id: "pr-001",
    name: "HP LaserJet Pro M404dn",
    brand: "HP",
    category: "printer",
    price: 12900,
    image: "/brands/HP.png",
    description: "เครื่องพิมพ์เลเซอร์ขาวดำ ความเร็วสูง รองรับ Duplex",
    specs: ["38 ppm", "Duplex อัตโนมัติ", "Network Ready", "1,200 dpi"],
  },
  {
    id: "pr-002",
    name: "Canon imageRUNNER 2206N",
    brand: "Canon",
    category: "printer",
    price: 18500,
    image: "/brands/Canon.png",
    description: "เครื่องถ่ายเอกสาร ปริ้น สแกน ระบบเครือข่าย",
    specs: ["22 cpm", "Print / Copy / Scan", "Network", "600 dpi"],
    badge: "Hot",
  },
  {
    id: "pr-003",
    name: "Epson EcoTank L3250",
    brand: "Epson",
    category: "printer",
    price: 5990,
    image: "/brands/Epson.png",
    description: "เครื่องพิมพ์อิงค์เจ็ต ประหยัดหมึก พิมพ์ ถ่าย สแกน",
    specs: ["33 ppm (ขาวดำ)", "Wi-Fi Direct", "EcoTank", "5760 dpi"],
  },
  {
    id: "pr-004",
    name: "Ricoh IM 2702",
    brand: "Ricoh",
    category: "printer",
    price: 42000,
    priceLabel: "ติดต่อสอบถาม",
    image: "/brands/Ricoh.png",
    description: "เครื่องถ่ายเอกสารระบบดิจิทัล A3 ความเร็วสูง",
    specs: ["27 cpm", "Print/Copy/Scan/Fax", "A3 Duplex", "Network"],
  },

  // ── MONITOR ───────────────────────────────────────────────────────
  {
    id: "mn-001",
    name: "BenQ GW2790QT 27\"",
    brand: "BenQ",
    category: "monitor",
    price: 10900,
    image: "/brands/BenQ.png",
    description: "จอ IPS 27\" QHD สำหรับงานออฟฟิศ ถนอมสายตา",
    specs: ["27\" IPS", "2560x1440 QHD", "75Hz", "Eye-Care"],
    badge: "New",
  },
  {
    id: "mn-002",
    name: "LG 24MR400-B 24\"",
    brand: "LG",
    category: "monitor",
    price: 5490,
    image: "/brands/LG.png",
    description: "จอ FHD ราคาคุ้มค่า เหมาะงานทั่วไป",
    specs: ["24\" IPS", "1920x1080 FHD", "100Hz", "AMD FreeSync"],
  },
  {
    id: "mn-003",
    name: "ViewSonic VA2432-H 24\"",
    brand: "viewsonic",
    category: "monitor",
    price: 4990,
    image: "/brands/ViewSonic.png",
    description: "จอ FHD IPS บางเบา เบเซลบาง",
    specs: ["24\" IPS", "FHD 1080p", "75Hz", "HDMI / VGA"],
  },

  // ── NETWORKING ────────────────────────────────────────────────────
  {
    id: "nw-001",
    name: "Cisco Catalyst C1000-24T",
    brand: "Cisco",
    category: "networking",
    price: 0,
    priceLabel: "ติดต่อสอบถาม",
    image: "/brands/Cisco.png",
    description: "สวิตช์ระดับองค์กร 24 พอร์ต Gigabit พร้อม PoE",
    specs: ["24x GbE", "4x SFP Uplink", "PoE+", "Layer 2"],
  },
  {
    id: "nw-002",
    name: "Fortinet FortiGate 60F",
    brand: "Fortinet",
    category: "networking",
    price: 0,
    priceLabel: "ติดต่อสอบถาม",
    image: "/brands/Fortinet.png",
    description: "Firewall UTM สำหรับองค์กรขนาดกลาง",
    specs: ["10 Gbps Firewall", "SSL VPN", "SD-WAN", "FortiOS"],
    badge: "Hot",
  },
  {
    id: "nw-003",
    name: "TP-LINK TL-SG1024D",
    brand: "TP-LINK",
    category: "networking",
    price: 3290,
    image: "/brands/TP-Link.png",
    description: "สวิตช์ Gigabit 24 พอร์ต ไม่มีการจัดการ ราคาประหยัด",
    specs: ["24x GbE", "Unmanaged", "Plug & Play", "Desktop/Rackmount"],
  },

  // ── STORAGE ───────────────────────────────────────────────────────
  {
    id: "st-001",
    name: "Synology DS223 NAS",
    brand: "Synology",
    category: "storage",
    price: 11900,
    image: "/brands/synology.png",
    description: "NAS 2 Bay สำหรับ SMB สำรองข้อมูลอัตโนมัติ",
    specs: ["2-Bay", "Quad-Core CPU", "2GB RAM", "GbE x1"],
    badge: "New",
  },
  {
    id: "st-002",
    name: "Seagate IronWolf 4TB",
    brand: "seagate",
    category: "storage",
    price: 3990,
    image: "/brands/Seagate.png",
    description: "HDD สำหรับ NAS ความทนทานสูง ใช้งาน 24/7",
    specs: ["4TB", "5400 RPM", "SATA 6Gb/s", "NAS Optimized"],
  },
  {
    id: "st-003",
    name: "Kingston SSD 1TB A400",
    brand: "Kingston",
    category: "storage",
    price: 1490,
    image: "/brands/kingston.png",
    description: "SSD SATA เพิ่มความเร็วให้เครื่องเก่า ราคาประหยัด",
    specs: ["1TB", "500 MB/s Read", "450 MB/s Write", "SATA 6Gb/s"],
  },

  // ── PERIPHERAL ────────────────────────────────────────────────────
  {
    id: "pe-001",
    name: "Logitech MX Keys S",
    brand: "Logitech",
    category: "peripheral",
    price: 4590,
    image: "/brands/Logitech.png",
    description: "คีย์บอร์ดไร้สาย พรีเมียม รองรับ Multi-Device",
    specs: ["Wireless Bluetooth", "Backlit Keys", "USB-C Charge", "Multi-OS"],
  },
  {
    id: "pe-002",
    name: "Logitech MX Master 3S",
    brand: "Logitech",
    category: "peripheral",
    price: 3990,
    image: "/brands/Logitech.png",
    description: "เมาส์ไร้สายพรีเมียม ล้อเลื่อน MagSpeed แม่นยำสูง",
    specs: ["8000 DPI", "Wireless 2.4GHz", "USB-C", "Multi-Device"],
    badge: "Hot",
  },

  // ── SOFTWARE ──────────────────────────────────────────────────────
  {
    id: "sw-001",
    name: "Microsoft 365 Business Standard",
    brand: "Microsoft",
    category: "software",
    price: 0,
    priceLabel: "ติดต่อสอบถาม",
    image: "/brands/Microsoft.png",
    description: "ชุดแอปพลิเคชันออฟฟิศครบครัน Teams, Word, Excel, PowerPoint",
    specs: ["Word / Excel / PowerPoint", "Teams & SharePoint", "1TB OneDrive", "1 User / Year"],
  },
  {
    id: "sw-002",
    name: "Kaspersky Endpoint Security",
    brand: "Kaspersky",
    category: "software",
    price: 0,
    priceLabel: "ติดต่อสอบถาม",
    image: "/brands/Kaspersky.png",
    description: "ระบบรักษาความปลอดภัย Endpoint ระดับองค์กร",
    specs: ["Anti-Virus / Anti-Malware", "Firewall", "Web Control", "Central Management"],
  },
];
