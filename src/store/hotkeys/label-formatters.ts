import {Translations} from "../language/helpers";
import {ChangeFunctionState} from "../changeFunctions/types";

export enum LabelFormatter {
    ChangeFunction = 'ChangeFunction'
}

type Translate = (key: string, options?: unknown) => string

type LabelData = {
    data0?: {type: ChangeFunctionState['type'], number: number}
}

export const labelFormatters: {
    [formatter: string]: (t: Translate, label: string, data: LabelData) => string
} = {
    [LabelFormatter.ChangeFunction]: (t, label, data): string => {
        const name = data.data0 ? Translations.cfName(t)(data.data0) : ''
        return t(label, data) + (name ? ' | ' + name : '')
    }
};