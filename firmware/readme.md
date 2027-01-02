# StackChan Dog Monitor firmware

The first firmware milestone is an offline standby screen. On boot, the StackChan displays **Monitor Active** centered on its built-in LCD. The target is the official M5Stack StackChan K151 or the robot in the K151-R kit. [Implementation plan](../docs/superpowers/plans/2027-01-02-monitor-firmware.md)

## Tech stack

| Area | Choice | Purpose |
| --- | --- | --- |
| Hardware | M5Stack CoreS3 profile (`m5stack-cores3`) | Target the StackChan’s ESP32-S3 and 16 MB flash. |
| Build and deployment | PlatformIO with `espressif32@6.13.0` | Build the firmware, upload it over USB, and read serial logs. |
| Firmware framework | ESP-IDF `5.5.3` (`framework = espidf`) | Use Espressif’s SDK through PlatformIO and support a later MicroLink trial. |
| Language | C++ | Implement firmware startup and the standby screen. |
| Board initialization | M5Unified `0.3.3` | Initialize the board and display power. |
| Display | M5GFX `0.3.3` | Draw the standby message on the LCD. |

[PlatformIO release notes](https://github.com/platformio/platform-espressif32/releases/tag/v6.13.0) · [M5Stack hardware guide](https://docs.m5stack.com/en/StackChan/)

## Build

With PlatformIO Core installed, run this from the repository root. PlatformIO installs the pinned toolchain and ESP-IDF resolves the display components from `src/idf_component.yml`. The binary goes to `firmware/.pio/build/stackchan/firmware.bin`.

```sh
pio run -d firmware
```

## Flash and verify

1. Connect a data-capable cable to the base USB-C port and use `pio device list` to identify the robot. Set `STACKCHAN_PORT` to that port. If the port is missing, follow the M5Stack instructions for entering download mode. [M5Stack USB and download-mode instructions](https://docs.m5stack.com/en/StackChan/#restore-factory-firmware)
2. Save the full flash image before uploading. Set `STACKCHAN_BACKUP` to a new file path in a private directory outside the repository. With `esptool` 5 installed, run the command below. The backup includes device settings and may contain credentials. The custom partition table keeps the published factory NVS region at `0x9000` with size `0x4000` for servo calibration. Compare the device’s stock layout and planned writes before flashing and avoid a full-chip erase. [M5Stack partition table](https://github.com/m5stack/StackChan/blob/main/firmware/partitions.csv) · [Espressif flash backup and restore commands](https://docs.espressif.com/projects/esptool/en/latest/esp32s3/esptool/basic-commands.html)

   ```sh
   (umask 077; esptool --chip esp32s3 --port "$STACKCHAN_PORT" read-flash 0 0x1000000 "$STACKCHAN_BACKUP")
   ```

   The expected writes start at `0x0` (bootloader), `0x8000` (partition table), and `0x20000` (application). Inspect `firmware/.pio/build/stackchan/flasher_args.json` after building. If the device’s stock partition layout differs from M5Stack’s published layout, review it before uploading.

3. Upload the build and open the serial monitor. If the port changes after reset, check it again with `pio device list` before opening the monitor.

   ```sh
   pio run -d firmware -t upload --upload-port "$STACKCHAN_PORT"
   (cd firmware && pio device monitor --port "$STACKCHAN_PORT")
   ```

4. Check that **Monitor Active** is centered, upright, and fully visible. Leave the robot idle for one minute and check that the display stays on and the head stays still. With USB connected to a power source instead of a computer, power-cycle the StackChan and check that the message returns without network setup.

To recover the stock software and saved settings, restore the private full-flash backup to the same robot. M5Burner can reinstall the official StackChan firmware. [M5Stack factory restore guide](https://docs.m5stack.com/en/StackChan/#restore-factory-firmware)
