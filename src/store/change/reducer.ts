import * as immutable from 'object-path-immutable';
import {AppState} from "../index";
import {ChangeAction, ChangeToStartValueAction, EChangeAction} from "./actions";
import {changeFunctionFactory} from "../changeFunctions/factory";

const isChange = (action: unknown): action is ChangeAction =>
    typeof action === 'object' && !!action
    && 'time' in action && typeof action.time === 'number'
    && 'position' in action && typeof action.position === 'object' && !!action.position
    && 'patternId' in action.position && typeof action.position.patternId === 'string'

const isToStart = (action: unknown): action is ChangeToStartValueAction =>
    typeof action === 'object' && !!action && 'path' in action && typeof action.path === 'string'

export const changeReducer = (state: AppState, action: {type: string}): AppState => {
    if (action.type === EChangeAction.CHANGE) {
        if (!isChange(action)) return state
        const {changeFunctions: {functions: changeFunctions}, changingValues, patterns} = state;

        return Object.values(changingValues).reduce((res, changingValue) => {

            let vPath, nextValue;

            // for (let i = 0; i < position.coordinates.length; i++) {
                const {
                    active,
                    path,
                    range,
                    changeFunctionId,
                    startValue
                } = changingValue;

                const patternId = action.position.patternId
                if (!patternId) return res
                const pattern = patterns[patternId];

                // console.log(path, active);
                if (!active) return res;

                const changeFunctionData = changeFunctions[changeFunctionId];

                const changeFunction = changeFunctionFactory.getFunction(changeFunctionId + '-' + path, changeFunctionData.type);

                // console.log(changeFunction(changeFunctionData.params, range, pattern)(startValue, action.time, action.position), changeFunctionData.params, range, pattern, startValue, action.time, action.position);

                // let nextValue = changeFunction({
                nextValue = changeFunction({
                    params: changeFunctionData.params,
                    range,
                    pattern,
                    startValue,
                    time: action.time,
                    position: {
                        x: action.position.x ?? 0,
                        y: action.position.y ?? 0,
                    }
                });

                if (nextValue === undefined)
                    return res;

                nextValue = Math.min(Math.max(nextValue, range[0]), range[1]);

                vPath = path
            // }


            return res.set(vPath, nextValue)
        }, immutable.wrap(state)).value();
    }
    if (action.type === EChangeAction.TO_START_VALUE) {
        if (!isToStart(action)) return state
        const {path} = action;
        const {changingValues} = state;

        return changingValues[path]
            ? immutable.wrap(state).set(path, changingValues[path].startValue).value()
            : state;
    }
    if (action.type === EChangeAction.ALL_TO_START_VALUE) {
        const {changingValues} = state;

        return Object.values(changingValues).reduce((res, {path, startValue}) => {
            return res.set(path, startValue)
        }, immutable.wrap(state)).value();
    }
    return state
}
