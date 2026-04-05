import { useEffect, useState } from "react";

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

type Subject = {
  _id: string;
  name: string;
  icon: string;
  description: string;
};

export default function SubjectScreen() {
  const [subjects, setSubjects] = useState<Subject[]>([]);

  useEffect(() => {
    fetch("https://www.notex.world/api/subject")
      .then((res) => res.json())
      .then((data) => setSubjects(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={subjects}
        keyExtractor={(item) => item._id}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.hero}>
            <Text style={styles.title}>
              All <Text style={styles.gradientText}>Subjects</Text>
            </Text>
            <Text style={styles.subtitle}>
              Browse through our comprehensive collection of subjects
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.icon}>{item.icon}</Text>

            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.desc}>{item.description}</Text>

            <View style={styles.footer}>
              <Text style={styles.stats}>📚 Topics • 📄 Resources</Text>

              <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>Explore →</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 50 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    paddingTop: 40,
  },

  // 🔥 HERO (matches your .subjects-hero)
  hero: {
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#fff",
  },

  gradientText: {
    color: "#22d3ee", // RN can't do gradient text easily
  },

  subtitle: {
    color: "#94a3b8",
    textAlign: "center",
    marginTop: 8,
    maxWidth: 300,
  },

  // 🔥 CARD (matches .subject-card)
  card: {
    marginHorizontal: 20,
    marginVertical: 12,
    padding: 24,
    borderRadius: 18,

    backgroundColor: "#0f172a",

    borderWidth: 1,
    borderColor: "rgba(56,189,248,0.15)",
  },

  icon: {
    fontSize: 32,
    marginBottom: 12,
  },

  name: {
    fontSize: 20,
    fontWeight: "600",
    color: "#e5e7eb",
    marginBottom: 6,
  },

  desc: {
    fontSize: 14,
    color: "#94a3b8",
    lineHeight: 20,
    marginBottom: 16,
  },

  // 🔥 FOOTER (matches your flex row)
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  stats: {
    fontSize: 13,
    color: "#67e8f9",
  },

  // 🔥 BUTTON (matches .explore-btn)
  button: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: "rgba(34, 211, 238, 0.1)",
  },

  buttonText: {
    color: "#22d3ee",
    fontWeight: "600",
    fontSize: 13,
  },
});