import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Switch, TouchableOpacity, TextInput, Modal, Alert } from 'react-native';
import { signUp, signIn, signOut, getCurrentUser } from 'aws-amplify/auth';
import { theme } from '../theme/tokens';
import { Building2, User, LogOut, KeyRound } from 'lucide-react-native';

export const ProfileScreen: React.FC = () => {
  const [isBusinessMode, setIsBusinessMode] = useState(false);
  const [user, setUser] = useState<{ username: string; email?: string } | null>(null);
  const [authModalVisible, setAuthModalVisible] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const checkUser = async () => {
    try {
      const currentUser = await getCurrentUser();
      setUser({ username: currentUser.username });
    } catch {
      setUser(null);
    }
  };

  React.useEffect(() => {
    checkUser();
  }, []);

  const handleAuth = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }
    setLoading(true);
    try {
      if (isSignUp) {
        await signUp({ username: email, password, options: { userAttributes: { email } } });
        Alert.alert('Verification Sent', 'Please check your email to confirm your account.');
      } else {
        await signIn({ username: email, password });
        await checkUser();
      }
      setAuthModalVisible(false);
      setEmail('');
      setPassword('');
    } catch (e: any) {
      Alert.alert('Authentication Error', e.message || 'Failed to authenticate');
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      setUser(null);
    } catch (e: any) {
      Alert.alert('Sign Out Error', e.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <User size={32} color={theme.colors.accentPrimary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{user ? user.username : 'Guest User'}</Text>
            <Text style={styles.subtitle}>
              {user ? 'Signed in to MyBartender' : 'Sign in to save favourites and write reviews'}
            </Text>
          </View>
        </View>

        {/* Business Mode Toggle Card */}
        <View style={styles.card}>
          <View style={styles.cardRow}>
            <View style={styles.cardIcon}>
              <Building2 size={20} color={theme.colors.accentPrimary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>Business Mode</Text>
              <Text style={styles.cardSubtitle}>Manage your bar profile and cocktail menus</Text>
            </View>
            <Switch
              value={isBusinessMode}
              onValueChange={setIsBusinessMode}
              trackColor={{ false: theme.colors.border, true: theme.colors.accentPrimary }}
              thumbColor={theme.colors.textPrimary}
            />
          </View>
        </View>

        {user ? (
          <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut} activeOpacity={0.8}>
            <LogOut size={18} color={theme.colors.semanticClosed} />
            <Text style={styles.signOutText}>Sign Out</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.authButton} onPress={() => setAuthModalVisible(true)} activeOpacity={0.8}>
            <Text style={styles.authButtonText}>Sign In / Create Account</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Auth Modal */}
      <Modal visible={authModalVisible} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setAuthModalVisible(false)}>
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{isSignUp ? 'Create Account' : 'Sign In'}</Text>
            <TouchableOpacity onPress={() => setAuthModalVisible(false)}>
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.formContainer}>
            <Text style={styles.label}>Email Address</Text>
            <TextInput
              style={styles.input}
              placeholder="you@example.com"
              placeholderTextColor={theme.colors.textSecondary}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />

            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              placeholderTextColor={theme.colors.textSecondary}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            <TouchableOpacity style={styles.submitButton} onPress={handleAuth} activeOpacity={0.8} disabled={loading}>
              <Text style={styles.submitButtonText}>{loading ? 'Processing...' : isSignUp ? 'Sign Up' : 'Sign In'}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.switchAuth} onPress={() => setIsSignUp(!isSignUp)}>
              <Text style={styles.switchAuthText}>
                {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
              </Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.bgBase,
  },
  content: {
    flex: 1,
    padding: theme.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
    gap: theme.spacing.md,
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.bgSurface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.sizes.subhead,
    fontFamily: theme.typography.headingFont,
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sizes.caption,
    marginTop: 2,
  },
  card: {
    backgroundColor: theme.colors.bgSurface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    borderColor: theme.colors.border,
    borderWidth: 1,
    marginBottom: theme.spacing.xl,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: theme.colors.bgBase,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.sizes.body,
    fontWeight: '700',
  },
  cardSubtitle: {
    color: theme.colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  authButton: {
    backgroundColor: theme.colors.accentPrimary,
    borderRadius: theme.borderRadius.md,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
  },
  authButtonText: {
    color: theme.colors.bgBase,
    fontSize: theme.typography.sizes.body,
    fontWeight: '700',
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.bgSurface,
    borderColor: theme.colors.semanticClosed,
    borderWidth: 1,
    borderRadius: theme.borderRadius.md,
    paddingVertical: theme.spacing.md,
  },
  signOutText: {
    color: theme.colors.semanticClosed,
    fontSize: theme.typography.sizes.body,
    fontWeight: '700',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: theme.colors.bgBase,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  modalTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.sizes.heading,
    fontFamily: theme.typography.headingFont,
  },
  closeText: {
    color: theme.colors.accentPrimary,
    fontSize: theme.typography.sizes.body,
    fontWeight: '600',
  },
  formContainer: {
    padding: theme.spacing.lg,
  },
  label: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sizes.caption,
    marginBottom: theme.spacing.xs,
    marginTop: theme.spacing.md,
  },
  input: {
    backgroundColor: theme.colors.bgSurface,
    color: theme.colors.textPrimary,
    borderColor: theme.colors.border,
    borderWidth: 1,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    fontSize: theme.typography.sizes.body,
  },
  submitButton: {
    backgroundColor: theme.colors.accentPrimary,
    borderRadius: theme.borderRadius.md,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
    marginTop: theme.spacing.xl,
  },
  submitButtonText: {
    color: theme.colors.bgBase,
    fontSize: theme.typography.sizes.body,
    fontWeight: '700',
  },
  switchAuth: {
    alignItems: 'center',
    marginTop: theme.spacing.lg,
  },
  switchAuthText: {
    color: theme.colors.accentPrimary,
    fontSize: theme.typography.sizes.caption,
  },
});
