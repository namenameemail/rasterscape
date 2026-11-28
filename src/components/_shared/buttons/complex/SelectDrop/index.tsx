import * as React from "react";
import {
    SelectDrop as LibrarySelectDrop,
    defaultGetValue,
    type SelectDropProps as LibrarySelectDropProps,
} from "bbuutoonnss";
import {hotkeyButtonSlot, type HotkeyButtonProps} from "../SelectButtons/hotkeyButtonSlot";

export interface SelectDropProps extends LibrarySelectDropProps, HotkeyButtonProps {}

export type SelectDropImperativeHandlers = React.ElementRef<typeof LibrarySelectDrop>

export const SelectDrop = React.forwardRef<SelectDropImperativeHandlers, SelectDropProps>(function SelectDrop(props, ref) {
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
        <LibrarySelectDrop
            {...rest}
            {...slot}
            ref={ref}
            name={name}
            getValue={getValue}
        />
    );
});
