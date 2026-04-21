import React from 'react';
import { StyleSheet, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

/**
 * ScanQRCode Component
 * This screen generates a QR code for the collector to present to the household 
 * or for the center to confirm the waste drop-off.
 */
export default function GenerateQRCode() {
  // This value should be a unique ID, like a Collector ID or Transaction ID
  const qrData = "WASTE_COLLECTOR_ID_123"; 

  return (
    <View style={styles.container}>
      <View style={styles.qrWrapper}>
        <QRCode
          value={qrData}
          size={250} // Set the size of the QR code directly
          color="black"
          backgroundColor="white"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 180,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center', // Centers vertically
    alignItems: 'center',     // Centers horizontally
  },
  qrWrapper: {
    padding: 20,
    backgroundColor: '#F9F9F9',
    borderRadius: 10,
    // Add a slight shadow for a professional "card" look
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  }
});