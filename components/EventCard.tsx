import { AppEvent, EventStatus } from '@/domain/types';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const getStatusColor = (status: EventStatus) => {
    switch (status) {
        case 'SYNCED': return '#008004';
        case 'PENDING': return '#ffce3b';
        case 'FAILED': return '#c24c44';
        default: return '#005091';
    }
};

export const EventCard = ({ event }: { event: AppEvent }) => {
    return (
        <View style={styles.card}>
            <View style={styles.content}>
                <Text style={styles.type}>{event.type}</Text>
                <Text style={styles.note} numberOfLines={2}>
                    {event.note}
                </Text>
                <Text style={styles.date}>
                    {new Date(event.createdAt).toLocaleString()}
                </Text>
            </View>

            <View style={[styles.badge, { backgroundColor: getStatusColor(event.status) }]}>
                <Text style={styles.badgeText}>{event.status}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 6 },
        elevation: 4
    },

    content: {
        flex: 1,
        paddingRight: 12
    },

    type: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1C1C1E',
        marginBottom: 4
    },

    note: {
        fontSize: 13,
        color: '#6E6E73',
        marginBottom: 6
    },

    date: {
        fontSize: 11,
        color: '#8E8E93'
    },

    badge: {
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 10,
        minWidth: 72,
        alignItems: 'center'
    },

    badgeText: {
        color: '#fff',
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 0.3
    }
});

export default EventCard