import { Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import CustomHeader from '../../Components/ScreenHeader';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { AdminGPSReportOptionList } from '../AdminNavigation';
import AuthContext, { AuthContextType } from '../../Context/AuthContext';
import { post } from '../../API/CallApi';
import Spinner from 'react-native-loading-spinner-overlay';
import { basicUrl, postAPI } from '../../Context/CallApi';
type AdminGPSReportProps = RouteProp<AdminGPSReportOptionList, 'GPSTrackReport'>
type AdminGPSReportNavigationProps = NativeStackScreenProps<AdminGPSReportOptionList, 'GPSTrackReport'>;
interface AdminGPSReport {
  route: AdminGPSReportProps;
  navigation: AdminGPSReportNavigationProps;
}
const AdminGPSReport = ({ route, navigation }: AdminGPSReport) => {
  useEffect(() => {
    // Call the API when userData changes
    getReport()
  }, []);
  const authContext = useContext(AuthContext);
  const reportDateFrom = route.params.ReportDateFrom;
  const reportDateTo = route.params.ReportDateTo;
  const employees = route.params.employee;
  const { userInfo } = useContext<AuthContextType>(AuthContext);
  const [apiResponse, setApiResponse] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  async function getReport() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      UserId: authContext.userInfo.Data[0].LOGIN_ID,
      fromDate: reportDateFrom,
      TODate: reportDateTo,
      reportName: "GPSPunchReport",
      emplist: employees
    };
    try {
      console.log('Response : ', data);
      const response = await postAPI('SelectMonthlyReportAdminAPP', data);
      if (response.Status == 200) {
        setIsLoading(false)
        setApiResponse(response.Data);
      }
      else if (response.Status == 300) {
        setIsLoading(false);
        Alert.alert("Important!", response.Message)
      }
      else {
        Alert.alert("Important!", 'Contact To Adminstration')
      }
    } catch (error) {
      setIsLoading(false)
      console.error('Error fetching data:', error);
    }
  }
  function generateRandomQueryParam() {
    return `?v=${Math.random()}`;
  }
  const generateCards = (data: any[]) => {
    return data.map((item, index) => (
      <View key={index} style={styles.cardContainer}>
        <View style={[styles.row, { justifyContent: 'center' }]}>
          <Image source={{ uri: `${basicUrl}UserGPSPunchImages/${authContext.userInfo.Data[0].COMPANY_CODE}/${item.IMAGE_DATA}${generateRandomQueryParam()}` }}
            style={{ width: 150, height: 100 }} />
        </View>
        <View style={styles.row}>
          <View style={styles.column}>
            <Text style={styles.cardText}>Date </Text>
          </View>
          <View style={styles.column}>
            <Text style={styles.cardText}>{item.DATEOFFICE}</Text>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.column}>
            <Text style={styles.cardText}>Punch Type </Text>
          </View>
          <View style={styles.column}>
            <Text style={[styles.cardText, { color: item.INOUT_TYPE == 'Punch In' ? 'green' : 'red' }]}>{item.INOUT_TYPE}</Text>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.column}>
            <Text style={styles.cardText}>Latitude </Text>
          </View>
          <View style={styles.column}>
            <Text style={styles.cardText}>{item.LATITUTE}</Text>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.column}>
            <Text style={styles.cardText}>Longitude </Text>
          </View>
          <View style={styles.column}>
            <Text style={styles.cardText}>{item.LONGITUTE}</Text>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.column}>
            <Text style={styles.cardText}>Name </Text>
          </View>
          <View style={styles.column}>
            <Text style={styles.cardText}>{item.Name}</Text>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.column}>
            <Text style={styles.cardText}>Pay Code </Text>
          </View>
          <View style={styles.column}>
            <Text style={styles.cardText}>{item.PayCode}</Text>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.column}>
            <Text style={styles.cardText}>Card No.</Text>
          </View>
          <View style={styles.column}>
            <Text style={styles.cardText}>{item.CardNo}</Text>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.column}>
            <Text style={styles.cardText}>Department Name</Text>
          </View>
          <View style={styles.column}>
            <Text style={styles.cardText}>{item.Department_Name}</Text>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.column}>
            <Text style={styles.cardText}>Company Name</Text>
          </View>
          <View style={styles.column}>
            <Text style={styles.cardText}>{item.Company_Name}</Text>
          </View>
        </View>
        <View style={styles.row}>
          <Text style={styles.cardText}>{item.LOCATION_DETAIL} </Text>
        </View>
      </View>
    ));
  };
  return (
    <>
      <CustomHeader title={'GPS Report'}></CustomHeader>
      <ScrollView>
        <Spinner visible={isLoading} />
        {generateCards(apiResponse)}
      </ScrollView>
    </>
  )
}

export default AdminGPSReport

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
    marginBottom: 5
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
  cardText: {
    fontWeight: 'bold',
    color: 'gray'
  },
  columnText: {
    paddingStart: 20,
    justifyContent: 'center',
  },
})