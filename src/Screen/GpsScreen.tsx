import React, { useContext, useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Platform, Alert } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import Geocoding from 'react-native-geocoding';
import { ImagePickerResponse, MediaType, launchCamera } from 'react-native-image-picker';
import { PERMISSIONS, RESULTS, request } from 'react-native-permissions';
import AuthContext, { AuthContextType } from '../Context/AuthContext';
import { post } from '../API/CallApi';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../Components/Navigation';
import { postAPI } from '../Context/CallApi';
import CustomHeader from '../Components/ScreenHeader';
import { BorderRadius, Colors, Shadow } from '../Theme/theme';
// Initialize Geocoding with your API key
Geocoding.init('AIzaSyACYG96Ugg2qAv2VHpmqkvItYTeQ2_-CsI');
type GPSProps = NativeStackScreenProps<RootStackParamList, 'GpsScreen'>;
const MapScreen:React.FC<GPSProps> = ({ navigation }) =>{
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is zero-based
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  const todaysdate=`${year}-${month}-${day}`
  const formattedDate = `${year}${month}${day} ${hours}:${minutes}:${seconds}`;
  //const navigation = useNavigation();
    useEffect(() => {
        getCurrentLocation();
        GetBranchAccess();
        GetPunchType();
      }, []);
      useFocusEffect(
        React.useCallback(() => {
          GetPunchType();
        }, [])
      );
  const authContext = useContext(AuthContext);
  const[base64,setbase64]=useState<string | undefined>('');
  const [address, setAddress] = useState('');
  const [punchType,setPunchType]=useState('')
  const [region, setRegion] = useState({
    latitude:28.6139,
    longitude:77.2090,
    latitudeDelta: 0.0922, // Adjust to control zoom level
    longitudeDelta: 0.0421, // Adjust to control zoom level
  });
  const [branchLangitude,setBranchLangitude]=useState('');
  const [branchLatitude,setBranchLatitude]=useState('');
  const getCurrentLocation = () => {
    Geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setRegion({
          latitude,
          longitude,
          latitudeDelta:0.0922,
          longitudeDelta: 0.0421,
        });
        console.log('Setted Lattitude ',latitude);
        console.log('Setted Langitude ',longitude);
        // Reverse geocode the coordinates to get the address
        const address = await reverseGeocode(latitude, longitude);
        setAddress(address);
      },
      (error) => {
        console.error(error);
      },
    //   { enableHighAccuracy: true, timeout: 20000, maximumAge: 1000 }
    );
  };
  async function GetBranchAccess(){
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      UserID:authContext.userInfo.Data[0].LOGIN_ID,
  };
  try{
    //console.log(data);
    const response = await postAPI('GetBrancLocation', data);
    console.log(response);
    if(response.Status==200)
    {
      setBranchLangitude(response.Data[0].LONGITUDE);
      setBranchLatitude(response.Data[0].LATITUDE);
      }
      else if(response.Status==300)
      {
       //Alert.alert("Important!",response.Message)
      }
      else{
      // Alert.alert("Important!",'Contact To Adminstration')
      }
   }
   catch(error)
   {
  
   }
  }
  const reverseGeocode = async (latitude: number, longitude: number) => {
    try {
      const response = await Geocoding.from({
        latitude,
        longitude,
      });
      const address = response.results[0].formatted_address;
      return address;
    } catch (error) {
      console.error(error);
      return 'Address not found';
    }
  };
  const openCam=async (mediaType: MediaType,isMatched:boolean)=>{
    const options = {
   mediaType,
   includeBase64: true,
   maxWidth:450,
   maxHeight:750
 };
 const result = await launchCamera(options,(response:ImagePickerResponse)=>{
   if(response.didCancel)
   {
     console.log("You have Canceled");
   }
   if(response.errorCode)
   {
     requestCameraPermission();
     console.log("You have Error ",response.errorCode);
   }
   if(response.assets)
   {

     //console.log(base64);
     setbase64(response.assets[0].base64)
     MaarkAttendance(response.assets[0].base64,isMatched);
     //navigation.goBack();
    // navigation.navigate('Dashboard');
   }
 });
}
const requestCameraPermission = async () => {
  const location=Platform.OS==="android"?await request(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION):await request(PERMISSIONS.IOS.LOCATION_ALWAYS)
  const result =
    Platform.OS === "android"
      ? await request(PERMISSIONS.ANDROID.CAMERA)
      : await request(PERMISSIONS.IOS.CAMERA);

  if (result === RESULTS.GRANTED) {
   // openCam('photo')
    // Camera permission granted
  } else {
    // Handle the case where permission was denied
  }
};
async function GetPunchType(){
  const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      PayCode:authContext.userInfo.Data[0].LOGIN_ID,
      ReportDate:todaysdate
  };
  try{
    const response = await postAPI('GetUserHomeDetail', data);
    console.log(response);
    if(response.Status==200)
    {
       setPunchType(response.Data[0].checkinnenabled?'Punch In':'Punch Out');
      }
      else if(response.Status==300)
      {
       Alert.alert("Important!",response.Message)
      }
      else{
       Alert.alert("Important!",'Contact To Adminstration')
      }
   }
   catch(error)
   {

   }
}
async function MaarkAttendance(img:string|undefined,isMatched:boolean) {
  
  const data = {
        Company_Code:authContext.userInfo.Data[0].COMPANY_CODE,
        EmpId:authContext.userInfo.Data[0].LOGIN_ID,
        DATEOFFICE:formattedDate,
        LONGITUTE:region.longitude,
        LATITUTE:region.latitude,
        LOCATION_DETAIL:address,
        IMAGE_DATA:img,
        INOUT_TYPE:punchType,
        ISMATCHED:isMatched
  } 
 try{
 // console.log(data);
  const response = await postAPI('InsertGPSPunch', data);
  //console.log(response);
  if(response.Status==200)
  {
      //console.log(response.Msg);
      Alert.alert("Success","GPS Punch Saved Successfully.");
      navigation.navigate('Dashboard');
  }
  else if(response.Status==300)
  {
    Alert.alert('Alert',response.Message);
  }
  else
  {
    Alert.alert('Alert','GPS Marked Unsuccessful Try Again ');
    navigation.navigate('Dashboard');
  }
 }
 catch(error)
 {
  //console.log(error);
 }
}
const handleMarkAttendance=()=>{
  if(address==""||address==undefined||address==null||address.length<1||address=="Address not found")
    {
      Alert.alert("Alert","Geo Location Not Loaded,Check Internet");
      return;
    }
    console.log(branchLatitude);
    if(branchLatitude=="")
    {
      openCam('photo',true);
    }
    else{
      if(isWithinMeters(branchLatitude,branchLangitude))
      {
        openCam('photo',true);
      }
      else{
        //Alert.alert("Alert","Your are not in your brach location");
        openCam('photo',false);

      }
    }
}
  
const isWithinMeters = (targetLat: any, targetLon: any) => {
  const earthRadius = 6371000; // Earth's radius in meters

  const toRadians = (degrees: number) => {
    return degrees * (Math.PI / 180);
  };

  const lat1 = toRadians(region.latitude);
  const lon1 = toRadians(region.longitude);
  const lat2 = toRadians(targetLat);
  const lon2 = toRadians(targetLon);
  console.log(region.latitude+" ====== "+targetLat);
  console.log(region.longitude+" ====== "+targetLon);

  const dlat = lat2 - lat1;
  const dlon = lon2 - lon1;

  const a = Math.sin(dlat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dlon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = earthRadius * c;
  console.log("Distance",distance);
  if(distance<=200)
  {
    return true;
  }
  else 
  {
    return false;
  }
};
return (
    <><CustomHeader title='GPS Punch' /><View style={styles.container}>
      {address ? (<MapView
        style={styles.map}
        initialRegion={region}
      >
        <Marker
          coordinate={{
            latitude: region.latitude,
            longitude: region.longitude,
          }}
          title="Your Location"
          description="You are here!" />
      </MapView>) : null}
      <View style={styles.bottomPanel}>
        <View>
          <Text style={styles.locationTitle}>Your Location</Text>
          <Text style={styles.locationText}>{address}</Text>
        </View>
        <View style={styles.bottomButton}>
          <TouchableOpacity onPress={() => handleMarkAttendance()}>
            <Text style={styles.buttonText}>MARK ATTENDANCE</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View></>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  map: {
    flex: 1,
  },
  bottomPanel: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1, // This ensures the panel is on top
    backgroundColor: Colors.surface,
    padding: 16,
    alignItems: 'center',
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    ...Shadow.card,
  },
  button: {
    backgroundColor: 'red',
    paddingHorizontal: 50,
    paddingVertical:15,
    borderRadius: 5,
  },
  bottomButton:{
    backgroundColor: Colors.primary,
    flex:1,
    marginVertical:5,
    width:260,
    borderRadius: BorderRadius.full,
    padding: 15,
    elevation: 2,
    alignItems:'center',
    ...Shadow.button,
  },
  locationTitle: {
    color: Colors.textPrimary,
    fontWeight: '700',
    marginBottom: 4,
    textAlign: 'center',
  },
  locationText: {
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  buttonText: {
    color: Colors.textOnPrimary,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});

export default MapScreen;
