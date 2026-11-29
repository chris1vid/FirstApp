import { StatusBar } from "expo-status-bar";
import {useState} from "react"
import { SafeAreaView, ActivityIndicator, Dimensions, ScrollView, Platform, StyleSheet, Button, Text, View, Alert, Image, TouchableOpacity, Pressable} from "react-native";
import { scale, verticalScale, s, vs } from "react-native-size-matters"

export default function App() {

  const [state, setState] = useState(20)

  const IncreaseValue = () => setState(prevState => prevState +1) // increases state value by 1 when called
  const PHONE_HEIGHT = Dimensions.get("screen").height
  const PHONE_WIDTH = Dimensions.get("screen").width


  const onAlert = () => Alert.alert("You have been alerted!"), IncreaseValue

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView 
        showsVerticalScrollIndicator={true}
        contentContainerStyle={{
          backgroundColor:"white"
        }}>
      <Text
        style={{
          textAlign: "center",
          fontSize: 50,
          fontWeight: "bold",
          color: "#1b241f",
        }}
      >
        {Platform.OS === "android" ? "Android" : "IOS"}
      </Text>
      <StatusBar style="auto" />

      
    <Text style={{fontSize: 20, textAlign: "center"}}>
      Click below to get an alert:{'\n'}{'\n'}
    </Text>
    
    <View style={{
        width: s(PHONE_WIDTH),
        height: vs(30),
        backgroundColor: 'silver'
      }}
      />
    <Button

      title="Press Alert"
      onPress={onAlert}
      />
      <Pressable style={{alignItems: "center"}} onPress={onAlert}>
        <Image 
          source={{uri:"https://i.imgur.com/EluZjQ1.jpeg"}}
          style={styles.imageButton}
        />
      </Pressable>
    <Text style={{fontSize: 10, textAlign: "center"}}>
      You have been alerted {state} times!{'\n'}
    </Text>

    
      <ActivityIndicator size={"large"}/>
      <View style={{width:'100%', flexWrap:"wrap", flexDirection:"row", flex:1}}> 
        <View style={{width:30, height:30, margin:30, backgroundColor: 'grey'}}/>
        <View style={{width:30, height:30, margin:30, backgroundColor: 'grey'}}/>
        <View style={{width:30, height:30, margin:30, backgroundColor: 'grey'}}/>
        <View style={{width:30, height:30, margin:30, backgroundColor: 'grey'}}/>
        <View style={{width:30, height:30, margin:30, backgroundColor: 'grey'}}/>
      </View>
    <View style={styles.footer}>
      
      

    <Image
      source={require("./assets/BraynicLogo.png")}
      style={styles.imageIcon}
      blurRadius={0.1}
      />

      <Text numberOfLines={1} style={{fontSize: 14, textAlign: "left",}} 
        >

        By Taylor C. Sladeczek, for Braynic
      
      
    </Text>
    </View>
      </ScrollView>
    </SafeAreaView>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
    alignContent: 'center'
  },

  imageButton: {
    height: 200,
    width: 200,
    padding: 20,
    alignContent: 'center',
    justifyContent: 'center'
    
  },

  imageIcon: {
    height: 100,
    width: 100,
    alignContent: 'left',
    justifyContent: 'space-between'
  },

  

  footer: {
    height: 200,
    margin: 10,
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center'
  }

});
