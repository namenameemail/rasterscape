type PageOffset = {top: number, left: number, box: DOMRect | null}

export function getOffset(elem: HTMLElement): {top: number, left: number, box: DOMRect} {
    if (typeof elem.getBoundingClientRect === "function") {
        const rect = getOffsetRect(elem)
        return {top: rect.top, left: rect.left, box: rect.box!}
    } else {
        const sum = getOffsetSum(elem)
        return {top: sum.top, left: sum.left, box: sum.box ?? new DOMRect()}
    }
}

export function getOffsetSum(elem: HTMLElement | null): PageOffset {
    let top=0, left=0;
    while(elem) {
        top = top + parseInt(String(elem.offsetTop));
        left = left + parseInt(String(elem.offsetLeft));
        elem = elem.offsetParent as HTMLElement | null;
    }

    return {top: top, left: left, box: null}
}

export function getOffsetRect(elem: HTMLElement): PageOffset {
    // (1)
    let box = elem.getBoundingClientRect();

    // (2)
    let body = document.body;
    let docElem = document.documentElement;

    // (3)
    let scrollTop = window.pageYOffset || docElem.scrollTop || body.scrollTop;
    let scrollLeft = window.pageXOffset || docElem.scrollLeft || body.scrollLeft;

    // (4)
    let clientTop = docElem.clientTop || body.clientTop || 0;
    let clientLeft = docElem.clientLeft || body.clientLeft || 0;

    // (5)
    let top  = box.top +  scrollTop - clientTop;
    let left = box.left + scrollLeft - clientLeft;

    return { top: Math.round(top), left: Math.round(left), box }
}
