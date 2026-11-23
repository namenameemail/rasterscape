import {MessageData, MessageType, RoomParams, RoomValue} from "./types";
import {getFunctionState} from "../../../utils/patterns/function";

export const getRoomState = getFunctionState<RoomValue | null, RoomParams>(
    {}, {
        value: null
    });

export const isMeDrawer = (roomValue?: RoomValue | null) => {
    return !roomValue?.connected || !!roomValue?.meDrawer;
};

export const SIGN_LEFT = '>';

export const parseMessage = (message: string) => {
    const leftIndex = message.indexOf('>');

    const left = leftIndex !== -1
        ? message.slice(0, leftIndex).trim()
        : '';

    const right = leftIndex !== -1
        ? message.slice(leftIndex + 1)
        : message;

    const leftParts = left.replace(/ +(?= )/g,'').trim().split(' ');

    let leftPersistent = leftParts[0];
    leftPersistent = (leftPersistent ? (leftPersistent + ' ') : '') + '>';

    return {
        left,
        right,
        leftParts,
        leftPersistent
    }
};

export enum SpecialSigns {
    Left = '>',
    Empty = 'empty',
    Default = 'default',
}

const isSpecialSign = (value: string): value is SpecialSigns =>
    value === SpecialSigns.Left || value === SpecialSigns.Empty || value === SpecialSigns.Default

export const SignRules = {
    [SpecialSigns.Left]: {
        value: (text: string, _sign?: string, _options?: unknown) => text,
    },
    [SpecialSigns.Empty]: {
        value: (text: string, _sign?: string, _options?: unknown) => text,
    },
    [SpecialSigns.Default]: {
        value: (text: string, sign?: string, _options?: unknown) => (sign ? (sign + ' ') : '') + text,
    }
};

export const getSignedMessage = (text: string, leftSide?: string, options?: unknown) => {
    const sign = leftSide?.[0]
    const rule = sign && isSpecialSign(sign) ? SignRules[sign] : SignRules[SpecialSigns.Default]
    return rule.value(text, sign, options)
};

export const messageFilterByType: Record<string, (newMessage: MessageData, oldMessage: MessageData) => boolean> = {
    [MessageType.Help]: (newMessage, oldMessage) => newMessage.type === oldMessage.type,
    [MessageType.ChannelPublicData]: (newMessage, oldMessage) => (
        newMessage.type === oldMessage.type
        && (newMessage.channelPublicData?.channelSign === oldMessage.channelPublicData?.channelSign)
    ),
    [MessageType.ChannelData]: (newMessage, oldMessage) => (
        newMessage.type === oldMessage.type
        && (newMessage.channelData?.channelSign === oldMessage.channelData?.channelSign)
    ),
    [MessageType.ChannelScoresTable]: (newMessage, oldMessage) => newMessage.type === oldMessage.type,
    [MessageType.SignScoresTable]: (newMessage, oldMessage) => newMessage.type === oldMessage.type,
};