import {renderValue} from "~/value";
import {renderActionHeader} from "~/render";
import {actions} from "~/actions";

interface GetURLsParameters {
    WFInput?: object
}

export default {
    title: 'Get URLs from',
    icon: 'link',
    render: (container: HTMLElement, params: GetURLsParameters) => {
        container.className += ' sp-blue-action';

        return renderActionHeader(actions['detect.link'],
            renderValue(params.WFInput, 'Input'),
        );
    }
}
