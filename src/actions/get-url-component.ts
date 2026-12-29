import {renderValue} from "~/value";
import {renderActionHeader} from "~/render";
import {actions, actionText} from "~/actions";

interface GetURLComponentParameters {
    WFURL?: string | object
    WFURLComponent?: string | object
}

export default {
    title: 'Get',
    icon: 'link',
    render: (container: HTMLElement, params: GetURLComponentParameters) => {
        container.className += ' sp-blue-action';

        return renderActionHeader(actions['geturlcomponent'],
            renderValue(params.WFURLComponent ?? 'Scheme'),
            actionText('from'),
            renderValue(params.WFURL, 'URL'),
        );
    }
}
