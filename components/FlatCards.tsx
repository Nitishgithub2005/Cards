import { StyleSheet, Text, View ,ScrollView, useColorScheme} from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function FlatCards (){
    return (
        <View>
        <View >
            <Text style={styles.heading}>Flat Cards</Text>
        </View>
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
        <View style={styles.container}>
            <View style={[styles.card,styles.cardOne]}>
                <Text style={styles.cardText}>Red</Text>
            </View>
            <View style={[styles.card ,styles.cardTwo]}>
                <Text style={styles.cardText} >Green</Text>
            </View>
            <View style={[styles.card,styles.cardThree]}>
                <Text style={styles.cardText}>Blue</Text>
            </View>
            <View style={[styles.card,styles.cardFour]}>
                <Text style={styles.cardText}>Orange</Text>
            </View>
        </View>
        </ScrollView>
        </View>
    )
}
const styles = StyleSheet.create({
    lightMode : {
        backgroundColor:'white'
    },
    darkMode : {
        backgroundColor:'black'
    },
    heading :{
        marginLeft:5,
        marginTop:10,
        color:'#b5c9ffff',
        fontSize:24,
        fontWeight:'bold',
        paddingHorizontal:15
    },
    container:{
        flex:1,
        flexDirection :'row',
        padding:8
    },
    card :{
        flex:1,
        justifyContent:'center',
        alignItems:'center',
        width:100,
        height:100,
        margin:8,
        borderRadius:4,
        elevation:10,
        shadowOffset :{
            width:1,
            height:1
        },
        shadowColor :'#FFFFFF'
    },
    cardText:{
       color:'white',
       fontWeight:'bold'
    },
    cardOne:{
        backgroundColor:'red'
    },
    cardTwo:{
        backgroundColor:'green'
    },
    cardThree:{
        backgroundColor:'blue'
    },
    cardFour:{
        backgroundColor:'orange'
    }

})