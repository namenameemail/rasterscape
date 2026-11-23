// Which HTML element is the target of the event
let curtop: number;
function mouseTarget(e?: Event | null) {
    const ev = e || window.event;
    if (!ev) return null;
    let targ: EventTarget | null = ev.target;
    if (!targ && "srcElement" in ev) targ = (ev as Event & {srcElement?: EventTarget | null}).srcElement ?? null;
    if (targ instanceof Node && targ.nodeType === 3) // defeat Safari bug
        targ = targ.parentNode;
    return targ;
}

// Mouse position relative to the document
// From http://www.quirksmode.org/js/events_properties.html
function mousePositionDocument(e?: MouseEvent) {
    var posx = 0;
    var posy = 0;
    const ev = e || (window.event as MouseEvent | undefined);
    if (!ev) return {x: posx, y: posy};
    if (ev.pageX || ev.pageY) {
        posx = ev.pageX;
        posy = ev.pageY;
    }
    else if (ev.clientX || ev.clientY) {
        posx = ev.clientX + document.body.scrollLeft + document.documentElement.scrollLeft;
        posy = ev.clientY + document.body.scrollTop + document.documentElement.scrollTop;
    }
    return {
        x : posx,
        y : posy
    };
}

// Find out where an element is on the page
// From http://www.quirksmode.org/js/findpos.html
function findPos(obj: HTMLElement) {
    var curleft = curtop = 0;
    let node: HTMLElement | null = obj;
    if (node.offsetParent) {
        do {
            curleft += node.offsetLeft;
            curtop += node.offsetTop;
            node = node.offsetParent as HTMLElement | null;
        } while (node);
    }
    return {
        left : curleft,
        top : curtop
    };
}

// Mouse position relative to the element
// not working on IE7 and below
export function mousePositionElement(e: MouseEvent) {
    var mousePosDoc = mousePositionDocument(e);
    var target = mouseTarget(e);
    if (!(target instanceof HTMLElement)) return {x: 0, y: 0};
    var targetPos = findPos(target);
    var posx = mousePosDoc.x - targetPos.left;
    var posy = mousePosDoc.y - targetPos.top;
    return {
        x : posx,
        y : posy
    };
}
