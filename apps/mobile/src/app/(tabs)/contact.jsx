import { View, Text, ScrollView, TouchableOpacity, Linking, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { 
  Phone, 
  Mail, 
  MessageCircle, 
  Calendar, 
  MapPin, 
  Clock,
  FileText,
  Video,
  User,
  Stethoscope
} from 'lucide-react-native';

export default function ContactScreen() {
  const insets = useSafeAreaInsets();

  const handlePhonePress = (number) => {
    Linking.openURL(`tel:${number}`);
  };

  const handleEmailPress = (email) => {
    Linking.openURL(`mailto:${email}`);
  };

  const handleWebsitePress = () => {
    Alert.alert(
      'Visit Website',
      'Open Lab2Life website in your browser?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open', onPress: () => Linking.openURL('https://lab2life.com/get-in-touch') }
      ]
    );
  };

  const handleBookConsultation = () => {
    Alert.alert(
      'Book Consultation',
      'Choose your preferred consultation type:',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Video Call', onPress: () => Linking.openURL('https://lab2life.com/consultations') },
        { text: 'In-Person', onPress: () => Linking.openURL('https://lab2life.com/get-in-touch') }
      ]
    );
  };

  const ContactOption = ({ icon: IconComponent, title, description, onPress, color, subtitle }) => (
    <TouchableOpacity
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        borderLeftWidth: 4,
        borderLeftColor: color
      }}
      onPress={onPress}
    >
      <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
        <View style={{
          backgroundColor: `${color}15`,
          borderRadius: 20,
          width: 44,
          height: 44,
          justifyContent: 'center',
          alignItems: 'center',
          marginRight: 12
        }}>
          <IconComponent color={color} size={22} />
        </View>
        
        <View style={{ flex: 1 }}>
          <Text style={{
            fontSize: 16,
            fontWeight: '600',
            color: '#1F2937',
            marginBottom: 4
          }}>
            {title}
          </Text>
          {subtitle && (
            <Text style={{
              fontSize: 14,
              fontWeight: '500',
              color: color,
              marginBottom: 4
            }}>
              {subtitle}
            </Text>
          )}
          <Text style={{
            fontSize: 13,
            color: '#6B7280',
            lineHeight: 18
          }}>
            {description}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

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
          paddingTop: insets.top + 20, 
          paddingHorizontal: 20,
          paddingBottom: 20,
          backgroundColor: '#FFFFFF',
          borderBottomWidth: 1,
          borderBottomColor: '#E5E7EB'
        }}>
          <Text style={{ 
            fontSize: 28, 
            fontWeight: 'bold', 
            color: '#1F2937',
            marginBottom: 8
          }}>
            Get in Touch
          </Text>
          <Text style={{ 
            fontSize: 16, 
            color: '#6B7280',
            lineHeight: 22
          }}>
            Connect with our expert team for personalized health guidance
          </Text>
        </View>

        {/* Quick Actions */}
        <View style={{ padding: 20, backgroundColor: '#F3F4F6' }}>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: '#1F2937',
            marginBottom: 16,
            textAlign: 'center'
          }}>
            Quick Contact
          </Text>
          
          <View style={{ flexDirection: 'row', gap: 12, marginBottom: 20 }}>
            <TouchableOpacity
              style={{
                flex: 1,
                backgroundColor: '#8B5CF6',
                borderRadius: 12,
                padding: 16,
                alignItems: 'center',
                elevation: 2,
                shadowColor: '#8B5CF6',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
              }}
              onPress={() => handlePhonePress('+919687603795')}
            >
              <Phone color="#FFFFFF" size={24} />
              <Text style={{ 
                fontSize: 14, 
                fontWeight: '600', 
                color: '#FFFFFF', 
                marginTop: 8 
              }}>
                Call Now
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                flex: 1,
                backgroundColor: '#10B981',
                borderRadius: 12,
                padding: 16,
                alignItems: 'center',
                elevation: 2,
                shadowColor: '#10B981',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
              }}
              onPress={handleBookConsultation}
            >
              <Calendar color="#FFFFFF" size={24} />
              <Text style={{ 
                fontSize: 14, 
                fontWeight: '600', 
                color: '#FFFFFF', 
                marginTop: 8 
              }}>
                Book Now
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Contact Methods */}
        <View style={{ padding: 20 }}>
          <Text style={{
            fontSize: 20,
            fontWeight: 'bold',
            color: '#1F2937',
            marginBottom: 16
          }}>
            Contact Methods
          </Text>

          <ContactOption
            icon={Phone}
            title="Phone Consultation"
            subtitle="+91 9687603795"
            description="Speak directly with our health experts for immediate guidance"
            color="#8B5CF6"
            onPress={() => handlePhonePress('+919687603795')}
          />

          <ContactOption
            icon={Mail}
            title="Email Consultation"
            subtitle="consults@lab2life.com"
            description="Send your health queries and get detailed responses"
            color="#10B981"
            onPress={() => handleEmailPress('consults@lab2life.com')}
          />

          <ContactOption
            icon={Video}
            title="Video Consultation"
            subtitle="Book Online"
            description="Face-to-face consultation with our AIIMS-trained doctors"
            color="#F59E0B"
            onPress={handleBookConsultation}
          />

          <ContactOption
            icon={MessageCircle}
            title="Program Inquiries"
            subtitle="info@lab2life.com"
            description="Questions about our health transformation programs"
            color="#06B6D4"
            onPress={() => handleEmailPress('info@lab2life.com')}
          />

          <ContactOption
            icon={FileText}
            title="Lab Report Analysis"
            subtitle="Upload Reports"
            description="Get expert analysis of your lab reports"
            color="#EF4444"
            onPress={() => {
              Alert.alert(
                'Lab Report Analysis',
                'Upload your lab reports for expert analysis?',
                [
                  { text: 'Cancel', style: 'cancel' },
                  { text: 'Upload', onPress: () => Linking.openURL('https://lab2life.com/check-lab-report') }
                ]
              );
            }}
          />
        </View>

        {/* Office Hours */}
        <View style={{ 
          margin: 20, 
          backgroundColor: '#FFFFFF',
          borderRadius: 12,
          padding: 20,
          elevation: 1,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.1,
          shadowRadius: 2,
        }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
            <Clock color="#6B7280" size={20} />
            <Text style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: '#1F2937',
              marginLeft: 8
            }}>
              Consultation Hours
            </Text>
          </View>
          
          <View style={{ paddingLeft: 28 }}>
            <Text style={{ fontSize: 14, color: '#374151', marginBottom: 4 }}>
              Monday - Friday: 9:00 AM - 7:00 PM
            </Text>
            <Text style={{ fontSize: 14, color: '#374151', marginBottom: 4 }}>
              Saturday: 9:00 AM - 5:00 PM
            </Text>
            <Text style={{ fontSize: 14, color: '#374151', marginBottom: 8 }}>
              Sunday: Emergency consultations only
            </Text>
            <Text style={{ fontSize: 12, color: '#6B7280', fontStyle: 'italic' }}>
              All times are in Indian Standard Time (IST)
            </Text>
          </View>
        </View>

        {/* Our Experts */}
        <View style={{ padding: 20 }}>
          <Text style={{
            fontSize: 20,
            fontWeight: 'bold',
            color: '#1F2937',
            marginBottom: 16
          }}>
            Meet Our Experts
          </Text>

          <View style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 12,
            padding: 16,
            marginBottom: 12,
            elevation: 1,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.1,
            shadowRadius: 2,
          }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
              <View style={{
                backgroundColor: '#8B5CF615',
                borderRadius: 20,
                width: 40,
                height: 40,
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 12
              }}>
                <User color="#8B5CF6" size={20} />
              </View>
              <View>
                <Text style={{
                  fontSize: 16,
                  fontWeight: '600',
                  color: '#1F2937'
                }}>
                  Dr. Shaifali Gupta
                </Text>
                <Text style={{
                  fontSize: 12,
                  color: '#6B7280'
                }}>
                  AIIMS, Lifestyle Medicine Expert
                </Text>
              </View>
            </View>
            <Text style={{
              fontSize: 13,
              color: '#374151',
              lineHeight: 18
            }}>
              Specializes in preventive healthcare and lifestyle medicine with 15+ years of experience
            </Text>
          </View>

          <View style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 12,
            padding: 16,
            elevation: 1,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.1,
            shadowRadius: 2,
          }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
              <View style={{
                backgroundColor: '#10B98115',
                borderRadius: 20,
                width: 40,
                height: 40,
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 12
              }}>
                <Stethoscope color="#10B981" size={20} />
              </View>
              <View>
                <Text style={{
                  fontSize: 16,
                  fontWeight: '600',
                  color: '#1F2937'
                }}>
                  Dr. Sumit Gupta
                </Text>
                <Text style={{
                  fontSize: 12,
                  color: '#6B7280'
                }}>
                  AIIMS, Internal Medicine
                </Text>
              </View>
            </View>
            <Text style={{
              fontSize: 13,
              color: '#374151',
              lineHeight: 18
            }}>
              Expert in internal medicine and chronic disease management through lifestyle interventions
            </Text>
          </View>
        </View>

        {/* Website Link */}
        <View style={{ padding: 20 }}>
          <TouchableOpacity
            style={{
              backgroundColor: '#FFFFFF',
              borderWidth: 2,
              borderColor: '#8B5CF6',
              borderRadius: 12,
              padding: 16,
              alignItems: 'center',
            }}
            onPress={handleWebsitePress}
          >
            <Text style={{
              color: '#8B5CF6',
              fontSize: 16,
              fontWeight: '600',
              marginBottom: 4
            }}>
              Visit Our Website
            </Text>
            <Text style={{
              color: '#6B7280',
              fontSize: 12
            }}>
              lab2life.com
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}