import {MessageComponentType, withT} from "./helpers";
import './scores.scss';

export const ChannelScoresTable: MessageComponentType = withT((props) => {
    const {data, t} = props;
    if (!data.scores) return null

    return (
        <div
            className={'sign-scores-container'}
        >
            <div
                className={'sign-scores'}
            >
                <div
                    className={'scores-header'}
                >
                    {t('channel.scores.channels')}
                </div>
                <div className={'scores-table'}>
                    {data.scores.map(({sign, score, rank}) => {
                        return (
                            <div className={'scores-table-row'}>
                                <div className={'rank'}>
                                    {rank}
                                </div>
                                <div className={'score'}>
                                    {score}
                                </div>
                                <div className={'sign'}>
                                    {sign}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
});

