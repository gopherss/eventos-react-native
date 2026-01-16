import EventCard from '@/components/EventCard';
import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { AppEvent } from '../domain/types';

export const EventList = ({ events }: { events: AppEvent[] }) => {
  return (
    <FlatList
      data={events}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => <EventCard event={item} />}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24
  },
});
