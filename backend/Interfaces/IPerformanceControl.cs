namespace HardwareManagerAPI.Interfaces
{
    public interface IPerformanceControl
    {
        void SetPowerLimit(int watts);
        void AdjustFanCurve(int rpm);
    }
}