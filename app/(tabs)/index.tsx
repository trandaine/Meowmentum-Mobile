import React, { useEffect, useState } from "react";
import { View, Text, Image, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import api, { BASE_URL } from "../../scripts/api" // import your axios instance
import { SafeAreaView } from "react-native-safe-area-context";

interface Course {
  id: number;
  name: string;
  description: string;
  price: number;
  filePath: string;
}

export default function CoursesScreen() {
  const [courses, setCourses] = useState([]);

  // Fetch courses from ASP.NET Core API
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        // const response = await api.get<Course[]>("Courses");
        const response = await api.get("Courses");
        if (response) {

          setCourses(response.data);
        }
      } catch (error) {
        console.error("Error fetching courses:", error);
      }
    };

    fetchCourses();
  }, []);

  const viewCourse = async (id: number) => {
    try {
      const response = await api.get(`/courses/${id}`);
      console.log("Course details:", response.data);
      // Navigate to details screen with response.data
    } catch (error) {
      console.error("Error fetching course details:", error);
    }
  };



  const renderCourse = ({ item }: { item: Course }) => (

    <View style={styles.card}>
      <Image source={{ uri: BASE_URL + item.filePath }} style={styles.image} />
      <Text style={styles.title}>{item.name}</Text>
      <Text style={styles.description}>{item.description}</Text>
      <Text style={styles.price}>${item.price}</Text>
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => viewCourse(item.id)}
        >
          <Text style={styles.buttonText}>Details</Text>
        </TouchableOpacity>

      </View>
    </View>

  );

  return (
    <SafeAreaView>

      <FlatList
        data={courses}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderCourse}
        contentContainerStyle={styles.container}
      />
    </SafeAreaView>

  );
}

const styles = StyleSheet.create({
  container: { padding: 10 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 8, // Bo tron
    padding: 12,
    marginBottom: 6,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: { width: "100%", height: 150, borderRadius: 6, marginBottom: 10 },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 6 },
  description: { fontSize: 14, color: "#555", marginBottom: 6 },
  price: { fontSize: 16, fontWeight: "600", color: "#008080", marginBottom: 10 },
  footer: { flexDirection: "row", justifyContent: "space-between" },
  button: {
    borderWidth: 1,
    borderColor: "#008080",
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  buttonText: { color: "#008080", fontWeight: "600" },
});
