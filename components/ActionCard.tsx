import { StyleSheet, Text, View ,Image, Linking, TouchableOpacity} from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'


export default function FancyCard (){
    function openWebsite(websiteLink: string){
        Linking.openURL(websiteLink)
    }
    return (
        <View>
            <Text style={styles.heading}>Blog Card</Text>
            <View style={[styles.card]}>
                <View style={styles.headerContainer}>
                    <Text style={{fontWeight:'bold',fontSize:16}}>Do you know OpenAI is open-weight now!!</Text>
                </View>
                <Image 
                source={{
                    uri:"https://cdn.arstechnica.net/wp-content/uploads/2023/10/openai_glowing_blue.jpg"
                }}
                style={styles.cardImage}
                />
                <View style={styles.cardBody}>
                        <Text numberOfLines={3} >Open-weight vs. open source: The main difference is the level of transparency. Open-weight models, like the new gpt-oss-120b and gpt-oss-20b, only release the trained model weights. A truly open-source model would include the source code, training algorithms, and often more details about the training data.</Text>
                </View>
                <View style={styles.cardFooter}>
                    <TouchableOpacity
                    onPress={() => openWebsite('https://openai.com/global-affairs/open-weights-and-ai-for-all/')}
                    >
                        <Text style={styles.socialLinks}>Read more</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                    onPress={() => openWebsite('https://x.com/Nitish_RM')}
                    >
                        <Text style={styles.socialLinks} >Follow me</Text>
                    </TouchableOpacity>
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
        backgroundColor:"#ffffffff",
        height:400
    },
    cardImage :{
        height:200
    },
    headerContainer :{  
        margin:20,
    },
    cardBody:{
        margin:10,
        fontFamily:'ui-rounded'
    },
    cardFooter:{
        flex:1,
        flexDirection:'row',
        padding:10,
        justifyContent:"space-evenly",
        alignItems:'center',
    },
    socialLinks :{
        fontSize:16,
        fontWeight:'bold',
        backgroundColor:"#274599ff",
        paddingHorizontal:20,
        paddingVertical:5,
        borderRadius:5,
        color:"white"
    }
})