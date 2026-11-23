import {patternsService} from '../../index'
import {imageDataToCanvas} from '../../../utils/canvas/helpers/imageData'
import {PatternBuffer} from './patternServices/PatternBuffer'
import {PatternValuesService} from './patternServices/PatternValuesService'
import {PatternVideoService} from './patternServices/PatternVideoService'

const pattern = (id: string | null | undefined) =>
    id ? patternsService.pattern[id] : undefined

export const neighborValues = (id: string | null | undefined): PatternValuesService | undefined =>
    pattern(id)?.valuesService

export const neighborBuffer = (id: string | null | undefined): PatternBuffer | undefined =>
    pattern(id)?.canvasService.buffer

export const neighborMaskedGpu = (id: string | null | undefined) =>
    pattern(id)?.valuesService.ensureMaskedGpu() ?? null

export const neighborVideo = (id: string): PatternVideoService | undefined =>
    pattern(id)?.videoService

export const neighborCanvas = (id: string | null | undefined): HTMLCanvasElement | null => {
    const source = pattern(id)
    if (!source) {
        return null
    }

    const boundCanvas = source.canvasService.canvas
    if (boundCanvas) {
        return boundCanvas
    }

    const imageData = source.canvasService.getImageData()
    if (!imageData) {
        return null
    }

    return imageDataToCanvas(imageData)
}
