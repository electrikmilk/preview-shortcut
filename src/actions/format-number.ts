import {renderValue} from "~/value";
import {renderActionHeader} from "~/render";
import {actions, actionText} from "~/actions";
import {Colors} from "~/colors";

interface FormatNumberParameters {
    WFNumber?: number | object
    WFNumberFormatDecimalPlaces?: number | object
}

export default {
    title: 'Format',
    icon: 'number',
    background: Colors.Gray,
    render: (container: HTMLElement, params: FormatNumberParameters) => {
        const places = params.WFNumberFormatDecimalPlaces ?? 2;

        return renderActionHeader(actions['format.number'],
            renderValue(params.WFNumber, 'Number'),
            actionText('to'),
            renderValue(typeof places === 'object' ? places : `${places} decimal places`),
        );
    }
}
