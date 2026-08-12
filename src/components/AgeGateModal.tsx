import React, { useState, useEffect } from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { theme } from '../theme/tokens';

const AGE_GATE_KEY = '@mybartender_age_verified';

export const AgeGateModal: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    checkAgeVerification();
  }, []);

  const checkAgeVerification = async () => {
    try {
      const verified = await AsyncStorage.getItem(AGE_GATE_KEY);
      if (!verified) {
        setVisible(true);
      }
    } catch (e) {
      setVisible(true);
    }
  };

  const handleConfirmAge = async () => {
    try {
      await AsyncStorage.setItem(AGE_GATE_KEY, 'true');
      setVisible(false);
    } catch (e) {
      setVisible(false);
    }
  };

  if (!visible) return null;

  return (
    <Modal visible={visible} animationType="fade" transparent={false}>
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.badge}>SYDNEY, AU</Text>
          <Text style={styles.title}>MyBartender</Text>
          <Text style={styles.subtitle}>Discover exceptional cocktails at great bars near you.</Text>
          
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Age Verification Required</Text>
            <Text style={styles.cardText}>
              You must be 18 years or older to access MyBartender in Australia. Please confirm your age to proceed.
            </Text>
            
            <TouchableOpacity style={styles.button} onPress={handleConfirmAge} activeOpacity={0.8}>
              <Text style={styles.buttonText}>I am 18 or older</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.bgBase,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.xl,
  },
  badge: {
    color: theme.colors.accentPrimary,
    fontSize: theme.typography.sizes.caption,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: theme.spacing.sm,
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.sizes.hero,
    fontFamily: theme.typography.headingFont,
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sizes.bodyLg,
    fontFamily: theme.typography.bodyFont,
    textAlign: 'center',
    marginBottom: theme.spacing.hero,
  },
  card: {
    backgroundColor: theme.colors.bgSurface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.xl,
    width: '100%',
    borderColor: theme.colors.border,
    borderWidth: 1,
  },
  cardTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.sizes.subhead,
    fontFamily: theme.typography.headingFont,
    marginBottom: theme.spacing.md,
  },
  cardText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sizes.body,
    fontFamily: theme.typography.bodyFont,
    lineHeight: 22,
    marginBottom: theme.spacing.xl,
  },
  button: {
    backgroundColor: theme.colors.accentPrimary,
    borderRadius: theme.borderRadius.md,
    paddingVertical: theme.spacing.lg,
    alignItems: 'center',
  },
  buttonText: {
    color: theme.colors.bgBase,
    fontSize: theme.typography.sizes.bodyLg,
    fontWeight: '700',
  },
});
