import {ChangeFunctionState} from "../changeFunctions/types";

type Translate = (key: string, options?: unknown) => string

const paramsType = (params: ChangeFunctionState['params'] | undefined) =>
    params && 'type' in params && params.type ? '.' + params.type : ''

export const Translations = {
    cf: (t: Translate) => (cf: ChangeFunctionState) => {
        return t('cf.hotkeysDescription.type.' + cf?.type) + cf?.number + t(`cf.types.${cf?.type}${paramsType(cf?.params)}`)
    },
    cfName: (t: Translate) => (cf: {type: ChangeFunctionState['type'], number: number}) => {
        return t('cf.hotkeysDescription.type.' + cf?.type) + cf?.number;
    }
};