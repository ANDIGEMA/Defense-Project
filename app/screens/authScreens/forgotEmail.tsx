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

export default function ForgotEmail() {
  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <TopBar title=""/>

      {/* Image */}
      <Image
        source={images.forgotEmail}
        style={styles.image}
        resizeMode="contain"
      />

      {/* Title */}
      <Text style={styles.titleText}>Forgot Email?</Text>

      {/* Subtitle */}
      <Text style={styles.warmMessage}>
        Enter your registered phone number or recovery details.
      </Text>

      <Formik
        initialValues={{ recovery: '' }}
        onSubmit={(values) => {
          console.log(values);
        }}
      >
        {({ handleChange, handleBlur, handleSubmit, values }) => (
          <View style={styles.formContainer}>
            {/* Input */}
            <View style={styles.fieldContainer}>
              <AppTextInput
                placeholder="Enter phone number"
                keyboardType="default"
                value={values.recovery}
                onChangeText={handleChange('recovery')}
                onBlur={handleBlur('recovery')}
              />
            </View>

            {/* Button */}
            <Buttons
              title="Continue"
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