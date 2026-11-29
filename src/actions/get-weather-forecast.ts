import {renderValue} from "~/value";
import {renderActionHeader} from "~/render";
import {actions, actionText} from "~/actions";

interface GetWeatherLocation {
    WFWeatherForecastType: object | string
    WFInput: object | string
}

export default {
    title: 'Get',
    icon: '',
    render: (container: HTMLElement, params: GetWeatherLocation) => {
        container.classList.add('sp-weather-action');

        return renderActionHeader(actions['weather.forecast'],
            renderValue(params.WFWeatherForecastType ?? 'Daily'),
            actionText('forecast at'),
            renderValue(params.WFInput ?? 'Current Location'),
        )
    }
}
