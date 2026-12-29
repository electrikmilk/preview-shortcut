import {renderValue} from "~/value";
import {renderActionHeader} from "~/render";
import {actions, actionText} from "~/actions";
import {Colors} from "~/colors";

interface CalculateStatisticsParameters {
    Input?: object
    WFStatisticsOperation?: string | object
}

export default {
    title: 'Calculate the',
    icon: 'chart_bar_fill',
    background: Colors.Gray,
    render: (container: HTMLElement, params: CalculateStatisticsParameters) => {
        return renderActionHeader(actions['statistics'],
            renderValue(params.WFStatisticsOperation ?? 'Average'),
            actionText('of'),
            renderValue(params.Input, 'Input'),
        );
    }
}
