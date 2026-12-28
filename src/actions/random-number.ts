import {renderValue} from "~/value";
import {renderActionHeader} from "~/render";
import {actions, actionText} from "~/actions";
import {Colors} from "~/colors";

interface RandomNumberParameters {
    WFRandomNumberMinimum: object | number
    WFRandomNumberMaximum: object | number
}

export default {
    title: 'Random number between',
    icon: 'number',
    background: Colors.Gray,
    render: (container: HTMLElement, params: RandomNumberParameters) => {
        return renderActionHeader(actions['number.random'],
            renderValue(params.WFRandomNumberMinimum ?? 'Minimum'),
            actionText('and'),
            renderValue(params.WFRandomNumberMaximum ?? 'Maximum'),
        )
    }
}
