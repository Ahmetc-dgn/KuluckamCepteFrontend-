# Temiz Kurulum Talimatları

## Node Modules Temizleme ve Yeniden Yükleme

### Adım 1: Metro Bundler'ı Durdurun
Terminal'de `Ctrl + C` ile durdurun.

### Adım 2: Node Modules ve Cache Temizle

```bash
cd Kuluckamobilapp

# Windows'ta:
rmdir /s /q node_modules
del package-lock.json

# Sonra temiz kurulum:
npm install
```

### Adım 3: Expo Cache Temizle

```bash
npx expo start --clear
```

## Gerekli Paketler (package.json'da zaten var)

- @react-native-async-storage/async-storage (Token saklama)
- expo-router (Navigation)
- expo-image (Logo için)
- react-native (Core)
- Tüm diğer Expo paketleri (gerekli)

## Gereksiz Paketler (Kaldırıldı)

- expo-linear-gradient (Artık kullanılmıyor)

