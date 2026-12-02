import { StyleSheet, Text, View } from "react-native";

interface ProfileCardProps {
  name: string;
  role: string;
  description: string;
  experience: number;
}

const ProfileCard = ({
  name,
  role,
  description,
  experience,
}: ProfileCardProps) => {
  return (
    <View style={styles.card}>
      {/* Avatar */}
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>MG</Text>
      </View>

      {/* Profile Information */}
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.role}>{role}</Text>

      {/* Description */}
      <Text style={styles.description}>{description}</Text>

      {/* Experience */}
      <View style={styles.infoBox}>
        <Text style={styles.experienceNumber}>{experience}+</Text>
        <Text style={styles.experienceLabel}>Years Experience</Text>
      </View>

      {/* Availability */}
      <View style={styles.statusContainer}>
        <View style={styles.statusDot} />
        <Text style={styles.statusText}>Available for work</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: "90%",
    backgroundColor: "#171C35",
    padding: 25,
    borderRadius: 24,
    alignItems: "center",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#7567F8",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
    borderWidth: 4,
    borderColor: "#A99FFF",
  },

  avatarText: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 6,
  },

  role: {
    fontSize: 15,
    color: "#A99FFF",
    fontWeight: "600",
    marginBottom: 15,
  },

  description: {
    fontSize: 14,
    color: "#C5C8D8",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 22,
  },

  infoBox: {
    width: "100%",
    backgroundColor: "#252B49",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 20,
  },

  experienceNumber: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  experienceLabel: {
    fontSize: 12,
    color: "#AEB3C9",
    marginTop: 4,
  },

  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  statusDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#4ADE80",
  },

  statusText: {
    fontSize: 13,
    color: "#4ADE80",
    fontWeight: "600",
  },
});

export default ProfileCard;
