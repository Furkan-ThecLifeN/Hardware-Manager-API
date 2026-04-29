using Microsoft.AspNetCore.Mvc;
using HardwareManagerAPI.Services;
using HardwareManagerAPI.Models;

namespace HardwareManagerAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class HardwareController : ControllerBase
    {
        private readonly DeviceService _deviceService = new DeviceService();

        [HttpGet]
        public ActionResult<List<GamingLaptop>> GetDevices()
        {
            return Ok(_deviceService.GetAll());
        }

        [HttpPost("update")]
        public IActionResult UpdateDevice([FromBody] UpdateRequest request)
        {
            var laptop = _deviceService.GetById(request.Id);

            if (laptop == null)
            {
                return NotFound(new { message = "Cihaz bulunamadı!" });
            }

            laptop.SetPowerLimit(request.PowerLimit);
            laptop.AdjustFanCurve(request.FanRPM);
            laptop.SetAdvancedFeatures(request.GpuClockOffset, request.RgbMode);

            laptop.ApplyAndCalculateThermals();

            return Ok(new { message = "Profil başarıyla güncellendi!" });
        }
    }

    public class UpdateRequest
    {
        public int Id { get; set; }
        public int PowerLimit { get; set; }
        public int FanRPM { get; set; }

        public int GpuClockOffset { get; set; }
        public string RgbMode { get; set; } = string.Empty;
    }
}