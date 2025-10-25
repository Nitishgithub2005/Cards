import React from "react";
import {View,Text,ScrollView,Image,StyleSheet} from "react-native";

function ContactList (){
    const contacts = [
        {
          uid: 1,
          name: 'Hitesh Choudhary',
          status: 'Just an extra ordinary teacher',
          imageUrl: 'https://avatars.githubusercontent.com/u/11613311?v=4',
        },
        {
          uid: 2,
          name: 'Anurag Tiwari',
          status: 'I ❤️ To Code and Teach!',
          imageUrl: 'https://avatars.githubusercontent.com/u/94738352?v=4',
        },
        {
          uid: 3,
          name: 'Sanket Singh',
          status: 'Making your GPay smooth',
          imageUrl: 'https://avatars.githubusercontent.com/u/29747452?v=4',
        },
        {
          uid: 4,
          name: 'Anirudh Jwala',
          status: 'Building secure Digital banks',
          imageUrl: 'https://avatars.githubusercontent.com/u/25549847?v=4',
        },
        {
          uid: 5,
          name: 'Hitesh Choudhary',
          status: 'Just an extra ordinary teacher',
          imageUrl: 'https://avatars.githubusercontent.com/u/11613311?v=4',
        },
        {
          uid: 6,
          name: 'Anurag Tiwari',
          status: 'I ❤️ To Code and Teach!',
          imageUrl: 'https://avatars.githubusercontent.com/u/94738352?v=4',
        },
        {
          uid: 7,
          name: 'Sanket Singh',
          status: 'Making your GPay smooth',
          imageUrl: 'https://avatars.githubusercontent.com/u/29747452?v=4',
        },
        {
          uid: 8,
          name: 'Anirudh Jwala',
          status: 'Building secure Digital banks',
          imageUrl: 'https://avatars.githubusercontent.com/u/25549847?v=4',
        },
      ];
    return (
        <View>
            <Text style={styles.heading}>Contacts</Text>
            <ScrollView >
                {contacts.map(({uid,name,status,imageUrl}) => (
                 <View key={uid} style={styles.userCard} >
                    <Image
                    source={{
                        uri :imageUrl
                    }}
                    style={styles.userImage}
                     />
                     <View style={styles.description}>
                     <Text style={styles.userName}>{name}</Text>
                     <Text style={styles.userStatus}>{status}</Text>
                     </View>
                </View>
                ))}

            </ScrollView>
        </View>
    );
}
export default ContactList;
const styles=StyleSheet.create ({
    heading :{
        color:'#b5c9ffff',
        fontSize:24,
        fontWeight:'bold',
        paddingHorizontal:15,
        marginLeft:5
    },
    userImage :{
        height:70,
        width:70,
        borderRadius:70/2,
        margin:15
    },
    userCard :{
        flexDirection:"row"
    },
    description:{
        flex:1,
        justifyContent:"center",
        marginLeft:8
    },
    userName:{
        color:"#c8c8c8ff",
        fontSize:16,
        fontWeight:"bold"
    },
    userStatus:{
        color:"#d8d7d7ff",
        fontSize:15
    }
})