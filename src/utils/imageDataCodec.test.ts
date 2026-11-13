import {describe, expect, it} from 'vitest'
import {decodeImageData, encodeImageData} from './imageDataCodec'

function image(width: number, height: number, fill: number): ImageData {
    const data = new Uint8ClampedArray(width * height * 4)
    data.fill(fill)
    return new ImageData(data, width, height)
}

describe('decodeImageData', () => {
    it('reads bytes stored as a typed array', () => {
        const source = image(2, 2, 7)
        const decoded = decodeImageData({
            width: 2,
            height: 2,
            bytes: new Uint8Array(source.data),
        } as any)

        expect(decoded?.data[0]).toBe(7)
        expect(decoded?.width).toBe(2)
    })

    it('reads base64 with whitespace', () => {
        const encoded = encodeImageData(image(1, 1, 9))!
        encoded.data = encoded.data.slice(0, 4) + '\n' + encoded.data.slice(4)
        const decoded = decodeImageData(encoded)

        expect(decoded?.data[0]).toBe(9)
    })

    it('skips a string that is not base64', () => {
        expect(decodeImageData({width: 1, height: 1, data: 'not base64'})).toBeNull()
    })
})
