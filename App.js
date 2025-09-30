import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View 
     style={styles.container}>

       <Text
       style={styles.conteostyle}>
        Conteo: 

        </Text>

      <View style={styles.conteoConteiner}>

        <Text style={styles.conteoText}> 0 </Text>

      </View>

    <View>
      <Button title ="contar" />
      <Button title = "Reiniciar"/>

    </View>

       <StatusBar style="auto" />


    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#d7f114ff',
    marginVertical: 40,
    marginHorizontal: 16, 
  },
     conteoConteiner:{
       marginVertical: 48,
       borderColor: '#302f2fff',
       borderWidth: 2,
       alignItems: 'center',
       padding: 26
    } , 
    conteostyle: {
    fontSize: 45,
   },
   conteoText:{
    fontSize: 48,
    color: 'red'
   }

});