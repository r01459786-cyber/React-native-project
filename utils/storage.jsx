import AsyncStorage from "@react-native-async-storage/async-storage";

/* Save Data */
export const saveUserData = async (data) => {
    try {
        await AsyncStorage.setItem(
            "userData",
            JSON.stringify(data)
        );
    } catch (error) {
        console.log("Save Error:", error);
    }
};

/* Get Data */
export const getUserData = async () => {
    try {
        const data = await AsyncStorage.getItem("userData");

        return data ? JSON.parse(data) : null;

    } catch (error) {
        console.log("Get Error:", error);
        return null;
    }
};

/* Remove Data */
export const removeUserData = async () => {
    try {
        await AsyncStorage.removeItem("userData");
    } catch (error) {
        console.log("Remove Error:", error);
    }
};