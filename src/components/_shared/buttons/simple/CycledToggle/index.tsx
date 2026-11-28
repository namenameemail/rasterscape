import * as React from "react";
import {Button, ButtonEventData, ButtonProps} from '../Button';
import classNames from "classnames";

const defaultGetValue = (item: any) => item?.value;
const defaultGetText = (item: any) => item?.text;

export interface CycledToggleEventData extends ButtonEventData {

    item: any
    items: any[]
}

export interface CycledToggleProps extends ButtonProps {


    className?: string
    name?: string
    items: any[]
    value?: any

    nullText?: string

    nullAble?: boolean

    br?: number
    width?: number

    onChange(data?: CycledToggleEventData): void

    getValue?(item: any): any

    getText?(item: any): any
}

export interface CycledToggleImperativeHandlers {
    click(e?: any): void
}

export const CycledToggle = React.forwardRef<CycledToggleImperativeHandlers, CycledToggleProps>((props, ref) => {

    const {
        value, items,
        getValue = defaultGetValue,
        getText = defaultGetText,
        className,
        nullText = '-',
        pressed,
        autofocus,
        autoblur,
    } = props;

    const [valueMap, setValueMap] = React.useState<Record<string, any>>({});
    const propsRef = React.useRef(props);
    propsRef.current = props;

    const handleClick = React.useCallback(({value, e}: {value?: any, e?: any}) => {
        const {name, items, onChange, getValue = defaultGetValue, nullAble} = props;

        const nextIndex = items.findIndex(item => getValue(item) === value) + 1;
        let newItem;

        if (items[nextIndex]) {
            newItem = items[nextIndex];
        } else {
            if (nullAble) {
                newItem = null
            } else {
                newItem = items[0];
            }
        }

        let newValue = newItem ? getValue(newItem) : null;


        onChange && onChange({
            value: newValue,
            item: newItem,
            e, items, name
        });
    }, [props]);

    React.useImperativeHandle(ref, () => ({
        click: (e) => {
            handleClick({value, e});
        }
    }), [handleClick, value]);

    React.useEffect(() => {
        const {name, items, onChange, getValue = defaultGetValue, nullAble, value} = propsRef.current;

        setValueMap(items.reduce((res: Record<string, any>, item) => {
            res[getValue(item)] = item;
            return res;
        }, {}));

        if (!value && !nullAble) {
            onChange({
                value: getValue(items[0]),
                item: items[0],
                items, name
            });
        }
    }, []);

    React.useEffect(() => {
        setValueMap(items.reduce((res: Record<string, any>, item) => {
            res[getValue(item)] = item;
            return res;
        }, {}))
    }, [items, getValue]);


    const valueItem = valueMap[value];

    return (
        <Button
            className={classNames(className, "cycled-toggle")}
            value={value}
            onClick={handleClick}
            pressed={pressed}

            autofocus={autofocus}
            autoblur={autoblur}
        >{valueItem ? getText(valueItem) : nullText}</Button>
    );
});