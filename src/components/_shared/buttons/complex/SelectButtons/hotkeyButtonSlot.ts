import {defaultGetValue} from "bbuutoonnss";
import {ButtonHK} from "../../hotkeyed/ButtonHK";
import {LabelFormatter} from "../../../../../store/hotkeys/label-formatters";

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
        component: ButtonHK,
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
