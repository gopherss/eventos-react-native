export type EventStatus = 'PENDING' | 'SYNCED' | 'FAILED';
export type EventType = 'PAYMENT' | 'VISIT' | 'REWARD';
export type FilterStatus = EventStatus | 'ALL';

export interface AppEvent {
    readonly id: string;
    readonly type: EventType;
    readonly amount?: number;
    readonly note: string;
    readonly createdAt: string;
    readonly status: EventStatus;
}
