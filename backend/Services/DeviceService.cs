using HardwareManagerAPI.Models;

namespace HardwareManagerAPI.Services
{
    public class DeviceService
    {
        // GitHub'da profesyonel durması için veriyi bir listede tutuyoruz
        private static List<GamingLaptop> _laptops = new List<GamingLaptop>
        {
            new GamingLaptop(1, "Asus ROG Strix", 144),
            new GamingLaptop(2, "Gaming Rig V1", 165)
        };

        public List<GamingLaptop> GetAll() => _laptops;

        public GamingLaptop? GetById(int id) => _laptops.FirstOrDefault(x => x.Id == id);

        public void UpdateProfile(int id, int power, int rpm)
        {
            var laptop = GetById(id);
            if (laptop != null)
            {
                laptop.SetPowerLimit(power);
                laptop.AdjustFanCurve(rpm);
            }
        }
    }
}