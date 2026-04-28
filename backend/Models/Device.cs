namespace HardwareManagerAPI.Models
{
    public abstract class Device
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public int CurrentTemperature { get; set; }

        // Çok biçimlilik (Polymorphism) için ezilebilir (overridable) bir metod
        public virtual string GetStatus()
        {
            return $"{Name} şu anda {CurrentTemperature}°C sıcaklıkta çalışıyor.";
        }
    }
}