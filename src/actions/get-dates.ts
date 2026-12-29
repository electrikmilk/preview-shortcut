import {renderValue} from "~/value";
import {renderActionHeader} from "~/render";
import {actions} from "~/actions";

interface GetDatesParameters {
    WFInput?: object
}

export default {
    title: 'Get dates from',
    icon: 'calendar',
    render: (container: HTMLElement, params: GetDatesParameters) => {
        container.className += ' sp-date-action';

        return renderActionHeader(actions['detect.date'],
            renderValue(params.WFInput, 'Input'),
        );
    }
}
