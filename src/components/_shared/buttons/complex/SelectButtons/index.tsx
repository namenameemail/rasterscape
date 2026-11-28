import * as React from "react";
import {
    SelectButtons as LibrarySelectButtons,
    defaultGetValue,
    type SelectButtonsEventData,
    type SelectButtonsProps as LibrarySelectButtonsProps,
} from "bbuutoonnss";
import "../../../../../styles/selectButtonsStyles.scss";
import {HotkeyButtonProps, hotkeyButtonSlot} from "./hotkeyButtonSlot";

export type {SelectButtonsEventData};

export interface SelectButtonsProps extends LibrarySelectButtonsProps, HotkeyButtonProps {}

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

    const slot = hotkeyButtonSlot({
        HK, path, name, getValue, maxKeysCount, hkLabel, hkByValue, hkLabelFormatter, hkData1, hkData2, hkData3,
    });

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
