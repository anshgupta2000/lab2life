import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '@/utils/auth/useAuth';
import useUser from '@/utils/auth/useUser';
import { 
  User, 
  Mail, 
  Shield, 
  Settings, 
  HelpCircle, 
  FileText, 
  LogOut,
  Activity,
  Calendar,
  Award
} from 'lucide-react-native';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { signIn, signOut, signUp, isAuthenticated, isReady } = useAuth();
  const { data: user, loading } = useUser();

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive', onPress: () => signOut() }
      ]
    );
  };

  const handleSignIn = () => {
    signIn();
  };

  const handleSignUp = () => {
    signUp();
  };

  const MenuItem = ({ icon: IconComponent, title, description, onPress, color = '#6B7280' }) => (
    <TouchableOpacity
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 8,
        flexDirection: 'row',
        alignItems: 'center',
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
      }}
      onPress={onPress}
    >
      <View style={{
        backgroundColor: `${color}15`,
        borderRadius: 20,
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12
      }}>
        <IconComponent color={color} size={20} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{
          fontSize: 16,
          fontWeight: '600',
          color: '#1F2937',
          marginBottom: 2
        }}>
          {title}
        </Text>
        {description && (
          <Text style={{
            fontSize: 12,
            color: '#6B7280'
          }}>
            {description}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );

  // Show loading state
  if (!isReady || loading) {
    return (
      <View style={{ 
        flex: 1, 
        backgroundColor: '#F8FAFC',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <StatusBar style="dark" />
        <Text style={{ color: '#6B7280' }}>Loading...</Text>
      </View>
    );
  }

  // Show sign-in screen for unauthenticated users
  if (!isAuthenticated) {
    return (
      <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
        <StatusBar style="dark" />
        
        <ScrollView 
          style={{ flex: 1 }} 
          contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={{ 
            paddingTop: insets.top + 60, 
            paddingHorizontal: 20,
            paddingBottom: 40,
            backgroundColor: '#FFFFFF',
            alignItems: 'center'
          }}>
            <View style={{
              backgroundColor: '#8B5CF6',
              borderRadius: 40,
              width: 80,
              height: 80,
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: 16
            }}>
              <User color="#FFFFFF" size={32} />
            </View>
            <Text style={{ 
              fontSize: 24, 
              fontWeight: 'bold', 
              color: '#1F2937',
              marginBottom: 8
            }}>
              Welcome to Lab2Life
            </Text>
            <Text style={{ 
              fontSize: 16, 
              color: '#6B7280',
              textAlign: 'center',
              lineHeight: 22
            }}>
              Sign in to access your personalized health journey
            </Text>
          </View>

          {/* Sign In Benefits */}
          <View style={{ padding: 20 }}>
            <Text style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: '#1F2937',
              marginBottom: 16,
              textAlign: 'center'
            }}>
              Why Sign In?
            </Text>

            <View style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              marginBottom: 12,
              flexDirection: 'row',
              alignItems: 'center'
            }}>
              <View style={{
                backgroundColor: '#10B98115',
                borderRadius: 20,
                width: 40,
                height: 40,
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 12
              }}>
                <Activity color="#10B981" size={20} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: 14,
                  fontWeight: '600',
                  color: '#1F2937',
                  marginBottom: 2
                }}>
                  Track Your Progress
                </Text>
                <Text style={{
                  fontSize: 12,
                  color: '#6B7280'
                }}>
                  Monitor your health journey and improvements
                </Text>
              </View>
            </View>

            <View style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              marginBottom: 12,
              flexDirection: 'row',
              alignItems: 'center'
            }}>
              <View style={{
                backgroundColor: '#8B5CF615',
                borderRadius: 20,
                width: 40,
                height: 40,
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 12
              }}>
                <FileText color="#8B5CF6" size={20} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: 14,
                  fontWeight: '600',
                  color: '#1F2937',
                  marginBottom: 2
                }}>
                  Personalized Insights
                </Text>
                <Text style={{
                  fontSize: 12,
                  color: '#6B7280'
                }}>
                  Get tailored recommendations based on your data
                </Text>
              </View>
            </View>

            <View style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              marginBottom: 24,
              flexDirection: 'row',
              alignItems: 'center'
            }}>
              <View style={{
                backgroundColor: '#F59E0B15',
                borderRadius: 20,
                width: 40,
                height: 40,
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 12
              }}>
                <Calendar color="#F59E0B" size={20} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: 14,
                  fontWeight: '600',
                  color: '#1F2937',
                  marginBottom: 2
                }}>
                  Book Consultations
                </Text>
                <Text style={{
                  fontSize: 12,
                  color: '#6B7280'
                }}>
                  Easy scheduling with our expert doctors
                </Text>
              </View>
            </View>

            {/* Sign In Buttons */}
            <TouchableOpacity
              style={{
                backgroundColor: '#8B5CF6',
                borderRadius: 12,
                paddingVertical: 16,
                paddingHorizontal: 24,
                marginBottom: 12,
                elevation: 2,
                shadowColor: '#8B5CF6',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
              }}
              onPress={handleSignIn}
            >
              <Text style={{ 
                color: '#FFFFFF', 
                fontSize: 16, 
                fontWeight: '600', 
                textAlign: 'center' 
              }}>
                Sign In
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                borderWidth: 2,
                borderColor: '#8B5CF6',
                borderRadius: 12,
                paddingVertical: 14,
                paddingHorizontal: 24,
                backgroundColor: '#FFFFFF',
              }}
              onPress={handleSignUp}
            >
              <Text style={{ 
                color: '#8B5CF6', 
                fontSize: 16, 
                fontWeight: '600', 
                textAlign: 'center' 
              }}>
                Create Account
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    );
  }

  // Show authenticated user profile
  return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
      <StatusBar style="dark" />
      
      <ScrollView 
        style={{ flex: 1 }} 
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* User Header */}
        <View style={{ 
          paddingTop: insets.top + 20, 
          paddingHorizontal: 20,
          paddingBottom: 20,
          backgroundColor: '#FFFFFF',
          alignItems: 'center'
        }}>
          <View style={{
            backgroundColor: '#8B5CF6',
            borderRadius: 40,
            width: 80,
            height: 80,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 16
          }}>
            <Text style={{
              color: '#FFFFFF',
              fontSize: 28,
              fontWeight: 'bold'
            }}>
              {user?.name ? user.name.charAt(0).toUpperCase() : user?.email?.charAt(0).toUpperCase() || 'U'}
            </Text>
          </View>
          <Text style={{ 
            fontSize: 20, 
            fontWeight: 'bold', 
            color: '#1F2937',
            marginBottom: 4
          }}>
            {user?.name || 'User'}
          </Text>
          <Text style={{ 
            fontSize: 14, 
            color: '#6B7280'
          }}>
            {user?.email}
          </Text>
        </View>

        {/* Account Section */}
        <View style={{ padding: 20 }}>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: '#1F2937',
            marginBottom: 12
          }}>
            Account
          </Text>

          <MenuItem
            icon={Mail}
            title="Email Settings"
            description="Manage your email preferences"
            color="#8B5CF6"
            onPress={() => Alert.alert('Email Settings', 'Feature coming soon!')}
          />

          <MenuItem
            icon={Shield}
            title="Privacy & Security"
            description="Update your security settings"
            color="#10B981"
            onPress={() => Alert.alert('Privacy & Security', 'Feature coming soon!')}
          />

          <MenuItem
            icon={Award}
            title="My Achievements"
            description="View your health milestones"
            color="#F59E0B"
            onPress={() => Alert.alert('Achievements', 'Feature coming soon!')}
          />
        </View>

        {/* Support Section */}
        <View style={{ padding: 20 }}>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: '#1F2937',
            marginBottom: 12
          }}>
            Support
          </Text>

          <MenuItem
            icon={HelpCircle}
            title="Help Center"
            description="Get answers to common questions"
            color="#06B6D4"
            onPress={() => Alert.alert('Help Center', 'Feature coming soon!')}
          />

          <MenuItem
            icon={Settings}
            title="App Settings"
            description="Customize your app experience"
            color="#6B7280"
            onPress={() => Alert.alert('App Settings', 'Feature coming soon!')}
          />

          <MenuItem
            icon={FileText}
            title="Terms & Privacy"
            description="Review our policies"
            color="#6B7280"
            onPress={() => Alert.alert('Terms & Privacy', 'Feature coming soon!')}
          />
        </View>

        {/* Sign Out */}
        <View style={{ padding: 20 }}>
          <MenuItem
            icon={LogOut}
            title="Sign Out"
            description="Sign out of your account"
            color="#EF4444"
            onPress={handleSignOut}
          />
        </View>
      </ScrollView>
    </View>
  );
}