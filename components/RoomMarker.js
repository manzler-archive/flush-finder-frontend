import { Marker } from "react-native-maps"
import { Text, StyleSheet, TouchableOpacity } from "react-native"
import { useState, useEffect } from "react";

export default function RoomMarker({ room, onPress, selected }) {

  return (
    <Marker
      coordinate={{
        latitude: room.latitude,
        longitude: room.longitude,
      }}
    >
        <TouchableOpacity
          style={[ styles.marker, selected ? styles.selected : null ]}
          onPress={onPress}
          pointerEvents="auto" 
          activeOpacity={1}
        >
      
          <Text style={styles.text}>★ {room.rating}</Text>
      
        </TouchableOpacity>
    </Marker>
  );
}

const styles = StyleSheet.create({
  marker: {
    backgroundColor: 'white',
    padding: 5,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.8,
    shadowRadius: 2,  
    elevation: 20,
  },
  text: {
    fontWeight: 'bold',
  },
  selected: {
    backgroundColor: 'grey',
  }
});
