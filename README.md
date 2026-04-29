# NEXUS - Gelişmiş Donanım Yönetim Sistemi 🚀

NEXUS, oyuncu dizüstü bilgisayarlarının (Gaming Laptop) performans, termal durum ve güç limitlerini (SPL/SPPT) yönetmek amacıyla geliştirilmiş **Full-Stack** bir web uygulamasıdır. 

Bu proje, C# tarafında **Nesne Yönelimli Programlama (OOP)** prensiplerinin (Kalıtım, Çok Biçimlilik, Soyutlama, Arayüzler) modern bir RESTful API mimarisiyle nasıl entegre edileceğini ve React tabanlı dinamik bir önyüz ile nasıl konuşturulacağını göstermek amacıyla tasarlanmıştır.

## ✨ Özellikler

* **Dinamik Termal Motor:** Güç Limiti (W), Fan Devri (RPM) ve GPU Saat Hızı (MHz) değerlerine göre anlık işlemci sıcaklığını hesaplayan özel C# algoritması.
* **Termal Darboğaz (Throttling) Koruması:** Sıcaklıkların fizik kurallarına uygun olarak 30°C altına düşmesini veya 99°C'yi aşmasını engelleyen güvenlik mantığı.
* **Premium React Önyüzü:** "Dark Mode" odaklı, interaktif kaydırıcılara (slider) ve gerçek zamanlı renk değiştiren sensör göstergelerine sahip modern UI.
* **RESTful İletişim:** CORS politikaları ayarlanmış, temiz uç noktalara (endpoints) sahip .NET Web API.

## 🛠️ Teknolojiler ve Mimari

**Frontend:**
* React.js (Hooks: `useState`, `useEffect`)
* Axios (HTTP İstekleri)
* Vanilla CSS / Inline Styling

**Backend (C# .NET Web API):**
* **Abstract Class (Soyut Sınıflar):** Tüm cihazların temelini oluşturan `Device.cs` sınıfı.
* **Interface (Arayüzler):** Donanım kontrol metotlarını zorunlu kılan `IPerformanceControl` arayüzü.
* **Inheritance (Kalıtım):** Temel cihaz sınıfından miras alan `GamingLaptop` nesnesi.
* **Polymorphism (Çok Biçimlilik):** Alt sınıflarda ezilen (override) `GetStatus()` metodu.
* **Service Pattern:** Veri yönetimi ve iş mantığını API Controller'ından izole eden `DeviceService` yapısı.

## 🚀 Kurulum ve Çalıştırma

Projeyi yerel ortamınızda çalıştırmak için aşağıdaki adımları izleyin:

### 1. Backend (C# API) Kurulumu
1. Terminalde `backend` klasörüne gidin.
2. Gerekli paketleri geri yükleyin ve API'yi başlatın:
   ```bash
   dotnet restore
   dotnet run
<img width="1658" height="904" alt="Ekran görüntüsü 2026-04-28 143215" src="https://github.com/user-attachments/assets/5f458cdb-8f69-49ad-b0c2-cf8854ed0bd7" />
