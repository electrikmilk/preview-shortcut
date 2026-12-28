import {renderValue} from "~/value";
import {renderActionHeader} from "~/render";
import {actions, actionText} from "~/actions";
import {Colors} from "~/colors";

interface AddItemToListParameters {
    WFListItem: object | string
    WFItemIndex: object | number
    WFInsertPosition: object | string
    WFListVariable: object
}

export default {
    title: 'Add',
    icon: 'list_bullet',
    background: Colors.Orange,
    render: (container: HTMLElement, params: AddItemToListParameters) => {
        let contents = [
            renderValue(params.WFListItem ?? 'Item'),
            actionText('to'),
            renderValue(params.WFInsertPosition),
        ];

        if (params.WFItemIndex) {
            contents.push(renderValue(params.WFItemIndex, 'Index'))
        }

        contents.push(
            actionText('in'),
            renderValue(params.WFListVariable ?? 'List')
        )

        return renderActionHeader(actions['additemtolist'],
            ...contents
        )
    }
}
