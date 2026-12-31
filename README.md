# Mint Chronograph

A round Galaxy Watch face for [Wear OS 4 or newer](https://developer.android.com/training/wearables/wff#versioning). The dial is a vector redraw of the supplied photograph. The outer scale, indices, lettering and hand shapes follow the reference. The three silver subdials show watch data.

<img src="assets/preview.png" width="360" alt="Navy watch face with a mint rim, white time hands, red seconds hand and three silver subdials">

| Position | Digits | Red needle |
| --- | --- | --- |
| Upper left | Watch battery percentage | Empty to full |
| Upper right | Steps today | Progress toward the daily goal, using 10,000 steps when the watch supplies no goal |
| Bottom | Latest heart rate in beats per minute | 0 to 240 bpm |

The central red hand shows seconds. The tachymeter is decorative. In always-on mode, the bright background, shadows and red needles disappear. The white time hands and dim readings remain. The hands can briefly pass over a reading.

## Install on your watch

The watch face is a standalone APK. Use the watch as the installation target. If you have the prepared download, extract the archive and open a terminal in the folder containing `Mint-Chronograph.apk`. For a local build, use the `dist` folder.

1. Install [Android SDK Platform Tools](https://developer.android.com/tools/releases/platform-tools) on the computer and put the watch and computer on the same Wi-Fi network.
2. On the watch, enable developer options, then enable **ADB debugging** and **Wireless debugging**. Open **Pair new device**.
3. Replace the placeholders in the first command with the address and pairing port. Enter the pairing code when ADB prompts you. Get the connection port for the next commands from the main **Wireless debugging** screen. [Google’s pairing guide](https://developer.android.com/training/wearables/get-started/debug-wifi) explains the two ports.

```sh
adb pair WATCH_IP:PAIRING_PORT
adb connect WATCH_IP:CONNECTION_PORT
adb -s WATCH_IP:CONNECTION_PORT install -r Mint-Chronograph.apk
adb disconnect WATCH_IP:CONNECTION_PORT
```

4. Long-press the current watch face. Select **Add watch face** or **Add new**, then select **Mint Chronograph**. Turn debugging off once you finish.
5. If Wear OS asks for health or activity access, grant it to show the readings. The watch controls when it takes measurements. Two dashes mean heart rate is unavailable. The step count may show zero until the system supplies today's count.

## Preview and testing

Open `Preview.html` offline to switch between the photo's hand positions, local time, and always-on mode. The preview and PNG files use example readings. The APK uses [Wear OS data sources](https://developer.android.com/reference/wear-os/wff/common/attributes/source-type) and contains no executable code.

Tested installation and rendering on round Wear OS 5.1 and 6 emulators at 454 and 480 pixels. Battery changes and always-on switching worked. The emulators did not supply usable live step totals or heart rate to the face during simulated walks. Separate test builds verified the number layout and movement with controlled values. A physical Galaxy Watch is still needed to verify health data.

## Rebuild on Linux

Use Node.js 20+, librsvg's `rsvg-convert`, OpenSSL, unzip, JDK 21, Android SDK Platform 36 and Build Tools 36. Set `ANDROID_HOME` to the SDK root. To include Google's format and memory checks, put `wff-validator.jar` and `memory-footprint.jar` from the [watchface releases](https://github.com/google/watchface/releases) in a directory and set `WFF_TOOLS` to that directory.

```sh
./build.sh
```

The `design` folder holds the path artwork and geometry. The build renders drawable layers, creates the Watch Face Format XML in `build/res/raw/watchface.xml`, and puts the signed APK and previews in `dist`. The signing identity stays under `$XDG_DATA_HOME/swatch-galaxyface` (normally `~/.local/share/swatch-galaxyface`). Keep that directory private. Android requires the same signing identity for updates.
