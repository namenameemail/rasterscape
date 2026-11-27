import * as React from "react";
import keyboardjs from "keyboardjs";
import {NodeType} from "../../../utils/consts";
import {coordHelper} from "../../Area/canvasPosition.servise";

export interface UserHotkeyTriggerProps {
    keyValue?: string
    codeValue?: string | string[] | null

    onPress?(e: keyboardjs.KeyEvent, name?: any, key?: string, code?: string | string[] | null): void

    onRelease?(e: keyboardjs.KeyEvent, name?: any, key?: string, code?: string | string[] | null): void

    name?: any

    debug?: boolean;

    withInputs?: boolean
}

export const INPUT_WITH_HOTKEYS_DATA_ATTRIBUTE = 'data-hotkeys';

const getCodes = (props: UserHotkeyTriggerProps): string[] => {
    const code = props.codeValue;
    if (!code) {
        return [];
    }
    return Array.isArray(code) ? code : [code];
};

export const KeyTrigger: React.FunctionComponent<UserHotkeyTriggerProps> = React.memo((props) => {
    const propsRef = React.useRef(props);
    propsRef.current = props;

    const handlePress = React.useRef((e?: keyboardjs.KeyEvent) => {
        if (!e) return
        const {keyValue, codeValue, withInputs, debug, onPress, name} = propsRef.current;

        debug && coordHelper.writeln(e.key, keyValue, codeValue);
        if (keyValue && e.key !== keyValue) {
            return;
        }

        const activeElement = document.activeElement
        if (!activeElement) return
        if (activeElement.nodeName === NodeType.Input && !withInputs) {
            return;
        }

        e.preventRepeat();
        onPress && onPress(e, name, keyValue, codeValue);
    }).current;

    const handleRelease = React.useRef((e?: keyboardjs.KeyEvent) => {
        if (!e) return
        const {keyValue, codeValue, withInputs, onRelease, name} = propsRef.current;

        if (keyValue && e.key !== keyValue) {
            return;
        }
        const activeElement = document.activeElement
        if (!activeElement) return
        if (activeElement.nodeName === NodeType.Input && !withInputs) {
            return;
        }

        onRelease && onRelease(e, name, keyValue, codeValue);
    }).current;

    const prevCodesRef = React.useRef<string[] | null>(null);

    React.useEffect(() => {
        const codes = getCodes(props);
        const prevCodes = prevCodesRef.current;
        if (prevCodes === null) {
            props.debug && coordHelper.writeln('mount - code', codes)
            codes.forEach(code => {
                keyboardjs.bind(code, handlePress, handleRelease)
                props.debug && coordHelper.writeln('BIND', code)
            });
        } else {
            const changed = prevCodes.join(',') !== codes.join(',')
            props.debug && coordHelper.writeln('update - code', codes, changed)
            if (changed) {
                prevCodes.forEach(code => {
                    keyboardjs.unbind(code, handlePress, handleRelease);
                    props.debug && coordHelper.writeln('UNBIND', code)
                });

                codes.forEach(code => {
                    keyboardjs.bind(code, handlePress, handleRelease);
                    props.debug && coordHelper.writeln('BIND', code)
                });
            }
        }
        prevCodesRef.current = codes;
    });

    React.useEffect(() => () => {
        getCodes(propsRef.current).forEach(code => {
            keyboardjs.unbind(code, handlePress, handleRelease);
            propsRef.current.debug && coordHelper.writeln('unmount UNBIND', code)
        });
    }, [handlePress, handleRelease]);

    return null;
});
