# Connect a node to HeatSuite Cloud

!!! Warning
    This requires a unique [HeatSuite Cloud](../cloud/index.md) instance for your deployment. Contact [Nicholas Ravanelli, PhD](mailto:nick.ravanelli@gmail.com) to find out more.

Use your [HeatSuite Cloud](../cloud/index.md) dashboard to generate a setup QR code, then load it into the node’s local setup portal. The QR code tells the node which Cloud deployment to use and can also configure its Wi-Fi or cellular connection. This guide covers nodes that connect directly to Cloud. A secondary node can forward readings through a connected primary node using [HeatSuite Link](data-handling.md#heatsuite-link).

Before you start, have a powered node running HeatSuite firmware, access to the Cloud dashboard for your deployment, and either the field Wi-Fi network name and password or an active SIM and your carrier’s APN for a cellular-capable node. If the node needs firmware, see [Node Firmware Installer](../cloud/dashboard.md#node-firmware-installer).

## Generate the setup QR code

1. In your HeatSuite Cloud dashboard, open **Cloud Settings → Provision Device**.
2. For Wi-Fi, enter the **Wi-Fi SSID** and **Wi-Fi Password** the node will use in the field. For cellular, enter the carrier’s **SIM APN** and select the network and preferred modes required by your SIM and modem. You can enter both sets of details if the node supports both connections.
3. Select **Generate QR**. Save an image of the QR code before switching networks, or keep it visible on a second screen so you can photograph it from the setup portal.

Keep the QR image private. It contains Cloud connection credentials and any Wi-Fi password you entered.

## Load the QR code onto the node

1. On a nearby phone or computer, join the node’s Wi-Fi hotspot. Its name starts with the node type, for example `heatsuitev1_` or `heatsuitemini_`. Stay connected if your device reports that the hotspot has no internet access.
2. Open the setup portal. With firmware v2.0.11, use `http://heatsuite.local/` or `http://192.168.73.1/` if the name does not resolve. On older firmware that uses the previous hotspot address, try `http://192.168.4.1/`.
3. In the **Simple** tab, use the image picker to upload the QR image. On a phone, you can use the picker to take a photo of the QR code displayed on another screen. Wait for **Provisioning Successful!**, which means the node accepted the settings.

## Verify that readings reach Cloud

1. On firmware v2.0.11, tap the **Wi-Fi** or **Cellular** status icon to check the network connection. Tap **MQTT** and look for **Connected to broker**.
2. Return your phone or computer to its usual network and open **Devices → Device List** in HeatSuite Cloud. Find the node and check that **Last Seen** updates. Open the node’s detail page and look for a recent sensor reading to confirm that data is arriving.

If you can open the portal but the node cannot join Wi-Fi, check the network name and password under **Advanced → Wi-Fi STA**, then select **Save & Reconnect**. For cellular, check the SIM, coverage and carrier settings under **Advanced → Cellular**. If the network connects but MQTT keeps retrying, confirm you generated the QR code from the intended Cloud deployment and ask your deployment administrator to check the broker. If the node’s hotspot has disappeared, restart the node when it is safe to interrupt logging and join the hotspot again.
