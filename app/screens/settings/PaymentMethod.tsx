import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { AppTextInput, TopBar } from '../../components'
import { AntDesign } from '@expo/vector-icons'
import Accordion from '../../components/Accordion';
import { Formik } from 'formik';

import { widthPercentageToDP } from 'react-native-responsive-screen';
import Buttons from '../../components/AppButton';
import { colors, sizes } from '../../config/constants';

export default function PaymentMethod() {
  return (
    <View style={styles.mainContainer}>
      <TopBar title="Payment Method" />
       <Text style={styles.text}>Choose your preferred payment option and enter your details</Text>
      <Formik
        initialValues={{
          mtnPhone: '',
          orangePhone: '',
          cardNumber: '',
          expiry: '',
          cvv: '',
          email: '',
          city: '',
        }}
        onSubmit={(values) => console.log('Form Data:', values)}
      >
        {({ handleChange, handleBlur, handleSubmit, values }) => (
          <ScrollView 
            showsVerticalScrollIndicator={false} 
            contentContainerStyle={styles.scrollPadding}
          >
            {/* MTN SECTION */}
            <Accordion title="MTN Mobile Money" antIconName="money-collect">
              <AppTextInput
                placeholder="Enter MOMO Number"
                value={values.mtnPhone}
                onChangeText={handleChange('mtnPhone')}
                onBlur={handleBlur('mtnPhone')}
                keyboardType="phone-pad"
                maxLength={15}
                style={styles.inputStyle}
              />
            </Accordion>

            {/* ORANGE SECTION */}
            <Accordion title="Orange Money" antIconName="account-book">
              <AppTextInput
                placeholder="Enter Orange Number"
                value={values.orangePhone}
                onChangeText={handleChange('orangePhone')}
                onBlur={handleBlur('orangePhone')}
                keyboardType="phone-pad"
                maxLength={15}
                style={styles.inputStyle}
              />
            </Accordion>

            {/* BANK CARD SECTION */}
            <Accordion title="Cards" antIconName="credit-card">
              <View style={styles.cardContentWrapper}>
                <AppTextInput
                  placeholder="Enter card number"
                  value={values.cardNumber}
                  onChangeText={handleChange('cardNumber')}
                  onBlur={handleBlur('cardNumber')}
                  keyboardType="number-pad"
                  maxLength={16}
                  style={styles.inputStyle}
                />                
                <View style={styles.bankCardRow}>
                  <View style={{ width: '45%' }}>
                    <AppTextInput
                      placeholder="MM/YY"
                      value={values.expiry}
                      onChangeText={handleChange('expiry')}
                      onBlur={handleBlur('expiry')}
                      keyboardType="number-pad"
                      maxLength={5}
                      style={styles.inputStyle}
                    />
                  </View>
                  <View style={{ width: '45%' }}>
                    <AppTextInput
                      placeholder="CVV"
                      value={values.cvv}
                      onChangeText={handleChange('cvv')}
                      onBlur={handleBlur('cvv')}
                      keyboardType="number-pad"
                      maxLength={3}
                      secureTextEntry
                      style={styles.inputStyle}
                    />
                  </View>
                </View>
              </View>
            </Accordion>

            {/* PAYPAL SECTION */}
            <Accordion title="PayPal" antIconName="wallet">
              <AppTextInput
                placeholder="Enter PayPal Email"
                value={values.email}
                onChangeText={handleChange('email')}
                onBlur={handleBlur('email')}
                keyboardType="email-address"
                style={styles.inputStyle}
              />
            </Accordion>

             {/* TotalPrice */}
             <View style={styles.totalPrice}>
               <Text style={styles.price}>Total</Text>
               <Text style={styles.amount}>$3000</Text>
             </View>
            

            {/* EXTRA INFO SECTION */}
            <View style={styles.inputContainer}>
              <AppTextInput
                placeholder="Email Address"
                value={values.email}
                onChangeText={handleChange('email')}
                onBlur={handleBlur('email')}
                keyboardType="email-address"
                style={styles.inputStyle1}
              />
              <AppTextInput
                placeholder="Enter City"
                value={values.city}
                onChangeText={handleChange('city')}
                onBlur={handleBlur('city')}
                style={styles.inputStyle1}
              />

              {/* Submit Button */}
               <Buttons
                 title="PAY NOW"
                 onPress={() => console.log('Payment Method Saved')}
                 backgroundColor="#007A3D"
                 borderRadius={25}
                 textColor="white"
                 iconColor="white"
                 style={{ width: widthPercentageToDP(90) }}
                 textStyle={{ fontSize: 14, fontWeight: 'bold'}}
               />
            </View>
          </ScrollView>
        )}
      </Formik>
    </View>
  )
}

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: 'white',
    flex: 1, // ✅ FIX ADDED
  },
  text:{
    paddingHorizontal: 20,
    paddingBottom: 10,
    paddingTop: 20,
    lineHeight: 20,
    color: colors.textLight,
  },
  scrollPadding: {
    paddingBottom: 30,
    paddingTop: 10,
    flexGrow: 1, // ✅ FIX ADDED
  },
  cardContentWrapper: {
    gap: 10,
    width: "100%",
  },
  bankCardRow: {
    flexDirection: 'row',
    width: "100%",
    justifyContent: 'space-between',
  },
  inputContainer: {
    alignItems: 'center',
    paddingHorizontal: 10,
    gap: 15,
    marginTop: 20,
  },
  totalPrice:{
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 20,
    justifyContent: 'space-between',
  },
  price: {
    fontSize: sizes.smallSmall,
    fontWeight: '500',
  },
  amount: {
    fontSize: sizes.smallSmall,
    fontWeight: 'bold',
  },
  inputStyle: {
    borderRadius: 10,
  },
  inputStyle1: {
    width: '100%',
    borderRadius: 10,
  },
  submitBtn: {
    backgroundColor: '#000',
    width: '100%',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  submitText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
})