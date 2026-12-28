import {renderValue} from "~/value";
import {renderActionContent, renderActionHeader, renderContainer} from "~/render";
import {actions, actionText} from "~/actions";

import {Colors} from "~/colors";
import {renderClass, renderElement} from "~/element";

interface IfOtherwiseParameters {
    WFInput: string | object
    WFConditionalActionString: string | object
    WFNumberValue: number | string | object
    WFAnotherNumber: number | string | object
    WFDate: string | object
    WFAnotherDate: string | object
    WFDuration: object
    WFControlFlowMode: number
    WFCondition: number
    WFConditions: WFConditions
}

interface WFConditions {
    Value: WFCondition
}

interface WFCondition {
    WFActionParameterFilterPrefix: ParameterFilterPrefix
    WFActionParameterFilterTemplates: IfOtherwiseParameters[]
}

enum ParameterFilterPrefix {
    None = -1,
    Any = 0,
    All = 1
}

// Dates reuse the less than (0), less or equal (1), greater or equal (3) and greater than (2) codes
const dateConditionTypes: Record<number, string> = {
    0: 'is before',
    1: 'is on or before',
    2: 'is after',
    3: 'is on or after',
};

interface RenderedConditions {
    header: HTMLElement[]
    conditionals: HTMLElement[]
}

export default {
    icon: 'arrow_branch',
    background: Colors.Gray,
    render: (container: HTMLElement, params: IfOtherwiseParameters) => {
        let rendered: RenderedConditions = {header: [], conditionals: []};

        switch (params.WFControlFlowMode) {
            case 2:
                actions['conditional'].title = 'End If';
                break;
            case 1:
                if (!hasConditions(params)) {
                    actions['conditional'].title = 'Otherwise';
                    break;
                }

                actions['conditional'].title = 'Otherwise if';
                rendered = renderConditions(params);
                break;
            default:
                actions['conditional'].title = 'If';
                rendered = renderConditions(params);
        }

        const {header, conditionals} = rendered;
        const root = renderElement('div', {}, renderActionHeader(actions['conditional'], ...header));
        if (conditionals.length !== 0) {
            root.append(renderActionContent(
                ...conditionals
            ))
        }

        return root;
    }
}

// A single condition is stored as flat parameters, more than one as WFConditions
function hasConditions(params: IfOtherwiseParameters): boolean {
    return params.WFConditions !== undefined || params.WFCondition !== undefined;
}

function renderConditions(params: IfOtherwiseParameters): RenderedConditions {
    if (!params.WFConditions) {
        return {header: renderConditional(params), conditionals: []};
    }

    const header: HTMLElement[] = [];
    const conditionals: HTMLElement[] = [];
    const {WFActionParameterFilterPrefix, WFActionParameterFilterTemplates} = params.WFConditions.Value;

    if (WFActionParameterFilterPrefix !== ParameterFilterPrefix.None) {
        switch (WFActionParameterFilterPrefix) {
            case ParameterFilterPrefix.Any:
                header.push(renderValue("Any"))
                break;
            case ParameterFilterPrefix.All:
                header.push(renderValue("All"))
                break;
        }
        header.push(actionText("are true"))
    }

    if (!WFActionParameterFilterTemplates) {
        return {header, conditionals};
    }

    if (WFActionParameterFilterTemplates.length === 1) {
        header.push(...renderConditional(WFActionParameterFilterTemplates[0]))
    } else {
        for (const condition of WFActionParameterFilterTemplates) {
            conditionals.push(renderClass('sp-condition', renderContainer(...renderConditional(condition))))
        }
    }

    return {header, conditionals};
}

function renderConditional(params: IfOtherwiseParameters): HTMLElement[] {
    let conditional: HTMLElement[] = [];
    conditional.push(renderValue(params.WFInput ?? null, 'Input'));

    let conditionType;
    switch (params.WFCondition) {
        case 4:
            conditionType = 'is';
            break;
        case 5:
            conditionType = 'is not';
            break;
        case 100:
            conditionType = 'has any value';
            break;
        case 101:
            conditionType = 'does not have any value';
            break;
        case 99:
            conditionType = 'contains';
            break;
        case 999:
            conditionType = 'does not contain';
            break;
        case 8:
            conditionType = 'begins with';
            break;
        case 9:
            conditionType = 'ends with';
            break;
        case 2:
            conditionType = 'greater than';
            break;
        case 3:
            conditionType = 'greater or equal to';
            break;
        case 0:
            conditionType = 'less than';
            break;
        case 1:
            conditionType = 'less or equal to';
            break;
        case 1003:
            conditionType = 'between';
            break;
        case 1000:
            conditionType = 'is in the next';
            break;
        case 1001:
            conditionType = 'is in the last';
            break;
        case 1002:
            conditionType = 'is today';
            break;
    }
    if (params.WFDate !== undefined && params.WFCondition in dateConditionTypes) {
        conditionType = dateConditionTypes[params.WFCondition];
    }
    conditional.push(renderValue(conditionType, 'Condition'));

    if (params.WFConditionalActionString && (params.WFCondition !== 100 && params.WFCondition !== 101)) {
        conditional.push(renderValue(params.WFConditionalActionString, 'Text'));
    }
    if (params.WFNumberValue !== undefined) {
        conditional.push(renderValue(params.WFNumberValue, 'Number'));
    }
    if (params.WFAnotherNumber !== undefined) {
        conditional.push(actionText('and'), renderValue(params.WFAnotherNumber, 'Number'));
    }
    if (params.WFDate) {
        conditional.push(renderValue(params.WFDate, 'Date'));
    }
    if (params.WFAnotherDate) {
        conditional.push(actionText('and'), renderValue(params.WFAnotherDate, 'Date'));
    }
    if (params.WFDuration) {
        conditional.push(renderValue(params.WFDuration, 'Duration'));
    }

    return conditional;
}
