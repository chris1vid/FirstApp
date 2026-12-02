import { StatusBar } from "expo-status-bar";
import {useState} from "react";
import { TextInput, Modal, ImageBackground, SafeAreaView, ActivityIndicator, Dimensions, ScrollView, Platform, StyleSheet, Button, Text, View, Alert, Image, TouchableOpacity, Pressable} from "react-native";
import { scale, verticalScale, s, vs } from "react-native-size-matters";

export default function App() {

  const [state, setState] = useState(0) //state get/setter

  const IncreaseValue = () =>  setState(prevState => prevState +1) // increases state value by 1 when called
  const DecreaseValue = () => setState(prevState => prevState -1)

  const PHONE_HEIGHT = Dimensions.get("screen").height //phone dimensions
  const PHONE_WIDTH = Dimensions.get("screen").width

  const [modalVisible, setModalVisible] = useState(false) //modial
  const onAlert = () => Alert.alert("You have been alerted!") //alerts

  const [text, setText] = useState("") //text setter for state
  return (
    
    <SafeAreaView style={styles.container}>


      <ScrollView 
        showsVerticalScrollIndicator={true}
        contentContainerStyle={{
          backgroundColor:"white"
        }}>
      <ImageBackground
      source={{uri: "https://thypix.com/wp-content/uploads/2022/06/white-phone-wallpaper-thypix-59.jpg"}}
      style={{
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center"
      }}
    > 
    <>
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
      <View>
        <Button title="Increase" onPress={IncreaseValue}/>
        
        <Button title="Decrease" onPress={DecreaseValue}/>
      </View>

      <Button title="Show Modal" onPress={() => setModalVisible(true)}/>

      <Modal visible={modalVisible} animationType="slide">
        
        <Text style={{fontSize: 60, marginTop: 50, textAlign:"center"}}>Hello!</Text>
        <TextInput
          style={{
            height: 40,
            width: "80%",
            borderRadius:4,
            borderWidth:1,
            alignContent: "center",
            borderColor:"grey"
          }}
          placeholder="Enter your Name"
          keyboardType="default"
          multiline={false}
          editable={true}

          value={text}
          onChangeText={setText}
          />
        <Button title="Close Modal" onPress={() => setModalVisible(false)}/>
      </Modal>
      <ActivityIndicator size={"large"}/>
      
      <View style={{width:'100%', flexWrap:"wrap", flexDirection:"row", flex:1}}> 
        <View style={{width:30, height:30, margin:30, backgroundColor: 'grey'}}/>
        <View style={{width:30, height:30, margin:30, backgroundColor: 'grey'}}/>
        <View style={{width:30, height:30, margin:30, backgroundColor: 'grey'}}/>
        <View style={{width:30, height:30, margin:30, backgroundColor: 'grey'}}/>
        <View style={{width:30, height:30, margin:30, backgroundColor: 'grey'}}/>
      </View>
    <View style={styles.footer}>
      
      

    <Image // Braynic logo
      source={require("./assets/BraynicLogo.png")}
      style={styles.imageIcon}
      blurRadius={0.1}
      />

      <Text numberOfLines={1} style={{fontSize: 14, textAlign: "left",}} 
        > 

        By Taylor C. Sladeczek, for Braynic
      
      
      </Text>
    </View>
    </ImageBackground>
      </ScrollView>
    </SafeAreaView>

  );
  
}

const styles = StyleSheet.create({ //basic styles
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
