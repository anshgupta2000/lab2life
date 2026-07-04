import { View, Text, ScrollView, TouchableOpacity, Linking, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BookOpen, FileText, Video, Clipboard, Download, ArrowRight } from 'lucide-react-native';

const resources = [
  {
    category: 'Articles',
    icon: BookOpen,
    color: '#8B5CF6',
    items: [
      {
        title: 'Understanding Your Blood Count',
        description: 'Complete guide to CBC interpretation',
        url: 'https://lab2life.com/articles/understanding-complete-blood-count-cbc'
      },
      {
        title: 'Anti-Inflammatory Foods',
        description: 'Foods that fight inflammation naturally',
        url: 'https://lab2life.com/articles/anti-inflammatory-foods-better-health'
      },
      {
        title: 'The Science of Sleep',
        description: 'How sleep affects your recovery',
        url: 'https://lab2life.com/articles/science-sleep-recovery'
      }
    ]
  },
  {
    category: 'Downloads',
    icon: Download,
    color: '#10B981',
    items: [
      {
        title: 'Anti-Inflammatory Meal Guide',
        description: '7-day meal plan with recipes',
        url: 'https://lab2life.com/downloads/anti-inflammatory-meals'
      },
      {
        title: 'Blood Work Guide',
        description: 'Understanding your lab results',
        url: 'https://lab2life.com/downloads/blood-work-guide'
      },
      {
        title: 'Sleep Optimization Checklist',
        description: 'Improve your sleep quality',
        url: 'https://lab2life.com/downloads/sleep-optimization-checklist'
      }
    ]
  },
  {
    category: 'Assessments',
    icon: Clipboard,
    color: '#F59E0B',
    items: [
      {
        title: 'Stress & Lifestyle Assessment',
        description: 'Evaluate your current lifestyle',
        url: 'https://lab2life.com/assessments/stress-lifestyle'
      },
      {
        title: 'Digestive Health Assessment',
        description: 'Check your gut health status',
        url: 'https://lab2life.com/assessments/digestive-health'
      },
      {
        title: 'Sleep Quality Assessment',
        description: 'Analyze your sleep patterns',
        url: 'https://lab2life.com/assessments/sleep-quality'
      }
    ]
  },
  {
    category: 'Videos',
    icon: Video,
    color: '#EF4444',
    items: [
      {
        title: 'Lab Report Basics',
        description: 'How to read your reports',
        url: 'https://lab2life.com/resources#videos'
      },
      {
        title: 'Nutrition Fundamentals',
        description: 'Building healthy eating habits',
        url: 'https://lab2life.com/resources#videos'
      },
      {
        title: 'Stress Management',
        description: 'Practical stress reduction techniques',
        url: 'https://lab2life.com/resources#videos'
      }
    ]
  }
];

export default function ResourcesScreen() {
  const insets = useSafeAreaInsets();

  const handleResourcePress = (item) => {
    Alert.alert(
      item.title,
      `Open ${item.title} in your browser?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open', onPress: () => Linking.openURL(item.url) }
      ]
    );
  };

  const ResourceCard = ({ item, color }) => (
    <TouchableOpacity
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        padding: 12,
        marginBottom: 8,
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        borderLeftWidth: 3,
        borderLeftColor: color
      }}
      onPress={() => handleResourcePress(item)}
    >
      <Text style={{
        fontSize: 14,
        fontWeight: '600',
        color: '#1F2937',
        marginBottom: 4
      }}>
        {item.title}
      </Text>
      <Text style={{
        fontSize: 12,
        color: '#6B7280',
        marginBottom: 6
      }}>
        {item.description}
      </Text>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text style={{
          fontSize: 11,
          color: color,
          fontWeight: '600'
        }}>
          View Resource
        </Text>
        <ArrowRight color={color} size={10} style={{ marginLeft: 4 }} />
      </View>
    </TouchableOpacity>
  );

  const CategorySection = ({ category }) => {
    const IconComponent = category.icon;
    
    return (
      <View style={{ marginBottom: 24 }}>
        <View style={{ 
          flexDirection: 'row', 
          alignItems: 'center', 
          marginBottom: 12,
          paddingHorizontal: 4
        }}>
          <View style={{
            backgroundColor: category.color,
            borderRadius: 16,
            width: 32,
            height: 32,
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: 8
          }}>
            <IconComponent color="#FFFFFF" size={16} />
          </View>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: '#1F2937'
          }}>
            {category.category}
          </Text>
        </View>
        
        {category.items.map((item, index) => (
          <ResourceCard 
            key={index} 
            item={item} 
            color={category.color} 
          />
        ))}
      </View>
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
            Health Resources
          </Text>
          <Text style={{ 
            fontSize: 16, 
            color: '#6B7280',
            lineHeight: 22
          }}>
            Free tools, guides, and assessments to support your health journey
          </Text>
        </View>

        {/* Featured Resource */}
        <View style={{ padding: 20, backgroundColor: '#F3F4F6' }}>
          <View style={{
            backgroundColor: '#8B5CF6',
            borderRadius: 16,
            padding: 20
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              color: '#FFFFFF',
              marginBottom: 8
            }}>
              🎯 Start Here
            </Text>
            <Text style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: '#FFFFFF',
              marginBottom: 8
            }}>
              Free Health Assessment
            </Text>
            <Text style={{
              fontSize: 14,
              color: '#E0E7FF',
              marginBottom: 16,
              lineHeight: 20
            }}>
              Take our comprehensive stress and lifestyle assessment to get personalized health insights.
            </Text>
            <TouchableOpacity
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 8,
                paddingVertical: 12,
                paddingHorizontal: 16,
                alignSelf: 'flex-start'
              }}
              onPress={() => {
                Alert.alert(
                  'Health Assessment',
                  'Start your free health assessment?',
                  [
                    { text: 'Cancel', style: 'cancel' },
                    { text: 'Start', onPress: () => Linking.openURL('https://lab2life.com/assessments/stress-lifestyle') }
                  ]
                );
              }}
            >
              <Text style={{
                color: '#8B5CF6',
                fontSize: 14,
                fontWeight: '600'
              }}>
                Take Assessment
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Resource Categories */}
        <View style={{ padding: 20 }}>
          {resources.map((category, index) => (
            <CategorySection key={index} category={category} />
          ))}
        </View>

        {/* Newsletter Signup */}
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
            Stay Updated
          </Text>
          <Text style={{
            fontSize: 14,
            color: '#6B7280',
            marginBottom: 16,
            textAlign: 'center',
            lineHeight: 20
          }}>
            Get the latest health tips and resources delivered to your inbox
          </Text>
          <TouchableOpacity
            style={{
              backgroundColor: '#10B981',
              borderRadius: 8,
              paddingVertical: 12,
              paddingHorizontal: 24,
            }}
            onPress={() => {
              Alert.alert(
                'Newsletter Signup',
                'Visit our website to subscribe to our newsletter.',
                [
                  { text: 'Cancel', style: 'cancel' },
                  { text: 'Subscribe', onPress: () => Linking.openURL('https://lab2life.com/#newsletter') }
                ]
              );
            }}
          >
            <Text style={{
              color: '#FFFFFF',
              fontSize: 14,
              fontWeight: '600'
            }}>
              Subscribe Now
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}