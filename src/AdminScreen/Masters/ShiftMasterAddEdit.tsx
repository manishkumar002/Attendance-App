import React, { useState, useEffect, useContext } from 'react';
import { View, Text, TouchableOpacity, FlatList, Modal, TextInput, StyleSheet, ScrollView, Alert, Pressable, Keyboard, useColorScheme } from 'react-native';
import { MastersSatckParamList } from '../AdminNavigation';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { post } from '../../API/CallApi';
import AuthContext, { AuthContextType } from '../../Context/AuthContext';
import CustomHeader from '../../Components/ScreenHeader';
import Spinner from 'react-native-loading-spinner-overlay';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { SelectList } from 'react-native-dropdown-select-list';
import DateTimePicker from '@react-native-community/datetimepicker';
import CheckBox from 'react-native-check-box'
import { postAPI } from '../../Context/CallApi';
type ShiftProps = RouteProp<MastersSatckParamList, 'ShiftMasterAddEdit'>
type Shift = NativeStackScreenProps<MastersSatckParamList, 'ShiftMasterAddEdit'>;
interface IShift {
  route: ShiftProps;
  navigation: Shift;
}
const ShiftMasterAddEdit: React.FC<IShift> = ({ route, navigation }) => {
  const isDarkMode = useColorScheme() === 'dark';
  const ShiftId = route.params.Id;
  const [ShiftCode, setShiftCode] = useState<any | null>();
  const [ShiftName, setShiftName] = useState<any | null>();
  const authContext = useContext(AuthContext);
  const [showShiftStartTimePicker, setShiftStartTimePicker] = useState(false);
  const [shiftStartSelectedTime, setShiftStartSelectedTime] = useState<Date>();
  const [shiftStarttimeText, setShiftStartTimeText] = useState('');
  const [showShiftEndTimePicker, setShiftEndTimePicker] = useState(false);
  const [shiftEndSelectedTime, setShiftEndSelectedTime] = useState<Date>();
  const [shiftEndtimeText, setShiftEndTimeText] = useState('');
  const [showLunch1StartTimePicker, setLunch1StartTimePicker] = useState(false);
  const [lunch1StartSelectedTime, setLunch1StartSelectedTime] = useState<Date>();
  const [lunch1StarttimeText, setLunch1StartTimeText] = useState('');
  const [showLunch1EndTimePicker, setLunch1EndTimePicker] = useState(false);
  const [lunch1EndSelectedTime, setLunh1EndSelectedTime] = useState<Date>();
  const [lunch1EndtimeText, setLunch1EndTimeText] = useState('');
  const [isBreak1, setIsBreak1] = useState(false);
  const [isBreak2, setIsBreak2] = useState(false);
  const [showLunch2StartTimePicker, setLunch2StartTimePicker] = useState(false);
  const [lunch2StartSelectedTime, setLunch2StartSelectedTime] = useState<Date>();
  const [lunch2StarttimeText, setLunch2StartTimeText] = useState('');
  const [showLunch2EndTimePicker, setLunch2EndTimePicker] = useState(false);
  const [lunch2EndSelectedTime, setLunh2EndSelectedTime] = useState<Date>();
  const [lunch2EndtimeText, setLunch2EndTimeText] = useState('');
  const [isFlexible, setIsFlexible] = useState(false);
  const [isPunchBeginBefore, setIsPunchBeginBefore] = useState(false);
  const [punchBeginBefore, setPunchBeginBefore] = useState('');
  const [isPunchBeginEnd, setIsPunchBeginEnd] = useState(false);
  const [punchBeginEnd, setPunchBeginEnd] = useState('')
  const [isPartialDayOn, setIsPartialDayOn] = useState(false);
  const [showPartialDayOnStartTimePicker, setPartialDayOnStartTimePicker] = useState(false);
  const [PartialDayOnStartSelectedTime, setPartialDayOnStartSelectedTime] = useState<Date>();
  const [PartialDayOnStarttimeText, setPartialDayOnStartTimeText] = useState('');
  const [showPartialDayOnEndTimePicker, setPartialDayOnEndTimePicker] = useState(false);
  const [PartialDayOnEndSelectedTime, setPartialDayOnEndSelectedTime] = useState<Date>();
  const [PartialDayOnEndtimeText, setPartialDayOnEndTimeText] = useState('');
  const [PartialDayOnSelected, setPartialDayOnSelected] = useState('');
  const [defaultPartialDayOn, setDefaultPartialDayOn] = useState<{ key: any, value: any }>();
  const navigat = useNavigation();
  const handleGoBack = () => {
    navigat.goBack();
  };
  useEffect(() => {
    //setoTOption({key:"1",value:"1 Minute"})
    if (ShiftId == "Add") {

    }
    else {
      getShiftDetail();
    }
  }, []);
  const showShiftStartTimePickerHandler = () => {
    setShiftStartTimePicker(true);
  };
  const shiftStarttimeChangeHandler = (event: any, selectedTime: Date | undefined) => {
    setShiftStartTimePicker(false);
    if (selectedTime) {
      setShiftStartSelectedTime(selectedTime);
      const formattedTime = selectedTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
      setShiftStartTimeText(formattedTime);
    }
  };
  const showShiftEndTimePickerHandler = () => {
    setShiftEndTimePicker(true);
  };
  const shiftEndtimeChangeHandler = (event: any, selectedTime: Date | undefined) => {
    setShiftEndTimePicker(false);
    if (selectedTime) {
      setShiftEndSelectedTime(selectedTime);
      const formattedTime = selectedTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
      setShiftEndTimeText(formattedTime);
    }
  };
  const showLunch1StartTimePickerHandler = () => {
    setLunch1StartTimePicker(true);
  };
  const lunch1StarttimeChangeHandler = (event: any, selectedTime: Date | undefined) => {
    setLunch1StartTimePicker(false);
    if (selectedTime) {
      setLunch1StartSelectedTime(selectedTime);
      const formattedTime = selectedTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
      setLunch1StartTimeText(formattedTime);
    }
  };
  const showLunch1EndTimePickerHandler = () => {
    setLunch1EndTimePicker(true);
  };
  const lunch1EndtimeChangeHandler = (event: any, selectedTime: Date | undefined) => {
    setLunch1EndTimePicker(false);
    if (selectedTime) {
      setLunh1EndSelectedTime(selectedTime);
      const formattedTime = selectedTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
      setLunch1EndTimeText(formattedTime);
    }
  };
  const showLunch2StartTimePickerHandler = () => {
    setLunch2StartTimePicker(true);
  };
  const lunch2StarttimeChangeHandler = (event: any, selectedTime: Date | undefined) => {
    setLunch2StartTimePicker(false);
    if (selectedTime) {
      setLunch2StartSelectedTime(selectedTime);
      const formattedTime = selectedTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
      setLunch2StartTimeText(formattedTime);
    }
  };
  const showLunch2EndTimePickerHandler = () => {
    setLunch2EndTimePicker(true);
  };
  const lunch2EndtimeChangeHandler = (event: any, selectedTime: Date | undefined) => {
    setLunch2EndTimePicker(false);
    if (selectedTime) {
      setLunh2EndSelectedTime(selectedTime);
      const formattedTime = selectedTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
      setLunch2EndTimeText(formattedTime);
    }
  };
  const showPartialDayOnStartTimePickerHandler = () => {
    setPartialDayOnStartTimePicker(true);
  };
  const PartialDayOnStarttimeChangeHandler = (event: any, selectedTime: Date | undefined) => {
    setPartialDayOnStartTimePicker(false);
    if (selectedTime) {
      setPartialDayOnStartSelectedTime(selectedTime);
      const formattedTime = selectedTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
      setPartialDayOnStartTimeText(formattedTime);
    }
  };
  const showPartialDayOnEndTimePickerHandler = () => {
    setPartialDayOnEndTimePicker(true);
  };
  const PartialDayOnEndtimeChangeHandler = (event: any, selectedTime: Date | undefined) => {
    setPartialDayOnEndTimePicker(false);
    if (selectedTime) {
      setPartialDayOnEndSelectedTime(selectedTime);
      const formattedTime = selectedTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
      setPartialDayOnEndTimeText(formattedTime);
    }
  };
  async function getShiftDetail() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Id: ShiftId,
      CMD_TYPE: "SELECT_SHIFT"
    };
    try {
      //console.log('Data : ',data);
      const response = await postAPI('SELECT_All_MasterData', data);
      console.log('Response : ', response);
      if (response.Status == 200) {
        setShiftCode(response.Data[0].SHIFTCODE);
        setShiftName(response.Data[0].SHIFTNAME);
        setShiftStartTimeText(response.Data[0].SHIFTSTARTTIME);
        setShiftStartSelectedTime(response.Data[0].SHIFTSTARTTIME);
        setShiftEndTimeText(response.Data[0].SHIFTENDTIME);
        setShiftEndSelectedTime(response.Data[0].SHIFTENDTIME)
        setIsBreak1(response.Data[0].BREAK_1)
        setLunch1StartSelectedTime(response.Data[0].LUNCHSTARTTIME);
        setLunch1StartTimeText(response.Data[0].LUNCHSTARTTIME);
        setLunh1EndSelectedTime(response.Data[0].LUNCHENDTIME);
        setLunch1EndTimeText(response.Data[0].LUNCHENDTIME);
        setIsBreak2(response.Data[0].BREAK_2)
        setLunch2StartSelectedTime(response.Data[0].LUNCHSTARTTIME2);
        setLunch2StartTimeText(response.Data[0].LUNCHSTARTTIME2);
        setLunh2EndSelectedTime(response.Data[0].LUNCHENDTIME2);
        setLunch2EndTimeText(response.Data[0].LUNCHENDTIME2);
        setIsFlexible(response.Data[0].IS_FLEXIBLE);
        setIsPunchBeginBefore(response.Data[0].PUNCH_BEGIN_BEFORE_CHECK);
        setPunchBeginBefore(response.Data[0].PUNCH_BEGON_BEFORE);
        setIsPunchBeginEnd(response.Data[0].PUNCH_END_BEFORE_CHECK);
        setPunchBeginEnd(response.Data[0].PUNCH_END_BEFORE);
        setIsPartialDayOn(response.Data[0].PARTIAL_DAY_CHECK);
        setDefaultPartialDayOn({ key: response.Data[0].PARTIAL_DAY_DROP, value: response.Data[0].PARTIAL_DAY_DROP })
        setPartialDayOnStartSelectedTime(response.Data[0].PARTIAL_DAY_BEGINS);
        setPartialDayOnStartTimeText(response.Data[0].PARTIAL_DAY_BEGINS);
        setPartialDayOnEndSelectedTime(response.Data[0].PARTIAL_DAY_END);
        setPartialDayOnEndTimeText(response.Data[0].PARTIAL_DAY_END);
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

  //This method is used to bind company
  const handleInsertUpdate = async () => {
    //console.log(`Shift Code : ${ShiftName} \n Company ${selectedCompany} \n Branch : ${selectedBranch} \n `)
    if (ShiftCode == null || ShiftCode == '') {
      Alert.alert('Alert!', 'Shift Code Required');
      return;
    }
    if (ShiftName == null || ShiftName == '') {
      Alert.alert('Alert!', 'Shift Name Required');
      return;
    }
    if (shiftStarttimeText == null || shiftStarttimeText == '') {
      Alert.alert('Alert!', 'Please Select Shift Start Time');
      return;
    }
    if (shiftEndtimeText == null || shiftEndtimeText == '') {
      Alert.alert('Alert!', 'Please Select Shift End Time');
      return;
    }
    if (lunch1StarttimeText == null || lunch1StarttimeText == '') {
      Alert.alert('Alert!', 'Please Select Lunch Start Time');
      return;
    }
    if (lunch1EndtimeText == null || lunch1EndtimeText == '') {
      Alert.alert('Alert!', 'Please Select Lunch End Time');
      return;
    }
    let data = {};
    data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      SHIFT_ID: ShiftId == "Add" ? 0 : ShiftId,
      SHIFT_CODE: ShiftCode,
      SHIFT_NAME: ShiftName,
      SHIFT_START_TIME: shiftStarttimeText,
      SHIFT_END_TIME: shiftEndtimeText,
      LUNCH_START_TIME: lunch1StarttimeText,
      LUNCH_END_TIME: lunch1EndtimeText,
      IS_FLEXIBLE: isFlexible,
      BREAK_1: isBreak1,
      BREAK_2: isBreak2,
      LunchEndTime2: lunch2EndtimeText,
      PUNCH_BEGIN_BEFORE_CHECK: isPunchBeginBefore,
      PUNCH_BEGON_BEFORE: punchBeginBefore,
      PUNCH_END_BEFORE_CHECK: isPunchBeginEnd,
      PUNCH_END_BEFORE: punchBeginEnd,
      PARTIAL_DAY_CHECK: isPartialDayOn,
      PARTIAL_DAY_DROP: PartialDayOnSelected,
      PARTIAL_DAY_BEGINS: PartialDayOnStarttimeText,
      PARTIAL_DAY_END: PartialDayOnEndtimeText,
      LunchStartTime2: lunch2StarttimeText,
      SYSTEMIP: 0,
      USERID: authContext.userInfo.Data[0].LOGIN_ID
    };
    try {
      //console.log('Binded Data : ', data);
      const response = await postAPI('InsertUpdateMstShift', data);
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
  return (
    <><CustomHeader title='Add/Edit Shift' />
      <ScrollView>
        <View style={styles.container}>
          <Text style={styles.textLabel}>Shift Code</Text>
          <TextInput
            placeholder='Enter Shift Code'
            value={ShiftCode}
            editable
            onChangeText={text => setShiftCode(text)}
            style={[styles.input, { color: isDarkMode ? 'gray' : 'gray' }]}
            placeholderTextColor={isDarkMode ? 'gray' : 'gray'}
            maxLength={3}
          />
          <Text style={styles.textLabel}>Shift Name</Text>
          <TextInput
            placeholder='Enter Shift Name'
            value={ShiftName}
            editable
            onChangeText={text => setShiftName(text)}
            style={[styles.input, { color: isDarkMode ? 'gray' : 'gray' }]}
            placeholderTextColor={isDarkMode ? 'gray' : 'gray'}
          />
          <Text style={styles.textLabel}>Shift Start Time</Text>
          <TouchableOpacity onPress={showShiftStartTimePickerHandler} style={styles.input}>
            <Text style={{ color: 'gray' }}>{shiftStarttimeText || 'Select Shift Start Time'}</Text>
          </TouchableOpacity>
          {showShiftStartTimePicker && (
            <DateTimePicker
              testID="timePicker"
              value={shiftStartSelectedTime ? new Date(`2000-01-01T${shiftStartSelectedTime}:00`) : new Date()}
              mode="time"
              is24Hour={true} // Ensure 24-hour format in the picker
              display="default"
              onChange={shiftStarttimeChangeHandler}
            />
          )}
          <Text style={styles.textLabel}>Shift End Time</Text>
          <TouchableOpacity onPress={showShiftEndTimePickerHandler} style={styles.input}>
            <Text style={{ color: 'gray' }}>{shiftEndtimeText || 'Select Shift End Time'}</Text>
          </TouchableOpacity>
          {showShiftEndTimePicker && (
            <DateTimePicker
              testID="timePicker"
              value={shiftEndSelectedTime ? new Date(`2000-01-01T${shiftEndSelectedTime}:00`) : new Date()}
              mode="time"
              is24Hour={true} // Ensure 24-hour format in the picker
              display="default"
              onChange={shiftEndtimeChangeHandler}
            />
          )}

          <CheckBox
            style={{ flex: 1, padding: 10 }}
            onClick={() => {
              setIsBreak1(!isBreak1)
            }}
            isChecked={isBreak1}
            rightText={"BREAK 1"}
            rightTextStyle={{ fontWeight: 'bold', color: 'black' }}
          />
          {isBreak1 &&
            <View>
              <Text style={styles.textLabel}>Lunch Start Time</Text>
              <TouchableOpacity onPress={showLunch1StartTimePickerHandler} style={styles.input}>
                <Text style={{ color: 'gray' }}>{lunch1StarttimeText || 'Select Lunch Start Time'}</Text>
              </TouchableOpacity>
              {showLunch1StartTimePicker && (
                <DateTimePicker
                  testID="timePicker"
                  // value={lunch1StartSelectedTime || new Date()}
                  value={lunch1StartSelectedTime ? new Date(`2000-01-01T${lunch1StartSelectedTime}:00`) : new Date()}
                  mode="time"
                  is24Hour={true} // Ensure 24-hour format in the picker
                  display="default"
                  onChange={lunch1StarttimeChangeHandler}
                />
              )}
              <Text style={styles.textLabel}>Lunch End Time</Text>
              <TouchableOpacity onPress={showLunch1EndTimePickerHandler} style={styles.input}>
                <Text style={{ color: 'gray' }}>{lunch1EndtimeText || 'Select Lunch End Time'}</Text>
              </TouchableOpacity>
              {showLunch1EndTimePicker && (
                <DateTimePicker
                  testID="timePicker"
                  // value={lunch1EndSelectedTime || new Date()}
                  value={lunch1EndSelectedTime ? new Date(`2000-01-01T${lunch1EndSelectedTime}:00`) : new Date()}
                  mode="time"
                  is24Hour={true} // Ensure 24-hour format in the picker
                  display="default"
                  onChange={lunch1EndtimeChangeHandler}
                />
              )}
            </View>
          }
          <CheckBox
            style={{ flex: 1, padding: 10 }}
            onClick={() => {
              setIsBreak2(!isBreak2)
            }}
            isChecked={isBreak2}
            rightText={"BREAK 2"}
            rightTextStyle={{ fontWeight: 'bold', color: 'black' }}
          />
          {isBreak2 &&
            <View>
              <Text style={styles.textLabel}>Lunch Start Time</Text>
              <TouchableOpacity onPress={showLunch2StartTimePickerHandler} style={styles.input}>
                <Text style={{ color: 'gray' }}>{lunch2StarttimeText || 'Select Lunch Start Time'}</Text>
              </TouchableOpacity>
              {showLunch2StartTimePicker && (
                <DateTimePicker
                  testID="timePicker"
                  // value={lunch2StartSelectedTime || new Date()}
                  value={lunch2StartSelectedTime ? new Date(`2000-01-01T${lunch2StartSelectedTime}:00`) : new Date()}
                  mode="time"
                  is24Hour={true} // Ensure 24-hour format in the picker
                  display="default"
                  onChange={lunch2StarttimeChangeHandler}
                />
              )}
              <Text style={styles.textLabel}>Lunch End Time</Text>
              <TouchableOpacity onPress={showLunch2EndTimePickerHandler} style={styles.input}>
                <Text style={{ color: 'gray' }}>{lunch2EndtimeText || 'Select Lunch End Time'}</Text>
              </TouchableOpacity>
              {showLunch2EndTimePicker && (
                <DateTimePicker
                  testID="timePicker"
                  //value={lunch2EndSelectedTime || new Date()}
                  value={lunch2EndSelectedTime ? new Date(`2000-01-01T${lunch2EndSelectedTime}:00`) : new Date()}
                  mode="time"
                  is24Hour={true} // Ensure 24-hour format in the picker
                  display="default"
                  onChange={lunch2EndtimeChangeHandler}
                />
              )}
            </View>
          }
          <CheckBox
            style={{ flex: 1, padding: 10 }}
            onClick={() => {
              setIsFlexible(!isFlexible)
            }}
            isChecked={isFlexible}
            rightText={"Is Flexible Shift"}
            rightTextStyle={{ fontWeight: 'bold', color: 'black' }}
          />
          <View style={{ flexDirection: 'row', padding: 10 }}>
            <CheckBox
              style={{ flex: 1 }}
              onClick={() => {
                setIsPunchBeginBefore(!isPunchBeginBefore)
              }}
              isChecked={isPunchBeginBefore}
              rightText={"Punch Begin Before"}
              rightTextStyle={{ fontWeight: 'bold', color: 'black' }}
            />
            <TextInput
              placeholder='MINS'
              value={punchBeginBefore}
              editable
              onChangeText={text => setPunchBeginBefore(text)}
              style={[styles.input, { color: isDarkMode ? 'gray' : 'gray' }]}
              placeholderTextColor={isDarkMode ? 'gray' : 'gray'}
            />
            <View style={{ flexDirection: 'column', marginStart: 5, marginTop: 10 }}>
              <Text style={{ fontSize: 10 }}>Mins. Default Value Comes </Text>
              <Text style={{ fontSize: 10 }}> From Master Settings</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', padding: 10 }}>
            <CheckBox
              style={{ flex: 1 }}
              onClick={() => {
                setIsPunchBeginEnd(!isPunchBeginEnd)
              }}
              isChecked={isPunchBeginEnd}
              rightText={"Punch End Before"}
              rightTextStyle={{ fontWeight: 'bold', color: 'black' }}
            />
            <TextInput
              placeholder='MINS'
              value={punchBeginEnd}
              editable
              onChangeText={text => setPunchBeginEnd(text)}
              style={[styles.input, { color: isDarkMode ? 'gray' : 'gray' }]}
              placeholderTextColor={isDarkMode ? 'gray' : 'gray'}
            />
            <View style={{ flexDirection: 'column', marginStart: 5, marginTop: 10 }}>
              <Text style={{ fontSize: 10 }}>Mins. Default Is Next Day Shift</Text>
              <Text style={{ fontSize: 10 }}> Begin - Punch Begin Duration</Text>
              <Text></Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', padding: 10 }}>
            <CheckBox
              style={{ flex: 1 }}
              onClick={() => {
                setIsPartialDayOn(!isPartialDayOn)
              }}
              isChecked={isPartialDayOn}
              rightText={"Partial Day On"}
              rightTextStyle={{ fontWeight: 'bold', color: 'black' }}
            />
            <SelectList
              onSelect={() => { }}
              search={false}
              defaultOption={defaultPartialDayOn}
              data={[{ key: "None", value: "None" }, { key: "Sunday", value: "Sunday" }, { key: "Monday", value: "Monday" }, { key: "Tuesday", value: "Tuesday" }, { key: "Wednesday", value: "Wdnesday" }, { key: "Thursday", value: "Thursday" }, { key: "Friday", value: "Friday" }, { key: "Saturday", value: "Saturday" }]}
              setSelected={(text: any) => { setPartialDayOnSelected(text) }}
            />
            {/* <View style={{flexDirection:'column',marginStart:5,marginTop:10}}>
          <Text style={{fontSize:10}}>Mins. Default Value Comes </Text>
          <Text style={{fontSize:10}}> From Master Settings</Text>
          </View> */}
          </View>
          {isPartialDayOn &&
            <View>
              <Text style={styles.textLabel}>Lunch Start Time</Text>
              <TouchableOpacity onPress={showPartialDayOnStartTimePickerHandler} style={styles.input}>
                <Text style={{ color: 'gray' }}>{PartialDayOnStarttimeText || 'Select Lunch Start Time'}</Text>
              </TouchableOpacity>
              {showPartialDayOnStartTimePicker && (
                <DateTimePicker
                  testID="timePicker"
                  //value={PartialDayOnStartSelectedTime || new Date()}
                  value={PartialDayOnStartSelectedTime ? new Date(`2000-01-01T${PartialDayOnStartSelectedTime}:00`) : new Date()}
                  mode="time"
                  is24Hour={true} // Ensure 24-hour format in the picker
                  display="default"
                  onChange={PartialDayOnStarttimeChangeHandler}
                />
              )}
              <Text style={styles.textLabel}>Lunch End Time</Text>
              <TouchableOpacity onPress={showPartialDayOnEndTimePickerHandler} style={styles.input}>
                <Text style={{ color: 'gray' }}>{PartialDayOnEndtimeText || 'Select Lunch End Time'}</Text>
              </TouchableOpacity>
              {showPartialDayOnEndTimePicker && (
                <DateTimePicker
                  testID="timePicker"
                  //value={PartialDayOnEndSelectedTime || new Date()}
                  value={PartialDayOnEndSelectedTime ? new Date(`2000-01-01T${PartialDayOnEndSelectedTime}:00`) : new Date()}
                  mode="time"
                  is24Hour={true} // Ensure 24-hour format in the picker
                  display="default"
                  onChange={PartialDayOnEndtimeChangeHandler}
                />
              )}
            </View>
          }
          <TouchableOpacity onPress={() => handleInsertUpdate()} style={[styles.button, { backgroundColor: "#1E40AF" }]}>
            <Text style={styles.textStyle}>Save</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </>
  )
}

export default ShiftMasterAddEdit

const styles = StyleSheet.create({
  container: {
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