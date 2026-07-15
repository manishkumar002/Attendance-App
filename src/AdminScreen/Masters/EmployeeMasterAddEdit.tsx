import React, { useState, useEffect, useContext } from 'react';
import { View, Text, TouchableOpacity, FlatList, Modal, TextInput, StyleSheet, ScrollView, Alert, Pressable, Keyboard, useColorScheme, Platform } from 'react-native';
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
type EmployeeProps = RouteProp<MastersSatckParamList, 'EmployeeMasterAddEdit'>
type Employee = NativeStackScreenProps<MastersSatckParamList, 'EmployeeMasterAddEdit'>;
interface IEmployee {
  route: EmployeeProps;
  navigation: Employee;
}
const EmployeeMasterAddEdit: React.FC<IEmployee> = ({ route, navigation }) => {
  const isDarkMode = useColorScheme() === 'dark';
  const EmployeeId = route.params.Id;
  const [cardNo, setCartNo] = useState<any | null>();
  const [payCode, setPayCode] = useState<any | null>();
  const [employee, setEmployee] = useState<any | null>();
  const [company, setCompany] = useState([]);
  const [branch, setBranch] = useState([]);
  const [department, setDepaertment] = useState([]);
  const [category, setCotegory] = useState([]);
  const [section, setSection] = useState([]);
  const [grade, setGrade] = useState([]);
  const [designation, setDesignation] = useState([]);
  const [shift, setShift] = useState([]);
  const [policy, setPolicy] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState<any | null>();
  const [selectedBranch, setSelectedBranch] = useState<any | null>();
  const [selectedDepartment, setSelectedDepartment] = useState<any | null>();
  const [selectedCategory, setSelectedCategory] = useState<any | null>();
  const [selectedGrade, setSelectedGrade] = useState<any | null>();
  const [selectedSection, setSelectedSection] = useState<any | null>();
  const [selectedDesignation, setSelectedDesignation] = useState<any | null>();
  const [selectedPolicy, setSelectedPolicy] = useState<any | null>();
  const [selectedShift, setSelectedShift] = useState<any | null>();
  const [defaultCompany, setDefaultCompany] = useState<{ key: any, value: any }>();
  const [defaultBranch, setDefaultBranch] = useState<{ key: any, value: any }>();
  const [defaultDepartment, setDefaultDepartment] = useState<{ key: any, value: any }>();
  const [defaultCategory, setDefaultCategory] = useState<{ key: any, value: any }>();
  const [defaultGrade, setDefaultGrade] = useState<{ key: any, value: any }>();
  const [defaultShift, setDefaultShift] = useState<{ key: any, value: any }>();
  const [defaultSSection, setDefaultSection] = useState<{ key: any, value: any }>();
  const [defaultDesignation, setDefaultDesignation] = useState<{ key: any, value: any }>();
  const [defaultPolicy, setDefaultPolicy] = useState<{ key: any, value: any }>();
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [selectedStartDate, setSelectedStartDate] = useState<Date | undefined>(undefined); // Use undefined as initial value
  const [startDateText, setStartDateText] = useState('');
  const authContext = useContext(AuthContext);
  const navigat = useNavigation();
  const handleGoBack = () => {
    navigat.goBack();
  };
  useEffect(() => {
    CompanyList();
    getBranchList();
    getDepartmentList();
    getCategoryList();
    getGradeList();
    getShiftList();
    getSectiontList();
    getDesignationList();
    getPolicyList();
    if (EmployeeId == "Add") {

    }
    else {
      getEmployeeDetail();
    }
  }, []);
  const showStartDatePickerHandler = () => {
    setShowStartDatePicker(true);
  };
  const startDateChangeHandler = (event: any, selectedDate: Date | undefined) => {
    setShowStartDatePicker(false); // On iOS, keep the picker open until user confirms the date
    setSelectedStartDate(selectedDate || selectedStartDate);
    if (selectedDate) {
      setStartDateText(selectedDate.toISOString().split('T')[0]); // Set the selected date in the input text
    }
  };
  async function getEmployeeDetail() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Id: EmployeeId,
      CMD_TYPE: "SELECT_EMPLOYEE"
    };
    try {
      console.log('BindedData : ', data);
      const response = await postAPI('SELECT_All_MasterData', data);
      console.log('Response : ', response);
      if (response.Status == "200") {
        setCartNo(response.Data[0].CardNo);
        setPayCode(response.Data[0].PayCode);
        setEmployee(response.Data[0].Name);
        setDefaultCompany({ key: response.Data[0].COMPANY_ID, value: response.Data[0].Company_Name })
        setDefaultBranch({ key: response.Data[0].BRANCH_ID, value: response.Data[0].Branch_Name })
        setDefaultDepartment({ key: response.Data[0].DEPARTMENT_ID, value: response.Data[0].Department_Name })
        setDefaultCategory({ key: response.Data[0].CATEGORY_ID, value: response.Data[0].Category_Name })
        setDefaultGrade({ key: response.Data[0].GRADE_ID, value: response.Data[0].Grade_Name })
        setDefaultShift({ key: response.Data[0].ID, value: response.Data[0].ShiftName })
        setDefaultDesignation({ key: response.Data[0].DESIGNATION_ID, value: response.Data[0].DESIGNATION_NAME })
        setDefaultSection({ key: response.Data[0].SECTION_ID, value: response.Data[0].SECTION_NAME })
        setDefaultPolicy({ key: response.Data[0].POLICY_ID, value: response.Data[0].POLICY_NAME });
        setSelectedStartDate(response.Data[0].DOJ);
        setStartDateText(response.Data[0].DOJ);
      }
      else if (response.Status == "300") {
        Alert.alert("Important!", response.Msg)
      }
      else {
        Alert.alert("Important!", 'Contact To Adminstration')
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }
  const handleInsertUpdate = async () => {
    if (cardNo == null || cardNo == '') {
      Alert.alert('Alert!', 'Card No Required');
      return;
    }
    if (payCode == null || payCode == '') {
      Alert.alert('Alert!', 'Pay Code Required');
      return;
    }
    if (employee == null || employee == '') {
      Alert.alert('Alert!', 'Employee Name Required ');
      return;
    }
    if (selectedCompany == null || selectedCompany == '') {
      Alert.alert('Alert!', 'Please Select Company');
      return;
    }
    if (selectedBranch == null || selectedBranch == '') {
      Alert.alert('Alert!', 'Please Select Branch');
      return;
    }
    if (selectedDepartment == null || selectedDepartment == '') {
      Alert.alert('Alert!', 'Please Select Department');
      return;
    }
    if (selectedCategory == null || selectedCategory == '') {
      Alert.alert('Alert!', 'Please Select Category');
      return;
    }
    if (selectedGrade == null || selectedGrade == '') {
      Alert.alert('Alert!', 'Please Select Grade');
      return;
    }
    if (selectedShift == null || selectedShift == '') {
      Alert.alert('Alert!', 'Please Select Shift');
      return;
    }
    if (selectedSection == null || selectedSection == '') {
      Alert.alert('Alert!', 'Please Select Section');
      return;
    }
    if (selectedDesignation == null || selectedDesignation == '') {
      Alert.alert('Alert!', 'Please Select Designation');
      return;
    }
    if (selectedPolicy == null || selectedPolicy == '') {
      Alert.alert('Alert!', 'Please Select Policy');
      return;
    }
    if (selectedStartDate == null || startDateText == null) {
      Alert.alert('Alert!', 'Please Select Date Of Joining');
      return;
    }
    let data = {};
    if (EmployeeId == "Add") {
      data = {
        Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
        EMPID: 0,
        NAME: employee,
        PAYCODE: payCode,
        CARDNO: cardNo,
        COMPANY_ID: selectedCompany.toString(),
        BRANCH_ID: selectedBranch.toString(),
        DEPARTMENT_ID: selectedDepartment.toString(),
        CATEGORY_ID: selectedCategory.toString(),
        GRADE_ID: selectedGrade.toString(),
        DATE_OF_JOIN: startDateText,
        SHIFT: selectedShift,
        SECTION_ID: selectedSection,
        DESIGNATION_ID: selectedDesignation,
        POLICY_ID: selectedPolicy,
        USER_ID: authContext.userInfo.Data[0].LOGIN_ID
      };
    }
    else {
      data = {
        Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
        EMPID: EmployeeId.toString(),
        NAME: employee,
        PAYCODE: payCode,
        CARDNO: cardNo,
        COMPANY_ID: selectedCompany.toString(),
        BRANCH_ID: selectedBranch.toString(),
        DEPARTMENT_ID: selectedDepartment.toString(),
        CATEGORY_ID: selectedCategory.toString(),
        GRADE_ID: selectedGrade.toString(),
        DATE_OF_JOIN: startDateText,
        SHIFT: selectedShift,
        SECTION_ID: selectedSection,
        DESIGNATION_ID: selectedDesignation,
        POLICY_ID: selectedPolicy,
        USER_ID: authContext.userInfo.Data[0].LOGIN_ID
      };
    }
    try {
      console.log('Binded Data : ', data);
      const response = await postAPI('InsertUpdateMstEmployee', data);
      console.log('Response : ', response);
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
  async function CompanyList() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      UserID: authContext.userInfo.Data[0].LOGIN_ID
    };
    try {
      const response = await postAPI('GetMasterCompanyList', data);
      if (response.Status == 200) {
        let newArray = response.Data.map((item: { COMP_ID: any; Company_Name: any; }) => {
          return { key: item.COMP_ID, value: item.Company_Name }
        })
        setCompany(newArray)
      }
      else if (response.Status == 300) {
        Alert.alert('Important!', response.Message);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  async function getBranchList() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      UserID: authContext.userInfo.Data[0].LOGIN_ID
    };
    try {
      //console.log('Data : ',data);
      const response = await postAPI('GetMasterBranchList', data);
      //console.log('Data : ',response);
      if (response.Status == 200) {
        let newArray = response.Data.map((item: { BRANCH_ID: any; Branch_Name: any; }) => {
          return { key: item.BRANCH_ID, value: item.Branch_Name }
        })
        setBranch(newArray);
      }
      else if (response.Status == 300) {
        Alert.alert('Important!', response.Message);
      }
      //console.log('Array : ',newArray)
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  async function getDepartmentList() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Id: 0,
      CMD_TYPE: "SELECT_DEPARTMENT_NAME"
    };
    try {
      //console.log('Data : ',data);
      const response = await postAPI('SELECT_All_MasterData', data);
      //console.log('Data : ',response);
      if (response.Status == 200) {
        let newArray = response.Data.map((item: { DEPARTMENT_ID: any; DEPARTMENT_NAME: any; }) => {
          return { key: item.DEPARTMENT_ID, value: item.DEPARTMENT_NAME }
        })
        setDepaertment(newArray);
      }
      else if (response.Status == 300) {
        Alert.alert('Important!', response.Message);
      }
      //console.log('Array : ',newArray)
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  async function getCategoryList() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Id: 0,
      CMD_TYPE: "SELECT_CATEGORY_NAME"
    };
    try {
      const response = await postAPI('SELECT_All_MasterData', data);
      //console.log('Data : ',response);
      if (response.Status == 200) {
        let newArray = response.Data.map((item: { CATEGORY_ID: any; CATEGORY_NAME: any; }) => {
          return { key: item.CATEGORY_ID, value: item.CATEGORY_NAME }
        })
        setCotegory(newArray);
      }
      else if (response.Status == 300) {
        Alert.alert('Important!', response.Message);
      }
      //console.log('Array : ',newArray)
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  async function getGradeList() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Id: 0,
      CMD_TYPE: "SELECT_GRADE_NAME"
    };
    try {
      const response = await postAPI('SELECT_All_MasterData', data);
      //console.log('Data : ',response);
      if (response.Status == 200) {
        let newArray = response.Data.map((item: { GRADE_ID: any; GRADE_NAME: any; }) => {
          return { key: item.GRADE_ID, value: item.GRADE_NAME }
        })
        setGrade(newArray);
      }
      else if (response.Status == 300) {
        Alert.alert('Important!', response.Message);
      }
      //console.log('Array : ',newArray)
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  async function getShiftList() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Id: 0,
      CMD_TYPE: "SELECT_SHIFT_NAME"
    };
    try {
      const response = await postAPI('SELECT_All_MasterData', data);
      //console.log('Data : ',response);
      if (response.Status == 200) {
        let newArray = response.Data.map((item: { ID: any; ShiftName: any; }) => {
          return { key: item.ID, value: item.ShiftName }
        })
        setShift(newArray);
      }
      else if (response.Status == 300) {
        Alert.alert('Important!', response.Message);
      }
      //console.log('Array : ',newArray)
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  async function getSectiontList() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Id: 0,
      CMD_TYPE: "SELECT_SECTION_NAME"
    };
    try {
      const response = await postAPI('SELECT_All_MasterData', data);
      //console.log('Data : ',response);
      if (response.Status == 200) {
        let newArray = response.Data.map((item: { SECTION_ID: any; SECTION_NAME: any; }) => {
          return { key: item.SECTION_ID, value: item.SECTION_NAME }
        })
        setSection(newArray);
      }
      else if (response.Status == 300) {
        Alert.alert('Important!', response.Message);
      }
      //console.log('Array : ',newArray)
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  async function getDesignationList() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Id: 0,
      CMD_TYPE: "SELECT_DESIGNATION_NAME"
    };
    try {
      const response = await postAPI('SELECT_All_MasterData', data);
      //console.log('Data : ',response);
      if (response.Status == 200) {
        let newArray = response.Data.map((item: { DESIGNATION_ID: any; DESIGNATION_NAME: any; }) => {
          return { key: item.DESIGNATION_ID, value: item.DESIGNATION_NAME }
        })
        setDesignation(newArray);
      }
      else if (response.Status == 300) {
        Alert.alert('Important!', response.Message);
      }
      //console.log('Array : ',newArray)
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  async function getPolicyList() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Id: 0,
      CMD_TYPE: "SELECT_POLICY_NAME"
    };
    try {
      const response = await postAPI('SELECT_All_MasterData', data);
      //console.log('Data : ',response);
      if (response.Status == 200) {
        let newArray = response.Data.map((item: { POLICY_ID: any; POLICY_NAME: any; }) => {
          return { key: item.POLICY_ID, value: item.POLICY_NAME }
        })
        setPolicy(newArray);
      }
      else if (response.Status == 300) {
        Alert.alert('Important!', response.Message);
      }
      //console.log('Array : ',newArray)
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  return (
    <><CustomHeader title='Add/Edit Employee' />
      <ScrollView>
        <View style={styles.container}>
          <Text style={styles.textLabel}>Card No <Text style={{ color: "red" }}>*</Text></Text>
          <TextInput
            placeholder='Enter Employee Card No'
            value={cardNo}
            editable
            keyboardType='numeric'
            onChangeText={text => setCartNo(text)}
            style={[styles.input, { color: isDarkMode ? 'gray' : 'gray' }]}
            placeholderTextColor={isDarkMode ? 'gray' : 'gray'}
          />
          <Text style={styles.textLabel}>Pay Code <Text style={{ color: "red" }}>*</Text></Text>
          <TextInput
            placeholder='Enter Pay Code'
            value={payCode}
            editable
            onChangeText={text => setPayCode(text)}
            style={[styles.input, { color: isDarkMode ? 'gray' : 'gray' }]}
            placeholderTextColor={isDarkMode ? 'gray' : 'gray'}
          />
          <Text style={styles.textLabel}>Employee Name <Text style={{ color: "red" }}>*</Text></Text>
          <TextInput
            placeholder='Enter Employee Name'
            value={employee}
            editable
            onChangeText={text => setEmployee(text)}
            style={[styles.input, { color: isDarkMode ? 'gray' : 'gray' }]}
            placeholderTextColor={isDarkMode ? 'gray' : 'gray'}
          />
          <Text style={styles.textLabel}>Company <Text style={{ color: "red" }}>*</Text></Text>
          <SelectList
            setSelected={(val: any) => setSelectedCompany(val)}
            data={company}
            save="key"
            search={false}
            defaultOption={defaultCompany}
            boxStyles={styles.input}
            onSelect={() => getBranchList()}
            inputStyles={{ color: 'gray' }}
            dropdownTextStyles={{ color: 'gray' }}
          />
          <Text style={styles.textLabel}>Branch <Text style={{ color: "red" }}>*</Text></Text>
          <SelectList
            setSelected={(val: any) => setSelectedBranch(val)}
            data={branch}
            save="key"
            search={false}
            defaultOption={defaultBranch}
            boxStyles={styles.input}
            inputStyles={{ color: 'gray' }}
            dropdownTextStyles={{ color: 'gray' }}
          />
          <Text style={styles.textLabel}>Department <Text style={{ color: "red" }}>*</Text></Text>
          <SelectList
            setSelected={(val: any) => setSelectedDepartment(val)}
            data={department}
            save="key"
            search={false}
            defaultOption={defaultDepartment}
            boxStyles={styles.input}
            inputStyles={{ color: 'gray' }}
            dropdownTextStyles={{ color: 'gray' }}
          />
          <Text style={styles.textLabel}>Category <Text style={{ color: "red" }}>*</Text></Text>
          <SelectList
            setSelected={(val: any) => setSelectedCategory(val)}
            data={category}
            save="key"
            search={false}
            defaultOption={defaultCategory}
            boxStyles={styles.input}
            inputStyles={{ color: 'gray' }}
            dropdownTextStyles={{ color: 'gray' }}
          />
          <Text style={styles.textLabel}>Grade <Text style={{ color: "red" }}>*</Text></Text>
          <SelectList
            setSelected={(val: any) => setSelectedGrade(val)}
            data={grade}
            save="key"
            search={false}
            defaultOption={defaultGrade}
            boxStyles={styles.input}
            inputStyles={{ color: 'gray' }}
            dropdownTextStyles={{ color: 'gray' }}
          />
          <Text style={styles.textLabel}>Shift <Text style={{ color: "red" }}>*</Text></Text>
          <SelectList
            setSelected={(val: any) => setSelectedShift(val)}
            data={shift}
            save="key"
            search={false}
            defaultOption={defaultShift}
            boxStyles={styles.input}
            inputStyles={{ color: 'gray' }}
            dropdownTextStyles={{ color: 'gray' }}
          />
          <Text style={styles.textLabel}>Section <Text style={{ color: "red" }}>*</Text></Text>
          <SelectList
            setSelected={(val: any) => setSelectedSection(val)}
            data={section}
            save="key"
            search={false}
            defaultOption={defaultSSection}
            boxStyles={styles.input}
            inputStyles={{ color: 'gray' }}
            dropdownTextStyles={{ color: 'gray' }}
          />
          <Text style={styles.textLabel}>Designation <Text style={{ color: "red" }}>*</Text></Text>
          <SelectList
            setSelected={(val: any) => setSelectedDesignation(val)}
            data={designation}
            save="key"
            search={false}
            defaultOption={defaultDesignation}
            boxStyles={styles.input}
            inputStyles={{ color: 'gray' }}
            dropdownTextStyles={{ color: 'gray' }}
          />
          <Text style={styles.textLabel}>Policy <Text style={{ color: "red" }}>*</Text></Text>
          <SelectList
            setSelected={(val: any) => setSelectedPolicy(val)}
            data={policy}
            save="key"
            search={false}
            defaultOption={defaultPolicy}
            boxStyles={styles.input}
            inputStyles={{ color: 'gray' }}
            dropdownTextStyles={{ color: 'gray' }}
          />
          <Text style={styles.textLabel}>Date Of Joining <Text style={{ color: "red" }}>*</Text></Text>
          <TouchableOpacity onPress={() => { showStartDatePickerHandler() }} style={styles.input}>
            <Text style={{ color: isDarkMode ? 'gray' : 'gray' }}>{startDateText || 'Select Date'}</Text>
          </TouchableOpacity>
          {showStartDatePicker && (
            <DateTimePicker
              testID="startDatePicker"
              value={selectedStartDate ? new Date(selectedStartDate) : new Date()} // Default to the current date if none selected
              mode="date"
              is24Hour={true}
              display="default"
              onChange={startDateChangeHandler}
            />
          )}
          <TouchableOpacity onPress={() => handleInsertUpdate()} style={[styles.button, { backgroundColor: "#1E40AF" }]}>
            <Text style={styles.textStyle}>Save</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </>
  )
}

export default EmployeeMasterAddEdit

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