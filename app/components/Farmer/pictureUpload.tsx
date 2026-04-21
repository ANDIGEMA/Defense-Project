
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { s } from 'react-native-size-matters';

export default function PictureUpload() {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>Photos</Text>
      
      <View style={styles.container}>
        <TouchableOpacity style={styles.uploadBox} activeOpacity={0.7}>
          <MaterialCommunityIcons name="camera" size={20} color="#8E8E8E" />
          <Text style={styles.uploadText}>Add Photo</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.placeholderBox} activeOpacity={0.7}>
          <MaterialCommunityIcons name="plus" size={24} color="#8E8E8E" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingVertical: s(10),
    paddingHorizontal: s(15),
    backgroundColor: '#fff',
  },
  title: {
    fontSize: s(14), // Reduced
    fontWeight: 'bold',
    color: '#4A3F52',
    marginBottom: s(8),
  },
  container: {
    flexDirection: 'row',
    gap: 10,
  },
  uploadBox: {
    width: s(92),  // Reduced width
    height: s(90), // Reduced height
    borderRadius: s(12), // Smoothed for smaller size
    borderWidth: s(1),
    borderColor: '#C0C0C0',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
  },
  placeholderBox: {
    width: s(92),  // Reduced width
    height: s(90), // Reduced height
    borderRadius: s(12),
    borderWidth: s(1),
    borderColor: '#C0C0C0',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
  },
  uploadText: {
    marginTop: s(2),
    fontSize: s(10), // Scaled down to match
    color: '#8E8E8E',
    fontWeight: '500',
  },
});