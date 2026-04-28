using HardwareManagerAPI.Interfaces;

namespace HardwareManagerAPI.Models
{
    public class GamingLaptop : Device, IPerformanceControl
    {
        public int TargetFPS { get; set; }
        public int PowerLimitWatts { get; private set; }
        public int FanRPM { get; private set; }

        // Yeni Özellikler
        public int GpuClockOffset { get; private set; }
        public string RgbMode { get; private set; } = "Static Red";

        // Cihazın boştaki standart sıcaklığı
        private readonly int _baseTemperature = 45;

        public GamingLaptop(int id, string name, int targetFps)
        {
            Id = id;
            Name = name;
            TargetFPS = targetFps;
            CurrentTemperature = _baseTemperature;

            // Başlangıç değerleri
            PowerLimitWatts = 15;
            FanRPM = 2000;
            GpuClockOffset = 0;
        }

        public void SetPowerLimit(int watts)
        {
            PowerLimitWatts = watts;
        }

        public void AdjustFanCurve(int rpm)
        {
            FanRPM = rpm;
        }

        // Yeni özellikleri ayarlamak için metod
        public void SetAdvancedFeatures(int gpuOffset, string rgb)
        {
            GpuClockOffset = gpuOffset;
            RgbMode = rgb;
        }

        // Tüm değişiklikler bittikten sonra sıcaklığı hesapla
        public void ApplyAndCalculateThermals()
        {
            // DÜZELTİLDİ: Güç artık çok daha fazla ısı üretiyor (Her 3W = +1 Derece)
            int powerHeat = (PowerLimitWatts / 3); 
            
            // DÜZELTİLDİ: GPU hız aşırtma daha fazla ısı üretiyor (Her 10MHz = +1 Derece)
            int gpuHeat = (GpuClockOffset / 10); 
            
            // DÜZELTİLDİ: Fan soğutma kapasitesi (Her 100 RPM = -1 Derece)
            int fanCooling = (FanRPM / 100); 

            // Yeni formül
            int newTemp = _baseTemperature + powerHeat + gpuHeat - fanCooling;

            // Güvenlik kilidi: 30 derecenin altına inemez, 99 derecenin üstüne çıkamaz
            if (newTemp < 30)
            {
                CurrentTemperature = 30;
            }
            else if (newTemp > 99)
            {
                CurrentTemperature = 99; // Termal Darboğaz (Thermal Throttling) sınırı
            }
            else
            {
                CurrentTemperature = newTemp;
            }
        }

        public override string GetStatus()
        {
            return base.GetStatus() +
                   $" Hedef: {TargetFPS} FPS. Fan: {FanRPM} RPM. Güç Limiti: {PowerLimitWatts}W." +
                   $" GPU Offset: {GpuClockOffset} MHz. RGB: {RgbMode}.";
        }
    }
}