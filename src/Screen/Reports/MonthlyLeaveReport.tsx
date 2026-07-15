import { Alert, ScrollView, StyleSheet, Text, View, useColorScheme } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import CustomHeader from '../../Components/ScreenHeader';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { MonthlyOptionList } from '../../Components/Navigation';
import AuthContext, { AuthContextType } from '../../Context/AuthContext';
import { post } from '../../API/CallApi';
import { postAPI } from '../../Context/CallApi';
type MonthlyReportProps=RouteProp<MonthlyOptionList,'MonthlyLeaveReport'>
  type MonthlyReportNavigationProps = NativeStackScreenProps<MonthlyOptionList, 'MonthlyLeaveReport'>;
  interface MonthlyLeaveReport {
    route: MonthlyReportProps;
    navigation: MonthlyReportNavigationProps;
  }
const MonthlyLeaveReport = ({route,navigation}:MonthlyLeaveReport) => {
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
        reportName:"Leave"
    };
    try {
      console.log('Response : ',data);
      const response = await postAPI('SelectMonthlyReportUser', data);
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
  const generateCards = (data: any[]) => {
    return data.map((item, index) => (
      <View key={index} style={styles.cardContainer}>
      <View  style={styles.row}>
        <View style={styles.column}>
          <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>From Date </Text>
        </View>
        <View style={styles.column}>
          <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.FromDate}</Text>
        </View>
      </View>
      <View  style={styles.row}>
        <View style={styles.column}>
          <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>To Date </Text>
        </View>
        <View style={styles.column}>
          <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.ToDate}</Text>
        </View>
      </View>
      <View  style={styles.row}>
        <View style={styles.column}>
          <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>Leave </Text>
        </View>
        <View style={styles.column}>
          <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.Leave}</Text>
        </View>
      </View>
      <View  style={styles.row}>
        <View style={styles.column}>
          <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>Approved Status</Text>
        </View>
        <View style={styles.column}>
          <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.Approved_Status}</Text>
        </View>
      </View>
     
      </View>
    ));
  };
  return (
    <>
    <CustomHeader title={'Leave Report'}></CustomHeader>
    <ScrollView>
      {generateCards(apiResponse)}
    </ScrollView>
    </>
  )
}

export default MonthlyLeaveReport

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
  cardText:{
    fontWeight:'bold'
  }
})