import {renderValue} from "~/value";
import {renderActionHeader} from "~/render";
import {actions, actionText} from "~/actions";
import {Colors} from "~/colors";

interface GetNetworkDetailsParameters {
    WFCellularDetail: object | string
    WFWiFiDetail: object | string
    WFEthernetDetail: object | string
    WFNetworkDetailsNetwork: object | string
}

export default {
    title: 'Get',
    icon: 'globe',
    color: 'white',
    background: Colors.Blue,
    render: (container: HTMLElement, params: GetNetworkDetailsParameters) => {
        return renderActionHeader(actions['getwifi'],
            renderValue(params.WFNetworkDetailsNetwork ?? 'Network'),
            actionText('network\'s'),
            renderValue(params.WFCellularDetail ?? params.WFWiFiDetail ?? params.WFEthernetDetail ?? 'Detail'),
        )
    }
}
