import React from "react";
import { View,Text,ScrollView ,useColorScheme,StyleSheet} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FlatCards from "./components/FlatCards";
import FancyCard from "./components/FancyCard";
import ActionCard from "./components/ActionCard"
import ContactList from "./components/ContactList";
function App(){
      const current_theme=useColorScheme();
      let theme= (current_theme ==='light') ? styles.lightMode : styles.darkMode;
  return (
    <SafeAreaView style={theme}>
      <ScrollView showsVerticalScrollIndicator={false}>
      <FlatCards />
      <FancyCard />
      <ContactList />
      <ActionCard />
      </ScrollView>
      </SafeAreaView>     
  )
}
export default App;
const styles = StyleSheet.create({
    lightMode : {
        backgroundColor:'white',
        flex:1
    },
    darkMode : {
        backgroundColor:'#424242ff',
        flex:1
    },
});