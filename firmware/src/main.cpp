#include <M5Unified.h>
#include <esp_log.h>

namespace {
constexpr char log_tag[] = "stackchan_monitor";
constexpr char standby_message[] = "Monitor Active";
}

extern "C" void app_main() {
    auto config = M5.config();
    config.internal_mic = false;
    config.internal_spk = false;
    config.internal_imu = false;
    config.internal_rtc = false;
    M5.begin(config);

    auto& display = M5.Display;
    if (M5.getDisplayCount() == 0 || display.getBoard() == m5::board_t::board_unknown) {
        ESP_LOGE(log_tag, "StackChan display did not initialize");
        return;
    }

    // Rotation 0 is landscape on the StackChan's 320 × 240 LCD.
    display.setRotation(0);
    const int width = display.width();
    const int height = display.height();
    display.fillScreen(TFT_BLACK);
    display.setTextColor(TFT_WHITE);
    display.setTextSize(3);
    display.setTextDatum(lgfx::textdatum_t::middle_center);
    display.drawString(standby_message, width / 2, height / 2);
    display.setBrightness(128);

    ESP_LOGI(log_tag, "Standby on board %u, display %d x %d",
             static_cast<unsigned>(M5.getBoard()), width, height);
}
