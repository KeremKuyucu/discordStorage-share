import {
  CheckCircle2,
  Download,
  Eye,
  FolderTree,
  HardDrive,
  Info,
  KeyRound,
  Layers,
  Link2,
  MonitorSmartphone,
  RefreshCw,
  ShieldCheck,
} from "lucide-react"
import {
  APP_VERSION,
  Backdrop,
  Footer,
  GITHUB_RELEASES,
  GITHUB_REPO,
  GitHubIcon,
  Nav,
} from "@/components/site/chrome"
import IdLookup from "@/components/site/id-lookup"

export default function HomePage() {
  return (
    <>
      <Backdrop />
      <div className="page">
        <Nav />

        {/* ─────────────── Hero ─────────────── */}
        <section className="hero">
          <div className="wrap">
            <div className="hero__copy fade-up">
              <a
                href={GITHUB_RELEASES}
                target="_blank"
                rel="noopener noreferrer"
                className="release-pill"
              >
                <span className="release-pill__badge">v{APP_VERSION}</span>
                Windows 10+ ve Android 10+ için yayında →
              </a>

              <h1 className="hero__title">
                Discord sunucunu{" "}
                <span className="hero__accent">bulut sürücüne</span> dönüştür.
              </h1>

              <p className="hero__lead">
                DiscordStorage, kendi özel Discord sunucunu tanıdık bir{" "}
                <strong>klasör ve dosya yöneticisi</strong> olarak kullanmanı sağlar. Büyük
                dosyaları parçalar, SHA-256 ile doğrular ve tek linkle paylaşır.
              </p>

              <div className="hero__ctas">
                <a
                  href={GITHUB_RELEASES}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--lg"
                >
                  <Download size={18} />
                  Uygulamayı İndir
                </a>
                <a href="#link-ac" className="btn btn--secondary btn--lg">
                  <Link2 size={18} />
                  Paylaşım Linki Aç
                </a>
              </div>

              <div className="hero__facts">
                <span>
                  <CheckCircle2 size={15} /> Windows &amp; Android
                </span>
                <span>
                  <CheckCircle2 size={15} /> SHA-256 bütünlük doğrulama
                </span>
                <span>
                  <CheckCircle2 size={15} /> GPL-3.0 açık kaynak
                </span>
              </div>
            </div>

            {/* Real desktop app showcase */}
            <div className="showcase fade-up">
              <div className="showcase__glow" aria-hidden="true" />
              <div className="showcase__frame">
                <img
                  src="/app-screenshot.png"
                  alt="DiscordStorage masaüstü uygulaması — klasörler, arama ve dosya listesi görünümü"
                  width={1050}
                  height={740}
                  className="showcase__img"
                />
              </div>

              <div className="showcase__strip">
                <div className="spec-chip">
                  <div className="spec-chip__icon">
                    <Layers size={17} />
                  </div>
                  <div>
                    <div className="spec-chip__title">~20 MB devamlı parçalama</div>
                    <div className="spec-chip__sub">Yarım kalan yükleme kaldığı yerden sürer</div>
                  </div>
                </div>
                <div className="spec-chip">
                  <div className="spec-chip__icon">
                    <RefreshCw size={17} />
                  </div>
                  <div>
                    <div className="spec-chip__title">Çoklu cihaz senkronizasyonu</div>
                    <div className="spec-chip__sub">PC ve Android değişiklikleri 3 yönlü birleşir</div>
                  </div>
                </div>
                <div className="spec-chip">
                  <div className="spec-chip__icon">
                    <ShieldCheck size={17} />
                  </div>
                  <div>
                    <div className="spec-chip__title">Yerel şifreli token</div>
                    <div className="spec-chip__sub">Windows DPAPI ve Android Keystore koruması</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────────── Share Link Opener ─────────────── */}
        <section className="lookup-section" id="link-ac">
          <div className="wrap">
            <div className="lookup">
              <div>
                <h2 className="lookup__title">Paylaşım linki veya dosya ID&apos;si mi aldın?</h2>
                <p className="lookup__desc">
                  Sana gönderilen linki ya da mesaj ID&apos;sini yapıştır; indirme sayfasına geçip
                  doğrudan uygulamada açalım.
                </p>
              </div>
              <IdLookup />
            </div>
          </div>
        </section>

        {/* ─────────────── How it works ─────────────── */}
        <section className="section" id="nasil-calisir">
          <div className="wrap">
            <div className="section__head">
              <span className="eyebrow">Mimari</span>
              <h2 className="section__title">Üç adımda kur, yükle ve paylaş.</h2>
              <p className="section__lead">
                Dosya verileri kendi Discord sunucundaki gizli kanallarda saklanır; bu portal
                yalnızca geçici paylaşım bağlantılarını yönlendirir.
              </p>
            </div>

            <div className="steps">
              <article className="step">
                <div className="step__top">
                  <div className="step__icon">
                    <KeyRound size={19} />
                  </div>
                  <span className="step__num">01</span>
                </div>
                <h3>Tek token ile kurulum</h3>
                <p>
                  Discord bot token&apos;ını Ayarlar&apos;a yapıştırıp Bağlan&apos;a bas. Uygulama
                  özel sunucunda <strong>DiscordStorage</strong> kategorisini ve iki kanalını
                  otomatik bulur ya da oluşturur.
                </p>
                <div className="step__code">#discord-storage-uploads</div>
              </article>

              <article className="step">
                <div className="step__top">
                  <div className="step__icon">
                    <HardDrive size={19} />
                  </div>
                  <span className="step__num">02</span>
                </div>
                <h3>Parçalı yükleme ve doğrulama</h3>
                <p>
                  20 MB altındaki dosyalar tek mesajda gider; büyük dosyalar ~20 MB parçalara
                  ayrılır. İndirme sırasında parçalar birleştirilip akış halinde SHA-256 ile
                  doğrulanır.
                </p>
                <div className="step__code">20 MB parça · SHA-256 doğrulama</div>
              </article>

              <article className="step">
                <div className="step__top">
                  <div className="step__icon">
                    <Link2 size={19} />
                  </div>
                  <span className="step__num">03</span>
                </div>
                <h3>Tek linkle paylaşım</h3>
                <p>
                  Bir dosyada Paylaş&apos;a bastığında geçici bir manifest linki oluşur. Alıcı linke
                  tıkladığında Windows&apos;ta özel protokolle, Android&apos;de doğrudan uygulama
                  açılır.
                </p>
                <div className="step__code">discordstorage://&lt;mesaj-id&gt;</div>
              </article>
            </div>
          </div>
        </section>

        {/* ─────────────── Features ─────────────── */}
        <section className="section" id="ozellikler" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="section__head">
              <span className="eyebrow">Özellikler</span>
              <h2 className="section__title">Gerçek bir masaüstü ve mobil sürücü gibi.</h2>
              <p className="section__lead">
                Ham Discord mesajlarıyla uğraşmadan dosyalarını klasörle, önizle ve cihazların
                arasında eşitle.
              </p>
            </div>

            <div className="features">
              <article className="feature">
                <div className="feature__head">
                  <div className="feature__icon">
                    <FolderTree size={18} />
                  </div>
                  <h3>Sanal dosya sistemi</h3>
                </div>
                <p>
                  İç içe klasörler oluştur, sürükle-bırak ile taşı, tüm klasörlerde ara, sırayı
                  düzenle ve silinen kayıtları &ldquo;Eksik dosyaları bul&rdquo; ile kurtar.
                </p>
              </article>

              <article className="feature">
                <div className="feature__head">
                  <div className="feature__icon">
                    <Eye size={18} />
                  </div>
                  <h3>Uygulama içi önizleme</h3>
                </div>
                <p>
                  50 MB&apos;a kadar görselleri ve 10 MB&apos;a kadar metin dosyalarını indirmeden
                  aç. 500 MB yerel önbellek sayesinde tekrar açarken Discord&apos;a istek atmaz.
                </p>
              </article>

              <article className="feature">
                <div className="feature__head">
                  <div className="feature__icon">
                    <RefreshCw size={18} />
                  </div>
                  <h3>3 yönlü cihaz eşitleme</h3>
                </div>
                <p>
                  Aynı botu birden fazla bilgisayar ve telefonda kullan. Eşzamanlı veya çevrimdışı
                  klasör değişiklikleri birbirini ezmeden birleştirilir.
                </p>
              </article>

              <article className="feature">
                <div className="feature__head">
                  <div className="feature__icon">
                    <MonitorSmartphone size={18} />
                  </div>
                  <h3>Windows ve Android</h3>
                </div>
                <p>
                  Windows 10/11 için yönetici izni gerektirmeyen kurulum paketi ve Android 10+ için
                  doğrudan paylaşım linki destekli APK.
                </p>
              </article>

              <article className="feature">
                <div className="feature__head">
                  <div className="feature__icon">
                    <ShieldCheck size={18} />
                  </div>
                  <h3>Şifreli token, kontrol sende</h3>
                </div>
                <p>
                  Bot token&apos;ın Windows&apos;ta DPAPI, Android&apos;de Keystore ile şifrelenir.
                  Dosyaların yalnızca kendi seçtiğin sunucuda durur.
                </p>
              </article>

              <article className="feature">
                <div className="feature__head">
                  <div className="feature__icon">
                    <Layers size={18} />
                  </div>
                  <h3>Aktarım kuyruğu ve devam</h3>
                </div>
                <p>
                  Yükleme, indirme ve paylaşımları hız (MB/sn) ve kalan süreyle takip et. Kesilen
                  yüklemeler aynı dosyayı seçtiğinde kaldığı parçadan devam eder.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ─────────────── CTA & Honest Disclaimer ─────────────── */}
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="cta-box">
              <span className="eyebrow">v{APP_VERSION}</span>
              <h2 className="section__title">Denemeye hazır mısın?</h2>
              <p className="section__lead" style={{ maxWidth: 480, margin: "12px auto 0" }}>
                Windows kurulum dosyasını ya da Android APK paketini GitHub Releases üzerinden
                ücretsiz indir.
              </p>

              <div className="cta-box__platforms">
                <a
                  href={GITHUB_RELEASES}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--lg"
                >
                  <Download size={18} />
                  GitHub&apos;dan İndir
                </a>
                <a
                  href={GITHUB_REPO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary btn--lg"
                >
                  <GitHubIcon width={17} height={17} />
                  Kaynak Kodu İncele
                </a>
              </div>
            </div>

            <div className="disclaimer">
              <Info size={16} />
              <p>
                <strong>Deneysel ve açık kaynaklı proje:</strong> Discord gerçek zamanlı bir
                iletişim platformudur, resmi bir bulut depolama servisi değildir. Kritik, gizli veya
                yeri doldurulamaz dosyalar için ayrıca yedek bulundurman önerilir. Paylaşım
                linklerindeki Discord CDN bağlantıları birkaç gün sonra geçerliliğini yitirir.
              </p>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  )
}
