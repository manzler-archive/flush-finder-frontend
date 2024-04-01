import React, { useMemo, useState, useRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import rooms from './rooms.json'
import RoomMarker from '../components/RoomMarker';
import RoomListItem from '../components/RoomListItem';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { GestureHandlerRootView } from 'react-native-gesture-handler';



export default function MapPage() {
  const [selectedRoom, setSelectedRoom] = useState(null);

  const bottomSheetModalRef = useRef(null);

  const snapPoints = useMemo(() => [ '5%', '100%' ], []);


  return (
    <GestureHandlerRootView style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 37.78825,
          longitude: -122.4324,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      >

        {rooms.map((room) => (
          <RoomMarker
            key={room.id}
            room={room}
            selected={selectedRoom === room}
            onPress={() => setSelectedRoom(room)}
          />
        ))}
      </MapView>

      {selectedRoom && <RoomListItem room={selectedRoom} />}
      
      <BottomSheet
        ref={bottomSheetModalRef}
        snapPoints={snapPoints}
        index={0}
      >
        <BottomSheetView style={styles.bottomSheet}>
          <Text style={styles.text}>Rooms</Text>
        </BottomSheetView>
      </BottomSheet>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
    zIndex: 0,
  },
  bottomSheet: {
    padding: 10,
  },
  text: {
    textAlign: 'center'
  }
});