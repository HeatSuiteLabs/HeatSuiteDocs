# HeatSuite Watch App - Ecological Momentary Assessments

## What are Ecological Momentary Assessments (aka EMA)?

Ecological Momentary Assessment (EMA) is a research method that involves collecting data about an individuals' behaviors, experiences, emotions, or physiological states in real time and in their natural environments. This method enables the collection of *"right here, right now"* data whereby users respond to questions directly on the watch.

## What questions can I ask?

Short answer, anything! As HeatSuite was designed to be a researcher first tool, it does not come with pre-defined questions. You are in full control of what questions you want to ask, and their design - within the limits of the software. In brief, the best questions are short with simple responses (one/two words per option).

## How do I add EMA questions? 

Adding EMA to the watch app requires you to simply upload a properly formatted heatsuite.survey.json file to the watch. This is done during the HeatSuite app installation on the Bangle.js2. If you want to add in additional programmatic "nudging", you will need to include the survey task in your heatsuite.tasks.json file ([how do I do that?](watchapp-tasks.md)).

## Going back during a survey

Starting in HeatSuite v0.20, the red **Back** arrow returns the participant to the immediately previous question in the current survey. The arrow appears on both the question screen and the response screen once there is a previous question, including when the current question is a follow-up. It disappears on the revisited question until the participant answers again.

The watch saves each response when the participant submits it. If they go back and answer again, the watch adds a new record and keeps the original response in the survey data. If the watch reports a save failure, it returns to the same response screen after the participant dismisses the message so they can try again.

Back is automatic in v0.20. To try it with both scroll and numeric responses, use the [v0.20 example survey](https://github.com/HeatSuiteLabs/BangleApps/blob/99b2ffe3a568a0edfae0e199215f515c76504e7a/apps/heatsuite/example.survey.json).

## Formatting heatsuite.survey.json

Below is an example of a heatsuite.survey.json file with one question, with two available languages that you can use to build your EMA questions from:

```json
{
"supported":{
    "en_GB":"English (GB)",
    "fr_CA":"Francais (CA)"
    },
"settings":{},
"questions":[{
    "key":"comfort",
    "followup": false,
    "text": {
        "en_GB":"Thermal comfort?",
        "fr_CA":"Confort thermique?"
        },
    "oncePerDay": true,
    "orderFix":false,
    "options": { 
        "type" : "scroll",
        "responses": [{
                "text":{
                    "en_GB":"Comfortable",
                    "fr_CA":"Confortable"
                    },
                "value":0,
                "color":"#ffffff",
                "btnColor":"#38ed35"
                },{
                "text":{
                    "en_GB":"Uncomfortable",
                    "fr_CA": "Inconfortable"
                    },
                "value":1,
                "color":"#ffffff",
                "btnColor":"#ff0019"
                }]
        }
    }]
}
```
And this will present us with this question on the watch (the top text is scrolling if it does not fit on screen):

![HeatSuite EMA Example](../assets/heatsuite_ema_example.png)

Lets break it down.

## Supported Languages

```json
"supported":{
    "en_GB":"English (GB)",
    "fr_CA":"Francais (CA)"
    }
```
List your survey languages in `supported` as an object mapping locale codes to display names, or as an array of locale codes. Participants select their language under **Settings → Apps → HeatSuite → Language**. Survey-only languages such as `fr_CA` appear there even when the watch uses English for the HeatSuite interface.

For a survey language that requires international fonts, use a locale code with the `_INTL` suffix, such as `zh_CN_INTL` for Simplified Chinese. Use the same code in `supported` and in the question and response translations.

```json
"supported": {
    "en_GB": "English (GB)",
    "zh_CN_INTL": "Simplified Chinese"
}
```

In v0.19 and later, enable **Install international fonts (~2 MB)** in the installer's **Settings** tab to install `fontall`. This installer option controls the font dependency. International survey languages are available in the watch's Language menu when font support is loaded. [HeatSuite language setup](https://github.com/HeatSuiteLabs/BangleApps/blob/99b2ffe3a568a0edfae0e199215f515c76504e7a/apps/heatsuite/README.md#installing-and-selecting-languages)

## Questions
```json
"questions":[]
```
`questions` will contain an array `[]` of objects `{}`. Within each object is the details and settings of your question. Below is what a question object would look like:

```json
{
    "key":"comfort",
    "followup": false,
    "text": {
        "en_GB":"Thermal comfort?",
        "fr_CA":"Confort thermique?"
        },
    "tod":[[0,2359]],
    "oncePerDay": true,
    "orderFix":false,
    "options": { 
        "type" : "scroll",
        "responses": [{
                "text":{
                    "en_GB":"Comfortable",
                    "fr_CA":"Confortable"
                    },
                "value":0,
                "color":"#ffffff",
                "btnColor":"#38ed35"
                },{
                "text":{
                    "en_GB":"Uncomfortable",
                    "fr_CA": "Inconfortable"
                    },
                "value":1,
                "color":"#ffffff",
                "btnColor":"#ff0019",
                "next": "uc_reason"
                }]
        }
}
```

* `key`: The definition/classification you want to give this question
* `followup` (optional, default is false): This labels a question as a follow up question. You can use this to create questions that are asked only when a given response is received.
* `text`: an object `{}` containing the question/prompt with keys corresponding to all supported languages and values containing the text to be presented.
* `tod`(optional): an array `[]` of arrays `[]` containing possible restrictions of the question depending on time of day (in 24h clock). Within this example, The question may be presented at any time of day (`[0,2359]`). However, if you want to restrict the question to only be visible in the morning, you would adjust to `[0,1159]`. If you only want questions to be restricted to specific times of day, you can add multiple time windows in the array like this: `"tod":[[0,1159],[1400,1800]]`. In this example, you will only see the question between 00:00 & 11:59, or 14:00 & 18:00.  
* `oncePerDay`(optional): a boolean value (`true` or `false`) to restrict the question to only appear once a day.
* `orderFix` (optional): a boolean value (`true` or `false`) to fix the order of this question if you have selected question randomization in HeatSuite settings.

## Formatting your options object for different response types

With HeatSuite watch app **v0.12** and above, you now have the option to chose between  scrolling through responses or a numerical based response. Each uses the same `options` object `{}`, but with different settings. See below:

* `options`: an object `{}` containing the following keys:
    * `type`: A string defining the type of response style to generate (`number` or `scroll`)
    * `startOpt` (required for `number` type): The value you want presented first.
    * `min` (required for `number` type): The smallest value that can be selected.
    * `max` (required for `number` type): The highest value that can be selected.
    * `optStep` (required for `number` type): The step between values (e.g. 1 unit increments would be 1).
    * `units` (optional): To append to the visible response.
    * `next` (optional, ignored if responses is used): An object `{}` containing the specific response id as `keys`, where their `value` is the the key of the follow up question.
    * `responses` (required for `scroll` type): An array `[]` of objects `{}` containing details for each option to present for the user to select. Within each object, you have the following options:
        * `text`: object `{}` containing your language specific (key) option text (value).
        * `value`: (integer) the value associated with response coding.
        * `color`: The color of the option text.
        * `btnColor`: The color of the option background.
        * `next` (optional): the unique `key` of the follow up question. When this option is pressed, this will present the user the defined follow up question. **

**Notes on `next` option: This allows for more detailed responses and feedback. You can even iterate this 'next' feature to keep asking the same question over and over, or nest multiple follow up questions depending on response.

## Settings
```json
"settings":{}
```

`settings` is an optional object which can contain a host of global options that you can set to change the UI of the questions. Here are the current options that you can change:

* `questionFont` (optional, default is `"18%"`): The font size used for question text when using standard/non-international fonts.
* `intlQuestionFont` (optional, default is `"Intl:1"`): The font used for question text when using international fonts such as those required for Chinese characters.
* `questionPad` (optional, default is `2`): The padding around question text.
* `nextButtonFont` (optional, default is `"15%"`): The font size used for the next button.
* `nextButtonLabel` (optional, default is `">>"`): The text shown on the next button.
* `nextButtonColor` (optional, default is `"#0f0"`): The background color of the next button.
* `responseHeaderHeight` (optional, default is `30`): The height, in pixels, reserved for the question text shown above the response options. In v0.20, the Bangle.js 2 uses a minimum of 24 pixels when this header includes the Back arrow.
* `responseFontSize` (optional, default is `24`): The font size used for response option text when using standard/non-international fonts.
* `responseMinFontSize` (optional, default is `14`): The smallest font size allowed when automatically shrinking standard response text to fit the screen.
* `intlResponseFontSize` (optional, default is `2`): The font size used for response option text when using international fonts.
* `intlResponseMinFontSize` (optional, default is `1`): The smallest international font size allowed when automatically shrinking response text to fit the screen.
* `responseHeight` (optional, default is `30`): The default height, in pixels, used for each response option row.
* `autoFitResponseHeight` (optional, default is `true`): A boolean value (`true` or `false`) that allows response rows to automatically expand when there are fewer than five response options. This is skipped when `wrapResponseText` is enabled.
* `fitResponseText` (optional, default is `true`): A boolean value (`true` or `false`) that allows response text to automatically shrink when it is too wide for the screen and `wrapResponseText` is not enabled.
* `wrapResponseText` (optional, default is `true`): A boolean value (`true` or `false`) that allows long response option text to wrap across multiple lines.
* `responsePad` (optional, default is `4`): The padding, in pixels, inside each response option row.
* `responseLineSpacing` (optional, default is `2`): The spacing, in pixels, between wrapped response text lines.
* `responseMinHeight` (optional, default is `30`): The minimum height, in pixels, allowed for a response option row when wrapped response text is enabled.
* `responseMaxHeight` (optional, default is `96`): The maximum height, in pixels, allowed for a response option row when wrapped response text is enabled.
* `responseMaxLines` (optional, default is `3`): The maximum number of wrapped text lines shown for a response option.
* `responseTextColor` (optional, default is `"#000"`): The default text color used for response options when a response does not define its own `color`.
* `responsePalette` (optional): An array `[]` of colors used as default response option background colors when individual responses do not define `btnColor`. Colors are assigned in order and repeat if there are more response options than colors.
* `responsePaletteIndex` (optional, default is `0`): The starting index for `responsePalette`. This lets you shift which color is used for the first response option.
