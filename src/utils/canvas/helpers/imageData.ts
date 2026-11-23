import {createCanvas} from "./base";

export const canvasToImageData = (canvas: HTMLCanvasElement): ImageData | null => {
    const context = canvas.getContext('2d');
    if (!context) return null;
    try {
        return context.getImageData(0, 0, canvas.width, canvas.height);
    } catch (e) {
        console.log(e)
        return null;
    }
};

export function imageDataToCanvas(imageData: ImageData): HTMLCanvasElement {

    const {canvas, context} = createCanvas(imageData.width, imageData.height);

    context.putImageData(imageData, 0, 0);

    return canvas;
}

export const imageToImageData = (image: CanvasImageSource & {width: number, height: number}): ImageData => {

    const {context} = createCanvas(image.width, image.height);

    context.drawImage(image, 0, 0);

    return context.getImageData(0, 0, image.width, image.height);
};


export const resizeImageData = (imageData: ImageData, width: number, height: number, noStretch?: boolean): ImageData => {
    const oldCanvas = imageDataToCanvas(imageData);
    const newCanvas = document.createElement('canvas');
    newCanvas.width = width;
    newCanvas.height = height;


    const context = newCanvas.getContext("2d");
    if (!context) throw new Error('no 2d context');

    context.imageSmoothingEnabled = false;

    !noStretch
        ? context.drawImage(oldCanvas, 0, 0, width, height)
        : context.drawImage(oldCanvas, 0, height - oldCanvas.height, oldCanvas.width, oldCanvas.height);

    const resized = canvasToImageData(newCanvas);
    if (!resized) throw new Error('no image data');
    return resized;
};

export const imageDataToBase64 = (imageData: ImageData): string => {

    const {canvas, context} = createCanvas(imageData.width, imageData.height);

    context.putImageData(imageData, 0, 0);

    return canvas.toDataURL('image/jpg');
};

export const base64ToImageData = (src: string): Promise<ImageData> => {
    return new Promise(resolve => {
        const image = new Image();
        image.src = src;
        image.onload = () => {

            const {canvas, context} = createCanvas(image.width, image.height);

            context.drawImage(image, 0, 0);

            resolve(context.getImageData(0, 0, canvas.width, canvas.height))

        }
    });
};

export const base64ToImage = (src: string): Promise<HTMLImageElement> => {
    return new Promise(resolve => {
        const image = new Image();
        image.src = src;
        image.onload = () => {
            resolve(image);
        }
    });
};

export const maskInverse = (maskImageData: ImageData): ImageData => {
    const maskInverse = copyImageData(maskImageData)
    for (let i = 0; i< maskInverse.data.length; i +=4) {
        maskInverse.data[i + 3] = 255 - maskInverse.data[i + 3];
    }
    return maskInverse;
};

export const createMaskedImageFromImageData = (
    imageData: ImageData,
    maskImageData?: ImageData,
    inverseMask?: boolean
): HTMLCanvasElement => {

    let {canvas, context} = createCanvas(imageData.width, imageData.height);

    if (maskImageData) {
        context.putImageData(
            inverseMask ? maskInverse(maskImageData) : maskImageData,
            0, 0);
        context.globalCompositeOperation = "source-in";
    }
    context.drawImage(imageDataToCanvas(imageData), 0, 0, imageData.width, imageData.height);

    return canvas;

};

export const copyImageData = (imageData: ImageData): ImageData => {
    return new ImageData(
        new Uint8ClampedArray(imageData.data),
        imageData.width,
        imageData.height
    );
};

export const getColorByCoordinate = (imageData: ImageData | null | undefined, x: number, y: number) => {
    if (!imageData)
        return;

    const i = (x + y * imageData.width) * 4;
    return [
        imageData.data[i],
        imageData.data[i + 1],
        imageData.data[i + 2],
        imageData.data[i + 3],
    ]
};


