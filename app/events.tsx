import useShowEvents from '@/hooks/use-show-events';
import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { EventList } from '../ui/EventList';

const FILTERS = ['ALL', 'PENDING', 'SYNCED', 'FAILED'] as const;

const EventsScreen = () => {

    const {
        loading,
        events,
        handleSync,
        filter,
        setFilter,
    } = useShowEvents();

    return (
        <View style={styles.container}>

            {/* Filtro */}
            <View style={styles.filterRow}>
                {FILTERS.map((f) => {
                    const active = filter === f;
                    return (
                        <TouchableOpacity
                            key={f}
                            onPress={() => setFilter(f)}
                            style={[
                                styles.filterButton,
                                active && styles.filterButtonActive,
                            ]}
                        >
                            <Text
                                style={[
                                    styles.filterText,
                                    active && styles.filterTextActive,
                                ]}
                            >
                                {f}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>

            {/* Sync */}
            <TouchableOpacity
                style={[styles.syncButton, loading && { opacity: 0.6 }]}
                onPress={handleSync}
                disabled={loading}
            >
                {loading ? (
                    <ActivityIndicator size="small" color="#fff" />
                ) : (
                    <Text style={styles.syncText}>Sincronizar Pendientes</Text>
                )}
            </TouchableOpacity>

            <EventList events={events} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F2F7'
    },

    headerCard: {
        backgroundColor: '#fff',
        margin: 16,
        padding: 16,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
        elevation: 4
    },

    title: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 12,
        color: '#1C1C1E'
    },

    syncButton: {
        backgroundColor: '#34C759',
        borderRadius: 12,
        height: 48,
        marginHorizontal: 16,
        marginVertical: 16,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center'
    },

    syncText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 15
    },

    syncButtonDisabled: {
        opacity: 0.6
    },

    filterRow: {
        flexDirection: 'row',
        marginHorizontal: 16,
        marginTop: 16,
        marginBottom: 4,
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 4,
    },

    filterButton: {
        flex: 1,
        paddingVertical: 8,
        borderRadius: 8,
        alignItems: 'center',
    },

    filterButtonActive: {
        backgroundColor: '#007AFF',
    },

    filterText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#8E8E93',
    },

    filterTextActive: {
        color: '#fff',
    },


});

export default EventsScreen;