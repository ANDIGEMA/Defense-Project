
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
    paddingVertical: s(12),
    paddingHorizontal: s(20),
    backgroundColor: '#fff',
  },
  title: {
    fontSize: s(14), 
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: s(12),
  },
  container: {
    flexDirection: 'row',
    gap: 15,
  },
  uploadBox: {
    width: s(105),  
    height: s(105), 
    borderRadius: s(18),
    borderWidth: s(1.5),
    borderColor: '#D0D0D0',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FBFCFB',
  },
  placeholderBox: {
    width: s(105), 
    height: s(105), 
    borderRadius: s(18),
    borderWidth: s(1.5),
    borderColor: '#D0D0D0',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FBFCFB',
  },
  uploadText: {
    marginTop: s(4),
    fontSize: s(11), 
    color: '#777',
    fontWeight: '700',
  },
});