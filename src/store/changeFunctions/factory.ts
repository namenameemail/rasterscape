import {changeFunctionByType} from "./helpers";
import {ChangeFunctionRun, ECFType} from "./types";

export class ChangeFunctionFactory {

    functions: {[id: string]: ChangeFunctionRun} = {};

    getFunction = (id: string, type: ECFType) => {
        const existing = this.functions[id]
        if (existing) return existing
        const created = changeFunctionByType[type]()
        this.functions[id] = created
        return created
    };

}


export const changeFunctionFactory = new ChangeFunctionFactory();
