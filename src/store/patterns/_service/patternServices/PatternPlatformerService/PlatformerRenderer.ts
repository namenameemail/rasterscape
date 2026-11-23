import {PlatformerBackgroundFit} from '../../../platformer/types'
import {PlayerState} from './types'
import {WorldBuffer} from './WorldBuffer'

export class PlatformerRenderer {
    private backgroundFit = PlatformerBackgroundFit.Stretch
    private playerWidth = 16
    private playerHeight = 16

    setBackgroundFit = (fit: PlatformerBackgroundFit): void => {
        this.backgroundFit = fit
    }

    setPlayerSize = (width: number, height: number): void => {
        this.playerWidth = width
        this.playerHeight = height
    }

    composite = (
        displayContext: CanvasRenderingContext2D,
        width: number,
        height: number,
        world: WorldBuffer,
        player: PlayerState,
        background: HTMLCanvasElement | null,
        playerSprite: HTMLCanvasElement | null,
    ): void => {
        displayContext.clearRect(0, 0, width, height)
        this.drawBackground(displayContext, width, height, background)
        displayContext.drawImage(world.canvas, 0, 0)
        this.drawPlayer(displayContext, player, playerSprite)
    }

    private drawBackground = (
        ctx: CanvasRenderingContext2D,
        width: number,
        height: number,
        sourceCanvas: HTMLCanvasElement | null,
    ): void => {

        if (!sourceCanvas) {
            ctx.fillStyle = '#1a1a2e'
            ctx.fillRect(0, 0, width, height)
            return
        }

        if (this.backgroundFit === PlatformerBackgroundFit.Stretch) {
            ctx.drawImage(sourceCanvas, 0, 0, width, height)
            return
        }

        ctx.drawImage(sourceCanvas, 0, 0, width, height)
    }

    private drawPlayer = (
        ctx: CanvasRenderingContext2D,
        player: PlayerState,
        sourceCanvas: HTMLCanvasElement | null,
    ): void => {
        const {x, y} = player
        const {playerWidth, playerHeight} = this

        if (!sourceCanvas) {
            ctx.fillStyle = '#e94560'
            ctx.fillRect(x, y, playerWidth, playerHeight)
            return
        }

        ctx.drawImage(sourceCanvas, x, y, playerWidth, playerHeight)
    }
}
