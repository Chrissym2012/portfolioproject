import React, { useState } from "react";
import { View, ScrollView, Text, StyleSheet, Image, Linking, TextInput, Alert } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Button } from "@rneui/themed";



const Stack = createNativeStackNavigator();


// NAVBAR
function Navbar({ navigation }) {
  return (
    <View style={styles.navbar}>
      <Button
  type="clear"
  title="Home"
  titleStyle={styles.navLink}
  onPress={() => navigation.navigate("Home")}
/>

<Button
  type="clear"
  title="About"
  titleStyle={styles.navLink}
  onPress={() => navigation.navigate("About")}
/>

<Button
  type="clear"
  title="Projects"
  titleStyle={styles.navLink}
  onPress={() => navigation.navigate("Projects")}
/>

<Button
  type="clear"
  title="Contact"
  titleStyle={styles.navLink}
  onPress={() => navigation.navigate("Contact")}
/>

    </View>
  );
}

// FOOTER
function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={styles.footerText}>© {new Date().getFullYear()} Christine Melendez</Text>
    </View>
  );
}

// HOME SCREEN
function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Navbar navigation={navigation} />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Hi, I'm Christine</Text>
        <Text style={styles.subtitle}>Digital Media BA – Web & Interactive Media</Text>

        <Image
          source={{ uri: "https://i.pinimg.com/736x/65/7e/b2/657eb22a2d4504e8cac1f65bff0d12f7.jpg" }}
          style={styles.heroImage}
        />

        <Text style={styles.paragraph}>
          Welcome to my portfolio! Explore my work, skills, and creative projects.
        </Text>
      </ScrollView>

      <Footer />
    </View>
  );
}

// ABOUT SCREEN
function AboutScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Navbar navigation={navigation} />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>About Me</Text>

        <Text style={styles.paragraph}>
          I'm a digital media student at UCF specializing in web design,
          interactive media, and creative technology.
        </Text>

        <Text style={styles.sectionHeader}>Skills</Text>
        <Text>• Web Design</Text>
        <Text>• App Design</Text>
        <Text>• HTML, CSS, JavaScript</Text>
        <Text>• PHP & MySQL</Text>
        <Text>• React & Mobile Development</Text>
        <Text>• Social Media Management</Text>

        <Text style={styles.sectionHeader}>Interests</Text>
        <Text>• Design & Branding</Text>
        <Text>• Creative Art Projects</Text>
        <Text>• Social Media Strategy</Text>
      </ScrollView>

      <Footer />
    </View>
  );
}

// PROJECTS SCREEN
function ProjectsScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Navbar navigation={navigation} />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Projects</Text>

        <View style={styles.projectCard}>
          <Text style={styles.projectTitle}>Little Light AI Bot</Text>
          <Text>Little Light explores how positive psychology can shape emotionally supportive AI. 
            This project examines how chatbots can move beyond basic responses to offer encouragement, 
            optimism, and resilience building interactions. Using the Botpress platform, Little Light was 
            designed as a motivational companion that uses empathetic language, reflective prompts, and research based 
            psychological principles to uplift users. Drawing from studies in psychology, HCI, and AI ethics, the project 
            highlights both the potential and responsibility of designing technology that supports mental wellness with 
            intention and care.</Text>
          <Text style={styles.projectLink} onPress={() => Linking.openURL("https://cdn.botpress.cloud/webchat/v3.6/shareable.html?configUrl=https://files.bpcontent.cloud/2025/11/11/23/20251111235552-G9L8XP9K.json")}>
  View Project
</Text>
          <Image
          source={{ uri: "https://i.pinimg.com/736x/34/a4/5d/34a45d7dc31e159e8ba08fd7079b3fa9.jpg" }}
          style={styles.projectimage}
        />

        </View>

        <View style={styles.projectCard}>
          <Text style={styles.projectTitle}>Gestalt Cat Painting</Text>
          <Text>This project is a Picasso‑inspired cubist portrait of my cat, Cinnamon, created using Gestalt principles to explore abstraction, shape, and visual perception. By breaking the subject into geometric forms and layered perspectives, the piece highlights how the mind organizes fragmented elements into a unified image. The work blends personal expression with design theory, turning a familiar subject into an experimental study of form and interpretation.</Text>
          <Image
          source={{ uri: "https://i.pinimg.com/736x/77/e8/07/77e807d9641c65d75f391ab9014187a0.jpg" }}
          style={styles.projectimage}
        />
        </View>

        <View style={styles.projectCard}>
          <Text style={styles.projectTitle}>Khrissy’s Magic – Art Shop</Text>
          <Text>Khrissy’s Magic is a pastel‑themed art shop website designed to showcase whimsical, handmade creations through a bright and inviting visual style. The project focuses on playful branding, soft color palettes, and a clean layout that highlights artwork while creating a warm, magical shopping experience. It blends design aesthetics with user‑friendly structure to bring a charming creative brand to life online.</Text>
          <Image
          source={{ uri: "https://i.pinimg.com/736x/11/18/45/11184580e503ab8d7c2c39410918f6a3.jpg" }}
          style={styles.projectimagekm}
        /> 
        </View>
      </ScrollView>

      <Footer />
    </View>
  );
}

// CONTACT SCREEN
function ContactScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!name || !email || !message) {
      Alert.alert("Please fill out all fields");
      return;
    }

    Alert.alert("Message Sent", "Thank you for reaching out!");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <View style={styles.container}>
      <Navbar navigation={navigation} />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Contact Me</Text>

        {/* ⭐ SIMPLE CONTACT FORM ⭐ */}
        <TextInput
          style={styles.input}
          placeholder="Your Name"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Email Address"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Your Message"
          value={message}
          onChangeText={setMessage}
          multiline
        />

        <Button
          title="Send"
          buttonStyle={styles.submitButton}
          onPress={handleSubmit}
        />

        {/* Instagram Link */}
        <Text
          style={styles.projectLink}
          onPress={() => Linking.openURL("https://instagram.com/khrissysmagic")}
        >
          Instagram: @KhrissysMagic
        </Text>
      </ScrollView>

      <Footer />
    </View>
  );
}


// NAVIGATION
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="About" component={AboutScreen} />
        <Stack.Screen name="Projects" component={ProjectsScreen} />
        <Stack.Screen name="Contact" component={ContactScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}


// STYLES
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5EAFE",
  },
  navbar: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    backgroundColor: "#D8B4F8",
  },
  footer: {
    padding: 12,
    backgroundColor: "#D8B4F8",
    alignItems: "center",
  },
  footerText: {
    color: "#333",
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 20,
  },
  paragraph: {
    fontSize: 16,
    marginBottom: 15,
  },
  heroImage: {
    width: "20%",
    height: 500,
    borderRadius: 20,
    marginBottom: 20,
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: "600",
    marginTop: 20,
  },
  projectCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 40,
    marginBottom: 30,
  },
  projectimage: {
    width: "30%",
    height: 500,
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  projectLink: {
    color: "blue",
    marginTop: 8,
    fontWeight: "600",
  },
  projectimagekm: {
    width: "40%",
    height: 300,
  },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    fontSize: 16,
  },
  textArea: {
    height: 120,
    textAlignVertical: "top",
  },
  submitButton: {
    backgroundColor: "#A66CFF",
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 10,
  },
  navLink: {
    color: "#6A0DAD",
    fontWeight: "600",
  },
  
});
