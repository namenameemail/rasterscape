import * as React from "react";
import keyboardjs from "keyboardjs";
import {NodeType} from "../../../utils/consts";
import {profileHotkeyAltP} from "../../../utils/profileHotkeys";

function isProjectsPanelHotkey(keys: KeyProps['keys']): boolean {
    if (!keys) {
        return false;
    }

    const list = Array.isArray(keys) ? keys : [keys];
    return list.some(key => key === 'alt + p' || key === 'option + p');
}

export interface KeyProps {
    keys: string | string[]
    emptyKeys?: boolean

    onPress?(e: keyboardjs.KeyEvent, keys?: string | string[], data?: any): void

    onRelease?(e: keyboardjs.KeyEvent, keys?: string | string[], data?: any): void

    data?: any

    name?: string
}

export interface KeyState {
}

export const INPUT_WITH_HOTKEYS_DATA_ATTRIBUTE = 'data-hotkeys';

const blocksInput = (activeElement: Element, keys: KeyProps['keys']) =>
    activeElement.nodeName === NodeType.Input
    && (!activeElement.getAttribute(INPUT_WITH_HOTKEYS_DATA_ATTRIBUTE) || keys.length === 1)

export const AppHotkeyTrigger: React.FunctionComponent<KeyProps> = React.memo((props) => {
    const propsRef = React.useRef(props);
    propsRef.current = props;

    const handlePress = React.useRef((e?: keyboardjs.KeyEvent) => {
        const activeElement = document.activeElement;
        const {onPress, keys, data, name} = propsRef.current;
        const isProjectsPanel = name === 'projectsPanel' || isProjectsPanelHotkey(keys);

        if (isProjectsPanel) {
            profileHotkeyAltP('keyboardjs handlePress', {
                name,
                keys,
                key: e?.key,
                code: e?.code,
                altKey: e?.altKey,
                activeElement: activeElement?.nodeName,
            });
        }

        if (!e || !activeElement) return
        if (blocksInput(activeElement, keys)) {
            if (isProjectsPanel) {
                profileHotkeyAltP('blocked focus in input', {
                    activeElement: activeElement.nodeName,
                    hasHotkeysAttr: !!activeElement.getAttribute(INPUT_WITH_HOTKEYS_DATA_ATTRIBUTE),
                });
            }
            return;
        }

        e.preventRepeat();
        onPress && onPress(e, keys, data);
    }).current;

    const handleRelease = React.useRef((e?: keyboardjs.KeyEvent) => {
        if (!e) return
        const activeElement = document.activeElement;

        if (!activeElement) return
        if (blocksInput(activeElement, propsRef.current.keys)) {
            return;
        }

        const {onRelease, keys, data} = propsRef.current;
        onRelease && onRelease(e, keys, data);
    }).current;

    const prevPropsRef = React.useRef<KeyProps | null>(null);

    React.useEffect(() => {
        const prev = prevPropsRef.current;
        const {keys, emptyKeys, name} = props;

        if (!prev) {
            if (name === 'projectsPanel' || isProjectsPanelHotkey(keys)) {
                profileHotkeyAltP('keyboardjs bind', {name, keys});
            }
            if (keys || emptyKeys) {
                keyboardjs.bind(keys, handlePress, handleRelease);
            }
        } else if (prev.keys !== keys) {
            if (prev.name === 'projectsPanel' || isProjectsPanelHotkey(prev.keys)) {
                profileHotkeyAltP('keyboardjs unbind', {name: prev.name, keys: prev.keys});
            }
            keyboardjs.unbind(prev.keys, handlePress, handleRelease);
            if (keys || emptyKeys) {
                if (name === 'projectsPanel' || isProjectsPanelHotkey(keys)) {
                    profileHotkeyAltP('keyboardjs bind', {name, keys});
                }
                keyboardjs.bind(keys, handlePress, handleRelease);
            }
        }

        prevPropsRef.current = props;
    });

    React.useEffect(() => () => {
        keyboardjs.unbind(propsRef.current.keys, handlePress, handleRelease);
    }, [handlePress, handleRelease]);

    return null;
});
