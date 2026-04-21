import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Pressable,
} from 'react-native';
import { Formik } from 'formik';
import AppTextInput from '../../components/AppTextInput';
import Buttons from '../../components/AppButton';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { colors } from '../../config/constants';
import Entypo from '@expo/vector-icons/Entypo';
import AppCheckBox from '../../components/AppCheckBox';

export default function SignIn({ navigation }: any) {
   const [checked, setChecked] = useState(false);
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Title */}
      <Text style={styles.loginText}>Sign In</Text>

      <Formik
        initialValues={{ email: '', password: '' }}
        onSubmit={(values) => {
          console.log(values);
        }}
      >
        {({ handleChange, handleBlur, handleSubmit, values }) => (
          <View style={styles.formContainer}>

            {/* Email */}
            <View style={styles.fieldContainer}>
              <Text style={styles.label}>Email Address</Text>
              <AppTextInput
                placeholder="Enter your email address"
                keyboardType="email-address"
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

            {/* Remember + Forgot */}
            <View style={styles.row}>
              <Pressable style={styles.rememberRow} onPress={() => setChecked(!checked)}>
                <AppCheckBox checked={checked} onPress={() => setChecked(!checked)} />
                <Text style={styles.rememberText}>Remember me</Text>
              </Pressable>

              <Pressable onPress={() => console.log('Forgot password pressed')}>
                {({ pressed }) => (
                  <Text
                    style={[
                      styles.forgotText,
                      pressed && { textDecorationLine: 'underline', color: colors.secondary },
                    ]}
                  >
                    Forgot password?
                  </Text>
                )}
              </Pressable>
            </View>

            {/* Login Button */}
            <Buttons
              title="Sign In"
              onPress={handleSubmit as any}
              backgroundColor={colors.primary}
              borderColor={colors.primary}
              borderWidth={0}
              borderRadius={8}
              textColor="white"
              style={styles.button}
              textStyle={styles.buttonText}
            />

            {/* Divider */}
            <View style={styles.dividerContainer}>
              <View style={styles.line} />
              <Text style={styles.dividerText}>or continue with</Text>
              <View style={styles.line} />
            </View>

            {/* Social Icons */}
             <View style={styles.socialRow}>
               <TouchableOpacity style={styles.socialIcon}>
                 <Entypo name="google-" size={22} color="#DB4437" />
               </TouchableOpacity>

               <TouchableOpacity style={styles.socialIcon}>
                 <Entypo name="linkedin" size={22} color="#0077B5" />
               </TouchableOpacity>

               <TouchableOpacity style={styles.socialIcon}>
                 <Entypo name="twitter" size={22} color="#1DA1F2" />
               </TouchableOpacity>

               <TouchableOpacity style={styles.socialIcon}>
                 <Entypo name="instagram" size={22} color="#E4405F" />
               </TouchableOpacity>
             </View>

             {/* Bottom Text */}
             <View style={styles.bottomRow}>
               <Text style={styles.bottomText}>Don't have an account? </Text>
               <Pressable onPress={() => navigation.navigate('Signup')}>
                 {({ pressed }) => (
                   <Text
                     style={[
                       styles.createText,
                       pressed && { textDecorationLine: 'underline', color: colors.secondary },
                     ]}
                   >
                     Create Account
                   </Text>
                 )}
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
    justifyContent: 'center',
    paddingHorizontal: 20,
  },

  loginText: {
    fontSize: 28,
    fontWeight: 'bold',
    alignSelf: 'center',
    marginVertical: 50,
  },

  formContainer: {
    width: '100%',
  },

  fieldContainer: {
    width: '100%',
    marginBottom: 15,
    
  },

  label: {
    fontSize: 13,
    marginBottom: 6,
    color: '#333',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    alignItems: 'center',
  },

  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  circle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 1,
    marginRight: 5,
    borderColor: '#999',
  },

  rememberText: {
    fontSize: 11,
    color: '#666',
  },

  forgotText: {
    fontSize: 11,
    color: '#666',
  },

  button: {
    width: wp(85),
    marginTop: 20,
    alignSelf: 'center',
  },

  buttonText: {
    fontSize: 14,
    fontWeight: 'bold',
  },

  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 30,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#ccc',
  },

  dividerText: {
    marginHorizontal: 10,
    fontSize: 11,
    color: '#666',
  },

  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 25,
    width: wp(60),
    alignSelf: 'center',
  },
  socialIcon: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    borderWidth: 1,
    borderColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 50,
  },

  bottomText: {
    fontSize: 12,
    color: '#666',
  },

  createText: {
    fontSize: 12,
    fontWeight: 'bold',
    
  },
});