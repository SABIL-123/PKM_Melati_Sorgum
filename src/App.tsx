import { motion, AnimatePresence } from "motion/react";
import { 
  Leaf, 
  ShoppingBag, 
  Users, 
  MapPin, 
  Phone, 
  Instagram, 
  ArrowRight,
  ChevronRight,
  Menu,
  X,
  Droplets,
  Sun,
  ShieldCheck,
  Newspaper,
  Calendar,
  Eye
} from "lucide-react";
import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Tepung Sorgum Halus",
    price: "Rp 35.000",
    category: "Bahan Baku",
    image: "https://images.unsplash.com/photo-1621939514649-280e2ee20f60?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 2,
    name: "Cookies Sorgum Choco",
    price: "Rp 25.000",
    category: "Olahan Makanan",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 3,
    name: "Biji Sorgum Kupas",
    price: "Rp 20.000",
    category: "Serealia",
    image: "https://images.unsplash.com/photo-1586201327693-86629f8bf82c?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 4,
    name: "Kuping Gajah Sorgum",
    price: "Rp 15.000",
    category: "Camilan",
    image: "https://images.unsplash.com/photo-1542736667-069246bdf6d7?auto=format&fit=crop&q=80&w=400"
  }
];

const news = [
  {
    id: 1,
    title: "Panen Raya Sorgum Semester Pertama 2026",
    date: "15 April 2026",
    excerpt: "KWT Melati Sorgum berhasil memanen lebih dari 500kg sorgum berkualitas dari lahan binaan...",
    image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 2,
    title: "Pelatihan Pengolahan Tepung Sorgum untuk UMKM",
    date: "10 Maret 2026",
    excerpt: "Workshop intensif bagi ibu-ibu PKK desa Bojongmangu dalam membuat variasi menu berbasis sorgum...",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 3,
    title: "Kunjungan Dinas Pertanian Kabupaten Bekasi",
    date: "2 Februari 2026",
    excerpt: "Apresiasi atas inovasi pangan lokal yang berkelanjutan di wilayah Bojongmangu oleh kepala dinas...",
    image: "https://images.unsplash.com/photo-1590424753042-959449936ec0?auto=format&fit=crop&q=80&w=400"
  }
];

const stats = [
  { id: 1, label: "Anggota Aktif", value: "65+", icon: <Users className="w-5 h-5" /> },
  { id: 2, label: "Luas Lahan", value: "3 Ha", icon: <MapPin className="w-5 h-5" /> },
  { id: 3, label: "Produk Olahan", value: "15+", icon: <ShoppingBag className="w-5 h-5" /> },
  { id: 4, label: "Tahun Berdiri", value: "2019", icon: <Leaf className="w-5 h-5" /> }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen selection:bg-brand-olive/30 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-brand-cream/80 backdrop-blur-md border-b border-brand-olive/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-green flex items-center justify-center rounded-full text-white">
                <Leaf className="w-6 h-6" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-brand-green">
                Melati Sorgum <span className="text-brand-clay text-sm font-sans not-italic ml-2 opacity-60">x PKM</span>
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-[0.2em] text-brand-olive">
              <a href="#beranda" className="hover:text-brand-green transition-colors border-b-2 border-transparent hover:border-brand-green">Beranda</a>
              <a href="#profil" className="hover:text-brand-green transition-colors border-b-2 border-transparent hover:border-brand-green">Profil</a>
              <a href="#pkm" className="hover:text-brand-green transition-colors border-b-2 border-transparent hover:border-brand-green text-brand-clay">PKM Abdimas</a>
              <a href="#galeri" className="hover:text-brand-green transition-colors border-b-2 border-transparent hover:border-brand-green">Galeri</a>
              <a href="#berita" className="hover:text-brand-green transition-colors border-b-2 border-transparent hover:border-brand-green">Berita</a>
              <a href="#hubungi-kami" className="px-5 py-2.5 bg-brand-green text-white rounded-full hover:bg-brand-olive transition-all transform hover:-translate-y-0.5">
                Hubungi Kami
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-brand-olive"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-40 bg-brand-cream pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-xl font-serif text-brand-olive">
              <a href="#beranda" onClick={() => setIsMenuOpen(false)}>Beranda</a>
              <a href="#profil" onClick={() => setIsMenuOpen(false)}>Profil</a>
              <a href="#galeri" onClick={() => setIsMenuOpen(false)}>Galeri</a>
              <a href="#berita" onClick={() => setIsMenuOpen(false)}>Berita</a>
              <a href="#hubungi-kami" onClick={() => setIsMenuOpen(false)}>Hubungi Kami</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section id="beranda" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 container mx-auto px-4 overflow-hidden">
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-brand-clay font-medium uppercase tracking-[0.4em] text-[10px] mb-8">
                Inovasi Pangan Sehat & Berkelanjutan
              </h2>
              <h1 className="text-5xl md:text-7xl lg:text-9xl font-serif font-bold text-brand-green leading-[0.8] mb-10">
                Keajaiban <br /> <span className="italic font-light">Sorgum</span> Lokal
              </h1>
              <p className="text-stone-600 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-light">
                KWT Melati Sorgum Bojongmanggu menghadirkan dedikasi dalam setiap butir sorgum. 
                Sinergi inovasi melalui Program PKM Abdimas Telkom University.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <button className="w-full sm:w-auto px-10 py-5 bg-brand-green text-white rounded-full font-bold uppercase text-[10px] tracking-[0.2em] hover:bg-brand-olive transition-all flex items-center justify-center gap-3 group">
                  Jelajahi Produk Sorgum <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="w-full sm:w-auto px-10 py-5 border border-brand-green text-brand-green rounded-full font-bold uppercase text-[10px] tracking-[0.2em] hover:bg-brand-cream transition-all">
                  Lihat Profil Kami
                </button>
              </div>
            </motion.div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-1/2 -left-24 w-96 h-96 bg-brand-green/5 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute top-1/4 -right-24 w-96 h-96 bg-brand-clay/5 rounded-full blur-[100px] pointer-events-none" />
        </section>

        {/* Stats Section */}
        <section className="bg-brand-olive text-brand-cream py-20">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {stats.map((stat, idx) => (
              <motion.div 
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <div className="flex justify-center mb-6 text-brand-cream/30 group-hover:text-brand-cream/70 transition-colors">
                  {stat.icon}
                </div>
                <div className="text-4xl md:text-5xl font-serif font-bold mb-2 italic">{stat.value}</div>
                <div className="text-[10px] uppercase tracking-[0.3em] opacity-60 font-bold">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Profil Section */}
        <section id="profil" className="py-32 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-[2rem] md:rounded-[4rem] overflow-hidden rotate-2 group shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1592419044706-39796d40f98c?auto=format&fit=crop&q=80&w=600" 
                  alt="Sorgum harvest"
                  className="w-full h-full object-cover grayscale-[0.2] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
              </div>
              <div className="absolute -bottom-12 -left-12 w-56 h-56 bg-brand-cream rounded-[2rem] p-8 border border-brand-olive/10 shadow-2xl flex flex-col justify-center">
                <h4 className="text-brand-green font-serif text-4xl font-bold italic mb-2 leading-none">100%</h4>
                <p className="text-[10px] uppercase font-bold tracking-widest text-brand-olive">Organik & Alami Tanpa Bahan Pengawet</p>
              </div>
            </div>
            <div>
              <h2 className="text-brand-clay font-bold uppercase tracking-[0.3em] text-[10px] mb-6 underline decoration-brand-olive/20 underline-offset-8 italic">Profil Kelompok</h2>
              <h3 className="text-4xl md:text-6xl font-serif font-bold text-brand-green mb-10 leading-tight">
                Melati Sorgum: <br /> <span className="italic font-light">Dedikasi</span> Sang Ibu Tani
              </h3>
              <div className="space-y-8 text-stone-600 leading-relaxed font-light text-lg">
                <p>
                  KWT Melati Sorgum berdiri dengan satu misi utama: Mengembalikan kejayaan sorgum 
                  sebagai alternatif pangan sehat sekaligus meningkatkan taraf ekonomi perempuan di Desa Bojongmanggu, Kabupaten Bandung.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 pt-8">
                  <div className="space-y-4">
                    <div className="w-14 h-14 bg-brand-cream rounded-2xl flex items-center justify-center text-brand-green group hover:bg-brand-green hover:text-white transition-all">
                      <Sun className="w-7 h-7" />
                    </div>
                    <h5 className="font-serif font-bold text-stone-800 text-xl italic capitalize">Bebas Gluten</h5>
                    <p className="text-sm opacity-80 font-normal mt-1 leading-normal">Produk sorgum kami 100% bebas gluten, sangat aman untuk pelaku hidup sehat.</p>
                  </div>
                  <div className="space-y-4">
                    <div className="w-14 h-14 bg-brand-cream rounded-2xl flex items-center justify-center text-brand-green group hover:bg-brand-green hover:text-white transition-all">
                      <ShieldCheck className="w-7 h-7" />
                    </div>
                    <h5 className="font-serif font-bold text-stone-800 text-xl italic capitalize">Gizi Tinggi</h5>
                    <p className="text-sm opacity-80 font-normal mt-1 leading-normal">Kaya akan serat, protein, dan antioksidan alami dibanding beras biasa.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PKM Section */}
        <section id="pkm" className="py-24 bg-brand-cream/30">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-brand-clay font-bold uppercase tracking-[0.3em] text-[10px] mb-6 italic">Kolaborasi Akademik</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-brand-green mb-12">PKM Abdimas Telkom University</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-3xl border border-brand-olive/5 shadow-sm">
                <div className="w-12 h-12 bg-brand-olive/10 rounded-full flex items-center justify-center text-brand-olive mx-auto mb-6">
                  <Eye className="w-6 h-6" />
                </div>
                <h4 className="font-serif font-bold text-xl mb-3 italic">Digitalisasi Profil</h4>
                <p className="text-sm text-stone-500 font-light leading-relaxed">Pengembangan media informasi digital untuk memperluas jangkauan pasar produk olahan sorgum KWT Melati.</p>
              </div>
              <div className="bg-white p-8 rounded-3xl border border-brand-olive/5 shadow-sm">
                <div className="w-12 h-12 bg-brand-olive/10 rounded-full flex items-center justify-center text-brand-olive mx-auto mb-6">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <h4 className="font-serif font-bold text-xl mb-3 italic">Optimasi Pemasaran</h4>
                <p className="text-sm text-stone-500 font-light leading-relaxed">Penyusunan strategi branding dan kemasan produk agar lebih kompetitif di pasar pangan sehat modern.</p>
              </div>
              <div className="bg-white p-8 rounded-3xl border border-brand-olive/5 shadow-sm">
                <div className="w-12 h-12 bg-brand-olive/10 rounded-full flex items-center justify-center text-brand-olive mx-auto mb-6">
                  <Users className="w-6 h-6" />
                </div>
                <h4 className="font-serif font-bold text-xl mb-3 italic">Pemberdayaan SDM</h4>
                <p className="text-sm text-stone-500 font-light leading-relaxed">Pelatihan teknis bagi anggota kelompok tani dalam pengelolaan platform digital secara mandiri.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="galeri" className="py-32 container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-brand-clay font-bold uppercase tracking-[0.3em] text-[10px] mb-4 text-center">Galeri Dokumentasi</h2>
            <h3 className="text-4xl md:text-6xl font-serif font-bold text-brand-green italic text-center">Momen Melati Sorgum</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: (i % 4) * 0.1 }}
                className="group relative aspect-square overflow-hidden rounded-[2rem] bg-brand-olive/5"
              >
                <img 
                  src={`https://images.unsplash.com/photo-${[
                    '1464226184884-fa280b87c399',
                    '1488330890490-c291ecf623ad',
                    '1523348837708-15d4a09cfac2',
                    '1590424753042-959449936ec0',
                    '1574323347407-f5e1ad6d020b',
                    '1592419044706-39796d40f98c',
                    '1499591934245-40b55745b905',
                    '1556910103-1c02745aae4d'
                  ][i-1]}?auto=format&fit=crop&q=80&w=500`} 
                  alt={`Galeri ${i}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-brand-green/60 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center p-6 text-center">
                  <div className="text-white">
                    <Eye className="w-8 h-8 mx-auto mb-2" />
                    <span className="text-[10px] uppercase font-bold tracking-widest">Detail</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Products Section */}
        <section id="produk" className="py-24 container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-brand-clay font-medium uppercase tracking-[0.2em] text-xs mb-4">Etalase Sorgum</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-brand-green">Hasil Olahan Terbaik</h3>
            </div>
            <button className="text-brand-green font-medium flex items-center gap-2 hover:gap-3 transition-all border-b border-brand-green pb-1">
              Semua Produk <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, idx) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden mb-6 shadow-md">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] uppercase font-bold tracking-wider text-brand-green">
                    {product.category}
                  </div>
                </div>
                <h4 className="text-xl font-serif font-bold text-stone-800 mb-1">{product.name}</h4>
                <div className="text-brand-clay font-medium">{product.price}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Berita Section */}
        <section id="berita" className="py-32 bg-stone-50 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
              <div className="max-w-xl text-left">
                <h2 className="text-brand-clay font-bold uppercase tracking-[0.3em] text-[10px] mb-4">Informasi Terbaru</h2>
                <h3 className="text-4xl md:text-6xl font-serif font-bold text-brand-green text-left">Berita & Kegiatan</h3>
              </div>
              <button className="flex items-center gap-3 text-brand-olive font-bold uppercase text-[10px] tracking-[0.2em] border-b-2 border-brand-olive/20 pb-2 hover:border-brand-olive transition-all">
                Arsip Berita <Newspaper className="w-4 h-4" />
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-12 text-left">
              {news.map((item, idx) => (
                <motion.article 
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.15 }}
                  className="group"
                >
                  <div className="aspect-[16/10] overflow-hidden rounded-[2rem] mb-8 shadow-sm">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="flex items-center gap-3 text-brand-clay font-bold uppercase text-[10px] tracking-widest mb-4">
                    <Calendar className="w-3 h-3" />
                    {item.date}
                  </div>
                  <h4 className="text-2xl font-serif font-bold text-stone-800 mb-4 group-hover:text-brand-green transition-colors leading-tight">
                    {item.title}
                  </h4>
                  <p className="text-stone-500 font-light mb-6 line-clamp-2">
                    {item.excerpt}
                  </p>
                  <button className="text-brand-green font-bold uppercase text-[10px] tracking-widest flex items-center gap-2 group-hover:gap-3 transition-all">
                    Baca Selengkapnya <ChevronRight className="w-4 h-4" />
                  </button>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Hubungi Kami Section */}
        <section id="hubungi-kami" className="py-32 bg-brand-cream text-left">
          <div className="max-w-7xl mx-auto px-4 bg-brand-green rounded-[4rem] p-12 md:p-24 text-white relative overflow-hidden">
            <div className="relative z-10 grid lg:grid-cols-2 gap-24">
              <div className="text-left">
                <h3 className="text-5xl md:text-7xl font-serif font-bold mb-10 italic leading-[0.9] text-left">Tumbuh Bersama <br /> Dalam Kebaikan</h3>
                <p className="text-brand-cream/80 text-xl font-light mb-16 leading-relaxed">
                  Punya pertanyaan seputar produk sorgum atau ingin berkunjung ke kebun kami? 
                  Jangan ragu untuk menyapa kami.
                </p>
                <div className="space-y-10">
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center bg-white/5 hover:bg-white/10 transition-colors">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <div className="text-[10px] uppercase font-bold tracking-widest opacity-60 mb-1 text-left">WhatsApp Kami</div>
                      <div className="text-xl text-left">+62 812-3456-7890</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center bg-white/5 hover:bg-white/10 transition-colors">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <div className="text-[10px] uppercase font-bold tracking-widest opacity-60 mb-1 text-left">Lokasi Kami</div>
                      <div className="text-xl text-left">Desa Bojongmanggu, Kabupaten Bandung</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-[3rem] p-10 md:p-14 text-stone-800 shadow-2xl text-left">
                <form className="space-y-8">
                  <div className="space-y-2 text-left">
                    <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-clay text-left block">Nama Lengkap</label>
                    <input type="text" className="w-full p-4 bg-stone-50 border-stone-100 border focus:border-brand-green outline-none rounded-2xl transition-all" placeholder="Masukkan nama anda..." />
                  </div>
                  <div className="space-y-2 text-left">
                    <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-clay text-left block">Nomor Kontak</label>
                    <input type="tel" className="w-full p-4 bg-stone-50 border-stone-100 border focus:border-brand-green outline-none rounded-2xl transition-all" placeholder="+62..." />
                  </div>
                  <div className="space-y-2 text-left">
                    <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-clay text-left block">Pesan Anda</label>
                    <textarea className="w-full p-4 bg-stone-50 border-stone-100 border focus:border-brand-green outline-none rounded-2xl transition-all h-40 resize-none" placeholder="Tuliskan pesan atau pesanan produk..." />
                  </div>
                  <button className="w-full py-5 bg-brand-green text-white rounded-2xl font-bold uppercase text-[10px] tracking-[0.3em] hover:bg-brand-olive shadow-lg shadow-brand-green/20 transition-all">
                    Kirim Pesan Sekarang
                  </button>
                </form>
              </div>
            </div>
            
            {/* Background Decoration */}
            <Leaf className="absolute -bottom-10 -left-10 w-64 h-64 text-white/5 rotate-45 pointer-events-none" />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-20 border-t border-brand-olive/10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-olive flex items-center justify-center rounded-full text-white">
                <Leaf className="w-6 h-6" />
              </div>
              <span className="font-serif text-3xl font-bold tracking-tight text-brand-olive italic">
                Melati Sorgum
              </span>
            </div>
            <div className="flex gap-12 text-[10px] uppercase font-bold tracking-[0.2em] text-stone-500">
              <a href="#profil" className="hover:text-brand-green transition-colors">Visi & Misi</a>
              <a href="#galeri" className="hover:text-brand-green transition-colors">Dokumentasi</a>
              <a href="#hubungi-kami" className="hover:text-brand-green transition-colors">Kemitraan</a>
            </div>
            <div className="flex gap-6 text-stone-400">
              <Instagram className="w-6 h-6 hover:text-brand-green cursor-pointer transition-colors" />
              <ShoppingBag className="w-6 h-6 hover:text-brand-green cursor-pointer transition-colors" />
            </div>
          </div>
          <div className="text-[10px] uppercase tracking-[0.4em] text-stone-400 text-center border-t border-stone-100 pt-8">
            © {new Date().getFullYear()} KWT Melati Sorgum Bojongmangu. Sinergi Inovasi Ko+Lab FIT.
          </div>
        </div>
      </footer>
    </div>
  );
}
