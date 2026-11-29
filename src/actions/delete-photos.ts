import {renderValue} from "~/value";
import {renderActionHeader} from "~/render";
import {actions} from "~/actions";

interface DeletePhotosParameters {
    photos: object
}

export default {
    title: 'Delete',
    icon: '',
    render: (container: HTMLElement, params: DeletePhotosParameters) => {
        container.classList.add('sp-photos-action');

        return renderActionHeader(actions['deletephotos'],
            renderValue(params.photos ?? 'Photos'),
        )
    }
}
