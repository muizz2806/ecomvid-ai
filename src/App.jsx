import React, { useState, useEffect } from 'react';
import { 
  Video, Wand2, Download, Share2, Smartphone, 
  Monitor, Image as ImageIcon, CheckCircle2, 
  Settings, Loader2, Play, LayoutGrid 
} from 'lucide-react';

export default function App() {
  const [productUrl, setProductUrl] = useState('');
  const [platform, setPlatform] = useState('tiktok'); // tiktok, youtube, instagram
  const [style, setStyle] = useState('energetic');
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Simulasi proses AI Generate Video
  const handleGenerate = () => {
    if (!productUrl) {
      alert("Silakan masukkan link atau deskripsi produk terlebih dahulu!");
      return;
    }
    
    setIsGenerating(true);
    setProgress(0);
    setVideoReady(false);
    setIsPlaying(false);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsGenerating(false);
          setVideoReady(true);
          return 100;
        }
        // Acak kecepatan loading agar terlihat seperti AI sungguhan
        return prev + Math.floor(Math.random() * 15) + 5; 
      });
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans selection:bg-indigo-200">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-2 rounded-xl text-white">
              <Video size={24} />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
              EcomVid AI
            </h1>
          </div>
          <nav className="hidden sm:flex gap-4 text-sm font-medium text-gray-500">
            <a href="#" className="hover:text-indigo-600 transition-colors">Beranda</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Harga</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Galeri</a>
          </nav>
          <button className="bg-indigo-50 text-indigo-600 px-4 py-2 rounded-full text-sm font-semibold hover:bg-indigo-100 transition-colors">
            Masuk
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Ubah Produk Menjadi <span className="text-indigo-600">Video Viral</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-base md:text-lg">
            Masukkan link toko online atau deskripsi produk Anda. AI kami akan membuatkan video promosi lengkap dengan skrip, suara, dan efek animasi dalam hitungan detik.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Kolom Kiri: Input Form */}
          <div className="w-full lg:w-1/2 bg-white rounded-3xl p-6 shadow-xl shadow-indigo-100/50 border border-gray-100">
            <div className="space-y-6">
              
              {/* Input Produk */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  1. Link atau Deskripsi Produk
                </label>
                <textarea 
                  rows="3"
                  className="w-full p-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none resize-none bg-gray-50"
                  placeholder="Contoh: Sepatu lari pria berwarna hitam dengan bantalan empuk, cocok untuk marathon. Promo diskon 20%..."
                  value={productUrl}
                  onChange={(e) => setProductUrl(e.target.value)}
                ></textarea>
              </div>

              {/* Pilihan Platform */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  2. Pilih Format Video
                </label>
                <div className="grid grid-cols-3 gap-3">
                  <button 
                    onClick={() => setPlatform('tiktok')}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${platform === 'tiktok' ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-gray-100 hover:border-indigo-200 text-gray-500'}`}
                  >
                    <Smartphone size={24} className="mb-1" />
                    <span className="text-xs font-medium">9:16 (Tiktok/Reels)</span>
                  </button>
                  <button 
                    onClick={() => setPlatform('youtube')}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${platform === 'youtube' ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-gray-100 hover:border-indigo-200 text-gray-500'}`}
                  >
                    <Monitor size={24} className="mb-1" />
                    <span className="text-xs font-medium">16:9 (YouTube)</span>
                  </button>
                  <button 
                    onClick={() => setPlatform('instagram')}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${platform === 'instagram' ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-gray-100 hover:border-indigo-200 text-gray-500'}`}
                  >
                    <LayoutGrid size={24} className="mb-1" />
                    <span className="text-xs font-medium">1:1 (Feed IG)</span>
                  </button>
                </div>
              </div>

              {/* Pilihan Gaya */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  3. Gaya Presentasi
                </label>
                <div className="flex flex-wrap gap-2">
                  {['Energetic', 'Minimalist', 'Professional', 'Storytelling'].map((s) => (
                    <button
                      key={s}
                      onClick={() => setStyle(s.toLowerCase())}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${style === s.toLowerCase() ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tombol Buat */}
              <button 
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full mt-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-indigo-200 disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <Loader2 size={24} className="animate-spin" />
                    Memproses AI ({progress}%)
                  </>
                ) : (
                  <>
                    <Wand2 size={24} />
                    Buat Video Sekarang
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Kolom Kanan: Hasil Preview */}
          <div className="w-full lg:w-1/2 flex flex-col">
            <div className={`flex-1 rounded-3xl overflow-hidden flex items-center justify-center transition-all ${videoReady ? 'bg-black shadow-2xl' : 'bg-white border-2 border-dashed border-gray-200'}`}>
              
              {!isGenerating && !videoReady && (
                <div className="text-center p-8 text-gray-400">
                  <ImageIcon size={64} className="mx-auto mb-4 opacity-50" />
                  <p className="font-medium">Preview video akan muncul di sini</p>
                </div>
              )}

              {isGenerating && (
                <div className="w-full max-w-xs p-6 text-center">
                  <div className="mb-4">
                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300" 
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>
                  <p className="text-gray-500 font-medium animate-pulse">
                    Menganalisis produk...
                  </p>
                  <p className="text-xs text-gray-400 mt-2">Menulis skrip & membuat sulih suara (voiceover)</p>
                </div>
              )}

              {videoReady && (
                <div className="relative w-full h-full min-h-[400px] flex items-center justify-center group bg-gray-900">
                  {/* Mockup Video Element */}
                  <div className={`absolute inset-0 bg-gradient-to-br from-indigo-900 to-purple-900 opacity-80 flex flex-col items-center justify-center text-white transition-opacity ${isPlaying ? 'opacity-30' : ''}`}>
                     {!isPlaying && (
                       <div className="text-center p-6 bg-black/40 backdrop-blur-sm rounded-2xl">
                          <CheckCircle2 size={48} className="mx-auto mb-2 text-green-400" />
                          <h3 className="text-xl font-bold mb-1">Video Siap!</h3>
                          <p className="text-sm opacity-80">Format: {platform.toUpperCase()} • Style: {style}</p>
                       </div>
                     )}
                  </div>
                  
                  {!isPlaying ? (
                    <button 
                      onClick={() => setIsPlaying(true)}
                      className="absolute z-10 bg-white/20 backdrop-blur-md p-4 rounded-full text-white hover:bg-white/30 transition-all hover:scale-110"
                    >
                      <Play size={32} fill="currentColor" />
                    </button>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                      {/* Simulasi Video Bermain */}
                      <div className="text-white text-center animate-pulse">
                        <Video size={48} className="mx-auto mb-4 opacity-50" />
                        <p className="font-semibold">[ Simulasi Video Sedang Berputar ]</p>
                        <button 
                          onClick={() => setIsPlaying(false)}
                          className="mt-4 px-4 py-1 border border-white/50 rounded-full text-sm hover:bg-white/10"
                        >
                          Pause
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Aksi setelah video selesai */}
            {videoReady && (
              <div className="mt-6 flex gap-4">
                <button className="flex-1 bg-white border border-gray-200 text-gray-700 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors shadow-sm">
                  <Download size={20} />
                  Unduh (1080p)
                </button>
                <button className="flex-1 bg-indigo-50 text-indigo-700 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-indigo-100 transition-colors shadow-sm">
                  <Share2 size={20} />
                  Bagikan ke TikTok
                </button>
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}









