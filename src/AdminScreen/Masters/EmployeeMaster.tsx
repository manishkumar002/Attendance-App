import React, { useState, useEffect, useContext } from 'react';
import { View, Image, Text, TouchableOpacity, FlatList, Modal, TextInput, StyleSheet, ScrollView, Alert, Pressable, Keyboard, useColorScheme } from 'react-native';
import { MastersSatckParamList } from '../AdminNavigation';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { post } from '../../API/CallApi';
import AuthContext, { AuthContextType } from '../../Context/AuthContext';
import CustomHeader from '../../Components/ScreenHeader';
import Spinner from 'react-native-loading-spinner-overlay';
import { useFocusEffect } from '@react-navigation/native';
import { postAPI } from '../../Context/CallApi';
import Icon from 'react-native-vector-icons/FontAwesome';
type Employee = NativeStackScreenProps<MastersSatckParamList, 'EmployeeMaster'>;
const EmployeeMaster: React.FC<Employee> = ({ navigation }) => {
  const isDarkMode = useColorScheme() === 'dark';
  const [EmployeeId, setEmployeeId] = useState('');
  const [isRejectModalVisible, setRejectModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  useFocusEffect(() => {
    // Call the API when userData changes
    getCompanyList()
  });
  const authContext = useContext(AuthContext);
  const { userInfo } = useContext<AuthContextType>(AuthContext);
  const [apiResponse, setApiResponse] = useState([]);
  // Fetch leave records from API using useEffect
  async function getCompanyList() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Id: 0,
      CMD_TYPE: "SELECT_EMPLOYEE_ALL"
    };
    try {
      //console.log('Response : ',data);
      const response = await postAPI('SELECT_All_MasterData', data);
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
  const handleEdit = (GradeId: string) => {
    navigation.navigate('EmployeeMasterAddEdit', { Id: GradeId })
  };
  const handleDelete = (EmployeeId: any) => {
    setEmployeeId(EmployeeId);
    setRejectModalVisible(true);
  };
  const confirmDelete = async () => {
    deleteCompanyList(EmployeeId)
    setRejectModalVisible(false);
    setEmployeeId('');
    getCompanyList();
  };
  async function deleteCompanyList(EmployeeId: string) {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Id: EmployeeId,
      CMD_TYPE: "DELETE_EMPLOYEE"
    };
    try {
      console.log('Data : ', data);
      const response = await postAPI('Delete_Master_Item', data);
      console.log('Response : ', response);
      if (response.Status == 200) {
        Alert.alert('Success !', response.Message);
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
  function generateRandomQueryParam() {
    return `?v=${Math.random()}`;
  }
  const generateCards = (data: any[]) => {
    return data.map((item, index) => (
      <View key={index} style={styles.cardContainer}>
        {/* Header: Employee name + codes on left, Edit/Delete icons on right */}
        <View style={styles.cardHeader}>
          <View style={styles.avatarCircle}>
            <Icon name="user" size={18} color="#1E40AF" />
          </View>
          <View style={styles.cardHeaderTextWrap}>
            <Text style={styles.cardTitle} numberOfLines={1}>{item.Name}</Text>
            <Text style={styles.cardSubtitle} numberOfLines={1}>
              Pay Code: {item.PayCode || '-'}  •  Card No: {item.CardNo || '-'}
            </Text>
          </View>
          <View style={styles.cardHeaderActions}>
            <TouchableOpacity onPress={() => handleEdit(item.EMPID)} style={styles.iconCircleEdit}>
              <Icon name="pencil" size={16} color="#1E40AF" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleDelete(item.EMPID)} style={styles.iconCircleDelete}>
              <Icon name="trash" size={16} color="#d9534f" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Details */}
        <View style={styles.detailRow}>
          <Icon name="building" size={14} color="#999" style={styles.detailIcon} />
          <Text style={styles.detailText}>{item.Company_Name || '-'}</Text>
        </View>
        <View style={[styles.detailRow, { marginTop: 6 }]}>
          <Icon name="map-marker" size={14} color="#999" style={styles.detailIcon} />
          <Text style={styles.detailText}>{item.Branch_Name || '-'}</Text>
        </View>
        <View style={[styles.detailRow, { marginTop: 6 }]}>
          <Icon name="sitemap" size={14} color="#999" style={styles.detailIcon} />
          <Text style={styles.detailText}>{item.Department_Name || '-'}</Text>
        </View>
      </View>
    ));
  };
  return (
    <><CustomHeader title='Employee Master' /><ScrollView>

      <Spinner visible={isLoading} />
      <View style={styles.addButtonWrap}>
        <TouchableOpacity onPress={() => { navigation.navigate('EmployeeMasterAddEdit', { Id: "Add" }); }} style={styles.addButton} activeOpacity={0.8}>
          <Icon name="plus" size={18} color="#fff" />
          <Text style={styles.addButtonText}>Add Employee</Text>
        </TouchableOpacity>
      </View>
      {generateCards(apiResponse)}
      <Modal
        animationType="none"
        transparent={true}
        visible={isRejectModalVisible}
        onRequestClose={() => {
          Alert.alert('Modal has been closed.');
          setRejectModalVisible(!isRejectModalVisible);
        }}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={[styles.modalText, { color: 'black', fontWeight: 'bold' }]}>Are you sure you want to Delete?</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <View>
                <Pressable
                  style={[styles.button, styles.buttonClose]}
                  onPress={() => confirmDelete()}
                >
                  <Text style={styles.textStyle}>Yes,Delete</Text>
                </Pressable>
              </View>
              <View>
                <Pressable
                  style={[styles.button, styles.buttonLogout]}
                  onPress={() => setRejectModalVisible(!isRejectModalVisible)}>
                  <Text style={styles.textStyle}>Cancel</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView></>
  );
};

export default EmployeeMaster;
const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: 'white',
    borderRadius: 14,
    padding: 16,
    marginHorizontal: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    marginBottom: 12,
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
    fontWeight: 'bold'
  },
  // ---- New card design ----
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#d0dcf0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  cardHeaderTextWrap: {
    flex: 1,
    paddingRight: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#8a8a8a',
    marginTop: 2,
  },
  cardHeaderActions: {
    flexDirection: 'row',
  },
  iconCircleEdit: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#d0dcf0',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  iconCircleDelete: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#fdecea',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 10,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailIcon: {
    marginRight: 6,
    width: 16,
  },
  detailText: {
    fontSize: 14,
    color: '#555',
    flexShrink: 1,
  },
  addButtonWrap: {
    alignItems: 'flex-end',
    paddingHorizontal: 12,
    marginTop: 10,
    marginBottom: 4,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E40AF',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
    marginLeft: 6,
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  modalView: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: '80%'
  },
  button: {
    borderRadius: 10,
    padding: 10,
    elevation: 2,
    marginVertical: 5
  },
  buttonLogout: {
    backgroundColor: 'red',
    justifyContent: 'flex-start'
  },
  buttonClose: {
    backgroundColor: '#2196F3',
    justifyContent: 'flex-end'
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 15,
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
  },
  input: {
    borderColor: 'gray',
    borderWidth: 1,
    padding: 10,
    marginVertical: 8,
    borderRadius: 8
  },
})