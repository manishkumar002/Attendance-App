import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import CustomHeader from '../../Components/ScreenHeader'
import { MultipleSelectList, SelectList } from 'react-native-dropdown-select-list'
import AuthContext, { AuthContextType } from '../../Context/AuthContext'
import { postAPI, post, postdevice } from '../../Context/CallApi'
import Spinner from 'react-native-loading-spinner-overlay'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import {
  faUserPlus,
  faUserMinus,
  faBroom,
  faCamera,
  faLock,
  faFingerprint,
  faIdCard,
  faDoorOpen,
  faHashtag,
} from '@fortawesome/free-solid-svg-icons'

interface nameCardNo {
  cardNo: string,
  empName: string
}

const ACCENT = '#2563EB';

const DeviceManagement = () => {
  const [selectedEmployee, setSelectedEmployee] = useState([]);
  const [employee, setEmployee] = useState([]);
  const [device, setDevice] = useState([]);
  const [serialNo, setSerialNo] = useState('');
  const { userInfo } = useContext<AuthContextType>(AuthContext);
  const authContext = useContext(AuthContext);
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    // Call the API when userData changes
    GetUserFrom_Database_List();
    GetMasterMachineList();
  }, []);
  async function GetUserFrom_Database_List() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      UserID: 0,
    };
    try {
      const response = await postAPI('GetUserFrom_Database_List', data);
      //console.log(response);
      if (response.Status == 200) {
        let newArray = response.Data.map((item: { Id: any; NAME: any; CARDNO: any }) => {
          return { key: item.Id, value: item.NAME + "(" + item.CARDNO + ")" }
        })
        setEmployee(newArray);
      }
      else if (response.Status == 300) {
        setEmployee([])
        // Alert.alert("Important",response.Message)
      }
      // console.log('Data : '+apiResponse.data[0].Leave_Code);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  async function GetMasterMachineList() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      UserID: 0,
    };
    try {
      const response = await postAPI('GetMasterMachineList', data);
      //console.log(response);
      if (response.Status == 200) {
        let newArray = response.Data.map((item: { MACHINE_ID: any; SERIAL_NO: any; }) => {
          return { key: item.MACHINE_ID, value: item.SERIAL_NO }
        })
        setDevice(newArray);
      }
      else if (response.Status == 300) {
        setDevice([])
        // Alert.alert("Important",response.Message)
      }
      // console.log('Data : '+apiResponse.data[0].Leave_Code);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  async function GetSerialNo(id: any) {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      UserID: id,
    };
    try {
      const response = await postAPI('GetDeviceDetailsById', data);
      console.log(response);
      if (response.Status == 200) {
        setSerialNo(response.Data[0].SERIAL_NO)
      }
      else if (response.Status == 300) {
        setSerialNo('')
        // Alert.alert("Important",response.Message)
      }
      // console.log('Data : '+apiResponse.data[0].Leave_Code);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  async function getCardNoAndNameById(): Promise<{ cardNo: string; empName: string }> {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Id: selectedEmployee.toString(),
    };
    try {
      console.log(data);
      const response = await postAPI('GetNameAndCardNo', data);
      console.log(response);
      if (response.Status === 200) {
        // Assuming only one card number and employee name are returned
        let cardNo = response.Data.map((item: { CARDNO: any; }) => {
          return item.CARDNO;
        }); // Assuming only one card number is returned
        let empName = response.Data.map((item: { NAME: any; }) => {
          return item.NAME;
        });
        return { cardNo: cardNo.toString(), empName: empName.toString() };
      } else if (response.Status === 300) {
        // Handle status 300
        return { cardNo: '', empName: '' };
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
    console.log(selectedEmployee);
    // Return default values or handle error cases
    return { cardNo: '', empName: '' };
  }
  function Validation() {
    var status = true;
    if (serialNo == "" || serialNo == undefined || serialNo == null) {
      Alert.alert("Alert", "Please Select Device Name .");
      status = false;
      setIsLoading(false);
      return;
    }
    if (selectedEmployee.length === 0) {
      Alert.alert("Alert", "Please Select at Least One Employee");
      status = false;
      setIsLoading(false);
    }
    return status;
  }
  const addAdmin = async () => {
    if (Validation()) {
      setIsLoading(true);
      const { cardNo, empName } = await getCardNoAndNameById();
      console.log("Card Numbers", cardNo);
      console.log("Emp Names ", empName);
      const data = {
        SERIALNUMBER: serialNo,
        EMPLOYEE: cardNo,
        EMPLOYEENAME: empName,
        userid: authContext.userInfo.Data[0].LOGIN_ID
      };
      try {
        console.log(data);
        const response = await post('/Attendance_API/AddAdmin', data);
        console.log(response);
        if (response.status == 200) {
          setIsLoading(false);
          Alert.alert("Alert!", response.data.status_Msg);
        }
        else if (response.status == 300) {
          setIsLoading(false);
          Alert.alert("Alert!", response.data.status_Msg);
          //setSerialNo('')
          // Alert.alert("Important",response.Message)
        }
        else {
          setIsLoading(false);
        }
        // console.log('Data : '+apiResponse.data[0].Leave_Code);
      } catch (error) {
        console.error('Error fetching data:', error);
        setIsLoading(false);
      }
    }
    else {
      setIsLoading(false);
    }
  }
  const AddUser = async () => {
    if (Validation()) {
      setIsLoading(true);
      const { cardNo, empName } = await getCardNoAndNameById();
      console.log("Card Numbers", cardNo);
      console.log("Emp Names ", empName);
      const data = {
        SERIALNUMBER: serialNo,
        EMPLOYEE: cardNo,
        EMPLOYEENAME: empName,
        userid: authContext.userInfo.Data[0].LOGIN_ID
      };
      try {
        console.log(data);
        const response = await post('/Attendance_API/AddUser', data);
        console.log(response);
        if (response.status == 200) {
          setIsLoading(false);
          Alert.alert("Alert!", response.data.status_Msg);
        }
        else if (response.status == 300) {
          setIsLoading(false);
          Alert.alert("Alert!", response.data.status_Msg);
          //setSerialNo('')
          // Alert.alert("Important",response.Message)
        }
        else {
          setIsLoading(false);
        }
        // console.log('Data : '+apiResponse.data[0].Leave_Code);
      } catch (error) {
        console.error('Error fetching data:', error);
        setIsLoading(false);
      }
    }
    else {
      setIsLoading(false);
    }
  }
  const DeleteUser = async () => {
    if (Validation()) {
      setIsLoading(true);
      const { cardNo, empName } = await getCardNoAndNameById();
      console.log("Card Numbers", cardNo);
      console.log("Emp Names ", empName);
      const data = {
        SERIALNUMBER: serialNo,
        EMPLOYEE: cardNo,
        EMPLOYEENAME: empName,
        userid: authContext.userInfo.Data[0].LOGIN_ID
      };
      try {
        console.log(data);
        const response = await post('/UserManagement/DeleteUser', data);
        console.log(response);
        if (response.status == 200) {
          setIsLoading(false);
          Alert.alert("Alert!", response.data.status_Msg);
        }
        else if (response.status == 300) {
          setIsLoading(false);
          Alert.alert("Alert!", response.data.status_Msg);
          //setSerialNo('')
          // Alert.alert("Important",response.Message)
        }
        else {
          setIsLoading(false);
        }
        // console.log('Data : '+apiResponse.data[0].Leave_Code);
      } catch (error) {
        console.error('Error fetching data:', error);
        setIsLoading(false);
      }
    }
    else {
      setIsLoading(false);
    }
  }
  const DeleteAdmin = async () => {
    if (Validation()) {
      setIsLoading(true);
      const { cardNo, empName } = await getCardNoAndNameById();
      console.log("Card Numbers", cardNo);
      console.log("Emp Names ", empName);
      const data = {
        SERIALNUMBER: serialNo,
        EMPLOYEE: cardNo,
        EMPLOYEENAME: empName,
        userid: authContext.userInfo.Data[0].LOGIN_ID
      };
      try {
        console.log(data);
        const response = await post('/UserManagement/DeleteAdmin', data);
        console.log(response);
        if (response.status == 200) {
          setIsLoading(false);
          Alert.alert("Alert!", response.data.status_Msg);
        }
        else if (response.status == 300) {
          setIsLoading(false);
          Alert.alert("Alert!", response.data.status_Msg);
          //setSerialNo('')
          // Alert.alert("Important",response.Message)
        }
        else {
          setIsLoading(false);
        }
        // console.log('Data : '+apiResponse.data[0].Leave_Code);
      } catch (error) {
        console.error('Error fetching data:', error);
        setIsLoading(false);
      }
    }
    else {
      setIsLoading(false);
    }
  }
  const ClearAdmin = async () => {
    if (Validation()) {
      setIsLoading(true);
      const { cardNo, empName } = await getCardNoAndNameById();
      console.log("Card Numbers", cardNo);
      console.log("Emp Names ", empName);
      const data = {
        SERIALNUMBER: serialNo,
        EMPLOYEE: cardNo,
        EMPLOYEENAME: empName,
        userid: authContext.userInfo.Data[0].LOGIN_ID
      };
      try {
        console.log(data);
        const response = await post('/UserManagement/ClearAdmin', data);
        console.log(response);
        if (response.status == 200) {
          setIsLoading(false);
          Alert.alert("Alert!", response.data.status_Msg);
        }
        else if (response.status == 300) {
          setIsLoading(false);
          Alert.alert("Alert!", response.data.status_Msg);
          //setSerialNo('')
          // Alert.alert("Important",response.Message)
        }
        else {
          setIsLoading(false);
        }
        // console.log('Data : '+apiResponse.data[0].Leave_Code);
      } catch (error) {
        console.error('Error fetching data:', error);
        setIsLoading(false);
      }
    }
    else {
      setIsLoading(false);
    }
  }
  const AddUserFace = async () => {
    if (Validation()) {
      setIsLoading(true);
      const { cardNo, empName } = await getCardNoAndNameById();
      console.log("Card Numbers", cardNo);
      console.log("Emp Names ", empName);
      const data = {
        SERIALNUMBER: serialNo,
        EMPLOYEE: cardNo,
        EMPLOYEENAME: empName,
        userid: authContext.userInfo.Data[0].LOGIN_ID
      };
      try {
        console.log(data);
        const response = await post('/UserManagement/AddUserFace', data);
        console.log(response);
        if (response.status == 200) {
          setIsLoading(false);
          Alert.alert("Alert!", response.data.status_Msg);
        }
        else if (response.status == 300) {
          setIsLoading(false);
          Alert.alert("Alert!", response.data.status_Msg);
          //setSerialNo('')
          // Alert.alert("Important",response.Message)
        }
        else {
          setIsLoading(false);
        }
        // console.log('Data : '+apiResponse.data[0].Leave_Code);
      } catch (error) {
        console.error('Error fetching data:', error);
        setIsLoading(false);
      }
    }
    else {
      setIsLoading(false);
    }
  }
  const AddUserFinger = async () => {
    if (Validation()) {
      setIsLoading(true);
      const { cardNo, empName } = await getCardNoAndNameById();
      console.log("Card Numbers", cardNo);
      console.log("Emp Names ", empName);
      const data = {
        SERIALNUMBER: serialNo,
        EMPLOYEE: cardNo,
        EMPLOYEENAME: empName,
        userid: authContext.userInfo.Data[0].LOGIN_ID
      };
      try {
        console.log(data);
        const response = await post('/UserManagement/AddUserFinger', data);
        console.log(response);
        if (response.status == 200) {
          setIsLoading(false);
          Alert.alert("Alert!", response.data.status_Msg);
        }
        else if (response.status == 300) {
          setIsLoading(false);
          Alert.alert("Alert!", response.data.status_Msg);
          //setSerialNo('')
          // Alert.alert("Important",response.Message)
        }
        else {
          setIsLoading(false);
        }
        // console.log('Data : '+apiResponse.data[0].Leave_Code);
      } catch (error) {
        console.error('Error fetching data:', error);
        setIsLoading(false);
      }
    }
    else {
      setIsLoading(false);
    }
  }
  const AddUserPassword = async () => {
    if (Validation()) {
      setIsLoading(true);
      const { cardNo, empName } = await getCardNoAndNameById();
      console.log("Card Numbers", cardNo);
      console.log("Emp Names ", empName);
      const data = {
        SERIALNUMBER: serialNo,
        EMPLOYEE: cardNo,
        EMPLOYEENAME: empName,
        userid: authContext.userInfo.Data[0].LOGIN_ID
      };
      try {
        console.log(data);
        const response = await post('/UserManagement/AddUserPassword', data);
        console.log(response);
        if (response.status == 200) {
          setIsLoading(false);
          Alert.alert("Alert!", response.data.status_Msg);
        }
        else if (response.status == 300) {
          setIsLoading(false);
          Alert.alert("Alert!", response.data.status_Msg);
          //setSerialNo('')
          // Alert.alert("Important",response.Message)
        }
        else {
          setIsLoading(false);
        }
        // console.log('Data : '+apiResponse.data[0].Leave_Code);
      } catch (error) {
        console.error('Error fetching data:', error);
        setIsLoading(false);
      }
    }
    else {
      setIsLoading(false);
    }
  }
  const AddUserCard = async () => {
    if (Validation()) {
      setIsLoading(true);
      const { cardNo, empName } = await getCardNoAndNameById();
      console.log("Card Numbers", cardNo);
      console.log("Emp Names ", empName);
      const data = {
        SERIALNUMBER: serialNo,
        EMPLOYEE: cardNo,
        EMPLOYEENAME: empName,
        userid: authContext.userInfo.Data[0].LOGIN_ID
      };
      try {
        console.log(data);
        const response = await post('/UserManagement/AddUserCard', data);
        console.log(response);
        if (response.status == 200) {
          setIsLoading(false);
          Alert.alert("Alert!", response.data.status_Msg);
        }
        else if (response.status == 300) {
          setIsLoading(false);
          Alert.alert("Alert!", response.data.status_Msg);
          //setSerialNo('')
          // Alert.alert("Important",response.Message)
        }
        else {
          setIsLoading(false);
        }
        // console.log('Data : '+apiResponse.data[0].Leave_Code);
      } catch (error) {
        console.error('Error fetching data:', error);
        setIsLoading(false);
      }
    }
    else {
      setIsLoading(false);
    }
  }
  const Opendoor = async () => {
    if (serialNo == "" || serialNo == undefined || serialNo == null) {
      Alert.alert("Alert!", "Please Select Device");
      return;
    }
    setIsLoading(true);
    const data = {
      SERIALNUMBER: serialNo,
      EMPLOYEE: "",
      EMPLOYEENAME: "",
      userid: authContext.userInfo.Data[0].LOGIN_ID
    };
    try {
      console.log(data);
      const response = await postdevice('/AccessPermission/opendoor', data);
      console.log(response);
      if (response.status == 200) {
        setIsLoading(false);
        Alert.alert("Alert!", response.data.status_Msg);
      }
      else if (response.status == 300) {
        setIsLoading(false);
        Alert.alert("Alert!", response.data.status_Msg);
        //setSerialNo('')
        // Alert.alert("Important",response.Message)
      }
      else {
        setIsLoading(false);
      }
      // ////console.log('Data : '+apiResponse.data[0].Leave_Code);
    } catch (error) {
      console.error('Error fetching data:', error);
      setIsLoading(false);
    }

  }

  // Action buttons grouped by category with distinct icon + color per action
  const actionGroups = [
    {
      title: 'Admin Access',
      actions: [
        { label: 'Add Admin', icon: faUserPlus, color: '#2FB380', onPress: addAdmin },
        { label: 'Delete Admin', icon: faUserMinus, color: '#E5484D', onPress: DeleteAdmin },
        { label: 'Clear Admin', icon: faBroom, color: '#F2A93B', onPress: ClearAdmin },
      ],
    },
    {
      title: 'User Access',
      actions: [
        { label: 'Add User', icon: faUserPlus, color: '#4C6EF5', onPress: AddUser },
        { label: 'Delete User', icon: faUserMinus, color: '#E5484D', onPress: DeleteUser },
      ],
    },
    {
      title: 'Biometric Registration',
      actions: [
        { label: 'Remote Reg Face', icon: faCamera, color: '#B341D6', onPress: AddUserFace },
        { label: 'Remote Reg Finger', icon: faFingerprint, color: '#0EA5A5', onPress: AddUserFinger },
        { label: 'Remote Reg Password', icon: faLock, color: '#6D5DD3', onPress: AddUserPassword },
        { label: 'Remote Reg Card', icon: faIdCard, color: '#2F9BF3', onPress: AddUserCard },
      ],
    },
  ];

  return (
    <View style={styles.root}>
      <CustomHeader title='User Management' />
      <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
        <Spinner visible={isLoading} />
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

          <View style={styles.formCard}>
            <Text style={styles.sectionLabel}>Device Selection</Text>

            <Text style={styles.fieldLabel}>Select Employee</Text>
            <MultipleSelectList
              setSelected={(val: any) => setSelectedEmployee(val)}
              data={employee}
              save="key"
              label="Employees"
              boxStyles={styles.dropdownBox}
              inputStyles={{ color: '#1E293B' }}
              dropdownTextStyles={{ color: '#1E293B' }}
            />

            <Text style={styles.fieldLabel}>Device Name</Text>
            <SelectList
              setSelected={(val: React.SetStateAction<string>) => { GetSerialNo(val) }}
              data={device}
              save="key"
              search={false}
              boxStyles={styles.dropdownBox}
              inputStyles={{ color: '#1E293B' }}
              dropdownTextStyles={{ color: '#1E293B' }}
            />

            <Text style={styles.fieldLabel}>Serial Number</Text>
            <View style={styles.serialWrap}>
              <View style={styles.serialIconWrap}>
                <FontAwesomeIcon icon={faHashtag} size={13} color="#94A3B8" />
              </View>
              <TextInput
                style={styles.serialInput}
                editable={false}
                value={serialNo}
                placeholder="Auto-filled on device select"
                placeholderTextColor="#9CA3AF"
              />
            </View>
          </View>

          {actionGroups.map((group) => (
            <View key={group.title} style={styles.groupSection}>
              <Text style={styles.groupTitle}>{group.title}</Text>
              <View style={styles.grid}>
                {group.actions.map((action) => (
                  <TouchableOpacity
                    key={action.label}
                    style={styles.actionCard}
                    activeOpacity={0.8}
                    onPress={action.onPress}
                  >
                    <View style={[styles.actionIconCircle, { backgroundColor: action.color + '1A' }]}>
                      <FontAwesomeIcon icon={action.icon} size={17} color={action.color} />
                    </View>
                    <Text style={styles.actionLabel} numberOfLines={2}>{action.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ))}

          <View style={styles.groupSection}>
            <Text style={styles.groupTitle}>Door Control</Text>
            <TouchableOpacity style={styles.doorButton} activeOpacity={0.85} onPress={Opendoor}>
              <FontAwesomeIcon icon={faDoorOpen} size={17} color="#fff" />
              <Text style={styles.doorButtonText}>Open Door</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </SafeAreaView>
    </View>
  )
}

export default DeviceManagement

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  safe: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  formCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: '#EEF1F6',
    shadowColor: '#1E293B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 14,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#94A3B8',
    marginBottom: 6,
    marginLeft: 2,
    marginTop: 6,
  },
  dropdownBox: {
    marginVertical: 4,
    borderColor: '#E2E8F0',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
  },
  serialWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 10,
    marginBottom: 4,
  },
  serialIconWrap: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#EEF2F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  serialInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: '#64748B',
    fontWeight: '600',
  },
  groupSection: {
    marginBottom: 20,
  },
  groupTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#64748B',
    marginBottom: 10,
    marginLeft: 2,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EEF1F6',
    paddingVertical: 16,
    paddingHorizontal: 10,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#1E293B',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  actionIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  actionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
    textAlign: 'center',
  },
  doorButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF8A00',
    borderRadius: 14,
    paddingVertical: 15,
    gap: 10,
    shadowColor: '#FF8A00',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  doorButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#fff',
  },
})