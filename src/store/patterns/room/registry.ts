export interface RoomLink {
    socket: {id?: string}
    leave(): void
    image(imageBase64: string): void
    message(right: string, left: string, imageBase64?: string): void
    drawer(drawer: string): void
    setToken(token: string): void
}

export class RoomSockets {
    sockets: {
        [patternId: string]: RoomLink | undefined
    } = {}

    add = (id: string, socket: RoomLink) => {
        this.sockets[id] = socket
    }

    leave = (id: string) => {
        this.sockets[id]?.leave()
        this.sockets[id] = undefined
    }

    get = (id: string): RoomLink | undefined => this.sockets[id]
}

export const roomSockets = new RoomSockets()
