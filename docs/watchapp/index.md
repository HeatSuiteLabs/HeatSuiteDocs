## Installing the Watch App

Choose an App Loader to install HeatSuite on the Bangle.js2:

| App Loader | Release channel | Available version |
| --- | --- | --- |
| [HeatSuiteLabs App Loader](https://heatsuitelabs.github.io/BangleApps/?id=heatsuite) | Bleeding Edge | <span data-watch-app-metadata="https://heatsuitelabs.github.io/BangleApps/apps/heatsuite/metadata.json" aria-live="polite">Check the App Loader</span> |
| [Bangle.js2 App Loader](https://banglejs.com/apps/?id=heatsuite) | Bangle.js release | <span data-watch-app-metadata="https://banglejs.com/apps/apps/heatsuite/metadata.json" aria-live="polite">Check the App Loader</span> |

Open the HeatSuite listing using either link above.

![HeatSuite Search on BangleApps](../assets/heatsuite_bangleapps.png)

Connect your Bangle.js2, then click the &equiv; to open the app customizer. The customizer can read settings from the watch if HeatSuite was previously installed.

![HeatSuite BangleApps Customizer Window](../assets/heatsuite_bangleapps_customizer.png)

Use the tabs to configure [Tasks](watchapp-tasks.md) and [Ecological Momentary Assessments](watchapp-ema.md), then select **Upload**. If your study uses published HeatSuite Cloud profiles, use the [Cloud Connect instructions](../cloud/wearable-settings.md#apply-profiles-manually-with-the-app-loader) to load them into the customizer.

### Set the watch language

In v0.19 and later, choose **Default language** in the customizer’s **Settings** tab. This selects the language for supported task messages and survey translations. Participants can change it under **Settings → Apps → HeatSuite → Language**. For surveys that use international fonts, see [Supported Languages](watchapp-ema.md#supported-languages).

## Pairing an Oral Temperature BLE Dongle

HeatSuite uses a custom Bluetooth dongle with a YSI-400 series probe for the Oral Temperature task. Pair the dongle from HeatSuite’s `Devices` menu on the Bangle.js2. For a CORE or CALERA sensor, follow [Pairing a CORE/CALERA Sensor](#pairing-a-corecalera-sensor).

!!! Notice 
    Before pairing, make sure the task list uploaded to the watch includes the `coreTemperature` task. See [Oral Temperature](https://heatsuitelabs.github.io/HeatSuiteDocs/watchapp/watchapp-tasks/#oral-temperature) for an example.

1. Power on the dongle and place it near the watch.
2. On the watch, navigate to `Settings->Apps->HeatSuite->Devices`. You can also tap the red oral temperature icon on the HeatSuite task screen to open HeatSuite’s settings, then select `Devices`.
3. Tap `Pair coreTemperature`. The watch scans for nearby dongles for four seconds.
4. Select the device whose name starts with `BLEThermistorPod`, then confirm when the watch asks `Set <device name>?`.
5. Wait for `Paired!`, then dismiss the message. If the dongle does not appear, check that it is powered on and scan again.

To check the connection, open the HeatSuite task screen with the dongle nearby. HeatSuite detects the saved dongle automatically and opens `Oral Temp`. The watch shows `Saved!` after it records the measurement, which takes about 90 seconds.

To replace the dongle, go to `Settings->Apps->HeatSuite->Devices`, select `Clear coreTemperature`, and confirm. Open `Devices` again and pair the replacement.

## Pairing a Blood Pressure Monitor

HeatSuite supports the A&D Medical [UA-651BLE](https://medical.andonline.com/product/premium-blood-pressure-monitor-ua-651ble/) or [UA-1200BLE](https://medical.andonline.com/product/ultraconnect-premium-wireless-blood-pressure-monitor-ua-1200ble/). Pair the monitor directly with the Bangle.js2 from HeatSuite’s settings.

The UA-1200BLE requires HeatSuite v0.18 or later. These versions also include the `device_model` column in blood pressure exports.

!!! Notice  
    Before pairing, make sure the task list uploaded to the watch includes the `bloodPressure` task. HeatSuite uses this task to show the pairing option under `Devices`. See [Tasks](watchapp-tasks.md#blood-pressure) for an example.

1. On the watch, navigate to `Settings->Apps->HeatSuite->Devices`. You can also tap the red blood pressure icon on the HeatSuite task screen to open HeatSuite’s settings, then select `Devices`.
2. Place the monitor next to the watch and get it ready to pair.
    - **UA-651BLE:** Hold `START` until `Pr` appears on the monitor, then release the button. The monitor is discoverable for about one minute. See the [UA-651BLE pairing instructions](https://medical.andonline.com/wp-content/uploads/2022/08/UA-651BLE-Manual-1WMPD4004526C.pdf#page=14).
    - **UA-1200BLE:** Make sure airplane mode is off, then scan for the monitor from the watch. If you see an airplane icon, hold `START` to open the airplane mode menu, tap `START` to select `OFF`, and wait three seconds. See the [UA-1200BLE Bluetooth troubleshooting guide](https://medical.andonline.com/wp-content/uploads/2022/09/HT-Connect-Troubleshooting-Andriod-v1d.pdf#page=5).
3. Tap `Pair bloodPressure`. The watch scans for nearby monitors for four seconds.
4. Select your monitor from the scan results. Its name starts with `A&D_UA-651BLE_` or `UA-1200BLE_`, depending on the model. Confirm when the watch asks `Set <device name>?`.
5. Wait for `Paired!` on the watch, then tap `OK`. If the scan finds no devices or pairing fails, repeat from step 2.

To check that readings transfer, return to the HeatSuite task screen and take a measurement. HeatSuite looks for the paired monitor automatically. When it receives and stores a reading, the watch displays the result with `Saved!`.

To replace the monitor, go to `Settings->Apps->HeatSuite->Devices`, select `Clear bloodPressure`, and confirm. Open `Devices` again and follow the pairing steps for the replacement monitor.

## Pairing a CORE/CALERA Sensor

The CORE Sensor is a device which indirectly estimates core body temperature using a heat flux sensor (read more about it [here](https://corebodytemp.com/pages/core-sensor-technology)) and can measure skin temperature. The onboard proprietary algorithm has two modes, free-living and exertional, where exertional only engages when heart rate exceeds 120 BPM, and requires the pairing of an ANT+ or Bluetooth Heart Rate Strap to the CORE Sensor. While I will not comment on the validity and reliability of the GreenTEG solution for estimating core body temperature (you can read other [validation studies](https://scholar.google.ca/scholar?hl=en&as_sdt=0%2C5&q=%28%22CORE+Sensor%22+OR+%22CALERA%22%29+%26%26+%22GreenTEG%22&btnG=) for specific use cases), I included it in HeatSuite for skin temperature and heat flux monitoring ([CALERA](https://info.greenteg.com/calera-research) version is only capable of broadcasting heat flux - likely firmware locked on the CORE). Pairing the CORE/CALERA Sensor with the Bangle.js2 uses the [coretemp app](https://github.com/espruino/BangleApps/tree/master/apps/coretemp) available from the Bangle.js App Loader. 

Follow these instructions on the watch to pair a CORE/CALERA Sensor:

1. Navigate to `Settings->Apps->CoreTemp`
2. Click `Scan for CORE` , which will scan for nearby CORE/CALERA devices. If your device is not found, shake it until the green LED flashes.
3. After the scan, you should be presented with a list of found devices. Click the one you want to pair to the watch.
4. The pairing process will start and should return successful. If not, repeat scan.

After you pair the CORE/CALERA Sensor, you will be prompted to pair a heart rate strap over ANT+. We use ANT+ instead of Bluetooth as chest-based HRM devices with both ANT+/BLE enable simultaneous broadcasting. Using ANT+ here allows you to also connect the strap over BLE to the watch to collect RR-intervals, too. 

To pair an ANT+ HRM:

5. Continue after your successful pairing of the CORE Sensor, or navigate to `Settings->Apps->CoreTemp->HRM Settings`
6. Click `Scan for ANT+`. This will scan for 10 seconds to find nearby ANT+ HR devices. 
7. The first one in the list should be the nearest device, so click its ID and it will begin to pair.

*__Note:__ I recommend enabling the CORE Sensor Widget to monitor its connection. The widget will glow green when connected to the Bangle.js2.*

*__Note:__ Pairing a CORE/CALERA Sensor does not automatically have it log data within HeatSuite, you must also enable CORE Sensor as a 'Recorder option' of HeatSuite; either within the App Loader Screen or on the watch within HeatSuite Settings.*

## Downloading Data

While the easiest route for downloading data is by pairing it with a HeatSuite Primary Node, You can use the watch independently and download HeatSuite specific data files from the BangleApps site by clicking the Download Tab:

![HeatSuite BangleApps Downloads](../assets/heatsuite_bangleapps_downloads.png)

You can download each file separately, or all of them as a zip file.
