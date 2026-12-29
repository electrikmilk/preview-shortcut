import {renderValue} from "~/value";
import {renderActionHeader} from "~/render";
import {actions} from "~/actions";
import {Colors} from "~/colors";

interface TrimWhitespaceParameters {
    WFInput?: string | object
}

export default {
    title: 'Trim whitespace from',
    icon: 'text_alignleft',
    background: Colors.Yellow,
    render: (container: HTMLElement, params: TrimWhitespaceParameters) => {
        return renderActionHeader(actions['text.trimwhitespace'],
            renderValue(params.WFInput, 'Text'),
        );
    }
}
