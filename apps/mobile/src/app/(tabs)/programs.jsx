import { View, Text, ScrollView, TouchableOpacity, Linking, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Stethoscope, Heart, Brain, Scale, Apple, Zap, ArrowRight } from 'lucide-react-native';

const programs = [
  {
    id: 'blood-report',
    title: 'Blood Report Analysis',
    description: 'Expert analysis of your lab reports with personalized insights',
    icon: Stethoscope,
    color: '#8B5CF6',
    url: 'https://lab2life.com/programs/blood-report'
  },
  {
    id: 'weight-rewind',
    title: 'Weight Rewind',
    description: 'Sustainable weight loss through lifestyle changes',
    icon: Scale,
    color: '#10B981',
    url: 'https://lab2life.com/programs/weight-rewind'
  },
  {
    id: 'mind-reset',
    title: 'Mind Reset',
    description: 'Mental wellness and stress management program',
    icon: Brain,
    color: '#F59E0B',
    url: 'https://lab2life.com/programs/mind-reset'
  },
  {
    id: 'inflammation',
    title: 'Inflammation Control',
    description: 'Reduce inflammation through targeted lifestyle changes',
    icon: Heart,
    color: '#EF4444',
    url: 'https://lab2life.com/programs/inflammation'
  },
  {
    id: 'gut-check',
    title: 'Gut Check',
    description: 'Optimize digestive health and gut microbiome',
    icon: Apple,
    color: '#06B6D4',
    url: 'https://lab2life.com/programs/gut-check'
  },
  {
    id: 'reset-and-rise',
    title: 'Reset and Rise',
    description: 'Complete health transformation program',
    icon: Zap,
    color: '#8B5CF6',
    url: 'https://lab2life.com/programs/reset-and-rise'
  }
];

export default function ProgramsScreen() {
  const insets = useSafeAreaInsets();

  const handleProgramPress = (program) => {
    Alert.alert(
      program.title,
      `Learn more about ${program.title} on our website?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'View Program', onPress: () => Linking.openURL(program.url) }
      ]
    );
  };

  const ProgramCard = ({ program }) => {
    const IconComponent = program.icon;
    
    return (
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
          borderLeftColor: program.color
        }}
        onPress={() => handleProgramPress(program)}
      >
        <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
          <View style={{
            backgroundColor: program.color,
            borderRadius: 20,
            width: 40,
            height: 40,
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: 12
          }}>
            <IconComponent color="#FFFFFF" size={20} />
          </View>
          
          <View style={{ flex: 1 }}>
            <Text style={{
              fontSize: 16,
              fontWeight: '600',
              color: '#1F2937',
              marginBottom: 4
            }}>
              {program.title}
            </Text>
            <Text style={{
              fontSize: 14,
              color: '#6B7280',
              marginBottom: 8,
              lineHeight: 20
            }}>
              {program.description}
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{
                fontSize: 12,
                color: program.color,
                fontWeight: '600'
              }}>
                Learn More
              </Text>
              <ArrowRight color={program.color} size={12} style={{ marginLeft: 4 }} />
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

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
            Health Programs
          </Text>
          <Text style={{ 
            fontSize: 16, 
            color: '#6B7280',
            lineHeight: 22
          }}>
            Expert-led programs designed to transform your health through personalized lifestyle medicine
          </Text>
        </View>

        {/* Featured Program */}
        <View style={{ padding: 20, backgroundColor: '#F3F4F6' }}>
          <View style={{
            backgroundColor: '#8B5CF6',
            borderRadius: 16,
            padding: 20,
            marginBottom: 20
          }}>
            <Text style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: '#FFFFFF',
              marginBottom: 8
            }}>
              🌟 Most Popular
            </Text>
            <Text style={{
              fontSize: 20,
              fontWeight: 'bold',
              color: '#FFFFFF',
              marginBottom: 8
            }}>
              Blood Report Analysis
            </Text>
            <Text style={{
              fontSize: 14,
              color: '#E0E7FF',
              marginBottom: 16,
              lineHeight: 20
            }}>
              Get expert insights from your lab reports with personalized recommendations from our AIIMS-trained doctors.
            </Text>
            <TouchableOpacity
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 8,
                paddingVertical: 12,
                paddingHorizontal: 16,
                alignSelf: 'flex-start'
              }}
              onPress={() => handleProgramPress(programs[0])}
            >
              <Text style={{
                color: '#8B5CF6',
                fontSize: 14,
                fontWeight: '600'
              }}>
                Learn More
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* All Programs */}
        <View style={{ padding: 20 }}>
          <Text style={{ 
            fontSize: 20, 
            fontWeight: 'bold', 
            color: '#1F2937',
            marginBottom: 16
          }}>
            All Programs
          </Text>
          
          {programs.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </View>

        {/* Call to Action */}
        <View style={{ 
          margin: 20, 
          backgroundColor: '#FFFFFF',
          borderRadius: 12,
          padding: 20,
          alignItems: 'center',
          elevation: 2,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
        }}>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: '#1F2937',
            marginBottom: 8,
            textAlign: 'center'
          }}>
            Need Help Choosing?
          </Text>
          <Text style={{
            fontSize: 14,
            color: '#6B7280',
            marginBottom: 16,
            textAlign: 'center',
            lineHeight: 20
          }}>
            Our experts can help you find the right program based on your health goals and current lab results.
          </Text>
          <TouchableOpacity
            style={{
              backgroundColor: '#8B5CF6',
              borderRadius: 8,
              paddingVertical: 12,
              paddingHorizontal: 24,
            }}
            onPress={() => {
              Alert.alert(
                'Book Consultation',
                'Connect with our experts to find the perfect program for you.',
                [
                  { text: 'Cancel', style: 'cancel' },
                  { text: 'Book Now', onPress: () => Linking.openURL('https://lab2life.com/get-in-touch') }
                ]
              );
            }}
          >
            <Text style={{
              color: '#FFFFFF',
              fontSize: 14,
              fontWeight: '600'
            }}>
              Book Free Consultation
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}