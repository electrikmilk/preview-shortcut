import {renderValue} from "~/value";
import {renderActionHeader} from "~/render";
import {actions} from "~/actions";

interface ExpandURLParameters {
    URL?: string | object
}

export default {
    title: 'Expand',
    icon: 'link',
    render: (container: HTMLElement, params: ExpandURLParameters) => {
        container.className += ' sp-blue-action';

        return renderActionHeader(actions['url.expand'],
            renderValue(params.URL, 'URL'),
        );
    }
}
