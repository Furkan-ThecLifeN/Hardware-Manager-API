import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [devices, setDevices] = useState([]);
  // Her cihazın form state'ini tutmak için
  const [controls, setControls] = useState({});

  const API_URL = "http://localhost:5192/api/hardware";

  useEffect(() => {
    fetchDevices();
  }, []);

  const fetchDevices = async () => {
    try {
      const response = await axios.get(API_URL);
      setDevices(response.data);
      
      // Gelen verilere göre slider başlangıç değerlerini ayarla
      const initialControls = {};
      response.data.forEach(dev => {
        initialControls[dev.id] = {
          powerLimit: dev.powerLimitWatts || 15,
          fanRPM: dev.fanRPM || 2000,
          gpuClockOffset: dev.gpuClockOffset || 0,
          rgbMode: dev.rgbMode || "Static Red"
        };
      });
      setControls(initialControls);
    } catch (error) {
      console.error("API'ye ulaşılamadı:", error);
    }
  };

  const handleControlChange = (id, field, value) => {
    setControls(prev => ({
      ...prev,
      [id]: { ...prev[id], [field]: value }
    }));
  };

  const handleApply = async (id) => {
    try {
      await axios.post(`${API_URL}/update`, {
        id: id,
        powerLimit: parseInt(controls[id].powerLimit),
        fanRPM: parseInt(controls[id].fanRPM),
        gpuClockOffset: parseInt(controls[id].gpuClockOffset),
        rgbMode: controls[id].rgbMode
      });
      fetchDevices(); // Güncel sıcaklığı ve durumu backend'den geri al
    } catch (error) {
      console.error("Güncelleme hatası:", error);
    }
  };

  return (
    <div style={{ backgroundColor: '#09090b', minHeight: '100vh', color: '#e4e4e7', padding: '40px', fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif' }}>
      
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <header style={{ borderBottom: '1px solid #27272a', paddingBottom: '20px', marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ margin: 0, color: '#f43f5e', fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-1px' }}>TEST</h1>
            <p style={{ margin: '5px 0 0 0', color: '#a1a1aa', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Gelişmiş Donanım Yöneticisi</p>
          </div>
          <div style={{ backgroundColor: '#18181b', padding: '10px 20px', borderRadius: '20px', border: '1px solid #27272a', fontSize: '0.85rem' }}>
            Sistem Durumu: <span style={{ color: '#10b981', fontWeight: 'bold' }}>Çevrimiçi</span>
          </div>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '30px' }}>
          {devices.map(device => controls[device.id] && (
            <div key={device.id} style={{ backgroundColor: '#18181b', borderRadius: '16px', padding: '30px', border: '1px solid #27272a', boxShadow: '0 20px 40px rgba(0,0,0,0.4)', position: 'relative', overflow: 'hidden' }}>
              
              {/* Premium Glow Efekti */}
              <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '150px', height: '150px', backgroundColor: '#f43f5e', filter: 'blur(80px)', opacity: '0.15', borderRadius: '50%' }}></div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '600' }}>{device.name}</h2>
                <span style={{ backgroundColor: '#3f3f46', padding: '4px 10px', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                  HEDEF: {device.targetFPS} FPS
                </span>
              </div>

              {/* Termal Gösterge Bölümü */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', backgroundColor: '#09090b', padding: '20px', borderRadius: '12px', marginBottom: '30px', border: '1px solid #27272a' }}>
                <div style={{ flex: 1 }}>
                  <p style={{ margin: '0 0 5px 0', color: '#a1a1aa', fontSize: '0.85rem' }}>SENSÖR SICAKLIĞI</p>
                  <p style={{ margin: 0, fontSize: '2.5rem', fontWeight: 'bold', color: device.currentTemperature > 75 ? '#ef4444' : device.currentTemperature > 60 ? '#f59e0b' : '#10b981' }}>
                    {device.currentTemperature}°C
                  </p>
                </div>
                <div style={{ flex: 1, textAlign: 'right' }}>
                  <p style={{ margin: '0 0 5px 0', color: '#a1a1aa', fontSize: '0.85rem' }}>AKTİF RGB MODU</p>
                  <p style={{ margin: 0, fontSize: '1.1rem', fontWeight: '500', color: '#e4e4e7' }}>{device.rgbMode}</p>
                </div>
              </div>

              {/* Kontrol Paneli (Sliderlar) */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                
                {/* SPL / SPPT Slider */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <label style={{ fontSize: '0.85rem', color: '#a1a1aa', fontWeight: '600' }}>Platform Güç Limiti (SPL)</label>
                    <span style={{ color: '#f43f5e', fontWeight: 'bold' }}>{controls[device.id].powerLimit} W</span>
                  </div>
                  <input 
                    type="range" min="15" max="115" step="5"
                    value={controls[device.id].powerLimit}
                    onChange={(e) => handleControlChange(device.id, 'powerLimit', e.target.value)}
                    style={{ width: '100%', accentColor: '#f43f5e', cursor: 'pointer' }}
                  />
                </div>

                {/* Fan Hızı Slider */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <label style={{ fontSize: '0.85rem', color: '#a1a1aa', fontWeight: '600' }}>Fan Eğrisi / RPM</label>
                    <span style={{ color: '#3b82f6', fontWeight: 'bold' }}>{controls[device.id].fanRPM} RPM</span>
                  </div>
                  <input 
                    type="range" min="1500" max="6000" step="100"
                    value={controls[device.id].fanRPM}
                    onChange={(e) => handleControlChange(device.id, 'fanRPM', e.target.value)}
                    style={{ width: '100%', accentColor: '#3b82f6', cursor: 'pointer' }}
                  />
                </div>

                {/* GPU Clock Slider */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <label style={{ fontSize: '0.85rem', color: '#a1a1aa', fontWeight: '600' }}>GPU Saat Hızı (Offset)</label>
                    <span style={{ color: '#8b5cf6', fontWeight: 'bold' }}>+{controls[device.id].gpuClockOffset} MHz</span>
                  </div>
                  <input 
                    type="range" min="0" max="250" step="10"
                    value={controls[device.id].gpuClockOffset}
                    onChange={(e) => handleControlChange(device.id, 'gpuClockOffset', e.target.value)}
                    style={{ width: '100%', accentColor: '#8b5cf6', cursor: 'pointer' }}
                  />
                </div>

                {/* RGB Modu Dropdown */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: '#a1a1aa', fontWeight: '600', marginBottom: '8px' }}>Aura RGB Aydınlatma</label>
                  <select 
                    value={controls[device.id].rgbMode}
                    onChange={(e) => handleControlChange(device.id, 'rgbMode', e.target.value)}
                    style={{ width: '100%', padding: '10px', backgroundColor: '#09090b', color: '#e4e4e7', border: '1px solid #3f3f46', borderRadius: '8px', outline: 'none', cursor: 'pointer' }}
                  >
                    <option value="Static Red">Statik Kırmızı</option>
                    <option value="Breathing">Nefes Alma (Breathing)</option>
                    <option value="Rainbow">Gökkuşağı (Rainbow)</option>
                    <option value="Music Sync">Müzik Senkronizasyonu</option>
                    <option value="Off">Kapalı</option>
                  </select>
                </div>

              </div>

              <button 
                onClick={() => handleApply(device.id)}
                style={{ marginTop: '30px', width: '100%', padding: '15px', backgroundColor: '#f43f5e', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem', transition: 'background-color 0.2s', boxShadow: '0 4px 15px rgba(244, 63, 94, 0.3)' }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#e11d48'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#f43f5e'}
              >
                PROFİLİ CİHAZA UYGULA
              </button>
              
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;