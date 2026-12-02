import ProfileCard from "@/Component/ProfileCard";
import { StyleSheet, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <ProfileCard
        name="Menna Gamal"
        role="Frontend Developer"
        description="Passionate about building modern mobile and web applications."
        experience={2}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F0F1F8",
    padding: 20,
  },
});
