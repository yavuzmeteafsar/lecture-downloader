<p align="center">
  <img src="docs/logo.svg" width="92" height="92" alt="Lecture Downloader logo">
</p>

<h1 align="center">Lecture Downloader</h1>

<p align="center">
  A Chrome extension that saves the Panopto lecture recordings you can already watch.<br>
  The lecture video, the camera or the screen recording, one click each.
</p>

<p align="center">
  <a href="https://github.com/yavuzmeteafsar/lecture-downloader/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/yavuzmeteafsar/lecture-downloader?label=download&color=2f8a3a"></a>
  <a href="https://github.com/yavuzmeteafsar/lecture-downloader/actions/workflows/ci.yml"><img alt="Tests" src="https://github.com/yavuzmeteafsar/lecture-downloader/actions/workflows/ci.yml/badge.svg"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-2f8a3a"></a>
</p>

<p align="center">
  <a href="https://github.com/yavuzmeteafsar/lecture-downloader/releases/latest/download/lecture-downloader.zip"><b>Download</b></a>
  &nbsp;·&nbsp; <a href="#install">Install</a>
  &nbsp;·&nbsp; <a href="#details">Details</a>
  &nbsp;·&nbsp; <a href="#türkçe">Türkçe</a>
</p>

<p align="center">
  <img src="docs/demo.gif" width="400" alt="A short tour with made-up data: a course's recordings, the three download options of one lecture, the screen recording saved, then Settings">
</p>

> [!NOTE]
> Lecture Downloader is a student project. It is not from Panopto or from any university, and they have nothing to do
> with it. It is tested on İzmir University of Economics' Panopto.

## Install

1. Download [lecture-downloader.zip](https://github.com/yavuzmeteafsar/lecture-downloader/releases/latest/download/lecture-downloader.zip)
   and unzip it. Keep the `lecture-downloader` folder somewhere it can stay, for example in Documents.
2. Open `chrome://extensions` and turn on *Developer mode* at the top right.
3. Click *Load unpacked* and choose the `lecture-downloader` folder.
4. Click the extension's icon (pin it from the puzzle piece if you can't see it), then the gear, and add your school's
   Panopto address. At İzmir University of Economics it is `panopto.ieu.edu.tr`. Chrome asks for permission for that
   site only.
5. Open a course's recordings in Panopto, directly or inside your LMS, and click the icon.

It works in Chrome and in other Chromium browsers (Edge, Brave, Arc). The Chrome Web Store doesn't have it.

To update, download the new zip and replace the files in the same folder, then click the reload arrow on the
extension's card in `chrome://extensions`. If you load it from another folder, Chrome treats it as a new extension
and you add your Panopto address again.

## What it does

- **Course list**: every recording in the course folder you have open, newest first, with its date and length.
- **Three downloads per lecture**: *Lecture video* (one MP4 with sound), *Camera* (with sound) and *Screen* (the
  slides, usually 1080p, no sound).
- **Search and Download all**: find a lecture by its name, or save the lecture video of every recording in the list.
- **Inside your LMS**: works when Panopto is embedded in another site.
- **Tidy files**: saved as `Downloads/<Course>/<Lecture> - Lecture.mp4` by Chrome's own download manager.
- **English or Turkish**, light or dark, following your browser.

<p align="center">
  <img src="docs/screenshots/popup.png" width="760" alt="The popup in dark and light mode with made-up data: a course's recordings and the three download options of one lecture">
</p>

## Your data

Lecture Downloader runs in your browser. There is no server and no account, and it sends nothing anywhere. It only
talks to the Panopto addresses you add, with the sign-in you already have there. [All the details](#privacy).

---

# Details

The rest of this page is for when you want the full story.

- [Features in detail](#features-in-detail)
- [Questions and fixes](#questions-and-fixes)
- [Privacy](#privacy)
- [How it works](#how-it-works)
- [Building, tests and contributing](#building-tests-and-contributing)
- [Disclaimer and license](#disclaimer-and-license)

## Features in detail

<details>
<summary><b>The list and the downloads</b></summary>

Open a course folder in Panopto and click the icon: the popup lists its recordings with a thumbnail, the date and the
length. Click one to see its downloads and their sizes. *Lecture video* is the single file Panopto makes for each
recording, with sound. *Camera* and *Screen* are the two streams the player shows, each in its best quality: the
camera has the sound, the screen usually doesn't. A tick shows when Chrome has started the download, and the line at
the bottom says the file's name.

On a single recording's page the popup opens that recording's downloads at once.

*Download all* saves the lecture video of every recording in the list (only the ones that match your search, if you
typed one). It asks once more before it starts.
</details>

<details>
<summary><b>Settings: your Panopto servers</b></summary>

The extension has no access to any site until you add one. The gear opens *Settings*, where you add your school's
Panopto address (you can paste a whole link, it keeps the address) and remove it again. Each address is a separate
Chrome permission, which you can also take back in `chrome://extensions`. When you are on a Panopto page, Settings
offers to add that address with one click.

If your LMS shows Panopto inside its own pages, add the Panopto address, not the LMS one, and reload any LMS tab that
was already open.

<p align="center">
  <img src="docs/screenshots/setup.png" width="760" alt="The first screen asking for a Panopto server, and Settings with one server added">
</p>
</details>

<details>
<summary><b>Language and appearance</b></summary>

The popup is in English or Turkish. It follows your browser's language, and the TR / EN switch at the top changes it.
Light and dark follow your system. It respects *Reduce motion*, *Reduce transparency* and *Increase contrast*.

<p align="center">
  <img src="docs/screenshots/popup-tr.png" width="760" alt="The popup and Settings in Turkish, with made-up data">
</p>
</details>

## Questions and fixes

<details>
<summary><b>Is this allowed?</b></summary>

Lecture Downloader uses your own Panopto sign-in and only gets what you could already watch in your browser. It does
not get around passwords or encryption, and it refuses a file that is encrypted. Recordings belong to your lecturers
and your university, and they often show other students, so keep what you download for your own studying and don't
share it. Follow your university's rules.
</details>

<details>
<summary><b>The popup says "No lecture page found"</b></summary>

Open a course folder or a recording in Panopto first. If the tab was open before you installed the extension or added
the address, reload the tab once. Check that the address in Settings is the Panopto one (at İEÜ
`panopto.ieu.edu.tr`), not your LMS.
</details>

<details>
<summary><b>A download option is grey</b></summary>

A lock means the file is encrypted, and the extension doesn't download it. An exclamation mark means the stream is in
a form it can't save as one file; the other options usually still work.
</details>

<details>
<summary><b>Chrome closed the popup when I added a server</b></summary>

That is Chrome's permission window taking the focus. The permission is still saved: open the popup again.
</details>

## Privacy

- There is no server and no account. Nothing is counted or sent anywhere.
- The extension talks only to the Panopto addresses you add in Settings, with the sign-in your browser already has
  there. It never sees or keeps your password.
- Settings (the language) are kept in your browser. Downloads go to your normal downloads folder.
- The permissions it asks for: *downloads* (to save the files), *scripting* and a permission for each Panopto address
  you add (to read the course list on those pages), *activeTab* (to offer the page you are on in Settings).

## How it works

A small script runs inside the Panopto pages you added. With your existing session it calls the same addresses
Panopto's own player uses (`Data.svc/GetSessions` for the list, `DeliveryInfo.aspx` for a recording) and finds one
MP4 file for each option:

- the lecture video is already a single MP4,
- the camera and screen playlists (HLS) point to one `fragmented.mp4` by byte ranges, so the whole file is
  downloaded directly.

Before it offers a file, it reads only the MP4's box headers with small range requests and refuses the file if it
finds encryption boxes (`encv`, `enca`, `pssh`, `tenc`, `sinf`, `schm`, `senc`) or an HLS `EXT-X-KEY`.

## Building, tests and contributing

There is nothing to build: the extension is the `extension` folder as it is.

```sh
python tests/e2e.py                     # loads the extension in Chromium against a made-up Panopto server
python scripts/readme_shots.py --gif    # this page's pictures, from made-up data
```

Both need `pip install playwright pillow` and `python -m playwright install chromium`.

<details>
<summary><b>More for developers</b></summary>

- Load `extension/` with *Load unpacked* while you work; the reload arrow on its card picks up your changes.
- Releases are built by GitHub Actions: pushing a version tag such as `v1.3.0` (it must match `extension/manifest.json`)
  zips the extension and attaches `lecture-downloader-<version>.zip`, `lecture-downloader.zip` and `SHA256SUMS.txt`
  to a draft release. `releases/latest/download/lecture-downloader.zip` always gets the newest one.

| Part | Files |
|---|---|
| Talking to Panopto | `extension/content.js` |
| Popup and Settings | `extension/popup.html`, `extension/popup.js` |
| Permissions and the page script | `extension/background.js`, `extension/manifest.json` |
| Texts | `extension/popup.js` (popup), `extension/_locales/` (name and description) |

</details>

Issues and pull requests are welcome; [CONTRIBUTING.md](CONTRIBUTING.md) explains how to start. Never put real
student data, passwords, course names or lecture recordings in issues, tests or screenshots. Report security problems
privately, as [SECURITY.md](SECURITY.md) describes.

## Disclaimer and license

Lecture Downloader is an independent project. It isn't affiliated with, endorsed by or supported by Panopto or any
university; Panopto's name is only used to say what the extension works with. It's provided as is, without any
warranty, and its authors aren't responsible for how it's used.

Lecture Downloader is released under the [MIT License](LICENSE).

---

# Türkçe

<p align="center">
  Panopto'da zaten izleyebildiğin ders kayıtlarını kaydeden bir Chrome eklentisi.<br>
  Ders videosu, kamera ya da ekran kaydı, her biri tek tıkla.
</p>

> [!NOTE]
> Lecture Downloader bir öğrenci projesidir. Panopto'nun ya da herhangi bir üniversitenin ürünü değildir ve onlarla bir
> ilgisi yoktur. İzmir Ekonomi Üniversitesi'nin Panopto'sunda test edilmiştir.

## Kurulum

1. [lecture-downloader.zip](https://github.com/yavuzmeteafsar/lecture-downloader/releases/latest/download/lecture-downloader.zip)
   dosyasını indir ve aç. `lecture-downloader` klasörünü kalıcı duracağı bir yere koy, örneğin Belgeler'e.
2. `chrome://extensions` sayfasını aç ve sağ üstten *Geliştirici modu*'nu aç.
3. *Paketlenmemiş öğe yükle*'ye tıkla ve `lecture-downloader` klasörünü seç.
4. Eklentinin simgesine tıkla (görünmüyorsa yapboz parçasından sabitle), sonra dişliye bas ve okulunun Panopto
   adresini ekle. İzmir Ekonomi Üniversitesi'nde bu adres `panopto.ieu.edu.tr`. Chrome sadece o site için izin ister.
5. Panopto'da bir dersin kayıtlarını aç, doğrudan ya da LMS'in içinde, ve simgeye tıkla.

Chrome'da ve diğer Chromium tarayıcılarda (Edge, Brave, Arc) çalışır. Chrome Web Mağazası'nda yoktur.

Güncellemek için yeni zip'i indir ve aynı klasördeki dosyaların üzerine kopyala, sonra `chrome://extensions`'ta
eklentinin kartındaki yenile okuna bas. Başka bir klasörden yüklersen Chrome onu yeni bir eklenti sayar ve Panopto
adresini yeniden eklersin.

## Ne yapar

- **Ders listesi**: açık olan ders klasöründeki bütün kayıtlar, en yenisi üstte, tarihi ve süresiyle.
- **Her ders için üç indirme**: *Ders videosu* (sesli tek MP4), *Kamera* (sesli) ve *Ekran* (slaytlar, genelde
  1080p, sessiz).
- **Arama ve Hepsini indir**: bir dersi adıyla bul ya da listedeki her kaydın ders videosunu kaydet.
- **LMS'in içinde**: Panopto başka bir sitenin içine gömülüyken de çalışır.
- **Düzenli dosyalar**: Chrome'un kendi indirme yöneticisiyle `İndirilenler/<Ders>/<Kayıt> - Ders.mp4` olarak
  kaydedilir.
- **İngilizce ya da Türkçe**, açık ya da koyu, tarayıcına göre.

## Verilerin

Lecture Downloader tarayıcında çalışır. Sunucusu ve hesabı yoktur, hiçbir yere bir şey göndermez. Sadece eklediğin
Panopto adresleriyle, orada zaten açık olan oturumunla konuşur. [Bütün ayrıntılar](#gizlilik).

---

# Ayrıntılar

Sayfanın geri kalanı her şeyi merak ettiğinde içindir.

## Özelliklerin ayrıntısı

<details>
<summary><b>Liste ve indirmeler</b></summary>

Panopto'da bir ders klasörü aç ve simgeye tıkla: açılan pencere kayıtları küçük resmi, tarihi ve süresiyle listeler.
Birine tıklayınca indirme seçeneklerini ve boyutlarını görürsün. *Ders videosu*, Panopto'nun her kayıt için yaptığı
sesli tek dosyadır. *Kamera* ve *Ekran*, oynatıcının gösterdiği iki akıştır, her biri en iyi kalitesinde: ses
kameradadır, ekranda genelde ses yoktur. Chrome indirmeyi başlatınca bir onay işareti çıkar ve alttaki satır dosyanın
adını yazar.

Tek bir kaydın sayfasındayken pencere o kaydın indirmelerini hemen açar.

*Hepsini indir* listedeki her kaydın ders videosunu kaydeder (arama yaptıysan sadece eşleşenleri). Başlamadan önce
bir kez daha sorar.
</details>

<details>
<summary><b>Ayarlar: Panopto sunucuların</b></summary>

Sen bir site ekleyene kadar eklentinin hiçbir siteye erişimi yoktur. Dişli *Ayarlar*'ı açar. Orada okulunun Panopto
adresini eklersin (bütün bir linki yapıştırabilirsin, adresi kendisi ayıklar) ve yeniden kaldırırsın. Her adres ayrı
bir Chrome iznidir, bunu `chrome://extensions`'tan da geri alabilirsin. Bir Panopto sayfasındayken Ayarlar o adresi
tek tıkla eklemeyi önerir.

LMS'in Panopto'yu kendi sayfalarının içinde gösteriyorsa LMS'in değil Panopto'nun adresini ekle ve önceden açık olan
LMS sekmelerini bir kez yenile.
</details>

<details>
<summary><b>Dil ve görünüm</b></summary>

Pencere İngilizce ya da Türkçedir. Tarayıcının diline göre açılır, üstteki TR / EN düğmesi değiştirir. Açık ve koyu
tema sistemini takip eder. *Hareketi azalt*, *Şeffaflığı azalt* ve *Kontrastı artır* ayarlarına uyar.
</details>

## Sorular ve çözümler

<details>
<summary><b>Buna izin var mı?</b></summary>

Lecture Downloader senin kendi Panopto oturumunu kullanır ve sadece tarayıcında zaten izleyebildiğin şeyleri alır.
Şifreleri ya da şifrelemeyi aşmaz, şifreli bir dosyayı indirmeyi reddeder. Kayıtlar hocalarına ve üniversitene aittir
ve çoğu zaman başka öğrencileri de gösterir. O yüzden indirdiklerini kendi çalışman için tut ve paylaşma.
Üniversitenin kurallarına uy.
</details>

<details>
<summary><b>Pencere "Ders sayfası bulunamadı" diyor</b></summary>

Önce Panopto'da bir ders klasörü ya da kayıt aç. Sekme, eklentiyi kurmadan ya da adresi eklemeden önce açıksa bir kez
yenile. Ayarlar'daki adresin LMS'in değil Panopto'nun adresi olduğunu kontrol et (İEÜ'de `panopto.ieu.edu.tr`).
</details>

<details>
<summary><b>Bir indirme seçeneği gri</b></summary>

Kilit, dosyanın şifreli olduğunu gösterir ve eklenti onu indirmez. Ünlem, akışın tek dosya olarak kaydedemediği bir
biçimde olduğunu gösterir. Diğer seçenekler genelde yine çalışır.
</details>

<details>
<summary><b>Sunucu eklerken Chrome pencereyi kapattı</b></summary>

Bu, Chrome'un izin penceresinin öne gelmesidir. İzin yine de kaydedilir: pencereyi tekrar aç.
</details>

## Gizlilik

- Sunucu ve hesap yoktur. Hiçbir şey sayılmaz ya da bir yere gönderilmez.
- Eklenti sadece Ayarlar'da eklediğin Panopto adresleriyle, tarayıcında orada zaten açık olan oturumla konuşur.
  Şifreni hiç görmez ve saklamaz.
- Ayarlar (dil) tarayıcında tutulur. İndirmeler normal indirme klasörüne gider.
- İstediği izinler: *downloads* (dosyaları kaydetmek için), *scripting* ve eklediğin her Panopto adresi için bir izin
  (o sayfalarda ders listesini okumak için), *activeTab* (Ayarlar'da bulunduğun sayfayı önermek için).

## Nasıl çalışır

Eklediğin Panopto sayfalarının içinde küçük bir script çalışır. Mevcut oturumunla Panopto'nun kendi oynatıcısının
kullandığı adresleri çağırır (liste için `Data.svc/GetSessions`, bir kayıt için `DeliveryInfo.aspx`) ve her seçenek
için tek bir MP4 dosyası bulur:

- ders videosu zaten tek bir MP4'tür,
- kamera ve ekran oynatma listeleri (HLS) bayt aralıklarıyla tek bir `fragmented.mp4`'ü gösterir, bu yüzden dosyanın
  tamamı doğrudan indirilir.

Bir dosyayı sunmadan önce küçük aralık istekleriyle sadece MP4'ün kutu başlıklarını okur ve şifreleme kutuları
(`encv`, `enca`, `pssh`, `tenc`, `sinf`, `schm`, `senc`) ya da bir HLS `EXT-X-KEY` bulursa dosyayı reddeder.

## Geliştirme, testler ve katkı

Derlenecek bir şey yoktur: eklenti, `extension` klasörünün kendisidir.

```sh
python tests/e2e.py                     # eklentiyi Chromium'da uydurma bir Panopto sunucusuna karşı yükler
python scripts/readme_shots.py --gif    # bu sayfanın resimleri, uydurma verilerle
```

İkisi için de `pip install playwright pillow` ve `python -m playwright install chromium` gerekir.

<details>
<summary><b>Geliştiriciler için daha fazlası</b></summary>

- Çalışırken `extension/` klasörünü *Paketlenmemiş öğe yükle* ile yükle. Kartındaki yenile oku değişikliklerini alır.
- Sürümleri GitHub Actions hazırlar: `v1.3.0` gibi bir sürüm etiketi push etmek (`extension/manifest.json` ile aynı
  olmalı) eklentiyi zipler ve `lecture-downloader-<sürüm>.zip`, `lecture-downloader.zip` ve `SHA256SUMS.txt`
  dosyalarını taslak bir release'e ekler. `releases/latest/download/lecture-downloader.zip` her zaman en yenisini
  indirir.

| Bölüm | Dosyalar |
|---|---|
| Panopto ile konuşma | `extension/content.js` |
| Pencere ve Ayarlar | `extension/popup.html`, `extension/popup.js` |
| İzinler ve sayfa scripti | `extension/background.js`, `extension/manifest.json` |
| Metinler | `extension/popup.js` (pencere), `extension/_locales/` (ad ve açıklama) |

</details>

Issue ve pull request'ler açıktır, [CONTRIBUTING.md](CONTRIBUTING.md) nasıl başlayacağını anlatır. Issue'lara,
testlere ya da ekran görüntülerine asla gerçek öğrenci verisi, şifre, ders adı ya da ders kaydı koyma. Güvenlik
sorunlarını [SECURITY.md](SECURITY.md)'de anlatıldığı gibi gizli olarak bildir.

## Sorumluluk reddi ve lisans

Lecture Downloader bağımsız bir projedir. Panopto ya da herhangi bir üniversiteyle bağlantılı değildir, onlar
tarafından onaylanmamış ya da desteklenmemiştir. Panopto'nun adı yalnızca eklentinin neyle çalıştığını söylemek için
kullanılır. Olduğu gibi, hiçbir garanti olmadan sunulur ve yazarları nasıl kullanıldığından sorumlu değildir.

Lecture Downloader [MIT Lisansı](LICENSE) ile yayınlanmıştır.
