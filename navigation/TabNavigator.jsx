import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import CameraScreen from "../screens/CameraScreen";
import BarcodeScreen from "../screens/BarcodeScreen";
import SQLiteScreen from "../screens/SQLiteScreen";
import LocationScreen from "../screens/LocationScreen";
import ApiListScreen from "../screens/ApiListScreen";
import FirebaseScreen from "../screens/FirebaseScreen";
import PdfScreen from "../screens/PdfScreen";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
    return (
        <Tab.Navigator initialRouteName="PDF" screenOptions={{ headerShown: false }}>
            <Tab.Screen name="Camera" component={CameraScreen} />
            <Tab.Screen name="Barcode" component={BarcodeScreen} />
            <Tab.Screen name="Database" component={SQLiteScreen} />
            <Tab.Screen name="Location" component={LocationScreen} />
            <Tab.Screen name="API List" component={ApiListScreen} />
            <Tab.Screen name="Firebase" component={FirebaseScreen} />
            <Tab.Screen name="PDF" component={PdfScreen} />
        </Tab.Navigator>
    );
}