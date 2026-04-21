import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
} from 'react-native';
import { Formik } from 'formik';
import Buttons from '../../components/AppButton';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { colors, images, sizes } from '../../config/constants';
import TopBar from '../../components/TopBar';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';

const styles = StyleSheet.create({
  root: { flex: 1, padding: 20 },
  title: { textAlign: 'center', fontSize: 30 },
  codeFieldRoot: { 
    marginTop: 20, 
    marginBottom: 30, 
    paddingHorizontal: 10 
  },
  cell: {
    width: 45,
    height: 50,
    lineHeight: 48,
    fontSize: 24,
    borderWidth: 2,
    borderColor: '#00000030',
    textAlign: 'center',
    color: '#000',
    borderRadius: 8,
  },
  focusCell: {
    borderColor: colors.primary,
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingBottom: 40,
    backgroundColor: 'white',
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
    marginBottom: 15,
  },
  formContainer: {
    width: '100%',
  },
  button: {
    width: wp(85),
    alignSelf: 'center',
    marginTop: 30,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 35,
  },
  bottomText: {
    fontSize: 12,
    color: '#666',
    marginRight: 5,
  },
  createText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.primary,
  },
});

const CELL_COUNT = 6;

export default function OTPScreen({ navigation }: any) {
  const [value, setValue] = useState('');
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });

  return (
    <Formik
      initialValues={{ otp: '' }}
      onSubmit={(values) => {
        console.log('Submitted OTP:', value);
        // Add your navigation or API call here
      }}
    >
      {({ handleSubmit }) => (
        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
        >
          <TopBar title=" "/>

          {/* Image */}
          <Image
            source={images.enterOTP}
            style={styles.image}
            resizeMode="contain"
          />

          {/* Title */}
          <Text style={styles.titleText}>Enter OTP!</Text>

          {/* Subtitle */}
          <Text style={styles.warmMessage}>
            Enter code shared on your email.
          </Text>

          {/* OTP Field */}
          <CodeField
            ref={ref}
            {...props}
            value={value}
            onChangeText={setValue}
            cellCount={CELL_COUNT}
            rootStyle={styles.codeFieldRoot}
            keyboardType="number-pad"
            textContentType="oneTimeCode"
            testID="my-code-input"
            renderCell={({ index, symbol, isFocused }) => (
              <Text
                key={index}
                style={[styles.cell, isFocused && styles.focusCell]}
                onLayout={getCellOnLayoutHandler(index)}
              >
                {symbol || (isFocused && <Cursor />)}
              </Text>
            )}
          />

          <View style={styles.formContainer}>
            {/* Button */}
            <Buttons
              title="Verify"
              onPress={() => handleSubmit()}
              backgroundColor={colors.primary}
              borderColor={colors.primary}
              borderWidth={0}
              borderRadius={8}
              textColor="white"
              style={styles.button}
              textStyle={styles.buttonText}
            />

            {/* Bottom Text */}
            <View style={styles.bottomRow}>
              <Text style={styles.bottomText}>Didn't receive code?</Text>

              <Pressable onPress={() => console.log('Resend Pressed')}>
                {({ pressed }) => (
                  <Text
                    style={[
                      styles.createText,
                      pressed && {
                        textDecorationLine: 'underline',
                        color: colors.secondary,
                      },
                    ]}
                  >
                    Resend
                  </Text>
                )}
              </Pressable>
            </View>
          </View>
        </ScrollView>
      )}
    </Formik>
  );
}