import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import { Formik } from 'formik';
import AppTextInput from '../../components/AppTextInput';
import Buttons from '../../components/AppButton';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { colors } from '../../config/constants';
import Entypo from '@expo/vector-icons/Entypo';

export default function SignUp({ navigation }: any) {
  return (
      <ScrollView 
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.headerText}>Sign Up</Text>

        <Formik
          initialValues={{ fullName: '', phone: '', email: '', password: '' }}
          onSubmit={(values) => {
            console.log('Registered User:', values);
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
                />
              </View>

              {/* Email Address */}
              <View style={styles.fieldContainer}>
                <Text style={styles.label}>Email Address</Text>
                <AppTextInput
                  placeholder="Enter your email address"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={values.email}
                  onChangeText={handleChange('email')}
                  onBlur={handleBlur('email')}
                />
              </View>

              {/* Password */}
              <View style={styles.fieldContainer}>
                <Text style={styles.label}>Password</Text>
                <AppTextInput
                  placeholder="Password"
                  secureTextEntry
                  value={values.password}
                  onChangeText={handleChange('password')}
                  onBlur={handleBlur('password')}
                />
              </View>

              {/* Primary Action Button */}
              <Buttons
                title="Create Account"
                onPress={handleSubmit as any}
                backgroundColor={colors.primary} // Uses your defined primary color
                borderColor={colors.primary}     // Uses your defined primary color
                borderWidth={1}
                borderRadius={10}
                textColor="white"
                style={styles.button}
                textStyle={styles.buttonText}
              />

              <View style={styles.dividerContainer}>
                <View style={styles.line} />
                <Text style={styles.dividerText}>or continue with</Text>
                <View style={styles.line} />
              </View>

              {/* Social Icons Row matching signup.png */}
              <View style={styles.socialRow}>
                <Pressable style={styles.googleTab}>
                  <Entypo name="google-" size={18} color="#DB4437" />
                  <Text style={styles.googleLabel}>Google</Text>
                </Pressable>

                <View style={styles.iconRow}>
                  <Pressable style={styles.socialIcon}>
                    <Entypo name="linkedin" size={20} color="#0077B5" />
                  </Pressable>
                  <Pressable style={styles.socialIcon}>
                    <Entypo name="twitter" size={20} color="#000" />
                  </Pressable>
                  <Pressable style={styles.socialIcon}>
                    <Entypo name="instagram" size={20} color="#E4405F" />
                  </Pressable>
                </View>
              </View>

              <View style={styles.bottomRow}>
                <Text style={styles.bottomText}>Already have an account? </Text>
                <Pressable onPress={() => navigation.navigate('')}>
                  <Text style={styles.signInLink}>Sign in</Text>
                </Pressable>
              </View>
            </View>
          )}
        </Formik>
      </ScrollView>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingBottom: 40,
  },
  headerText: {
    fontSize: 28,
    fontWeight: '600',
    color: 'black',
    alignSelf: 'center',
    marginTop: 50,
    marginBottom: 35,
  },
  formContainer: {
    width: '100%',
  },
  fieldContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#555',
    marginBottom: 5,
  },
  button: {
    width: wp(88),
    height: 50,
    marginTop: 20,
    alignSelf: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 30,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#DDD',
  },
  dividerText: {
    marginHorizontal: 10,
    fontSize: 11,
    color: '#999',
  },
  socialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  googleTab: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#EEE',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginRight: 15,
  },
  googleLabel: {
    marginLeft: 8,
    fontSize: 13,
    fontWeight: '600',
    color: '#555',
  },
  iconRow: {
    flexDirection: 'row',
    gap: 15,
  },
  socialIcon: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 60,
  },
  bottomText: {
    fontSize: 12,
    color: '#888',
  },
  signInLink: {
    fontSize: 12,
    fontWeight: 'bold',
    color: 'black',
  },
});