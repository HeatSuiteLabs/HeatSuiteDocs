# Wearable Settings

Use **Wearable Settings** in HeatSuite Cloud to create reusable configurations for Bangle.js2 smartwatches. A profile controls which data the HeatSuite watch app records and which app features are enabled. Use [Study Design](study-design.md) to configure task schedules and survey questions.

## Create or edit a settings profile

1. Open **Wearable Settings** and select a **Profile**, or select **Add profile** to create one with a name and an optional description.
2. Adjust the recording and app settings for your study. The dashboard saves edits to the selected profile's draft as you work.
3. Open **JSON Preview** to inspect the draft configuration. Select **Publish** when the profile is ready for use.

The status bar shows the draft and published versions and flags **unpublished changes**. Select **Revert changes** to replace the draft with the active published version. You can do this once the profile has been published.

## Settings you can configure

- **Recorder Options** controls which streams are recorded. Options include steps, optical heart rate, accelerometry, battery, movement, temperature and pressure, Bluetooth heart rate, and the CORE Sensor. Pair any required external sensors as part of [Watch Setup](../watchapp/index.md).
- **Extras** controls task notifications, EMA question randomization, swipe-to-launch, fall detection, and debug options. Set individual task reminder times and enable **Notify** in [Study Design](study-design.md).
- **High Resolution Accelerometer** enables high-resolution accelerometry and lets you set the logging interval in seconds and the maximum number of records per file.
- **GPS PSMOO** enables GPS and exposes scan time, scan interval, and adaptive time in minutes.


## Import or download settings

Select **Upload settings JSON** to import an existing watch settings file. Choose **Overwrite current draft** to replace the selected profile's draft, or **Create new profile** to keep the import as a separate profile. Publish the resulting draft when it is ready.

Select **Download** to export the current settings as `heatsuite.default.json`. The download can include changes you have yet to publish.

## Assign settings and sync the watch

Open [Participants → Watch profiles](participants.md#assign-watch-profiles) and select the published wearable settings profile for the participant's smartwatch. If you publish a new version of a profile already assigned to the watch, the same assignment can deliver the new version.

!!! note "Automatic updates at the next sync"
    The watch applies the published settings automatically on its next sync with a HeatSuite node that has the updated assignment and profile. This lets you update recording settings remotely as deployment needs change.

## Apply profiles manually with the App Loader

HeatSuite Cloud integrates with the Bangle.js2 App Loader, allowing researchers to configure multiple smartwatches using profiles developed within the dashboard. This simplifies watch preparation and helps maintain consistent configurations across participants.

### Prepare your profiles

Ensure the profiles you intend to use have been published in HeatSuite Cloud.

- **Settings profile** – Recording options and watch application settings.
- **EMA profile** – Ecological momentary assessment questions and responses.
- **Tasks profile** – Study tasks and scheduled reminders.

See [Wearable Settings](wearable-settings.md) and [Study Design](study-design.md) for instructions on creating and publishing profiles.

### Connect the App Loader to HeatSuite Cloud

1. Open **Wearable Settings** or **Study Design** in the HeatSuite Cloud dashboard.
2. Locate the **Profile API URL** and click the clipboard icon to copy it.
3. Open the [HeatSuiteLabs Bangle.js2 App Loader](https://heatsuitelabs.github.io/BangleApps/?q=heatsuite).
4. Connect your Bangle.js2 and click the &equiv; icon to open the HeatSuite app customizer.
5. Select the **Cloud Connect** tab.
6. Paste the copied URL into **Profile API URL** and click **Get Profiles**.

The App Loader retrieves the currently published profiles from your HeatSuite Cloud deployment. Each available profile is displayed alongside its published version number.

!!! tip "Configuring multiple watches"
    Enable **Remember URL in this browser** to automatically retrieve your available profiles the next time you open the HeatSuite customizer.

!!! warning "Profile API URL"
    The URL contains your HeatSuite Cloud deployment's access token. Keep this URL private and only save it on trusted computers.

### Apply profiles to the Bangle.js2

1. Select the desired **Settings profile**, **EMA profile**, and **Tasks profile** from the dropdown menus.
2. Click **Apply Selected** to load the selected configurations into the customizer.
3. Review the configurations under the **Settings**, **Tasks**, and **EMA** tabs.
4. Click **Upload** to transfer the configuration to the connected Bangle.js2.
5. Repeat the process for each smartwatch you wish to configure.

You can also select **Use current settings**, **Use current EMA**, or **Use current tasks** to retain the respective configuration already loaded in the customizer.

### Updating profiles

If you publish a new version of a profile in HeatSuite Cloud, select **Get Profiles** again to retrieve the latest published version. Apply the desired profiles and upload them to the watch.

### Dashboard assignments take precedence

Profiles uploaded manually through the App Loader may be overridden by profiles assigned to a specific smartwatch in HeatSuite Cloud.

When the watch next syncs with a HeatSuite node, it will receive any applicable profile updates from the dashboard.

!!! important "Manually configured watches"
    If you intend to retain a manually uploaded configuration, ensure the smartwatch has no conflicting profile assignments in HeatSuite Cloud.

For automatic configuration updates through HeatSuite nodes, assign the published profiles to the smartwatch using [Participant Management](participants.md#assign-watch-profiles).

### Common issues

- **Profile missing** – Ensure the profile has been published in HeatSuite Cloud.
- **Failed to load profile catalog** – Check that the HeatSuite Cloud server is accessible from your browser and that the Profile API URL is correct.
- **Cloud Connect tab missing** – Use the HeatSuiteLabs App Loader linked above.

See [Watch Setup](../watchapp/index.md) for help connecting a watch and opening the customizer.
