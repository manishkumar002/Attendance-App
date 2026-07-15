import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Dimensions, ScrollView } from 'react-native';
import { MastersSatckParamList } from '../AdminNavigation';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import CustomHeader from '../../Components/ScreenHeader';
import { SafeAreaView } from 'react-native-safe-area-context';

type Approval = NativeStackScreenProps<MastersSatckParamList, 'MastersOption'>;
const window = Dimensions.get('window');

// Each master option now has its own accent color for visual distinction
const MasterOptions = [
    {
        key: 'CompanyMaster',
        title: 'Company',
        icon: require('../../Android_icon/company_code_icon.png'),
        color: '#4C6EF5',
    },
    {
        key: 'BranchMaster',
        title: 'Branch',
        icon: require('../../Android_icon/total_branch.png'),
        color: '#2FB380',
    },
    {
        key: 'DepartmentMaster',
        title: 'Department',
        icon: require('../../Android_icon/total_department.png'),
        color: '#F2A93B',
    },
    {
        key: 'CategoryMaster',
        title: 'Category',
        icon: require('../../Icons/categories.png'),
        color: '#B341D6',
    },
    {
        key: 'SectionMaster',
        title: 'Section',
        icon: require('../../Icons/Sections.png'),
        color: '#F26B3A',
    },
    {
        key: 'DesignationMaster',
        title: 'Designation',
        icon: require('../../Icons/gpsReport.png'),
        color: '#2F9BF3',
    },
    {
        key: 'GradeMaster',
        title: 'Grade',
        icon: require('../../Icons/Grades.png'),
        color: '#E5484D',
    },
    {
        key: 'ShiftMaster',
        title: 'Shift',
        icon: require('../../Android_icon/total_shift.png'),
        color: '#0EA5A5',
    },
    {
        key: 'HolidayMaster',
        title: 'Holiday',
        icon: require('../../Icons/LeaveRequest.png'),
        color: '#D6558B',
    },
    {
        key: 'MachineMaster',
        title: 'Machine',
        icon: require('../../Android_icon/online_offline_machine.png'),
        color: '#6D5DD3',
    },
    {
        key: 'EmployeeMaster',
        title: 'Employee',
        icon: require('../../Android_icon/enter_user_name.png'),
        color: '#3B82F6',
    },
];

const AdminEntryOption: React.FC<Approval> = ({ navigation }) => {
    return (
        <>
            <CustomHeader title="Masters" />
            <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.safeArea}>
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    <Text style={styles.subtitle}>Select a master to manage</Text>
                    <View style={styles.grid}>
                        {MasterOptions.map((item) => (
                            <TouchableOpacity
                                key={item.key}
                                style={styles.optionCard}
                                activeOpacity={0.8}
                                onPress={() => navigation.navigate(item.key as any)}
                            >
                                <View style={styles.cardBody}>
                                    <View style={[styles.iconCircle, { backgroundColor: item.color + '1A' }]}>
                                        <Image
                                            source={item.icon}
                                            style={[styles.optionImage, { tintColor: item.color }]}
                                        />
                                    </View>
                                    <Text style={styles.cardTitle} numberOfLines={1}>
                                        {item.title}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>
                </ScrollView>
            </SafeAreaView>
        </>
    );
};

export default AdminEntryOption;

const CARD_WIDTH = window.width * 0.43;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '',
    },
    scrollContent: {
        paddingVertical: 16,
        paddingHorizontal: window.width * 0.03,
        paddingBottom: 32,
    },
    subtitle: {
        fontSize: window.width * 0.033,
        color: '#8B93A7',
        fontWeight: '500',
        marginBottom: 14,
        marginLeft: 4,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    optionCard: {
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
    cardBody: {
        alignItems: 'center',

    },
    iconCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(18,89,195,0.10)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 10,
    },
    optionImage: {
        width: window.width * 0.08,
        height: window.width * 0.08,
        resizeMode: 'contain',
    },
    cardTitle: {
        fontSize: window.width * 0.036,
        fontWeight: '700',
        color: '#1F2937',
        letterSpacing: 0.2,
    },
});