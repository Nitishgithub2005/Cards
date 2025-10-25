import { StyleSheet, Text, View ,ScrollView, useColorScheme,Image} from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'


export default function FancyCard (){
    return (
        <View>
            <Text style={styles.heading}>Trending Places</Text>
            <View style={[styles.card,styles.cardElevated]}>
                    <Image
                    source={{
                        uri : "https://avathioutdoors.gumlet.io/travelGuide/dev/davangere93274.jpg"
                    }}
                    style={styles.cardImage}
                    />
                    <View style={styles.cardBody}>
                        <Text style={styles.cardTitle}>Harihareshwara Temple</Text>
                        <Text style={styles.cardDescription}>Harihareshwara Temple is a Hindu temple situated in Harihar, Karnataka, India. The temple was built in c. 1223–1224 CE by Polalva, a commander and minister of the Hoysala Empire King Vira Narasimha II.</Text>
                    </View>
            </View>
            <View style={[styles.card,styles.cardElevated]}>
                    <Image
                    source={{
                        uri : "https://avathioutdoors.gumlet.io/travelGuide/dev/davangere13247.jpg"
                    }}
                    style={styles.cardImage}
                    />
                    <View style={styles.cardBody}>
                        <Text style={styles.cardTitle}>Santhebennur Pushkarini</Text>
                        <Text style={styles.cardDescription}>In the 16th century AD, Kenga Hanumantappa Nayaka built a temple in this area for his family deity, Lord Rama. He also built the sacred pond in this area.</Text>
                    </View>
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    heading :{
        color:'#b5c9ffff',
        fontSize:24,
        fontWeight:'bold',
        paddingHorizontal:15,
        marginLeft:5
    },
    card :{
        margin:20,
        borderRadius:8,
        // borderColor:'red',  
        // borderWidth:15,
        backgroundColor:"#ffffffff",
        height:390
    },
    cardElevated :{
        elevation:10,
        shadowOffset :{
            width:1,
            height:1
        },
        shadowColor :'#FFFFFF'
    },
    cardImage :{
        height:230,
        borderTopRightRadius:8,
        borderTopLeftRadius:8
    },
    cardBody:{
        flex:1,
        flexGrow:1,
        padding:10
    },
    cardTitle:{
        fontSize:20,
        marginTop:5,
        marginBottom:10,
        fontWeight:'bold'
    },
    cardLabel:{},
    cardDescription:{}

})