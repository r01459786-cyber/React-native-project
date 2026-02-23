import React from "react";
import { TouchableOpacity, Text } from "react-native";

export default function BackButton({ navigation }) {
    return (
        <TouchableOpacity
            onPress={() => navigation?.goBack()}
            style={{
                paddingVertical: 14,
                paddingHorizontal: 24,
                backgroundColor: "#111827",
                borderRadius: 12,
                alignSelf: "flex-start",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 15,
            }}
        >
            <Text
                style={{
                    color: "#FFFFFF",
                    fontSize: 14,
                    fontWeight: "700",
                }}
            >
                ← Back
            </Text>
        </TouchableOpacity>
    );
}