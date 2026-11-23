import {base64ToImage} from "./canvas/helpers/imageData";

export const getImageFromClipboard = (
    event: ClipboardEvent,
    callback: (image: HTMLImageElement) => void,
) => {
    const items = event.clipboardData?.items;
    if (!items) return;
    for (let index in items) {
        const item = items[index];
        if (item?.kind === 'file') {
            const blob = item.getAsFile();
            if (!blob) continue;
            const reader = new FileReader();
            reader.onload = async function (loadEvent) {
                const result = loadEvent.target?.result;
                if (typeof result !== 'string') return;
                const image = await base64ToImage(result);
                callback(image);
            };
            reader.readAsDataURL(blob);
        }
    }
}


// declare class ClipboardItem {
//     constructor(data: { [mimeType: string]: Blob });
// }

export async function copyToClipboard(pngBlob: Blob) {
    try {
        await navigator.clipboard['write']([
            new ClipboardItem({
                [pngBlob.type]: pngBlob
            })
        ]);
        // console.log("Image copied");
    } catch (error) {
        console.error(error);
    }
}
