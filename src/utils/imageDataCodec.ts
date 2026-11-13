import {decodeSerializedImage, encodeRawImage} from './imageDataBinary'

export interface SerializedImageData {
    width: number
    height: number
    data: string
}

export type RawStoredImageData = {
    width: number
    height: number
    bytes: ArrayBuffer
}

export type DecodableImageData = SerializedImageData | RawStoredImageData

function isPixelBytes(value: unknown): boolean {
    return ArrayBuffer.isView(value) || Object.prototype.toString.call(value) === '[object ArrayBuffer]'
}

export function copyPixelBytes(value: unknown): Uint8ClampedArray | null {
    if (ArrayBuffer.isView(value)) {
        const view = value as ArrayBufferView
        return new Uint8ClampedArray(view.buffer.slice(view.byteOffset, view.byteOffset + view.byteLength))
    }

    if (isPixelBytes(value)) {
        return new Uint8ClampedArray((value as ArrayBuffer).slice(0))
    }

    return null
}

export function isRawStoredImageData(value: DecodableImageData): value is RawStoredImageData {
    return !!value && 'bytes' in value && isPixelBytes(value.bytes)
}

export function encodeImageData(imageData: ImageData | null | undefined): SerializedImageData | null {
    if (!imageData) {
        return null
    }

    return encodeRawImage(imageData.width, imageData.height, imageData.data.slice().buffer)
}

export function decodeImageData(serialized: DecodableImageData | null | undefined): ImageData | null {
    if (!serialized) {
        return null
    }

    const pixels = 'bytes' in serialized ? copyPixelBytes(serialized.bytes) : null
    if (pixels && serialized.width > 0 && serialized.height > 0) {
        const needed = serialized.width * serialized.height * 4
        if (pixels.length >= needed) {
            const exact = pixels.length === needed ? pixels : new Uint8ClampedArray(pixels.subarray(0, needed))
            try {
                return new ImageData(exact, serialized.width, serialized.height)
            } catch {
                return null
            }
        }
    }

    if (typeof (serialized as SerializedImageData).data !== 'string') {
        return null
    }

    try {
        return decodeSerializedImage(serialized as SerializedImageData)
    } catch {
        return null
    }
}
