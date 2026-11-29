import * as React from "react";
import {ButtonSelect, defaultGetValue, type ButtonSelectProps} from "bbuutoonnss";
import {ButtonHK} from "../../hotkeyed/ButtonHK";
import {LabelFormatter} from "../../../../../store/hotkeys/label-formatters";

const HotkeyButton = React.forwardRef<React.ElementRef<typeof ButtonSelect>, ButtonSelectProps>(function HotkeyButton(props, ref) {
    return React.createElement(ButtonHK, {...props, ref});
});

export interface HotkeyButtonProps {
    HK?: boolean
    path?: string
    maxKeysCount?: number
    hkLabel?: string
    hkByValue?: boolean
    hkLabelFormatter?: LabelFormatter
    hkData1?: any
    hkData2?: any
    hkData3?: any
}

export const hotkeyButtonSlot = ({
    HK = true,
    path,
    name,
    getValue = defaultGetValue,
    maxKeysCount,
    hkLabel,
    hkByValue = true,
    hkLabelFormatter,
    hkData1,
    hkData2,
    hkData3,
}: HotkeyButtonProps & {name?: string, getValue?: (item?: any) => any}) => {
    if (!HK) return {};
    const hotkeyPath = path || name;
    return {
        component: HotkeyButton,
        getComponentProps: (item: any) => {
            const itemValue = getValue(item);
            return {
                path: `${hotkeyPath}.${itemValue}`,
                maxKeysCount,
                hkLabel: hkByValue ? `${hkLabel}.${itemValue}` : hkLabel,
                hkLabelFormatter,
                hkData0: item,
                hkData1,
                hkData2,
                hkData3,
            };
        },
    };
};
