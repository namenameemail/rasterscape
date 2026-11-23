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

export class KeyTrigger extends React.PureComponent<UserHotkeyTriggerProps> {

    getKey = (props: UserHotkeyTriggerProps) => {
        const { keyValue } = props;
        return keyValue;
    };
    getCode = (props: UserHotkeyTriggerProps) => {
        const { codeValue } = props;
        return codeValue;
    };
    getCodes = (props: UserHotkeyTriggerProps): string[] => {
        const code = this.getCode(props);
        if (!code) {
            return [];
        }
        return Array.isArray(code) ? code : [code];
    };
    handlePress = (e?: keyboardjs.KeyEvent) => {
        if (!e) return
        const { keyValue, codeValue, withInputs } = this.props;

        this.props.debug && coordHelper.writeln(e.key, keyValue, codeValue);
        if (keyValue && e.key !== keyValue) {
            return;
        }

        const activeElement = document.activeElement
        if (!activeElement) return
        if (activeElement.nodeName === NodeType.Input && !withInputs) {
            return;
        }

        e.preventRepeat();
        const {onPress, name} = this.props;
        onPress && onPress(e, name, keyValue, codeValue);
    };

    handleRelease = (e?: keyboardjs.KeyEvent) => {
        if (!e) return
        const { keyValue, codeValue, withInputs } = this.props;

        if (keyValue && e.key !== keyValue) {
            return;
        }
        const activeElement = document.activeElement
        if (!activeElement) return
        if (activeElement.nodeName === NodeType.Input && !withInputs) {
            return;
        }

        const {onRelease, name} = this.props;
        onRelease && onRelease(e, name, keyValue, codeValue);
    };

    componentDidMount() {
        const codes = this.getCodes(this.props);
        this.props.debug && coordHelper.writeln('mount - code', codes)
        codes.forEach(code => {
            keyboardjs.bind(code, this.handlePress, this.handleRelease)
            this.props.debug && coordHelper.writeln('BIND', code)
        });
    }

    componentDidUpdate(prevProps: UserHotkeyTriggerProps) {
        const prevCodes = this.getCodes(prevProps);
        const codes = this.getCodes(this.props);

        this.props.debug && coordHelper.writeln('update - code', codes, prevCodes.join(',') !== codes.join(','))

        if (prevCodes.join(',') !== codes.join(',')) {
            prevCodes.forEach(code => {
                keyboardjs.unbind(code, this.handlePress, this.handleRelease);
                this.props.debug && coordHelper.writeln('UNBIND', code)
            });

            codes.forEach(code => {
                keyboardjs.bind(code, this.handlePress, this.handleRelease);
                this.props.debug && coordHelper.writeln('BIND', code)
            });
        }
    }



    componentWillUnmount() {
        this.getCodes(this.props).forEach(code => {
            keyboardjs.unbind(code, this.handlePress, this.handleRelease);
            this.props.debug && coordHelper.writeln('unmount UNBIND', code)
        });
    }

    render() {
        return <></>;
    }
}
