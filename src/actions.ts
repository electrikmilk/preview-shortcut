import {capitalize, renderValue} from "~/value";
import {renderActionHeader} from "~/render";

import Text from "~/actions/text";
import Comment from "~/actions/comment";
import SetVariable from "~/actions/set-variable";
import ShowAlert from "~/actions/show-alert";
import AddToVariable from "~/actions/add-to-variable";
import Number from "~/actions/number";
import ShowResult from "~/actions/show-result";
import List from "~/actions/list";
import RepeatWithEach from "~/actions/repeat-with-each";
import Repeat from "~/actions/repeat";
import IfOtherwise from "~/actions/if-otherwise";
import Nothing from "~/actions/nothing";
import Url from "~/actions/url";
import Date from "~/actions/date";
import Count from "~/actions/count";
import ChooseFromMenu from "~/actions/choose-from-menu";
import Math from "~/actions/math";
import Stop from "~/actions/stop";
import Wait from "~/actions/wait";
import ChooseFromList from "~/actions/choose-from-list";
import CombineText from "~/actions/combine-text";
import AskForInput from "~/actions/ask-for-input";
import SplitText from "~/actions/split-text";
import GetItemFromList from "~/actions/get-item-from-list";
import SetName from "~/actions/set-name";
import Output from "~/actions/output";
import CopyToClipboard from "~/actions/copy-to-clipboard";
import RunShortcut from "~/actions/run-shortcut";
import CalculateExpression from "~/actions/calculate-expression";
import Dictionary from "~/actions/dictionary";
import GetDictionary from "~/actions/get-dictionary";
import GetDictionaryValue from "~/actions/get-dictionary-value";
import SetDictionaryValue from "~/actions/set-dictionary-value";
import GetIpAddress from "~/actions/get-ip-address";
import GetFileFromFolder from "~/actions/get-file-from-folder";
import GetType from "~/actions/get-type";
import GetNumbers from "~/actions/get-numbers";
import EmailAddress from "~/actions/email-address";
import PhoneNumber from "~/actions/phone-number";
import URLEncode from "~/actions/url-encode";
import DownloadURL from "~/actions/download-url";
import SaveToCameraRoll from "~/actions/save-to-camera-roll";
import OpenURL from "~/actions/open-url";
import Quicklook from "~/actions/quicklook";
import ShowWebpage from "~/actions/show-webpage";
import File from "~/actions/file";
import SaveFile from "~/actions/save-file";
import GetShortcuts from "~/actions/get-shortcuts";
import CreateFolder from "~/actions/create-folder";
import GetVariable from "~/actions/get-variable";
import GetDeviceDetails from "~/actions/get-device-details";
import SetVolume from "~/actions/set-volume";
import SetBrightness from "~/actions/set-brightness";
import SetAirplaneMode from "~/actions/set-airplane-mode";
import SetCellularData from "~/actions/set-cellulardata";
import SetWifi from "~/actions/set-wifi";
import SetBluetooth from "~/actions/set-bluetooth";
import SetLowerPowerMode from "~/actions/set-lower-power-mode";
import ShowNotification from "~/actions/show-notification";
import SetAppearance from "~/actions/set-appearance";
import OpenApp from "~/actions/open-app";
import DeleteFiles from "~/actions/delete-files";
import Translate from "~/actions/translate";
import DetectLanguage from "~/actions/detect-language";
import ReplaceText from "~/actions/replace-text";
import Base64Encode from "~/actions/base64-encode";
import GetContentsOfWebpage from "~/actions/get-contents-of-webpage";
import GetLocation from "~/actions/get-location";
import DetectText from "~/actions/detect-text";
import GetBatteryStatus from "~/actions/get-battery-level";
import SetFocusMode from "~/actions/set-focus-mode";
import SelectFile from "~/actions/file-select";
import SelectPhoto from "~/actions/select-photo";
import AskLLM from "~/actions/ask-llm";
import SetStoredContent from "~/actions/set-stored-content";
import GetStoredContent from "~/actions/get-stored-content";
import DeleteStoredContent from "~/actions/delete-stored-content";
import Hash from "~/actions/hash";
import GetClipboard from "~/actions/get-clipboard";
import GetCurrentLocation from "~/actions/get-current-location";
import AdjustDate from "~/actions/adjust-date";
import DeletePhotos from "~/actions/delete-photos";
import GetWeatherConditions from "~/actions/get-weather-conditions";
import GetWeatherDetail from "~/actions/get-weather-detail";
import GetWeatherForecast from "~/actions/get-weather-forecast";
import GetNetworkDetails from "~/actions/get-network-details";
import ChangeCase from "~/actions/change-case";
import RandomNumber from "~/actions/random-number";
import RoundNumber from "~/actions/round-number";
import AddItemToList from "~/actions/add-item-to-list";
import GetURLs from "~/actions/get-urls";
import GetDates from "~/actions/get-dates";
import ExpandURL from "~/actions/expand-url";
import GetURLComponent from "~/actions/get-url-component";
import GetName from "~/actions/get-name";
import TrimWhitespace from "~/actions/trim-whitespace";
import FormatNumber from "~/actions/format-number";
import CalculateStatistics from "~/actions/calculate-statistics";
import MakeArchive from "~/actions/make-archive";

interface ActionDefinitions {
    [key: string]: ActionDefinition
}

export interface ActionDefinition {
    title?: string
    icon?: string
    color?: string
    background?: string
    params?: ActionParameterMap
    render?: (container: HTMLElement, params: any) => HTMLElement
}

interface ActionParameterMap {
    [key: string]: string
}

export let actions: ActionDefinitions = {
    'gettext': Text,
    'downloadurl': DownloadURL,
    'ask': AskForInput,
    'text.combine': CombineText,
    'text.split': SplitText,
    'getitemfromlist': GetItemFromList,
    'comment': Comment,
    'setvariable': SetVariable,
    'appendvariable': AddToVariable,
    'number': Number,
    'alert': ShowAlert,
    'showresult': ShowResult,
    'list': List,
    'nothing': Nothing,
    'url': Url,
    'date': Date,
    'count': Count,
    'choosefrommenu': ChooseFromMenu,
    'choosefromlist': ChooseFromList,
    'conditional': IfOtherwise,
    'repeat.count': Repeat,
    'repeat.each': RepeatWithEach,
    'math': Math,
    'delay': Wait,
    'exit': Stop,
    'setitemname': SetName,
    'output': Output,
    'setclipboard': CopyToClipboard,
    'runworkflow': RunShortcut,
    'calculateexpression': CalculateExpression,
    'dictionary': Dictionary,
    'detect.dictionary': GetDictionary,
    'getvalueforkey': GetDictionaryValue,
    'setvalueforkey': SetDictionaryValue,
    'getipaddress': GetIpAddress,
    'documentpicker.open': GetFileFromFolder,
    'getitemtype': GetType,
    'detect.number': GetNumbers,
    'email': EmailAddress,
    'phonenumber': PhoneNumber,
    'urlencode': URLEncode,
    'savetocameraroll': SaveToCameraRoll,
    'openurl': OpenURL,
    'previewdocument': Quicklook,
    'showwebpage': ShowWebpage,
    'file': File,
    'documentpicker.save': SaveFile,
    'getmyworkflows': GetShortcuts,
    'file.createfolder': CreateFolder,
    'getvariable': GetVariable,
    'getdevicedetails': GetDeviceDetails,
    'setvolume': SetVolume,
    'setbrightness': SetBrightness,
    'airplanemode.set': SetAirplaneMode,
    'cellulardata.set': SetCellularData,
    'wifi.set': SetWifi,
    'bluetooth.set': SetBluetooth,
    'lowpowermode.set': SetLowerPowerMode,
    'notification': ShowNotification,
    'appearance': SetAppearance,
    'openapp': OpenApp,
    'file.delete': DeleteFiles,
    'text.translate': Translate,
    'detectlanguage': DetectLanguage,
    'text.replace': ReplaceText,
    'base64encode': Base64Encode,
    'getwebpagecontents': GetContentsOfWebpage,
    'location': GetLocation,
    'detect.text': DetectText,
    'getbatterylevel': GetBatteryStatus,
    'dnd.set': SetFocusMode,
    'file.select': SelectFile,
    'selectphoto': SelectPhoto,
    'deletephotos': DeletePhotos,
    'askllm': AskLLM,
    'setstoredcontent': SetStoredContent,
    'getstoredcontent': GetStoredContent,
    'deletestoredcontent': DeleteStoredContent,
    'hash': Hash,
    'getclipboard': GetClipboard,
    'getcurrentlocation': GetCurrentLocation,
    'adjustdate': AdjustDate,
    'weather.currentconditions': GetWeatherConditions,
    'properties.weather.conditions': GetWeatherDetail,
    'weather.forecast': GetWeatherForecast,
    'getwifi': GetNetworkDetails,
    'text.changecase': ChangeCase,
    'number.random': RandomNumber,
    'round': RoundNumber,
    'additemtolist': AddItemToList,
    'detect.link': GetURLs,
    'detect.date': GetDates,
    'url.expand': ExpandURL,
    'geturlcomponent': GetURLComponent,
    'getitemname': GetName,
    'text.trimwhitespace': TrimWhitespace,
    'format.number': FormatNumber,
    'statistics': CalculateStatistics,
    'makezip': MakeArchive,
}

export interface ToggleSetParameters {
    OnValue: number | object
    state: boolean | object
    operation: object | string
}

export function renderToggleSetAction(definition: ActionDefinition, text: string, params: ToggleSetParameters) {
    let header: HTMLElement[] = [renderValue(capitalize(String(params.operation ?? 'Turn'))), actionText(text)];
    if (params.OnValue || params.state || !params.operation) {
        let state = params.OnValue ?? params.state ?? 1;
        let value;
        switch (typeof state) {
            case 'number':
                value = state === 1 ? 'On' : 'Off'
                break;
            case 'boolean':
                value = state ? 'On' : 'Off'
                break;
            default:
                value = state;
        }

        header.push(renderValue(value))
    }

    return renderActionHeader(definition, ...header)
}

export function actionText(value: string): HTMLElement {
    const text = document.createElement('div');
    text.innerText = value;
    text.className = 'sp-action-text';

    return text;
}

export let missingDefs: Array<string> = []

export function missingFormalDefinition(identifier: string) {
    if (missingDefs.includes(identifier)) {
        return;
    }
    if (!missingDefs.length) {
        console.warn(
            'Missing formal definitions for the following actions.',
            '\n\nAutomatic rendering should allow you to still read the value of the action\'s parameters.' +
            '\n\n**However, values unique to the action will likely not render properly.**'
        );
    }
    console.warn(
        `Missing formal definition of ${identifier}.`,
    );
    missingDefs.push(identifier);
}
