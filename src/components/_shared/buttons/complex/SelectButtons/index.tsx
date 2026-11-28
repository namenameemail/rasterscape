import * as React from "react";
import {
    SelectButtons as LibrarySelectButtons,
    defaultGetValue,
    type SelectButtonsEventData,
    type SelectButtonsProps as LibrarySelectButtonsProps,
} from "bbuutoonnss";
import {ButtonHK} from "../../hotkeyed/ButtonHK";
import {LabelFormatter} from "../../../../../store/hotkeys/label-formatters";
import "../../../../../styles/selectButtonsStyles.scss";

export type {SelectButtonsEventData};

export interface SelectButtonsProps extends LibrarySelectButtonsProps {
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

export type SelectButtonsImperativeHandlers = React.ElementRef<typeof LibrarySelectButtons>

export const SelectButtons = React.forwardRef<SelectButtonsImperativeHandlers, SelectButtonsProps>(function SelectButtons(props, ref) {
    const {
        HK = true,
        path,
        maxKeysCount,
        hkLabel,
        hkByValue = true,
        hkLabelFormatter,
        hkData1,
        hkData2,
        hkData3,
        name,
        getValue = defaultGetValue,
        ...rest
    } = props;

    const hotkeyPath = path || name;
    const slot = HK ? {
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
    } : {};

    return (
        <LibrarySelectButtons
            {...rest}
            {...slot}
            ref={ref}
            name={name}
            getValue={getValue}
        />
    );
});
