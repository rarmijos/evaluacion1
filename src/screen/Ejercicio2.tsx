import React from 'react'
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native'

export const Ejercicio2 = () => {

    return (
        <View style={styles.container}>
            <View style={styles.cajaAzul}></View>
            <View style={styles.cajaNaranja}></View>
            <View style={styles.cajaRoja}></View>
        </View>

    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#83AAD6",
        flexDirection: 'column',
        justifyContent: 'space-between',   
        alignItems: 'flex-end',
    },
    cajaAzul: {
        backgroundColor: "blue",
        width: 100,
        height: 100,
        borderWidth: 10,
        borderColor: "white",
        position: "relative",
        
    },
    cajaNaranja: {
        backgroundColor: "orange",
        width: 100,
        height: 100,
        borderWidth: 10,
        borderColor: "white",
        position: "relative",
        flex: 3,
    },
    cajaRoja: {
        backgroundColor: "red",
        width: 100,
        height: 100,
        borderWidth: 10,
        borderColor: "white",
        position: "relative",
    }
})
