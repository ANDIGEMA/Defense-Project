import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { colors, images } from '../../../config/constants';

type PlanKey = 'Annual' | 'Monthly' | 'SixMonths';

interface PlanData {
  title: string;
  benefits: string[];
  price: string;
  subText?: string;
  cardColor: string;
  textColor: string;
  heroImage: any;
}

const planDetails: Record<PlanKey, PlanData> = {
  Annual: {
    title: '🌍 Eco Pro Plan (1 Year)',
    price: '$2000 / year',
    subText: 'SAVE 30% • BEST VALUE',
    cardColor: colors.primary,
    textColor: colors.textInverse,
    heroImage: images.tree,
    benefits: [
      'Maximum earnings for collectors',
      'Priority pickup & waste requests',
      'Early access to waste inventory',
      'Discounts on fertilizers & shop items',
      'Full EcoHub + training access',
      'Annual impact report',
    ],
  },

  Monthly: {
    title: '🌱 Eco Starter Plan (1 Month)',
    price: '$10.00 / month',
    subText: 'FLEXIBLE • CANCEL ANYTIME',
    cardColor: colors.secondary,
    textColor: colors.textInverse,
    heroImage: images.leaves,
    benefits: [
      'Basic access to all features',
      'Standard pickup matching',
      'Access to EcoHub learning',
      'Track waste & earnings',
      'Join community events',
    ],
  },

  SixMonths: {
    title: '♻️ Eco Growth Plan (6 Months)',
    price: '$45.00 / 6 months',
    subText: 'SAVE 15% • MOST POPULAR',
    cardColor: colors.darkGreen,
    textColor: colors.textInverse,
    heroImage: images.sky,
    benefits: [
      'Higher earnings & bonus rewards',
      'Priority pickup access',
      'Early access to recyclables inventory',
      'Shop discounts',
      'Access to trainings & events',
      'Mid-year impact report',
    ],
  },
};

export default function Subscription() {
  const [selectedPlan, setSelectedPlan] = useState<PlanKey>('SixMonths');

  return (
    <View style={styles.container}>
      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.premiumBadge}>
            <MaterialCommunityIcons name="leaf" size={22} color={colors.accent} />
            <Text style={styles.premiumText}>WasteRichies</Text>
          </View>

          <Image
            source={planDetails[selectedPlan].heroImage}
            style={styles.heroImage}
          />
        </View>

        {/* CONTENT */}
        <View style={styles.contentSection}>
          <Text style={styles.title}>
            {planDetails[selectedPlan].title}
          </Text>

          <View style={styles.benefitsContainer}>
            {planDetails[selectedPlan].benefits.map((benefit, index) => (
              <View key={index} style={styles.benefitRow}>
                <Ionicons
                  name="checkmark-circle"
                  size={20}
                  color={colors.primary}
                />
                <Text style={styles.benefitText}>{benefit}</Text>
              </View>
            ))}
          </View>

          {/* IMPACT MESSAGE */}
          <Text style={styles.impactText}>
            🌱 Support sustainable waste management & earn more rewards
          </Text>
        </View>

        {/* PLANS */}
        <View style={styles.plansContainer}>
          {(Object.keys(planDetails) as PlanKey[]).map((key) => {
            const plan = planDetails[key];
            const isSelected = selectedPlan === key;

            return (
              <TouchableOpacity
                key={key}
                onPress={() => setSelectedPlan(key)}
                activeOpacity={0.85}
                style={[
                  styles.planCard,
                  { backgroundColor: plan.cardColor },
                  isSelected && styles.selectedCard,
                ]}
              >
                {/* LEFT */}
                <View>
                  <Text
                    style={[
                      styles.planLabel,
                      { color: plan.textColor },
                    ]}
                  >
                    {key === 'SixMonths' ? '6 Months' : key}
                  </Text>
                </View>

                {/* RIGHT */}
                <View style={styles.priceContainer}>
                  <Text
                    style={[
                      styles.priceText,
                      { color: plan.textColor },
                    ]}
                  >
                    {plan.price}
                  </Text>

                  {plan.subText && (
                    <Text
                      style={[
                        styles.subText,
                        { color: colors.tertiary },
                      ]}
                    >
                      {plan.subText}
                    </Text>
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    height: 250,
    width: '100%',
  },

  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    top: 20,
    left: 20,
    zIndex: 10,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  premiumText: {
    color: colors.textInverse,
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 6,
  },

  heroImage: {
    width: '100%',
    height: '100%',
  },

  contentSection: {
    padding: 25,
  },

  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 15,
  },

  benefitsContainer: {
    marginBottom: 10,
  },

  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  benefitText: {
    color: colors.textMedium,
    fontSize: 15,
    marginLeft: 10,
  },

  impactText: {
    marginTop: 12,
    color: colors.primary,
    fontWeight: '600',
    fontSize: 14,
  },

  plansContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  planCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderRadius: 18,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: 'transparent',

    elevation: 4,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },

  selectedCard: {
    borderColor: colors.accent,
  },

  planLabel: {
    fontSize: 18,
    fontWeight: '700',
  },

  priceContainer: {
    alignItems: 'flex-end',
  },

  priceText: {
    fontSize: 16,
    fontWeight: '700',
  },

  subText: {
    fontSize: 11,
    marginTop: 4,
    fontWeight: '600',
  },
});