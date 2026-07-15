import React, { useState, useEffect, useContext } from 'react';
import { View, Text, TouchableOpacity, FlatList, Modal, TextInput, StyleSheet, ScrollView, Alert, Pressable, Keyboard, useColorScheme } from 'react-native';
import { MastersSatckParamList } from '../AdminNavigation';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { post } from '../../API/CallApi';
import AuthContext, { AuthContextType } from '../../Context/AuthContext';
import CustomHeader from '../../Components/ScreenHeader';
import Spinner from 'react-native-loading-spinner-overlay';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { MultipleSelectList, SelectList } from 'react-native-dropdown-select-list';
import DateTimePicker from '@react-native-community/datetimepicker';
import { postAPI } from '../../Context/CallApi';
type MachineProps = RouteProp<MastersSatckParamList, 'MachineMasterAddEdit'>
type Machine = NativeStackScreenProps<MastersSatckParamList, 'MachineMasterAddEdit'>;
interface IMachine {
  route: MachineProps;
  navigation: Machine;
}
const MachineMasterAddEdit: React.FC<IMachine> = ({ route, navigation }) => {
  const isDarkMode = useColorScheme() === 'dark';
  const MachineId = route.params.Id;
  const [MachineIP, setMachineIP] = useState<any | null>();
  const [MachineName, setMachineName] = useState<any | null>();
  const [portNo, setPortNo] = useState<any | null>();
  const [serialNo, setSerialNo] = useState<any | null>();
  const [machineLocation, setMachineLocation] = useState<any | null>();
  const [selectedModelNo, setSelectedModelNo] = useState();
  const [ModelNo, setModelNo] = useState([]);
  const [timeZone, setTimeZone] = useState([]);
  const [usedFor, setUsedFor] = useState();
  const [selectedTimeZone, setSelectedTimeZone] = useState();
  const [defaultModelNo, setDefaultModelNo] = useState<{ key: any, value: any }>();
  const [defaultUsedFor, setDefaultUsedFor] = useState<{ key: any, value: any }>();
  const [defaultTimeZone, setDefaultTimeZone] = useState<{ key: any, value: any }>({ key: "57", value: "(GMT+05:30) Chennai, Kolkata, Mumbai, New Delhi" });
  const authContext = useContext(AuthContext);
  const navigat = useNavigation();
  const handleGoBack = () => {
    navigat.goBack();
  };
  const UsedForData = [
    { key: 1, value: 'Used For In Punch' },
    { key: 2, value: 'Used For Out Punch' },
    { key: 3, value: 'Used For In & Out Both' }
  ]
  useEffect(() => {
    TimeZoneList();
    ModelNoList();
    if (MachineId == "Add") {

    }
    else {
      getMachineDetail();
    }
  }, []);
  async function getMachineDetail() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Id: MachineId,
      CMD_TYPE: "SELECT_MACHINE"
    };
    try {
      const response = await postAPI('SELECT_All_MasterData', data);
      //console.log('Response : ',response);
      if (response.Status == 200) {
        setMachineIP(response.Data[0].MACHINE_IP);
        setMachineName(response.Data[0].MACHINE_NAME);
        setDefaultModelNo({ key: response.Data[0].MODEL_NO, value: response.Data[0].ModelName });
        setSerialNo(response.Data[0].SERIAL_NO);
        setPortNo(response.Data[0].PORT_NO);
        switch (response.Data[0].Used_For) {
          case "1":
            setDefaultUsedFor({ key: "1", value: "Used For In Punch" })
            break;
          case "2":
            setDefaultUsedFor({ key: "2", value: "Used For Out Punch" })
            break;
          case "3":
            setDefaultUsedFor({ key: "3", value: "Used For In & Out Both" })
            break;
        }
        setDefaultTimeZone({ key: response.Data[0].Time_Zone, value: response.Data[0].TIMEZONE_NAME })
        setMachineLocation(response.Data[0].MACHINE_LOCATION)
      }
      else if (response.Status == 300) {
        Alert.alert("Important!", response.Message)
      }
      else {
        Alert.alert("Important!", 'Contact To Adminstration')
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }
  const handleInsertUpdate = async () => {
    if (MachineIP == null || MachineIP == '') {
      Alert.alert('Alert!', 'Machine IP Required');
      return;
    }
    if (MachineName == null || MachineName == '') {
      Alert.alert('Alert!', 'Machine Name Required');
      return;
    }
    if (selectedModelNo == null || selectedModelNo == '') {
      Alert.alert('Alert!', 'Please Select Model Number ');
      return;
    }
    if (serialNo == null || serialNo == '') {
      Alert.alert('Alert!', 'Serial Number Required');
      return;
    }
    if (portNo == null || portNo == '') {
      Alert.alert('Alert!', 'Port Number Required');
      return;
    }

    if (usedFor == null || usedFor == '') {
      Alert.alert('Alert!', 'Used For Required');
      return;
    }
    if (selectedTimeZone == null || selectedTimeZone == '') {
      Alert.alert('Alert!', 'Please Select Time Zone');
      return;
    }
    if (machineLocation == null || machineLocation == '') {
      Alert.alert('Alert!', 'Machine Location Required');
      return;
    }
    let data = {};
    if (MachineId == "Add") {
      data = {
        Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
        Id: 0,
        Machine_IP: MachineIP,
        Machine_Name: MachineName,
        Machine_Modal_No: selectedModelNo,
        Machine_Port_No: portNo,
        Machine_Serial_No: serialNo,
        Machin_Location: machineLocation,
        Used_For: usedFor,
        timeZone: selectedTimeZone
      };
    }
    else {
      data = {
        Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
        Id: MachineId,
        Machine_IP: MachineIP,
        Machine_Name: MachineName,
        Machine_Modal_No: selectedModelNo,
        Machine_Port_No: portNo,
        Machine_Serial_No: serialNo,
        Machin_Location: machineLocation,
        Used_For: usedFor,
        timeZone: selectedTimeZone
      };
    }
    try {
      console.log('Binded Data : ', data);
      const response = await postAPI('InsertUpdateMstMachine', data);
      if (response.Status == 200) {
        Alert.alert('Success!', response.Message);
        handleGoBack();
      }
      else if (response.Status == 300) {
        Alert.alert("Important!", response.Message)
      }
      else {
        Alert.alert("Important!", 'Contact To Adminstration')
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }
  async function ModelNoList() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Id: 0,
      CMD_TYPE: "SELECT_MACHINE_ALL_MODEL"
    };
    try {
      const response = await postAPI('SELECT_All_MasterData', data);
      //console.log('Data : ',response);
      if (response.Status == 200) {
        let newArray = response.Data.map((item: { ModelId: any; ModelName: any; }) => {
          return { key: item.ModelId, value: item.ModelName }
        })
        setModelNo(newArray);
      }
      else if (response.Status == 300) {
        Alert.alert('Important!', response.Message);
      }
      //console.log('Array : ',newArray)
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  async function TimeZoneList() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Id: 0,
      CMD_TYPE: "BINDTIME_ZONE"
    };
    try {
      const response = await postAPI('SELECT_All_MasterData', data);
      //console.log('Data : ',response);
      if (response.Status == 200) {
        let newArray = response.Data.map((item: { TIMEZONE_ID: any; TIMEZONE_NAME: any; }) => {
          return { key: item.TIMEZONE_ID, value: item.TIMEZONE_NAME }
        })
        setTimeZone(newArray);
      }
      else if (response.Status == "300") {
        Alert.alert('Important!', response.Msg);
      }
      //console.log('Array : ',newArray)
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  return (
    <><CustomHeader title='Add/Edit Machine' />
      <ScrollView>
        <View style={styles.container}>
          <Text style={styles.textLabel}>Machine IP</Text>
          <TextInput
            placeholder='Enter Machine IP'
            value={MachineIP}
            editable
            keyboardType='numeric'
            onChangeText={text => setMachineIP(text)}
            style={[styles.input, { color: isDarkMode ? 'gray' : 'gray' }]}
            placeholderTextColor={isDarkMode ? 'gray' : 'gray'}
          />
          <Text style={styles.textLabel}>Machine Name</Text>
          <TextInput
            placeholder='Enter Machine Name'
            value={MachineName}
            editable
            onChangeText={text => setMachineName(text)}
            style={[styles.input, { color: isDarkMode ? 'gray' : 'gray' }]}
            placeholderTextColor={isDarkMode ? 'gray' : 'gray'}
          />
          <Text style={styles.textLabel}>Model No</Text>
          <SelectList
            setSelected={(val: any) => setSelectedModelNo(val)}
            data={ModelNo}
            save="key"
            search={false}
            defaultOption={defaultModelNo}
            boxStyles={styles.input}
            inputStyles={{ color: 'gray' }}
            dropdownTextStyles={{ color: 'gray' }}
          />
          <Text style={styles.textLabel}>Serial No</Text>
          <TextInput
            placeholder='Enter Serial No'
            value={serialNo}
            editable
            onChangeText={text => setSerialNo(text)}
            style={[styles.input, { color: isDarkMode ? 'gray' : 'gray' }]}
            placeholderTextColor={isDarkMode ? 'gray' : 'gray'}
          />
          <Text style={styles.textLabel}>Port No</Text>
          <TextInput
            placeholder='Enter Port No'
            value={portNo}
            editable
            onChangeText={text => setPortNo(text)}
            style={[styles.input, { color: isDarkMode ? 'gray' : 'gray' }]}
            placeholderTextColor={isDarkMode ? 'gray' : 'gray'}
          />
          <Text style={styles.textLabel}>Used For</Text>
          <SelectList
            setSelected={(val: any) => setUsedFor(val)}
            data={UsedForData}
            save="key"
            search={false}
            defaultOption={defaultUsedFor}
            boxStyles={styles.input}
            inputStyles={{ color: 'gray' }}
            dropdownTextStyles={{ color: 'gray' }}
          />
          <Text style={styles.textLabel}>Time Zone</Text>
          <SelectList
            setSelected={(val: any) => setSelectedTimeZone(val)}
            data={timeZone}
            save="key"
            search={true}
            defaultOption={defaultTimeZone}
            boxStyles={styles.input}
            inputStyles={{ color: 'gray' }}
            dropdownTextStyles={{ color: 'gray' }}
          />
          <Text style={styles.textLabel}>Machine Location</Text>
          <TextInput
            placeholder='Enter Machine Location'
            value={machineLocation}
            editable
            onChangeText={text => setMachineLocation(text)}
            style={[styles.input, { color: isDarkMode ? 'gray' : 'gray' }]}
            placeholderTextColor={isDarkMode ? 'gray' : 'gray'}
          />
          <TouchableOpacity onPress={() => handleInsertUpdate()} style={[styles.button, { backgroundColor: "#1E40AF" }]}>
            <Text style={styles.textStyle}>Save</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </>
  )
}

export default MachineMasterAddEdit

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  input: {
    borderColor: 'gray',
    borderWidth: 1,
    padding: 10,
    marginVertical: 8,
    borderRadius: 8
  },
  textLabel: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 15
  },
  button: {
    borderRadius: 10,
    padding: 12,
    elevation: 2,
    marginVertical: 5
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 18,
  },
});