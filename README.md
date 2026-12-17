# İyi ki Doğdun Abim! ✨

Bekir'in ağzından, Kadir Boran'ın doğum günü için anlatılan, tamamen tarafsız (!) bir kardeş masalı.
10 sahnelik, animasyonlu ve etkileşimli bir masal kitabı.

## Çalıştırma

Proje saf HTML + CSS + ES Modules'tir; derleme adımı yoktur.

- **GitHub Pages:** Depo ayarlarında *Pages → Deploy from a branch* seçip kök klasörü (`/`) yayınlaman yeterli.
- **Yerelde:** ES modülleri `file://` üzerinden açılamadığı için küçük bir sunucu gerekir:

  ```bash
  python3 -m http.server 8000
  # sonra http://localhost:8000 adresini aç
  ```

Belirli bir sahneye doğrudan gitmek için adresin sonuna `#sahne-4` gibi bir ek yazabilirsin.

## Gezinme

- **Önceki / Sonraki** butonları, üstteki **yıldızlı ilerleme çubuğu**
- Mobilde **sağa/sola kaydırma**
- Klavyede **← / →** ve **Boşluk**
- Sağ üstteki **🔊 / 🔇** butonu müziği açıp kapatır (müzik "Masalı Başlat" ile başlar)
- Sahne 4'te sahneye dokununca dil yeniden uzar; Sahne 8'de iksir şişesine dokununca abi yeniden fırlar

## Dosya yapısı

```
index.html
css/theme.css          palet, parşömen/gece dokusu, tipografi, responsive yerleşim
css/animations.css     nefes, göz kırpma, geçişler ve sahne koreografileri
js/main.js             sahne yöneticisi, gezinme, tema fazı, kutlama parçacıkları
js/audio.js            Web Audio API ile dosyasız masal arpı ve müzik kutusu
js/scenes/shared.js    ortak karakterler (abi, Bekir, bebek, bisiklet) ve süslemeler
js/scenes/scene01.js … scene10.js
```
