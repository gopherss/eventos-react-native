import { syncWithServer } from '@/domain/syncService';
import { AppEvent, FilterStatus } from '@/domain/types';
import { getAllEvents } from '@/storage/database';
import { useFocusEffect } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';

const useShowEvents = () => {
    const [events, setEvents] = useState<AppEvent[]>([]);
    const [loading, setLoading] = useState(false);
    const [filter, setFilter] = useState<FilterStatus>('ALL');

    const loadData = async () => {
        const data =  getAllEvents();
        setEvents(data);
    };

    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [])
    );

    const handleSync = async () => {
        setLoading(true);
        await syncWithServer(events);
        await loadData();
        setLoading(false);
    };

    const filteredEvents = useMemo(() => {
        if (filter === 'ALL') return events;
        return events.filter(e => e.status === filter);
    }, [events, filter]);

    return {
        loading,
        handleSync,
        events: filteredEvents,
        filter,
        setFilter,
    };
};

export default useShowEvents;
