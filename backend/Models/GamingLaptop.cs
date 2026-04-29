using HardwareManagerAPI.Interfaces;

namespace HardwareManagerAPI.Models
{
    public class GamingLaptop : Device, IPerformanceControl
    {
        public int TargetFPS { get; set; }
        public int PowerLimitWatts { get; private set; }
        public int FanRPM { get; private set; }

        public int GpuClockOffset { get; private set; }
        public string RgbMode { get; private set; } = "Static Red";

        private readonly int _baseTemperature = 45;

        public GamingLaptop(int id, string name, int targetFps)
        {
            Id = id;
            Name = name;
            TargetFPS = targetFps;
            CurrentTemperature = _baseTemperature;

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

        public void SetAdvancedFeatures(int gpuOffset, string rgb)
        {
            GpuClockOffset = gpuOffset;
            RgbMode = rgb;
        }

        public void ApplyAndCalculateThermals()
        {
            int powerHeat = (PowerLimitWatts / 3);

            int gpuHeat = (GpuClockOffset / 10);

            int fanCooling = (FanRPM / 100);

            int newTemp = _baseTemperature + powerHeat + gpuHeat - fanCooling;

            if (newTemp < 30)
            {
                CurrentTemperature = 30;
            }
            else if (newTemp > 99)
            {
                CurrentTemperature = 99;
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