import {renderValue} from "~/value";
import {renderActionHeader} from "~/render";
import {actions, actionText} from "~/actions";
import {Colors} from "~/colors";

interface ChangeCaseParameters {
    WFCaseType: object | string
    text: object | string
}

export default {
    title: 'Change',
    icon: 'textformat',
    background: Colors.Yellow,
    render: (container: HTMLElement, params: ChangeCaseParameters) => {
        return renderActionHeader(actions['text.changecase'],
            renderValue(params.text ?? 'Text'),
            actionText('to'),
            renderValue(params.WFCaseType ?? 'Case'),
        )
    }
}
