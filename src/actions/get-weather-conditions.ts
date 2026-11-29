import {renderValue} from "~/value";
import {renderActionHeader} from "~/render";
import {actions} from "~/actions";

interface GetCurrentWeatherParameters {
    WFWeatherCustomLocation: object | string
}

export default {
    title: 'Get Weather at',
    icon: '',
    render: (container: HTMLElement, params: GetCurrentWeatherParameters) => {
        container.classList.add('sp-weather-action');

        return renderActionHeader(actions['weather.currentconditions'],
            renderValue(params.WFWeatherCustomLocation ?? 'Current Location'),
        )
    }
}
