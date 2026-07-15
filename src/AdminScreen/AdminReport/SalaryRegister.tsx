import { Alert, ScrollView, StyleSheet, Text, View, useColorScheme } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import CustomHeader from '../../Components/ScreenHeader';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { AdminSalaryOptionList } from '../AdminNavigation';
import AuthContext, { AuthContextType } from '../../Context/AuthContext';
import { post } from '../../API/CallApi';
import { postAPI } from '../../Context/CallApi';
type AdminSalaryReportProps=RouteProp<AdminSalaryOptionList,'AdminSalaryReportScreen'>
  type AdminSalaryReportNavigationProps = NativeStackScreenProps<AdminSalaryOptionList, 'AdminSalaryReportScreen'>;
  interface DailyAttendanceReport {
    route: AdminSalaryReportProps;
    navigation: AdminSalaryReportNavigationProps;
  }
const AdminSalaryReport = ({route,navigation}:DailyAttendanceReport) => {
  useEffect(() => {
    // Call the API when userData changes
    getReport()
  }, []);
  const isDarkMode = useColorScheme() === 'dark';
  const authContext = useContext(AuthContext);
  const recevedDate=route.params.todayDate;
  const employees=route.params.employee;
  const { userInfo } = useContext<AuthContextType>(AuthContext);
  const [apiResponse,setApiResponse]=useState([]);
  async function getReport(){
    const data = {
        Company_Code:authContext.userInfo.Data[0].COMPANY_CODE,
        UserId:authContext.userInfo.Data[0].LOGIN_ID,
        fromDate:recevedDate,
        TODate:recevedDate,
        reportName:"SalaryReport",
        emplist:employees
    };
    try {
      //console.log('Response : ',data);
      const response = await postAPI('SelectMonthlyReportAdminAPP', data);
     // console.log('Response : ',response);
      if(response.Status==200)
       {
        //setIsLoading(false)
        setApiResponse(response.Data);
       }
       else if(response.Status==300)
       {
        //setIsLoading(false);
        Alert.alert("Important!",response.Message)
       }
       else{
        Alert.alert("Important!",'Contact To Adminstration')
       }
    } catch (error) {
     // setIsLoading(false)
      console.error('Error fetching data:', error);
    }
  }
  const generateCards = (data: any[]) => {
    return data.map((item, index) => (
      <View key={index} style={styles.cardContainer}>
         <View style={styles.row}>
        <Text style={[[styles.extraBoldData],{paddingHorizontal: 8,paddingVertical:5}]}>Details :</Text>
      </View>
        
      <View  style={styles.row}>
        <View style={styles.column}>
          <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>Name </Text>
        </View>
        <View style={styles.column}>
          <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.EMPNAME}</Text>
        </View>
      </View>
      <View  style={styles.row}>
        <View style={styles.column}>
          <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>Pay Code </Text>
        </View>
        <View style={styles.column}>
          <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.PAYCODE}</Text>
        </View>
      </View>
      <View  style={styles.row}>
        <View style={styles.column}>
          <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>Guardian Name</Text>
        </View>
        <View style={styles.column}>
          <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.GUARDIANNAME}</Text>
        </View>
      </View>
      <View  style={styles.row}>
        <View style={styles.column}>
          <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>Department Name</Text>
        </View>
        <View style={styles.column}>
          <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.DEPARTMENTNAME}</Text>
        </View>
      </View>
      <View  style={styles.row}>
        <View style={styles.column}>
          <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>Company Name</Text>
        </View>
        <View style={styles.column}>
          <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.COMPANYNAME}</Text>
        </View>
      </View>
      <View style={styles.row}>
        <Text style={[[styles.extraBoldData],{paddingHorizontal: 8,paddingVertical:5}]}>Earning :</Text>
      </View>
        
        <View  style={styles.row}>
        <View style={styles.column}>
            <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>Basic</Text>
        </View>
        <View style={styles.column}>
            <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VSALARY}</Text>
        </View>
        </View>
       
    <View  style={styles.row}>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>Spl. Allow</Text>
      </View>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VDA_AMT}</Text>
      </View>
      </View>
   
    <View  style={styles.row}>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>HRA</Text>
      </View>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VHRA_AMT}</Text>
      </View>
      </View>
   
    <View  style={styles.row}>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>CONV</Text>
      </View>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VCONV_AMT}</Text>
      </View>
      </View>
    <View  style={styles.row}>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>MEDICAL</Text>
      </View>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VMED_AMT}</Text>
      </View>
      </View>
  {item.VI_1 ? (
    <>
    <View  style={styles.row}>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VI_1}</Text>
      </View>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VI_1_AMT}</Text>
      </View>
      </View>
    </>
  ) : null}
  {item.VI_2 ? (
    <>
    <View  style={styles.row}>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VI_2}</Text>
      </View>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VI_2_AMT}</Text>
      </View>
      </View>
    </>
  ) : null}
   {item.VI_3 ? (
    <>
    <View  style={styles.row}>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VI_3}</Text>
      </View>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VI_3_AMT}</Text>
      </View>
      </View>
    </>
  ) : null}
  {item.VI_4 ? (
    <>
    <View  style={styles.row}>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VI_4}</Text>
      </View>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VI_4_AMT}</Text>
      </View>
      </View>
    </>
  ) : null}
   {item.VI_5 ? (
    <>
    <View  style={styles.row}>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VI_5}</Text>
      </View>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VI_5_AMT}</Text>
      </View>
      </View>
    </>
  ) : null}
  {item.VOT_AMT ? (
    <>
    <View  style={styles.row}>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>OT</Text>
      </View>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VOT_AMT}</Text>
      </View>
      </View>
    </>
  ) : null}
  <View  style={styles.row}>
        <View style={styles.column}>
            <Text style={[styles.boldText]}>Total Earning</Text>
        </View>
        <View style={styles.column}>
            <Text style={[styles.boldText]}>{Number(item.VSALARY)+Number(item.VDA_AMT)+Number(item.VHRA_AMT)+Number(item.VCONV_AMT)+Number(item.VMED_AMT)+Number(item.VI_1_AMT)+Number(item.VI_2_AMT)+Number(item.VI_3_AMT)+Number(item.VI_4_AMT)+Number(item.VI_5_AMT)+Number(item.VOT_AMT)}</Text>
        </View>
        </View>
        <View style={styles.row}>
        <Text style={[styles.extraBoldData,{paddingHorizontal: 8,paddingVertical:5}]}>Other Deduction :</Text>
      </View>
      {item.VD_1_AMT ? (
        <>
        <View  style={styles.row}>
        <View style={styles.column}>
            <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VDES_1}</Text>
        </View>
        <View style={styles.column}>
            <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VD_1_AMT}</Text>
        </View>
        </View>
        </>
    ) : null}
    {item.VD_2_AMT ? (
    <>
    <View  style={styles.row}>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VDES_2}</Text>
      </View>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VD_2_AMT}</Text>
      </View>
      </View>
    </>
  ) : null}
  {item.VD_3_AMT ? (
    <>
    <View  style={styles.row}>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VDES_3}</Text>
      </View>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VD_3_AMT}</Text>
      </View>
      </View>
    </>
  ) : null}
  {item.VD_4_AMT ? (
    <>
    <View  style={styles.row}>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VDES_4}</Text>
      </View>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VD_4_AMT}</Text>
      </View>
      </View>
    </>
  ) : null}
  {item.VD_5_AMT ? (
    <>
    <View  style={styles.row}>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VDES_5}</Text>
      </View>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VD_5_AMT}</Text>
      </View>
      </View>
    </>
  ) : null}
      <View  style={styles.row}>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>ESI:</Text>
      </View>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VESI_AMT}</Text>
      </View>
      </View>
      <View  style={styles.row}>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>PF:</Text>
      </View>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VPF_AMT}</Text>
      </View>
      </View>
      <View  style={styles.row}>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>VPF:</Text>
      </View>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VVPF_AMT}</Text>
      </View>
      </View>
      <View  style={styles.row}>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>Prof. Tax:</Text>
      </View>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.PROF_TAX_AMT}</Text>
      </View>
      </View>
      <View  style={styles.row}>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>TDS:</Text>
      </View>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VTDS_AMT}</Text>
      </View>
      </View>
      <View  style={styles.row}>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>Advance:</Text>
      </View>
      <View style={styles.column}>
        <Text style={[styles.cardText,{color:isDarkMode ? 'gray' :'gray'}]}>{item.VADVANCE}</Text>
      </View>
      </View>
      <View  style={styles.row}>
      <View style={styles.column}>
        <Text style={[styles.boldText]}>Total Deduction:</Text>
      </View>
      <View style={styles.column}>
        <Text style={[styles.boldText]}>{Number(item.VD_1_AMT)+Number(item.VD_2_AMT)+Number(item.VD_3_AMT)+Number(item.VD_4_AMT)+Number(item.VD_5_AMT)+Number(item.VESI_AMT)+Number(item.VPF_AMT)+Number(item.VVPF_AMT)+Number(item.PROF_TAX_AMT)+Number(item.VTDS_AMT)+Number(item.VADVANCE)}</Text>
      </View>
      </View>
      <View  style={styles.row}>
      <View style={styles.column}>
        <Text style={[styles.extraBoldData]}>Salary Paid:</Text>
      </View>
      <View style={styles.column}>
        <Text style={[styles.extraBoldData,{color:'green',fontSize:22}]}>{(Number(item.VSALARY)+Number(item.VDA_AMT)+Number(item.VHRA_AMT)+Number(item.VCONV_AMT)+Number(item.VMED_AMT)+Number(item.VI_1_AMT)+Number(item.VI_2_AMT)+Number(item.VI_3_AMT)+Number(item.VI_4_AMT)+Number(item.VI_5_AMT)+Number(item.VOT_AMT))-(Number(item.VD_1_AMT)+Number(item.VD_2_AMT)+Number(item.VD_3_AMT)+Number(item.VD_4_AMT)+Number(item.VD_5_AMT)+Number(item.VESI_AMT)+Number(item.VPF_AMT)+Number(item.VVPF_AMT)+Number(item.PROF_TAX_AMT)+Number(item.VTDS_AMT)+Number(item.VADVANCE))}</Text>
      </View>
      </View>
      </View>
    ));
  };
  return (
    <>
    <CustomHeader title={'Salary Report'}></CustomHeader>
    <ScrollView>
      {generateCards(apiResponse)}
    </ScrollView>
    </>
  )
}

export default AdminSalaryReport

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
    marginBottom: 5,
  },
  column: {
    flex: 1,
    paddingHorizontal: 8,
  },
  cardText:{
    fontWeight:'bold'
  },
  boldText:{
    fontWeight:'bold',
    color:'black'
  },
  extraBoldData:{
    fontSize:18,
    fontWeight:'bold',
    color:'black'
  }
})