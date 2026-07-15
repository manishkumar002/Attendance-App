import { Alert, Image, ScrollView, StyleSheet, Text, View, useColorScheme } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import CustomHeader from '../../Components/ScreenHeader';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { GPSReportOptionList } from '../../Components/Navigation';
import AuthContext, { AuthContextType } from '../../Context/AuthContext';
import { post } from '../../API/CallApi';
import { basicUrl, postAPI } from '../../Context/CallApi';
type DailyReportProps=RouteProp<GPSReportOptionList,'GPSTrackReport'>
  type DailyReportNavigationProps = NativeStackScreenProps<GPSReportOptionList, 'GPSTrackReport'>;
  interface GPSReport {
    route: DailyReportProps;
    navigation: DailyReportNavigationProps;
  }
  const GPSReport = ({route,navigation}:GPSReport) => {
    useEffect(() => {
      // Call the API when userData changes
      getReport()
    }, []);
    const isDarkMode = useColorScheme() === 'dark';
    const authContext = useContext(AuthContext);
    const fromDate=route.params.ReportDateFrom;
    const toDate=route.params.ReportDateTo
    const { userInfo } = useContext<AuthContextType>(AuthContext);
    const [apiResponse,setApiResponse]=useState([]);
    async function getReport(){
      const data = {
          Company_Code:authContext.userInfo.Data[0].COMPANY_CODE,
          UserId:authContext.userInfo.Data[0].LOGIN_ID,
          fromDate:fromDate,
          TODate:toDate,
          reportName:"GPSPunch"
      };
      try {
        console.log('Data : ',data);
        const response = await postAPI('SelectMonthlyReportUser', data);
        console.log('Response : ',data);
        if(response.Status==200)
         {
          setApiResponse(response.Data);
         }
         else if(response.Status==300)
         {
          Alert.alert("Important!",response.Message)
         }
         else{
          Alert.alert("Important!",'Contact To Adminstration')
         }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    }
    function generateRandomQueryParam() {
      return `?v=${Math.random()}`;
    }
    const generateCards = (data: any[]) => {
      return data.map((item, index) => (
        <View key={index} style={styles.cardContainer}>
       <View  style={[styles.row,{justifyContent:'center'}]}>
      <Image source={{uri:`${basicUrl}UserGPSPunchImages/${authContext.userInfo.Data[0].COMPANY_CODE}/${item.IMAGE_DATA}${generateRandomQueryParam()}`}}
          style={{ width: 150, height: 100 }}/>
      </View>
      <View  style={styles.row}>
        <View style={styles.column}>
          <Text style={styles.cardText}>Date </Text>
        </View>
        <View style={styles.column}>
          <Text style={styles.cardText}>{item.DATEOFFICE}</Text>
        </View>
      </View>
      <View  style={styles.row}>
        <View style={styles.column}>
          <Text style={styles.cardText}>Latitude </Text>
        </View>
        <View style={styles.column}>
          <Text style={styles.cardText}>{item.LATITUTE}</Text>
        </View>
      </View>
      <View  style={styles.row}>
        <View style={styles.column}>
          <Text style={styles.cardText}>Longitude </Text>
        </View>
        <View style={styles.column}>
          <Text style={styles.cardText}>{item.LONGITUTE}</Text>
        </View>
      </View>
      <View  style={styles.row}>
        <View style={styles.column}>
          <Text style={styles.cardText}>Punch Type </Text>
        </View>
        <View style={styles.column}>
          <Text style={[styles.cardText,{color:item.INOUT_TYPE=='Punch In'?'green':'red'}]}>{item.INOUT_TYPE}</Text>
        </View>
      </View>
        <View  style={styles.row}>
            <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.LOCATION_DETAIL} </Text>
        </View>
        </View>
      ));
    };
    return (
      <>
      <CustomHeader title={'GPS Punch Report'}></CustomHeader>
      <ScrollView>
        {generateCards(apiResponse)}
      </ScrollView>
      </>
    )
  }
  
  export default GPSReport

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    marginHorizontal: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    marginBottom:5
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  column: {
    flex: 1,
    paddingHorizontal: 8,
  },
  columnText:{
    paddingStart:20,
    justifyContent:'center',
  },
  cardText:{
    fontWeight:'bold',
    color:'gray'
  }
})