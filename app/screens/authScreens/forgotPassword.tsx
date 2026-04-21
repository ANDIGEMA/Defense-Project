import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import { Formik } from 'formik';
import AppTextInput from '../../components/AppTextInput';
import Buttons from '../../components/AppButton';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { colors, sizes, images } from '../../config/constants';
import TopBar from '../../components/TopBar';

export default function ForgotPassword() {
  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <TopBar title="" />

      {/* Image */}
      <Image
        source={images.forgotPassword}
        style={styles.image}
        resizeMode="contain"
      />

      {/* Title */}
      <Text style={styles.titleText}>Forgot Password?</Text>

      {/* Subtitle */}
      <Text style={styles.warmMessage}>
        Don't worry, it happens! Please enter registered email.
      </Text>

      <Formik
        initialValues={{ email: '' }}
        onSubmit={(values) => {
          console.log(values);
        }}
      >
        {({ handleChange, handleBlur, handleSubmit, values }) => (
          <View style={styles.formContainer}>
            {/* Email */}
            <View style={styles.fieldContainer}>
              <AppTextInput
                placeholder="Enter your email address"
                keyboardType="email-address"
                value={values.email}
                onChangeText={handleChange('email')}
                onBlur={handleBlur('email')}
              />
            </View>

            {/* Button */}
            <Buttons
              title="Send Code"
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
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  image: {
    width: wp(65),
    height: wp(65),
    alignSelf: 'center',
    marginTop: 20,
    marginBottom: 25,
  },

  titleText: {
    fontSize: sizes.large,
    fontWeight: 'bold',
    alignSelf: 'center',
    marginBottom: 10,
  },

  warmMessage: {
    textAlign: 'center',
    fontSize: 14,
    color: '#666',
    marginBottom: 35,
    paddingHorizontal: 10,
  },

  formContainer: {
    width: '100%',
  },

  fieldContainer: {
    marginBottom: 30,
  },

  button: {
    width: wp(85),
    alignSelf: 'center',
    marginTop: 10,
  },

  buttonText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
});