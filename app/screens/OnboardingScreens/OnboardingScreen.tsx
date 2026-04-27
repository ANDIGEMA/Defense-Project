import React, { useState, useRef } from 'react';
import {
  FlatList,
  View,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { strings, colors } from '../../config/constants';
import OnboardingCard from '../../components/onboardingScreen/OnboardingCard';
import OnboardingBackButton from '../../components/onboardingScreen/OnboardingBackButton';
import OnboardingNextButton from '../../components/onboardingScreen/OnboardingNextButton';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/route';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');
const OnboardingScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const viewabilityConfig = useRef({
    viewAreaCoveragePercentThreshold: 50,
  }).current;

  const scrollToNext = () => {
    if (currentIndex < strings.onboarding.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      navigation.navigate('Welcome');
    }
  };

  const scrollToBack = () => {
    if (currentIndex > 0) {
      flatListRef.current?.scrollToIndex({ index: currentIndex - 1 });
    }
  };

  return (
    <View style={styles.container}>
      {/* Onboarding List */}
      <View style={{ flex: 3 }}>
        <FlatList
          ref={flatListRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          bounces={false}
          data={strings.onboarding}
          keyExtractor={(item) => item.id.toString()}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
          renderItem={({ item }) => (
            <View style={{ width }}>
              <OnboardingCard
                title={item.title}
                subtitle={item.subtitle}
                image={item.image}
              />
            </View>
          )}
        />
      </View>

      {/* Pagination & Navigation */}
      <View style={styles.footerContainer}>
        {/* Indicators */}
        <View style={styles.indicatorContainer}>
          {strings.onboarding.map((_, index) => (
            <View
              key={index}
              style={[
                styles.indicator,
                currentIndex === index && styles.activeIndicator,
              ]}
            />
          ))}
        </View>

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <OnboardingBackButton
            onPress={scrollToBack}
            visible={currentIndex > 0}
          />

          <OnboardingNextButton
            onPress={scrollToNext}
            isLast={currentIndex === strings.onboarding.length - 1}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  footerContainer: {
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 75,
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },
  indicator: {
    height: 12,
    width: 10,
    borderRadius: 4,
    backgroundColor: '#E5E5E5',
    marginHorizontal: 4,
  },
  activeIndicator: {
    backgroundColor: colors.primary,
    width: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  button: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  backButton: {
    backgroundColor: '#fff',
    borderWidth: 3,
    borderColor: colors.primary,
  },
  nextButton: {
    backgroundColor: colors.primary,
  },
});

export default OnboardingScreen;