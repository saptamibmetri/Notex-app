import { Text, View, StyleSheet, Pressable } from "react-native";
import { Link } from "expo-router";

export default function App() {
  return (
    <View style={styles.container}>

     

      {/* Content */}
      <View style={styles.content}>

        {/* Tagline */}
        <View style={styles.badge}>
          <Text style={styles.badgeText}>✨ Your Learning Journey Starts Here</Text>
        </View>

        {/* Big Heading */}
        <Text style={styles.heading}>
          Access{"\n"}
          Quality{"\n"}
          <Text style={styles.highlight}>Study</Text>{"\n"}
          <Text style={styles.gradient}>Resources</Text>
        </Text>

        {/* Description */}
        <Text style={styles.description}>
          Discover a comprehensive collection of PDFs, presentations, and video tutorials organized by subject and topic. Learn smarter, not harder.
        </Text>

        {/* Button */}
        <Link href="/subject" asChild>
          <Pressable style={styles.button}>
            <Text style={styles.buttonText}>📘 View Subjects</Text>
          </Pressable>
        </Link>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    
  },

  
 
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  badge: {
    backgroundColor: "#0f172a",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginBottom: 20,
  },

  badgeText: {
    color: "#22d3ee",
    fontSize: 14,
  },

  heading: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#e2e8f0",
    textAlign: "center",
    lineHeight: 50,
  },

  highlight: {
    color: "#22d3ee",
  },

  gradient: {
    color: "#38bdf8",
  },

  description: {
    color: "#94a3b8",
    textAlign: "center",
    marginTop: 20,
    fontSize: 14,
    lineHeight: 22,
  },

  button: {
    marginTop: 30,
    borderWidth: 1,
    borderColor: "#22d3ee",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 12,
  },

  buttonText: {
    color: "#22d3ee",
    fontSize: 16,
    fontWeight: "600",
  },
});
