import { View, Text, BackHandler, Alert } from "react-native";
import BackButton from "../components/CustomeBackButton";

export default function PdfScreen() {
    return (
        <View style={{ flex: 1, padding: 20 }}>
            <BackButton navigation={navigation} />

            <Text>PDF Screen</Text>
        </View>
    );
}