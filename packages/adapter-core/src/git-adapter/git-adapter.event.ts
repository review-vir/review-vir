import {type PartialWithUndefined, type Values} from '@augment-vir/common';
import {type FullDate} from 'date-vir';
import {defineTypedCustomEvent, defineTypedEvent} from 'typed-event-target';
import {type GitData} from '../git/git-data.js';

export enum GitUpdatesStoppedReason {
    HighFailureRate = 'high-failure-rate',
    RateLimited = 'rate-limited',
}

export class GitUpdateDoneEvent extends defineTypedCustomEvent<
    | {
          error: Error;
          data?: never;
      }
    | {
          data: GitData[];
          error?: never;
      }
>()('git-update-done') {}
export class GitUpdateStartEvent extends defineTypedEvent('git-update-start') {}
export class GitUpdateSkippedEvent extends defineTypedEvent('git-update-skipped') {}
export class GitUpdatesStoppedEvent extends defineTypedCustomEvent<
    {
        reason: GitUpdatesStoppedReason;
        message: string;
    } & PartialWithUndefined<{
        resetAt: Readonly<FullDate>;
    }>
>()('git-updates-stopped') {}

export const gitAdapterEvents = {
    GitUpdateDoneEvent,
    GitUpdateSkippedEvent,
    GitUpdatesStoppedEvent,
    GitUpdateStartEvent,
};
export type GitAdapterEvents = InstanceType<Values<typeof gitAdapterEvents>>;
