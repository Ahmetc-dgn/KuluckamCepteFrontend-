# Authentication Setup

## Özellikler

✅ Login Ekranı
✅ Register Ekranı  
✅ Yuvarlak Logo Component
✅ Token Yönetimi (AsyncStorage)
✅ Auth Context/Hook
✅ API Servisleri
✅ Başarılı giriş sonrası beyaz ana ekran

## API Yapılandırması

Backend API URL'ini `constants/api.ts` dosyasında düzenleyin:

```typescript
export const API_BASE_URL = __DEV__ 
  ? 'http://localhost:5269' // Development
  : 'https://your-production-url.com'; // Production
```

### Platform'a Göre URL:

- **Android Emulator**: `http://10.0.2.2:5269`
- **iOS Simulator**: `http://localhost:5269`
- **Fiziksel Cihaz**: `http://[Bilgisayarınızın-IP-Adresi]:5269`

## Kullanım

### 1. Backend'i Başlatın

```bash
cd WebApplication1
dotnet run
```

Backend `http://localhost:5269` adresinde çalışmalı.

### 2. Mobil Uygulamayı Başlatın

```bash
cd Kuluckamobilapp
npm start
```

### 3. Test Edin

1. Uygulama açıldığında Login ekranı görünecek
2. "Kayıt Ol" butonuna tıklayarak yeni hesap oluşturun
3. Giriş yaptıktan sonra beyaz ana ekrana yönlendirileceksiniz

## Dosya Yapısı

```
Kuluckamobilapp/
├── app/
│   ├── (auth)/
│   │   ├── login.tsx          # Login ekranı
│   │   ├── register.tsx        # Register ekranı
│   │   └── _layout.tsx         # Auth layout
│   ├── (tabs)/
│   │   └── index.tsx           # Ana ekran (beyaz)
│   └── _layout.tsx              # Root layout (AuthProvider ile)
├── components/
│   └── Logo.tsx                # Yuvarlak logo component
├── contexts/
│   └── AuthContext.tsx          # Auth state management
├── services/
│   ├── api.ts                   # API client
│   └── authService.ts           # Auth API calls
└── constants/
    └── api.ts                   # API configuration
```

## API Endpoints

- **POST** `/api/Auth/register` - Kullanıcı kaydı
- **POST** `/api/Auth/login` - Kullanıcı girişi

Her iki endpoint de `AccessToken` döndürür:
```typescript
{
  token: string;
  expiration: string;
}
```

## Token Yönetimi

Token AsyncStorage'da saklanır ve otomatik olarak:
- Login/Register sonrası kaydedilir
- Uygulama açılışında yüklenir
- Logout sonrası silinir

## Notlar

- HTTPS yerine HTTP kullanıyoruz (development için)
- Production'da HTTPS kullanılmalı
- Token expiration kontrolü eklenebilir
- Error handling mevcut

