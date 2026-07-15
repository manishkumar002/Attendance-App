import React, { useContext, useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { postAPI } from '../../Context/CallApi';
import AuthContext from '../../Context/AuthContext';
import CustomHeader from '../../Components/ScreenHeader';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faBell, faChevronDown, faChevronUp, faInbox } from '@fortawesome/free-solid-svg-icons';

interface Notification {
  id: number;
  title: string;
  content: string;
}

const ACCENT = '#2563EB';

const Notification = () => {
  const authContext = useContext(AuthContext);
  const [notifications, setNotifications] = useState([]);
  const [expandedNotificationId, setExpandedNotificationId] = useState<number | null>(null);

  useEffect(() => {
    getNotification();
  }, []);

  const getNotification = async () => {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      UserID: authContext.userInfo.Data[0].LOGIN_ID,
      tokens: ''
    };
    try {
      const response = await postAPI('GetNotificationList', data);
      if (response.Status == 200) {
        setNotifications(response.Data)
      }
    }
    catch (error) {
      console.error('Error fetching data:', error);
    }
  }

  const handleExpand = (id: number) => {
    setExpandedNotificationId(expandedNotificationId === id ? null : id);
  };

  const renderItem = ({ item }: { item: Notification }) => {
    const isExpanded = expandedNotificationId === item.id;
    return (
      <TouchableOpacity
        onPress={() => handleExpand(item.id)}
        activeOpacity={0.85}
        style={styles.notificationItem}
      >
        <View style={styles.rowHeader}>
          <View style={styles.iconWrap}>
            <FontAwesomeIcon icon={faBell} size={14} color={ACCENT} />
          </View>
          <Text style={styles.notificationTitle} numberOfLines={isExpanded ? undefined : 1}>
            {item.title}
          </Text>
          <FontAwesomeIcon
            icon={isExpanded ? faChevronUp : faChevronDown}
            size={13}
            color="#94A3B8"
          />
        </View>
        {isExpanded && (
          <View style={styles.notificationContent}>
            <View style={styles.divider} />
            <Text style={styles.contentText}>{item.content}</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.root}>
      <CustomHeader title='Notification' />
      <View style={styles.container}>
        {notifications.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIconWrap}>
              <FontAwesomeIcon icon={faInbox} size={30} color="#94A3B8" />
            </View>
            <Text style={styles.emptyTitle}>No Notifications</Text>
            <Text style={styles.emptySub}>You're all caught up for now.</Text>
          </View>
        ) : (
          <FlatList
            data={notifications}
            renderItem={renderItem}
            keyExtractor={item => item.id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  container: {
    flex: 1,
  },
  listContent: {
    padding: 14,
    paddingBottom: 30,
  },
  notificationItem: {
    padding: 16,
    marginBottom: 12,
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EEF1F6',
    shadowColor: '#1E293B',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  rowHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrap: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#EAF1FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  notificationTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
    marginRight: 10,
  },
  notificationContent: {
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 12,
  },
  contentText: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
    paddingLeft: 46,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingBottom: 80,
  },
  emptyIconWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#334155',
  },
  emptySub: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 4,
  },
});

export default Notification;