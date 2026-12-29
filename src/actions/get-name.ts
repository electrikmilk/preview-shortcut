import {renderValue} from "~/value";
import {renderActionHeader} from "~/render";
import {actions} from "~/actions";
import {Colors} from "~/colors";

interface GetNameParameters {
    WFInput?: object
}

export default {
    title: 'Get name of',
    icon: 'textformat_alt',
    background: Colors.Gray,
    render: (container: HTMLElement, params: GetNameParameters) => {
        return renderActionHeader(actions['getitemname'],
            renderValue(params.WFInput, 'Item'),
        );
    }
}
