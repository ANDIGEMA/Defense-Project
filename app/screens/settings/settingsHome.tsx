import React, { useState } from 'react';
import {
  FlatList,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { TopBar } from '../../components';
import Feather from '@expo/vector-icons/Feather';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { width } from '../../config/constants/Dimensions';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../../config/constants';
import { s } from 'react-native-size-matters';

type IconName = keyof typeof Feather.glyphMap;

// ================= DATA =================

const ACCOUNT = [
  { id: '1', label: 'Edit Profile', icon: 'edit' as IconName },
];

const OPERATIONS = [
  { id: '1', label: 'Location', icon: 'map-pin' as IconName },
  { id: '2', label: 'Notifications', icon: 'bell' as IconName },
  { id: '3', label: 'Pickup History', icon: 'archive' as IconName },
];

const PAYMENTS = [
  { id: '1', label: 'Payment History', icon: 'bar-chart-2' as IconName },
];

const SYSTEM = [
  { id: '1', label: 'Language', icon: 'globe' as IconName },
  { id: '2', label: 'Theme', icon: 'sun' as IconName },
];

// ================= TYPES FOR MODALS =================

type ModalProps = {
  visible: boolean;
  onClose: () => void;
};

// ================= COMPONENT =================

export default function SettingsHome() {
  const navigation = useNavigation<any>();

  const [locationModal, setLocationModal] = useState(false);
  const [notificationModal, setNotificationModal] = useState(false);
  const [historyModal, setHistoryModal] = useState(false);
  const [paymentModal, setPaymentModal] = useState(false);
  const [learningModal, setLearningModal] = useState(false);
  const [systemModal, setSystemModal] = useState(false);

  const handlePress = (label: string) => {
    switch (label) {
      case 'Edit Profile':
        navigation.navigate('EditProfile');
        break;

      case 'Location':
        setLocationModal(true);
        break;

      case 'Notifications':
        setNotificationModal(true);
        break;

      case 'Pickup History':
        setHistoryModal(true);
        break;

      case 'Payment History':
        setPaymentModal(true);
        break;

      case 'Trainings & Events':
        setLearningModal(true);
        break;

      case 'Language':
      case 'Theme':
        setSystemModal(true);
        break;
    }
  };

  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      style={styles.containerTwo}
      onPress={() => handlePress(item.label)}
    >
      <View style={styles.iconText}>
        <Feather name={item.icon} size={22} color="black" />
        <Text style={styles.textList}>{item.label}</Text>
      </View>

      <MaterialIcons name="keyboard-arrow-right" size={24} color="black" />
    </TouchableOpacity>
  );

  return (
    <View style={{flex:1, backgroundColor: 'white' }}>
      <TopBar title="Settings" />

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <Text style={styles.heading}>ACCOUNT</Text>
        <FlatList data={ACCOUNT} renderItem={renderItem} scrollEnabled={false} />

        <Text style={styles.heading}>OPERATIONS</Text>
        <FlatList data={OPERATIONS} renderItem={renderItem} scrollEnabled={false} />

        <Text style={styles.heading}>PAYMENTS</Text>
        <FlatList data={PAYMENTS} renderItem={renderItem} scrollEnabled={false} />

        <Text style={styles.heading}>SYSTEM</Text>
        <FlatList data={SYSTEM} renderItem={renderItem} scrollEnabled={false} />
      </ScrollView>

      {/* ================= MODALS ================= */}

      <LocationModal visible={locationModal} onClose={() => setLocationModal(false)} />
      <NotificationModal visible={notificationModal} onClose={() => setNotificationModal(false)} />
      <HistoryModal visible={historyModal} onClose={() => setHistoryModal(false)} />
      <PaymentModal visible={paymentModal} onClose={() => setPaymentModal(false)} />
      <LearningModal visible={learningModal} onClose={() => setLearningModal(false)} />
      <SystemModal visible={systemModal} onClose={() => setSystemModal(false)} />
    </View>
  );
}

// ================= LOCATION MODAL =================
const LocationModal = ({ visible, onClose }: ModalProps) => (
  <Modal visible={visible} transparent animationType="fade">
    <View style={styles.overlay}>
      <View style={styles.cardBlue}>
        <Text style={styles.title}>📍 Location</Text>
        <Text style={styles.text}>Choose your pickup location</Text>

        <View style={styles.row}>
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.btnText}>Close</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.acceptBtn}>
            <Text style={styles.btnText}>Accept</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  </Modal>
);

// ================= NOTIFICATION MODAL =================
const NotificationModal = ({ visible, onClose }: ModalProps) => (
  <Modal visible={visible} transparent animationType="slide">
    <View style={styles.overlay}>
      <View style={styles.cardYellow}>
        <Text style={styles.title}>🔔 Notifications</Text>
        <Text style={styles.text}>You have new alerts</Text>

        <View style={styles.row}>
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.btnText}>Close</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.acceptBtn}>
            <Text style={styles.btnText}>View</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  </Modal>
);

// ================= HISTORY MODAL =================
const HistoryModal = ({ visible, onClose }: ModalProps) => (
  <Modal visible={visible} transparent animationType="slide">
    <View style={styles.overlay}>
      <View style={styles.cardGray}>
        <Text style={styles.title}>📦 Pickup History</Text>
        <Text style={styles.text}>Your past pickups</Text>

        <View style={styles.row}>
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.btnText}>Close</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.acceptBtn}>
            <Text style={styles.btnText}>Open</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  </Modal>
);

// ================= PAYMENT MODAL =================
const PaymentModal = ({ visible, onClose }: ModalProps) => (
  <Modal visible={visible} transparent animationType="slide">
    <View style={styles.overlay}>
      <View style={styles.cardGreen}>
        <Text style={styles.title}>💳 Payments</Text>
        <Text style={styles.text}>Check transactions</Text>

        <View style={styles.row}>
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.btnText}>Close</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.acceptBtn}>
            <Text style={styles.btnText}>Details</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  </Modal>
);

// ================= LEARNING MODAL =================
const LearningModal = ({ visible, onClose }: ModalProps) => (
  <Modal visible={visible} transparent animationType="slide">
    <View style={styles.overlay}>
      <View style={styles.cardPurple}>
        <Text style={styles.title}>📚 Learning</Text>
        <Text style={styles.text}>Trainings & events</Text>

        <View style={styles.row}>
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.btnText}>Close</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.acceptBtn}>
            <Text style={styles.btnText}>Join</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  </Modal>
);

// ================= SYSTEM MODAL =================
const SystemModal = ({ visible, onClose }: ModalProps) => (
  <Modal visible={visible} transparent animationType="fade">
    <View style={styles.overlay}>
      <View style={styles.cardDark}>
        <Text style={styles.title}>⚙️ System</Text>
        <Text style={styles.text}>App settings</Text>

        <View style={styles.row}>
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.btnText}>Close</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.acceptBtn}>
            <Text style={styles.btnText}>Apply</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  </Modal>
);

// ================= STYLES =================

const styles = StyleSheet.create({
  heading: {
    marginLeft: s(20),
    marginTop: s(25),
    fontWeight: 'bold',
  },
  containerTwo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: s(14),
    width: width * 0.9,
    marginLeft: s(18),
    borderBottomWidth: s(0.3),
  },
  iconText: {
    flexDirection: 'row',
    gap: s(10),
    alignItems: 'center',
  },
  textList: {
    fontFamily: 'serif',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: s(18),
    fontWeight: 'semibold',
    marginBottom: s(8),
  },
  text: {
    marginBottom: s(12),
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  closeBtn: {
    flex: 1,
    backgroundColor: colors.tertiary,
    padding: s(10),
    borderRadius: s(8),
  },
  acceptBtn: {
    flex: 1,
    backgroundColor: colors.primary,
    padding: s(10),
    borderRadius: s(8),
  },
  btnText: {
    color: 'white',
    textAlign: 'center',
  },
  cardBlue: { width: '85%', backgroundColor: '#e6f7ff', padding: 20, borderRadius: 12 },
  cardYellow: { width: '85%', backgroundColor: '#fff3cd', padding: 20, borderRadius: 12 },
  cardGray: { width: '85%', backgroundColor: '#f0f0f0', padding: 20, borderRadius: 12 },
  cardGreen: { width: '85%', backgroundColor: '#e8fff0', padding: 20, borderRadius: 12 },
  cardPurple: { width: '85%', backgroundColor: '#f3e8ff', padding: 20, borderRadius: 12 },
  cardDark: { width: '85%', backgroundColor: '#1f1f1f', padding: 20, borderRadius: 12 },
});