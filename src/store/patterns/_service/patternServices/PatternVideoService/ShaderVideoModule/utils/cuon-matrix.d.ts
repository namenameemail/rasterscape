export class Matrix4 {
    elements: Float32Array
    setTranslate(x: number, y: number, z: number): Matrix4
    rotate(angle: number, x: number, y: number, z: number): Matrix4
}
