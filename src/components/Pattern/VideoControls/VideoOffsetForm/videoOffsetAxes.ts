import {Vector} from '../../../../utils/vector'
import {CameraAxis} from '../../../../store/patterns/_service/patternServices/PatternVideoService/ShaderVideoModule/types'

const width = 210

export const i: Vector = {x: 1, y: -0.5}
export const j: Vector = {x: 0, y: -1}
export const k: Vector = {x: -1, y: -0.5}
export const scale = (width - 4) / 2

const GREEN = 'green'

export const xColorByCamAxis = {
    [CameraAxis.T]: 'red',
    [CameraAxis.X]: 'blue',
    [CameraAxis.Y]: 'red',
}
export const yColorByCamAxis = {
    [CameraAxis.T]: GREEN,
    [CameraAxis.X]: GREEN,
    [CameraAxis.Y]: 'blue',
}
export const tColorByCamAxis = {
    [CameraAxis.T]: 'blue',
    [CameraAxis.X]: 'red',
    [CameraAxis.Y]: GREEN,
}
