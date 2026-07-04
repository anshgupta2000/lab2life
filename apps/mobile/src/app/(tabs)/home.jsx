import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Linking,
  Alert,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/utils/auth/useAuth";
import useUser from "@/utils/auth/useUser";
import {
  Star,
  Users,
  Award,
  Phone,
  Mail,
  ArrowRight,
} from "lucide-react-native";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { signIn, isAuthenticated, isReady } = useAuth();
  const { data: user, loading } = useUser();

  const handleCallPress = () => {
    Linking.openURL("tel:+919687603795");
  };

  const handleEmailPress = () => {
    Linking.openURL("mailto:consults@lab2life.com");
  };

  const handleAssessmentPress = () => {
    Alert.alert(
      "Health Assessment",
      "This will redirect you to our comprehensive health assessment.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Continue",
          onPress: () =>
            Linking.openURL(
              "https://lab2life.com/assessments/stress-lifestyle",
            ),
        },
      ],
    );
  };

  const handleBookConsultation = () => {
    Alert.alert(
      "Book Consultation",
      "This will redirect you to book a consultation with our doctors.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Continue",
          onPress: () => Linking.openURL("https://lab2life.com/get-in-touch"),
        },
      ],
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F8FAFC" }}>
      <StatusBar style="dark" />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View
          style={{
            paddingTop: insets.top + 20,
            paddingHorizontal: 20,
            backgroundColor: "#FFFFFF",
            borderBottomWidth: 1,
            borderBottomColor: "#E5E7EB",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 20,
            }}
          >
            <Image
              source={{
                uri: "https://ucarecdn.com/a4cf2bbf-7323-4015-9f14-0cbb4af774df/-/format/auto/",
              }}
              style={{ width: 40, height: 40, marginRight: 12 }}
              resizeMode="contain"
            />
            <View style={{ flex: 1 }}>
              <Text
                style={{ fontSize: 24, fontWeight: "bold", color: "#1F2937" }}
              >
                Lab2Life
              </Text>
              <Text style={{ fontSize: 14, color: "#6B7280" }}>
                Transform Your Health
              </Text>
            </View>
            {isReady && isAuthenticated && user && (
              <View style={{ alignItems: "flex-end" }}>
                <Text style={{ fontSize: 12, color: "#6B7280" }}>
                  Welcome back,
                </Text>
                <Text
                  style={{ fontSize: 14, fontWeight: "600", color: "#1F2937" }}
                >
                  {user.name || user.email}
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Hero Section */}
        <View style={{ padding: 20, backgroundColor: "#FFFFFF" }}>
          <Text
            style={{
              fontSize: 28,
              fontWeight: "bold",
              color: "#1F2937",
              textAlign: "center",
              marginBottom: 12,
              lineHeight: 34,
            }}
          >
            Expert-Led Health{"\n"}Transformation
          </Text>
          <Text
            style={{
              fontSize: 16,
              color: "#6B7280",
              textAlign: "center",
              marginBottom: 24,
              lineHeight: 24,
            }}
          >
            Join 8,000+ people transforming their health with our expert-led
            programs
          </Text>

          <TouchableOpacity
            style={{
              backgroundColor: "#0891b2",
              borderRadius: 12,
              paddingVertical: 16,
              paddingHorizontal: 24,
              marginBottom: 12,
              elevation: 2,
              shadowColor: "#0891b2",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
            }}
            onPress={handleAssessmentPress}
          >
            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 16,
                fontWeight: "600",
                textAlign: "center",
              }}
            >
              Free Health Assessment
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              borderWidth: 2,
              borderColor: "#0891b2",
              borderRadius: 12,
              paddingVertical: 14,
              paddingHorizontal: 24,
              backgroundColor: "#FFFFFF",
            }}
            onPress={handleBookConsultation}
          >
            <Text
              style={{
                color: "#0891b2",
                fontSize: 16,
                fontWeight: "600",
                textAlign: "center",
              }}
            >
              Book Consultation
            </Text>
          </TouchableOpacity>
        </View>

        {/* Stats Section */}
        <View
          style={{
            flexDirection: "row",
            padding: 20,
            backgroundColor: "#F3F4F6",
          }}
        >
          <View style={{ flex: 1, alignItems: "center" }}>
            <View
              style={{
                backgroundColor: "#8B5CF6",
                borderRadius: 20,
                width: 40,
                height: 40,
                justifyContent: "center",
                alignItems: "center",
                marginBottom: 8,
              }}
            >
              <Users color="#FFFFFF" size={20} />
            </View>
            <Text
              style={{ fontSize: 20, fontWeight: "bold", color: "#1F2937" }}
            >
              8,000+
            </Text>
            <Text
              style={{ fontSize: 12, color: "#6B7280", textAlign: "center" }}
            >
              People Transformed
            </Text>
          </View>

          <View style={{ flex: 1, alignItems: "center" }}>
            <View
              style={{
                backgroundColor: "#10B981",
                borderRadius: 20,
                width: 40,
                height: 40,
                justifyContent: "center",
                alignItems: "center",
                marginBottom: 8,
              }}
            >
              <Star color="#FFFFFF" size={20} />
            </View>
            <Text
              style={{ fontSize: 20, fontWeight: "bold", color: "#1F2937" }}
            >
              4.9
            </Text>
            <Text
              style={{ fontSize: 12, color: "#6B7280", textAlign: "center" }}
            >
              Success Rating
            </Text>
          </View>

          <View style={{ flex: 1, alignItems: "center" }}>
            <View
              style={{
                backgroundColor: "#F59E0B",
                borderRadius: 20,
                width: 40,
                height: 40,
                justifyContent: "center",
                alignItems: "center",
                marginBottom: 8,
              }}
            >
              <Award color="#FFFFFF" size={20} />
            </View>
            <Text
              style={{ fontSize: 20, fontWeight: "bold", color: "#1F2937" }}
            >
              15+
            </Text>
            <Text
              style={{ fontSize: 12, color: "#6B7280", textAlign: "center" }}
            >
              Years Experience
            </Text>
          </View>
        </View>

        {/* Featured Programs */}
        <View style={{ padding: 20, backgroundColor: "#FFFFFF" }}>
          <Text
            style={{
              fontSize: 20,
              fontWeight: "bold",
              color: "#1F2937",
              marginBottom: 16,
            }}
          >
            Popular Programs
          </Text>

          <View
            style={{
              backgroundColor: "#F8FAFC",
              borderRadius: 12,
              padding: 16,
              marginBottom: 12,
              borderLeftWidth: 4,
              borderLeftColor: "#8B5CF6",
            }}
          >
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#1F2937",
                marginBottom: 4,
              }}
            >
              Blood Report Analysis
            </Text>
            <Text style={{ fontSize: 14, color: "#6B7280", marginBottom: 8 }}>
              Get expert insights from your lab reports
            </Text>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Text
                style={{ fontSize: 12, color: "#8B5CF6", fontWeight: "600" }}
              >
                Learn More
              </Text>
              <ArrowRight color="#8B5CF6" size={12} style={{ marginLeft: 4 }} />
            </View>
          </View>

          <View
            style={{
              backgroundColor: "#F8FAFC",
              borderRadius: 12,
              padding: 16,
              marginBottom: 12,
              borderLeftWidth: 4,
              borderLeftColor: "#10B981",
            }}
          >
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#1F2937",
                marginBottom: 4,
              }}
            >
              Weight Management
            </Text>
            <Text style={{ fontSize: 14, color: "#6B7280", marginBottom: 8 }}>
              Sustainable weight loss through lifestyle changes
            </Text>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Text
                style={{ fontSize: 12, color: "#10B981", fontWeight: "600" }}
              >
                Learn More
              </Text>
              <ArrowRight color="#10B981" size={12} style={{ marginLeft: 4 }} />
            </View>
          </View>

          <View
            style={{
              backgroundColor: "#F8FAFC",
              borderRadius: 12,
              padding: 16,
              borderLeftWidth: 4,
              borderLeftColor: "#F59E0B",
            }}
          >
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#1F2937",
                marginBottom: 4,
              }}
            >
              Stress & Lifestyle
            </Text>
            <Text style={{ fontSize: 14, color: "#6B7280", marginBottom: 8 }}>
              Manage stress and improve your lifestyle
            </Text>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Text
                style={{ fontSize: 12, color: "#F59E0B", fontWeight: "600" }}
              >
                Learn More
              </Text>
              <ArrowRight color="#F59E0B" size={12} style={{ marginLeft: 4 }} />
            </View>
          </View>
        </View>

        {/* Quick Contact */}
        <View style={{ padding: 20, backgroundColor: "#F3F4F6" }}>
          <Text
            style={{
              fontSize: 18,
              fontWeight: "bold",
              color: "#1F2937",
              marginBottom: 16,
              textAlign: "center",
            }}
          >
            Get in Touch
          </Text>

          <View style={{ flexDirection: "row", gap: 12 }}>
            <TouchableOpacity
              style={{
                flex: 1,
                backgroundColor: "#FFFFFF",
                borderRadius: 12,
                padding: 16,
                alignItems: "center",
                elevation: 1,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
              }}
              onPress={handleCallPress}
            >
              <Phone color="#8B5CF6" size={24} />
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "600",
                  color: "#1F2937",
                  marginTop: 8,
                }}
              >
                Call Now
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                flex: 1,
                backgroundColor: "#FFFFFF",
                borderRadius: 12,
                padding: 16,
                alignItems: "center",
                elevation: 1,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
              }}
              onPress={handleEmailPress}
            >
              <Mail color="#10B981" size={24} />
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "600",
                  color: "#1F2937",
                  marginTop: 8,
                }}
              >
                Email Us
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Authentication Section */}
        {isReady && !isAuthenticated && (
          <View style={{ padding: 20, backgroundColor: "#FFFFFF" }}>
            <Text
              style={{
                fontSize: 18,
                fontWeight: "bold",
                color: "#1F2937",
                marginBottom: 12,
                textAlign: "center",
              }}
            >
              Sign In for Personalized Experience
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: "#6B7280",
                marginBottom: 16,
                textAlign: "center",
              }}
            >
              Access your health data and personalized recommendations
            </Text>
            <TouchableOpacity
              style={{
                backgroundColor: "#8B5CF6",
                borderRadius: 12,
                paddingVertical: 14,
                paddingHorizontal: 24,
              }}
              onPress={() => signIn()}
            >
              <Text
                style={{
                  color: "#FFFFFF",
                  fontSize: 16,
                  fontWeight: "600",
                  textAlign: "center",
                }}
              >
                Sign In
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
