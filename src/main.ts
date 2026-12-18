import 'framework7/css/bundle';
import 'framework7-icons/css/framework7-icons.css';

import './style.css';

import {
    assertControlFlowClosed,
    renderAutomations,
    renderDetails,
    renderInputs,
    renderShortcut,
    renderVariables,
    resetContainers,
    setContainer,
    WFWorkflowNoInputBehavior
} from "~/render";

import {parse} from '@plist/plist';

import Framework7 from 'framework7/lite/bundle';
import {renderClass, renderElement} from "~/element";

let preview: HTMLDivElement | null;

const numericCharacterReference = /&#(?:x([0-9a-fA-F]+)|([0-9]+));/g;

// @plist/xml.parse leaves numeric character references such as &#xA; undecoded.
function decodeCharacterReferences(value: unknown): unknown {
    if (typeof value === 'string') {
        return value.replace(numericCharacterReference, (_reference: string, hexCode?: string, decimalCode?: string): string =>
            String.fromCodePoint(hexCode ? parseInt(hexCode, 16) : Number(decimalCode))
        );
    }
    if (Array.isArray(value)) {
        return value.map(decodeCharacterReferences);
    }
    if (value !== null && Object.getPrototypeOf(value) === Object.prototype) {
        return Object.fromEntries(
            Object.entries(value as Record<string, unknown>).map(([key, entry]) => [key, decodeCharacterReferences(entry)])
        );
    }
    return value;
}

function parsePlist(data: string | ArrayBuffer): ShortcutData {
    return decodeCharacterReferences(parse(data)) as ShortcutData;
}

// Framework7's typings omit toolbar.init(), which also enables the iOS glass tabbar highlight on press
type Framework7Toolbar = Framework7['toolbar'] & { init(tabbarEl: HTMLElement): void };

export const dev = import.meta.env.DEV ?? false;

export interface PreviewOptions {
    selector: string
    name: string
    url: string
    data: object
    header: boolean
    meta: boolean
    automations: boolean
    variables: boolean
    framework7: Framework7
}

export interface ActionData {
    WFWorkflowActionIdentifier: string
    WFWorkflowActionParameters: object
}

export interface ShortcutData {
    WFWorkflowName?: string
    WFWorkflowIcon?: ShortcutIcon
    WFWorkflowActions?: Array<ActionData>
    WFWorkflowHasShortcutInputVariables?: boolean,
    WFWorkflowInputContentItemClasses?: Array<String>
    WFWorkflowOutputContentItemClasses?: Array<String>
    WFQuickActionSurfaces?: Array<String>
    WFWorkflowTypes?: Array<String>
    WFWorkflowImportQuestions?: Array<WFWorkflowImportQuestion>
    WFWorkflowNoInputBehavior?: WFWorkflowNoInputBehavior
    WFWorkflowTriggers?: Array<WFWorkflowTrigger>
}

export interface WFWorkflowTrigger {
    WFTriggerIdentifier: string
    WFTriggerSerializedParameters: object
    WFTriggerUUID: string
}

interface WFWorkflowImportQuestion {
    ActionIndex: number
    Category: string
    DefaultValue: string
    ParameterKey: string
    Text: string
}

interface ShortcutIcon {
    WFWorkflowIconStartColor: number
    WFWorkflowIconGlyphNumber: number
}

export const Log = {
    info(...message: string[]) {
        Log.log('info', ...message);
    },
    error(...message: string[]) {
        Log.log('err', ...message);
    },
    fail(...message: string[]) {
        Log.log('fail', ...message);
    },
    warn(...message: string[]) {
        Log.log('warn', ...message);
    },
    debug(...message: string[]) {
        Log.log('debug', ...message);
    },
    log(type: string, ...message: string[]) {
        const prefix = '[preview-shortcut]';
        switch (type) {
            case 'info':
                console.info(prefix, ...message);
                break;
            case 'err':
                console.error(prefix, ...message);
                break;
            case 'fail':
                throw new Error([prefix, ...message].join(' '));
            case 'warn':
                console.warn(prefix, ...message);
                break;
            case 'debug':
                if (!dev) {
                    return;
                }
                console.log(prefix, ...message);
                break;
        }
    }
};

export class ShortcutPreview {
    selector: string
    name: string
    url: string
    data: ShortcutData = {};
    header: boolean
    meta: boolean
    automations: boolean
    variables: boolean
    framework7: Framework7
    darkColorScheme: MediaQueryList = window.matchMedia('(prefers-color-scheme: dark)')

    constructor(options: PreviewOptions) {
        if (dev) {
            Log.debug('Running in development mode.');
        }

        this.selector = options.selector ?? '#shortcut-preview';
        this.name = options.name ?? null;
        this.url = options.url ?? null;
        this.data = options.data ?? null;
        this.header = options.header ?? true;
        this.meta = options.meta ?? true;
        this.automations = options.automations ?? true;
        this.variables = options.variables ?? false;
        this.framework7 = options.framework7 ?? new Framework7({
            theme: 'ios',
        });

        if (options.framework7) {
            Log.debug('Inherited Framework7 instance.');
        }

        if (this.data) {
            this.preview();
            return;
        }
        if (this.url) {
            this.loadURL();
            return;
        }
        Log.fail('Missing `data` or `url` option.');
    }

    load(data: string | ShortcutData) {
        if (data instanceof ArrayBuffer) {
            this.data = parsePlist(data);
            this.preview();
            return;
        } else if (typeof data === 'object') {
            this.data = data;
            this.preview();
            return;
        }
        try {
            this.data = JSON.parse(String(data));
        } catch (e) {
            this.data = parsePlist(data);
        }
        this.preview();
    }

    loadURL(url?: string) {
        if (url) {
            this.url = url;
        }
        fetch(this.url).then(response => {
            if (response.status !== 200) {
                Log.fail(`Unable to load shortcut (${response.status}): ${this.url}`);
            }

            return response.text();
        }).then(response => {
            this.load(response);
        }).catch(error => {
            Log.error(error);
        });
    }

    preview() {
        preview = document.querySelector<HTMLDivElement>(this.selector);
        preview?.classList.add('sp-preview');
        if (!preview) {
            Log.fail(`Selector '${this.selector}' selects nothing.`);
            return;
        }
        if (this.data.WFWorkflowActions) {
            assertControlFlowClosed(this.data.WFWorkflowActions);
        }

        preview.innerHTML = '';

        const rootContainer = renderClass('sp-container ios');
        setContainer(rootContainer)

        // Framework7 sets light variables on .ios, so the container needs .dark itself
        rootContainer.classList.toggle('dark', this.darkColorScheme.matches)
        this.darkColorScheme.onchange = ({matches}) => rootContainer.classList.toggle('dark', matches)

        resetContainers()

        if (this.variables && this.data.WFWorkflowActions && this.data.WFWorkflowActions.length !== 0) {
            renderVariables(this.data.WFWorkflowActions)
        }
        if (this.meta) {
            renderDetails(this.data)
            const toolbar = this.framework7.toolbar as Framework7Toolbar
            toolbar.init(rootContainer.querySelector('.sp-modal .tabbar') as HTMLElement)
        }

        if (this.header) {
            const header = renderClass('sp-header');

            const icon = renderClass('shortcut-icon s64');
            if (this.data.WFWorkflowIcon) {
                const iconColor: number = this.data.WFWorkflowIcon.WFWorkflowIconStartColor;
                const iconGlyph: number = this.data.WFWorkflowIcon.WFWorkflowIconGlyphNumber;
                icon.classList.add('c' + iconColor)
                icon.classList.add('g' + iconGlyph)
            }
            header.appendChild(icon);

            const title = renderElement('div', {
                className: 'sp-header-title',
                innerText: this.name ?? this.data.WFWorkflowName ?? 'Shortcut',
            });
            header.appendChild(title);

            const count = renderElement('div', {
                className: 'sp-header-action-count',
                innerText: (this.data?.WFWorkflowActions?.length ?? 0) + ' actions'
            });
            header.appendChild(count);

            preview.appendChild(header);
        }

        if (this.meta) {
            renderInputs(this.data);
        }

        if (this.automations) {
            renderAutomations(this.data)
        }

        if (this.data.WFWorkflowActions && this.data.WFWorkflowActions.length !== 0) {
            renderShortcut(this.data.WFWorkflowActions);
        } else {
            const empty = renderElement('div', {
                className: 'sp-actions-empty',
                innerText: 'This Shortcut contains 0 actions.'
            });
            rootContainer.appendChild(empty);
        }

        preview.appendChild(rootContainer);
    }
}
