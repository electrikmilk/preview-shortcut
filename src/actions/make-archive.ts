import {renderValue} from "~/value";
import {renderActionHeader, renderParameters} from "~/render";
import {actions, actionText} from "~/actions";

interface MakeArchiveParameters {
    WFArchiveFormat?: string | object
    WFInput?: object
    WFZIPName?: string | object
}

export default {
    title: 'Make',
    icon: 'archivebox',
    render: (container: HTMLElement, params: MakeArchiveParameters) => {
        container.className += ' sp-blue-action';

        // Shortcuts stores the format without its leading dot, Cherri 3.0.1 and earlier wrote it with one
        const format = params.WFArchiveFormat ?? 'zip';
        const action = renderActionHeader(actions['makezip'],
            renderValue(typeof format === 'string' ? `.${format.replace(/^\./, '')}` : format),
            actionText('archive from'),
            renderValue(params.WFInput, 'Input'),
        );
        if (params.WFZIPName) {
            action.appendChild(renderParameters(actions['makezip'], {
                'Archive Name': params.WFZIPName,
            }));
        }

        return action;
    }
}
