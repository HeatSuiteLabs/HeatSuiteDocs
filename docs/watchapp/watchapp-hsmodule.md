## What is it?

The HeatSuite module is a class of functions that are specific to the needs of the HeatSuite application. When creating customs tasks or added features to HeatSuite, I suggest we continue to use this class for consistency.

To initiate the class, declare it before any use:

```js
const modHS = require('HSModule');
```

## Functions

### `t(key, params)`

From HeatSuite v0.19, use `modHS.t` to look up interface messages in the selected watch language. Missing translations fall back to English. If the key is missing from both dictionaries, the function returns the key itself. Pass an optional object to fill placeholders in a message.

```js
modHS.t('bletemp.remaining', { seconds: 30 });
```

See the [watch app translation guide](https://github.com/HeatSuiteLabs/BangleApps/blob/99b2ffe3a568a0edfae0e199215f515c76504e7a/apps/heatsuite/README.md#adding-a-translation) for dictionary files and locale registration.

### `saveDataToFile(task, fileID, data)`

**Description:** saves data to a file, and updates the cache with the last time the task was complete.

**Parameters:**
+ `task` *(String)* – task ID that is defined in the [Task's](watchapp-tasks.md) object.
+ `fileID` *(String)* – The file name identifier that will be added to the HeatSuite filename scheme: `htst_fileID_DDMMYYYY`
+ `data` *(Object)* - An object containing keys corresponding to the column headers and corresponding data as their values.

**Returns:**  
*boolean* – returns true if successful

### `parseBLEData(buffer, schema)`

**Description:** parses and returns BLE data based on the schema provided.

**Parameters:**
+ `buffer` *(Array)* – byte array of data received over bluetooth.
+ `schema` *(Object)* – The expected data schema from the bluetooth characteristic

**Returns:**  
*Object* – returns an object with the schema populated
