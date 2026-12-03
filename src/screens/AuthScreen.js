
import { useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AuthScreen({
  onAuthenticated,
  onSignUp,
  onForgotPassword,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Xu ly dang nhap
  const handleSubmit = () => {
    const trimmedEmail = email.trim();

    if (!trimmedEmail || !password.trim()) {
      setError('Please enter both your email address and password.');
      return;
    }

    if (!trimmedEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    onAuthenticated({ email: trimmedEmail });
  };

  // Dang nhap mang xa hoi (demo)
  const handleSocialLogin = (provider) => {
    Alert.alert(
      `${provider} Sign In`,
      `Continue to EventHub with ${provider}?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Continue',
          onPress: () =>
            onAuthenticated({
              name: 'Ashly Sajem',
              email: 'ashly@example.com',
            }),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >

          {/* LOGO EVENTHUB */}
          <Image
            source={require('../../assets/figma/logo_with_text.png')}
            style={styles.logo}
            resizeMode="contain"
            accessibilityLabel="EventHub logo"
          />

          {/* TIEU DE */}
          <Text style={styles.heading}>Welcome back</Text>

          <Text style={styles.subtitle}>
            Sign in to continue discovering great events.
          </Text>

          {/* FORM DANG NHAP */}
          <View style={styles.form}>

            {/* EMAIL */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email address</Text>

              <TextInput
                value={email}
                onChangeText={(value) => {
                  setEmail(value);
                  if (error) setError('');
                }}
                placeholder="name@example.com"
                placeholderTextColor="#a3a6b4"
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />
            </View>

            {/* MAT KHAU */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Password</Text>

              <View style={styles.passwordRow}>
                <TextInput
                  value={password}
                  onChangeText={(value) => {
                    setPassword(value);
                    if (error) setError('');
                  }}
                  placeholder="Enter your password"
                  placeholderTextColor="#a3a6b4"
                  secureTextEntry={!showPassword}
                  style={styles.passwordInput}
                />

                <Pressable
                  onPress={() =>
                    setShowPassword((visible) => !visible)
                  }
                >
                  <Text style={styles.showPassword}>
                    {showPassword ? 'Hide' : 'Show'}
                  </Text>
                </Pressable>
              </View>
            </View>

            {/* THONG BAO LOI */}
            {error ? (
              <Text style={styles.errorText}>{error}</Text>
            ) : null}

            {/* QUEN MAT KHAU */}
            <Pressable onPress={onForgotPassword}>
              <Text style={styles.forgotPassword}>
                Forgot password?
              </Text>
            </Pressable>

            {/* NUT DANG NHAP */}
            <Pressable
              onPress={handleSubmit}
              style={({ pressed }) => [
                styles.submitButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.submitText}>
                Sign in  →
              </Text>
            </Pressable>
          </View>

          {/* PHAN CACH */}
          <View style={styles.divider}>
            <View style={styles.line} />
            <Text style={styles.orText}>
              or continue with
            </Text>
            <View style={styles.line} />
          </View>

          {/* DANG NHAP GOOGLE VA FACEBOOK */}
          <View style={styles.socialRow}>
            <Pressable
              onPress={() => handleSocialLogin('Google')}
              style={({ pressed }) => [
                styles.socialButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.socialText}>
                G  Google
              </Text>
            </Pressable>

            <Pressable
              onPress={() => handleSocialLogin('Facebook')}
              style={({ pressed }) => [
                styles.socialButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.socialText}>
                f  Facebook
              </Text>
            </Pressable>
          </View>

          {/* CHUYEN SANG DANG KY */}
          <View style={styles.switchRow}>
            <Text style={styles.switchText}>
              Don't have an account?
            </Text>

            <Pressable onPress={onSignUp}>
              <Text style={styles.switchLink}>
                {' '}Sign up
              </Text>
            </Pressable>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ==============================
// STYLE GIAO DIEN
// ==============================

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fbfbfd',
  },

  keyboardView: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 32,
    paddingBottom: 28,
  },

  logo: {
    width: 180,
    height: 110,
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 10,
  },

  heading: {
    color: '#1c1d2b',
    fontSize: 29,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 30,
  },

  subtitle: {
    color: '#858998',
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 9,
    paddingHorizontal: 25,
  },

  form: {
    marginTop: 26,
  },

  inputGroup: {
    marginBottom: 16,
  },

  label: {
    color: '#343646',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 8,
  },

  input: {
    height: 52,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e9e9f0',
    borderRadius: 12,
    color: '#202134',
    paddingHorizontal: 15,
    fontSize: 14,
  },

  passwordRow: {
    height: 52,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e9e9f0',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 15,
    paddingRight: 13,
  },

  passwordInput: {
    flex: 1,
    color: '#202134',
    fontSize: 14,
  },

  showPassword: {
    color: '#5965eb',
    fontSize: 12,
    fontWeight: '700',
  },

  errorText: {
    color: '#e25565',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 10,
  },

  forgotPassword: {
    color: '#5965eb',
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'right',
    marginTop: -3,
    marginBottom: 19,
  },

  submitButton: {
    height: 52,
    borderRadius: 13,
    backgroundColor: '#5965eb',
    alignItems: 'center',
    justifyContent: 'center',
  },

  submitText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '800',
  },

  pressed: {
    opacity: 0.75,
  },

  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 23,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#e7e7ee',
  },

  orText: {
    color: '#9a9daa',
    fontSize: 11,
    marginHorizontal: 10,
  },

  socialRow: {
    flexDirection: 'row',
    gap: 10,
  },

  socialButton: {
    flex: 1,
    height: 47,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e9e9f0',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  socialText: {
    color: '#434554',
    fontSize: 12,
    fontWeight: '700',
  },

  switchRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 28,
  },

  switchText: {
    color: '#858998',
    textAlign: 'center',
    fontSize: 13,
  },

  switchLink: {
    color: '#5965eb',
    fontWeight: '800',
    fontSize: 13,
  },
});
