import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import CustomHeader from '../../Components/ScreenHeader'
import { Share } from 'react-native';
import { err } from 'react-native-svg/lib/typescript/xml';

const ReferApp = () => {
  const shareApp = async () => {
    try {
      const message = 'Check out Smart Access - Your Attendance, Simplified!';
      const url = 'https://play.google.com/store/apps/details?id=com.quickattendance.com&hl=en-IN'; // Replace with your app's project address
  
      // Construct the share message with the app name and URL
      const shareMessage = `${message}\n\n\n${url}`;
  
      const result = await Share.share({
        message: shareMessage,
      });
  
      if (result.action === Share.sharedAction) {
        // The user successfully shared the content
        console.log('Shared successfully');
      } else if (result.action === Share.dismissedAction) {
        // The user canceled the sharing
        console.log('Share canceled');
      }
    } catch (error) {
      console.error('Error sharing:',error);
    }
  };
  return (
    <><CustomHeader title='Refer'></CustomHeader><View style={styles.container}>
      <View>
        <Image source={require('../../Icons/exchange.png')} style={{ height: 150, width: 150 }}></Image>
      </View>
      <View>
      <Text style={{color:'black',fontSize:20,fontWeight:'bold',textAlign:'center',marginTop:20,fontFamily:'Calibri'}}>Share With friends</Text>
      <Text style={styles.text}>Refer to your friend to</Text>
      <Text style={styles.text}>help him for Installation</Text>
      </View>
      <View>
        <TouchableOpacity style={styles.share} onPress={shareApp}>
          <Text style={styles.shareText}>Share</Text>
        </TouchableOpacity>
      </View>
    </View></>
  )
}

export default ReferApp

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:'center',
    alignItems:'center'
  },
  text:{
    fontSize:15,
    fontFamily:'Calibri',
    textAlign:'center',
    color:"gray"
  },
  share:{
    marginTop:20,
    paddingHorizontal:70,
    borderRadius:25,
    backgroundColor:'#008b8b',
    paddingVertical:10
  },
  shareText:{
    color:'white',
    fontSize:20
  }
})