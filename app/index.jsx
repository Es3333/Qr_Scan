import {Text, View, StyleSheet, TextInput, Button,KeyboardAvoidingView} from "react-native";
import {useState} from "react";
import {router} from "expo-router";

export default function Index() {
    const [username,setUsername]= useState("")
    const [password,setPassword]= useState("")
    const [errors,serErrors]=useState({})

const formValdation = ()=> {
        let errors={}
        if(!username) errors.username ="Username is required"
        if(!password) errors.password ="Username is required";
        serErrors(errors)
         return Object.keys(errors).length ===0
}
const submtion = ()=>{
        if(formValdation()){
            console.log("submititd" , username , password)
            router.push("/attendedScreen");
            serErrors({})
            setPassword("")
            setUsername("")
        }
}

    return(
        <KeyboardAvoidingView behavior={"padding"} style={ styles.container}>
            <View style={styles.form}>
              <Text style={styles.label}>username</Text>
              <TextInput style={styles.input} placeholder="Write your user name" value={username} onChangeText={setUsername} />
              {
                  errors.username? <Text style={styles.errorText}>{errors.username}</Text> : null
              }
              <Text style={styles.label}>Password</Text>
              <TextInput style={styles.input} placeholder="Write your Password" secureTextEntry value={password} onChangeText={setPassword}/>
          {
              errors.password? <Text style={styles.errorText}>{errors.password}</Text> : null
          }    

                 <Button title="Log in" onPress={submtion} />

            </View>

        </KeyboardAvoidingView>
  );
}
const styles= StyleSheet.create({
    container:{
        flex:1 ,
        justifyContent: "center",
        paddingHorizontal: 20 ,
        backgroundColor:"#f5f5f5"
    },
    form:{
        backgroundColor : "white" ,
        padding: 20 ,
        borderRadius : 20
    },
    label:{
        fontSize: 16,
        marginBottom:10,
        fontWeight: "bold"
    },
input:{
   height: 40,
    marginBottom: 10,
    borderWidth:3,
    borderRadius:5,
    borderColor:"#ddd",
    padding:10,
}
, errorText :{
        color : "red" ,
        marginBottom : 10
    }
})