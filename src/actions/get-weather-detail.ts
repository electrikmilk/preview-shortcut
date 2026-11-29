import {renderValue} from "~/value";
import {renderActionHeader} from "~/render";
import {actions, actionText} from "~/actions";

interface GetWeatherDetailParameters {
    WFContentItemPropertyName: object | string
    WFInput: object | string
}

export default {
    title: 'Get',
    icon: '',
    render: (container: HTMLElement, params: GetWeatherDetailParameters) => {
        container.classList.add('sp-weather-action');

        return renderActionHeader(actions['properties.weather.conditions'],
            renderValue(params.WFContentItemPropertyName ?? 'Detail'),
            actionText('from'),
            renderValue(params.WFInput ?? 'Weather Conditions'),
        )
    }
}
