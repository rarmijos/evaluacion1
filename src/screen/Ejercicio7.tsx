import React from 'react'
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native'

export const Ejercicio7 = () => {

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
    },
    cajaAzul: {
        backgroundColor: "blue",
        width: 'auto',
        height: 200,
        borderWidth: 10,
        borderColor: "white",
    },
    cajaNaranja: {
        backgroundColor: "orange",
        width: 'auto',
        height: 200,
        borderWidth: 10,
        borderColor: "white",
    },
    cajaRoja: {
        backgroundColor: "red",
        width: 'auto',
        height: 490,
        borderWidth: 10,
        borderColor: "white",
    }
})
