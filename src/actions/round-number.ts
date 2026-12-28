import {renderValue} from "~/value";
import {renderActionHeader, renderParameters} from "~/render";
import {actions, actionText} from "~/actions";
import {Colors} from "~/colors";

interface RoundNumberParameters {
    WFInput: object | number
    WFRoundMode: object | string
    WFRoundTo: object | string
}

export default {
    title: 'Round',
    icon: 'equal',
    background: Colors.Gray,
    render: (container: HTMLElement, params: RoundNumberParameters) => {
        const action = renderActionHeader(actions['round'],
            renderValue(params.WFInput, 'Number'),
            actionText('to'),
            renderValue(params.WFRoundTo, 'Rounding'),
        );
        action.appendChild(renderParameters(actions['round'], {
            'Mode': params.WFRoundMode ?? 'Normal',
        }));

        return action;
    }
}
