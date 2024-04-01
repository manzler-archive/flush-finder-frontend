import { StyleSheet, View, Text, Image } from "react-native";
import React from "react";

export default function RoomListItem({ room }) {
    return(
        <View style={styles.card}>
            <Image style={styles.image}/>
            <View style={styles.rightContainer}>
                <Text style={styles.text}>{room.title}</Text>

                <Text style={styles.rating} >
                    ★ {room.rating} ({7})
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: 'white',
        position: 'absolute',
        bottom: 50,
        left: 10,
        right: 10,

        flexDirection: 'row',
        borderRadius: 20,
        overflow: 'hidden',
    },
    rightContainer: {
        flex: 1,
        padding: 10,
    },
    image: {
        width: 150,
        aspectRatio: 1,
    }, 
    rating: {
        marginTop: 'auto',
    },
    text: {
        fontWeight: 'bold',
    },
})