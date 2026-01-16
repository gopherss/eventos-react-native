import { updateEventStatus } from '@/storage/database';
import { AppEvent } from './types';

export const syncWithServer = async (events: AppEvent[]) => {
    const pending = events.filter(e => e.status !== 'SYNCED');

    for (const event of pending) {
        try {
            await new Promise((resolve, reject) => {
                setTimeout(() => {
                    Math.random() > 0.1 ? resolve(true) : reject(new Error('Error de Red'));
                }, 1500);
            });

            await updateEventStatus(event.id, 'SYNCED');
        } catch (error) {
            await updateEventStatus(event.id, 'FAILED');
        }
    }
};
