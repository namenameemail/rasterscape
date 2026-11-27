import {ButtonNumberProps} from "./buttonNumberTypes";
import {DragPoint, ValueD} from "./valueD";

export const buttonNumberStep = (pres = 0) => Math.pow(10, -pres);

export const calcButtonNumberValue = (
    e: DragPoint,
    locked: boolean | undefined,
    props: ButtonNumberProps,
    startPoint: [number, number] | null,
    startValue: any,
    value: any,
    pre: DragPoint | null,
) => {
    const {range, from, to, integer, pres} = props;
    if (!startPoint) return value;
    let valueD = props.valueD;
    let step: (oldValue: any, dx: number, dy: number) => any;

    if (!valueD) {
        step = ValueD.VerticalLinear(Math.pow(10, pres ?? 0))
    } else if (typeof valueD === 'number') {
        step = ValueD.VerticalLinear(valueD);
    } else {
        step = valueD;
    }
    // valueD = ValueD.VerticalLinear(Math.pow(10, pres))


    // let nextValue = valueD(this.state.startValue, e.clientX - this.state.redPoint1[0], e.clientY - this.state.redPoint1[1]);
    const low = (range ? range[0] : from) as number;
    const high = (range ? range[1] : to) as number;
    const preX = pre ? pre.pageX : undefined;
    const preY = pre ? pre.pageY : undefined;
    let nextValue = !locked
        ? step(startValue, e.clientX - startPoint[0], e.clientY - startPoint[1])
        : step(startValue, e.movementX + (preX as number) - startPoint[0], e.movementY + (preY as number) - startPoint[1]);
    nextValue = Math.min(Math.max(nextValue, low), high);

    if (integer) {
        nextValue = Math.round(nextValue);
    }
    return nextValue;
};
