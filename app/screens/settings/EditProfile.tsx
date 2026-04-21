import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import React, { useState } from 'react';
import { Formik } from 'formik';
import { AppTextInput, TopBar } from '../../components';
import Buttons from '../../components/AppButton';
import { colors, images } from '../../config/constants';
import { widthPercentageToDP } from 'react-native-responsive-screen';
import { height, width } from '../../config/constants/Dimensions';
import * as ImagePicker from 'expo-image-picker';
import Feather from '@expo/vector-icons/Feather';

export default function EditProfile() {
  const [selectedImage, setSelectedImage] = useState<string | undefined>(
    undefined
  );

  const PlaceholderImage = images.person;

  const pickImageAsync = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
      console.log(result);
    } else {
      alert('You did not select any image.');
    }
  };

  return (
    <View>
      <TopBar title="Edit Profile" />

      <ScrollView style={styles.container}>
        <View style={styles.imageContainer}>
          <View style={styles.outerContainer}>
            <TouchableOpacity onPress={pickImageAsync} style={styles.camera}>
              <Feather
                name="camera"
                size={28}
                color={colors.secondary}
              />
            </TouchableOpacity>

            <View style={styles.innerContainer}>
              <Image
                source={
                  selectedImage
                    ? { uri: selectedImage }
                    : PlaceholderImage
                }
                style={styles.image}
              />
            </View>
          </View>
        </View>

        <Formik
          initialValues={{
            fullName: '',
            email: '',
            phone: '',
            password: '',
          }}
          onSubmit={(values) => {
            console.log(values);
          }}
        >
          {({ handleChange, handleBlur, handleSubmit, values }) => (
            <View style={styles.formContainer}>
              {/* Full Name */}
              <View style={styles.fieldContainer}>
                <Text style={styles.label}>Full Name</Text>
                <AppTextInput
                  placeholder="Enter your full name"
                  value={values.fullName}
                  onChangeText={handleChange('fullName')}
                  onBlur={handleBlur('fullName')}
                  rightIcon="account"
                />
              </View>

              {/* Email */}
              <View style={styles.fieldContainer}>
                <Text style={styles.label}>Email Address</Text>
                <AppTextInput
                  placeholder="Enter your email address"
                  keyboardType="email-address"
                  value={values.email}
                  onChangeText={handleChange('email')}
                  onBlur={handleBlur('email')}
                  rightIcon="email"
                />
              </View>

              {/* Phone Number */}
              <View style={styles.fieldContainer}>
                <Text style={styles.label}>Phone Number</Text>
                <AppTextInput
                  placeholder="Enter your phone number"
                  keyboardType="phone-pad"
                  value={values.phone}
                  onChangeText={handleChange('phone')}
                  onBlur={handleBlur('phone')}
                  rightIcon="phone"
                />
              </View>

              {/* Password */}
              <View style={styles.fieldContainer}>
                <Text style={styles.label}>Password</Text>
                <AppTextInput
                  placeholder="Enter your password"
                  secureTextEntry
                  value={values.password}
                  onChangeText={handleChange('password')}
                  onBlur={handleBlur('password')}
                  rightIcon="eye"
                />
              </View>

              {/* Save Button */}
              <Buttons
                title="Save Changes"
                onPress={handleSubmit as any}
                backgroundColor={colors.primary}
                borderColor={colors.primary}
                borderWidth={0}
                borderRadius={8}
                textColor="white"
                style={styles.button}
                textStyle={styles.buttonText}
              />
            </View>
          )}
        </Formik>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  imageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 25,
    position: 'relative',
  },

  outerContainer: {
    width: 160,
    height: 150,
    borderRadius: 75,
    borderWidth: 1,
    borderColor: colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },

  innerContainer: {
    width: 140,
    height: 140,
    borderRadius: 75,
    borderWidth: 1,
    borderColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
  },

  image: {
    width: '100%',
    height: '100%',
    borderRadius: 47.5,
    resizeMode: 'cover',
  },

  camera: {
    position: 'absolute',
    top: 110,
    left: 120,
    zIndex: 100,
  },

  formContainer: {
    width: '100%',
  },

  fieldContainer: {
    width: '100%',
    marginBottom: 10,
  },

  label: {
    fontSize: 13,
    marginBottom: 6,
    color: '#333',
  },

  button: {
    width: widthPercentageToDP(80),
    marginTop: 20,
    alignSelf: 'center',
    borderRadius: 25,
    fontWeight: 'semibold',
  },

  buttonText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
});