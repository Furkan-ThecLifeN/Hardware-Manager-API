# 💻 Hardware Manager API

A simple ASP.NET Core Web API for managing gaming laptop performance profiles.

## 🚀 Features

- 🔋 Power Limit Control
- 🌪 Fan Curve Adjustment
- 🎮 Target FPS Configuration
- ⚡ GPU Clock Offset (Overclocking)
- 🌈 RGB Mode Control
- 🌡 Dynamic Thermal Calculation System

---

## 🧠 How It Works

The system simulates thermal behavior based on hardware settings:

- Every **10W power** → increases temperature
- Every **50 MHz GPU offset** → increases temperature
- Every **400 RPM fan speed** → decreases temperature
- Minimum temperature is limited to **30°C**

All calculations are applied via:

<img width="1658" height="904" alt="Ekran görüntüsü 2026-04-28 143215" src="https://github.com/user-attachments/assets/5f458cdb-8f69-49ad-b0c2-cf8854ed0bd7" />
