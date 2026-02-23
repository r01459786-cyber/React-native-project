import { useEffect, useState, useCallback } from "react";
import { View, Text, FlatList, ActivityIndicator, StyleSheet, StatusBar, Platform } from "react-native";
import axios from "axios";
import { useFocusEffect } from "@react-navigation/native";

export default function ApiExample() {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);

    const loadUser = async () => {
        try {
            const data = await getUserData();
            setUser(data);
        } catch (error) {
            console.log("Storage Load Error:", error);
        }
    };
    /* API Call */
    const getUsers = async () => {
        try {
            setLoading(true);

            const response = await axios.get(
                "https://jsonplaceholder.typicode.com/users"
            );

            setUsers(response.data || []);

        } catch (error) {
            console.log("API Error:", error);

        } finally {
            setTimeout(() => {
                setLoading(false);
            }, 300);
        }
    };

    /* Reload when screen focuses */
    useFocusEffect(
        useCallback(() => {
            loadUser();
            getUsers();
        }, [])
    );

    /* Loading UI */
    if (loading) {
        return (
            <>
                <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

                <View style={styles.center}>
                    <ActivityIndicator size="large" />
                    <Text style={styles.loadingText}>Fetching users...</Text>
                </View>
            </>
        );
    }

    /* Render UI */
    return (
        <>
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

            <View style={styles.container}>

                <Text>Name: {user?.name || "-"}</Text>
                <Text>Email: {user?.email || "-"}</Text>
                <Text>Phone: {user?.phone || "-"}</Text>

                <View style={styles.hero}>
                    <Text style={styles.heroTitle}>Users</Text>
                </View>

                <FlatList
                    data={users}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        <Text style={styles.emptyText}>
                            No users found
                        </Text>
                    }
                    renderItem={({ item }) => (
                        <View style={styles.card}>

                            <View style={styles.cardAvatar}>
                                <Text style={styles.cardAvatarText}>
                                    {item?.name?.charAt(0) || "?"}
                                </Text>
                            </View>

                            <View style={styles.cardInfo}>
                                <Text style={styles.name}>
                                    {item?.name || "Unknown"}
                                </Text>

                                <Text style={styles.email}>
                                    {item?.email || "-"}
                                </Text>

                                <Text style={styles.phone}>
                                    {item?.phone || "-"}
                                </Text>
                            </View>

                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>#{item.id}</Text>
                            </View>

                        </View>
                    )}
                />
            </View>
        </>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#FFFFFF",
        paddingTop: Platform.OS === "ios" ? 48 : 24,
        width: "100%",
    },

    center: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        gap: 14,
    },

    loadingText: {
        fontSize: 14,
        color: "#6B7280",
        fontWeight: "600",
        letterSpacing: 0.2,
    },

    hero: {
        alignItems: "center",
        marginBottom: 18,
        paddingHorizontal: 24,
    },

    heroTitle: {
        marginTop: 12,
        fontSize: 32,
        fontWeight: "800",
        color: "#111827",
        letterSpacing: -0.8,
    },

    heroSubtitle: {
        fontSize: 15,
        color: "#6B7280",
        marginTop: 4,
        textAlign: "center",
    },

    listContent: {
        paddingHorizontal: 22,
        paddingBottom: 40,
        paddingTop: 10,
    },

    card: {
        flexDirection: "row",
        alignItems: "center",

        backgroundColor: "#FAFAFB",

        borderWidth: 1,
        borderColor: "#F1F5F9",
        borderRadius: 16,

        padding: 18,
        marginBottom: 14,

        gap: 16,

        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 6,
        elevation: 2,
    },

    cardAvatar: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: "#111827",

        justifyContent: "center",
        alignItems: "center",

        flexShrink: 0,
    },

    cardAvatarText: {
        fontSize: 18,
        fontWeight: "800",
        color: "#FFFFFF",
    },

    cardInfo: {
        flex: 1,
        gap: 3,
    },

    name: {
        fontSize: 16,
        fontWeight: "700",
        color: "#111827",
        letterSpacing: -0.2,
    },

    email: {
        fontSize: 14,
        color: "#4F46E5",
        fontWeight: "600",
    },

    phone: {
        fontSize: 13,
        color: "#6B7280",
        fontWeight: "500",
    },

    badge: {
        backgroundColor: "#111827",
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 6,
        minWidth: 44,
        alignItems: "center",
        justifyContent: "center",
    },

    badgeText: {
        fontSize: 12,
        fontWeight: "700",
        color: "#FFFFFF",
    },

});
