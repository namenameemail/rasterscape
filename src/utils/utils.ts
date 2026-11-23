const defaultValue = (_value: unknown, key?: string) => key;
export const objectToSelectItems = (
    object: object,
    value: (value: any, key: string) => any = defaultValue,
    text: (value: any, key: string) => string = (_value, key) => key,
    withNull?: boolean,
    nullText?: string
) => {
    const items = Object.keys(object).map(key => ({
        value: value((object as Record<string, any>)[key], key),
        text: text((object as Record<string, any>)[key], key),
    }));

    return withNull
        ? [{
            value: null,
            text: nullText || "-"
        }, ...items] : items;

};

export interface SelectItem<T = any> {
    value: T
    text: any
}

const defaultArrayValue = (item: any) => item;
export const arrayToSelectItems = (
    array: any[],
    value: (item: any) => any = defaultArrayValue,
    text: (item: any) => string = defaultArrayValue
): SelectItem[] =>
    array?.map(item => ({
        value: value(item),
        text: text(item),
    })) || [];

const defaultKey = ({name}: {name: string}) => name;
export const arrayToObject = (
    array: any[],
    key: (item: any) => string = defaultKey,
    value: (item: any) => any = defaultValue
) =>
    array.reduce((res: Record<string, any>, item) => ({
        ...res,
        [key(item)]: value(item),
    }), {});


export const enumToSelectItems = (
    object: object,
    value: (value: any, key: string) => any = value => value,
    text: (value: any, key: string) => string = value => value
) =>
    Object.keys(object).map(key => ({
        value: value((object as Record<string, any>)[key], key),
        text: text((object as Record<string, any>)[key], key),
    }));

export function randomInteger(min: number, max: number) {
    var rand = min - 0.5 + Math.random() * (max - min + 1);
    rand = Math.round(rand);
    return rand;
}

export const randomZ = () => {
    const size0 = randomInteger(4, 11);

    let s = "";
    for (let i = 0; i < size0; i++) {
        const ff = randomInteger(1, 20) > 10;
        s += ff ? "Z" : "z"
    }

    return s;

};

const quadNumberFormat =
    (arr: string) =>
        (string: string, offset: number) => string
            .split(((0 + offset) % 4).toString()).join(arr[0])
            .split(((1 + offset) % 4).toString()).join(arr[1])
            .split(((2 + offset) % 4).toString()).join(arr[2])
            .split(((3 + offset) % 4).toString()).join(arr[3]);

// let offset = 0;
export const dateZs = () => {

    const date = new Date();

    let f: string = 'rs2D';
    //
    // if (date.getDay() === 4) {
    //     f = 'szSZ';
    // } else if (date.getDay() === 3) {
    //     f = 'rs2d';
    // } else {
    //     f = 'szSZ';
    // }

    // offset = (offset + 1) % 4;

    return quadNumberFormat(f)(date.getTime().toString(4), 0);

};


export const toFixed2 = (value: number) => value.toFixed(2);
export const toFixed0 = (value: number) => value.toFixed(0);


// Returns a function, that, when invoked, will only be triggered at most once
// during a given window of time. Normally, the throttled function will run
// as much as it can, without ever going more than once per `wait` duration;
// but if you'd like to disable the execution on the leading edge, pass
// `{leading: false}`. To disable execution on the
// edge, ditto.
export function throttle(func: (...args: any[]) => any, wait: number, options?: {leading?: boolean, trailing?: boolean}): Function {
    var context: unknown, args: IArguments | null, result: unknown;
    var timeout: ReturnType<typeof setTimeout> | null = null;
    var previous = 0;
    if (!options) options = {};
    var later = function () {
        previous = options.leading === false ? 0 : Date.now();
        timeout = null;
        result = func.apply(context, args as any);
        if (!timeout) context = args = null;
    };
    return function (this: unknown) {
        var now = Date.now();
        if (!previous && options.leading === false) previous = now;
        var remaining = wait - (now - previous);
        context = this;
        args = arguments;
        if (remaining <= 0 || remaining > wait) {
            if (timeout) {
                clearTimeout(timeout);
                timeout = null;
            }
            previous = now;
            result = func.apply(context, args as any);
            if (!timeout) context = args = null;
        } else if (!timeout && options.trailing !== false) {
            timeout = setTimeout(later, remaining);
        }
        return result;
    };
}


export function getRandomColor() {
    // return "black";
    var letters = '0123456789ABCDEF';
    var color = '#';
    for (var i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

export const base64Size = (string: string) => (string.length - 814) / 1.37;


export const mobileAndTabletCheck = function () {
    let check = false;
    (function (a) {
        if (/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(a) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0, 4))) check = true;
    })(navigator.userAgent || navigator.vendor || (window as Window & {opera?: string}).opera || "");
    return check;
};