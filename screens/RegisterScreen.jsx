import { useRef, useState, useCallback } from "react";
import Toast from "react-native-toast-message";
import { saveUserData } from "../utils/storage";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Keyboard,
    StatusBar,
    Platform,
} from "react-native";

import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { Formik } from "formik";
import * as Yup from "yup";

/* Validation Schema */
const validationSchema = Yup.object().shape({
    name: Yup.string().trim().min(3).required("Name is required"),
    email: Yup.string().trim().email().required("Email is required"),
    phone: Yup.string()
        .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
        .required("Phone is required"),
    password: Yup.string()
        .min(8)
        .matches(/[A-Z]/)
        .matches(/[a-z]/)
        .matches(/\d/)
        .matches(/[@$!%*?&]/)
        .required("Password is required"),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords do not match")
        .required("Confirm password is required"),
});

/* Screen */
export default function RegistrationScreen({ navigation }) {

    const emailRef = useRef(null);
    const phoneRef = useRef(null);
    const passwordRef = useRef(null);
    const confirmRef = useRef(null);

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    /* Handle Register */
    const handleRegister = useCallback(async (values, formikHelpers) => {

        const { resetForm, setSubmitting } = formikHelpers;

        Keyboard.dismiss();
        setSubmitting(true);

        try {

            await saveUserData(values);

            Toast.show({
                type: "success",
                text1: "Registration Successful",
            });

            navigation.replace("MainTabs");

            resetForm();

        } catch (error) {
            console.log("Registration Error:", error);

        } finally {
            setSubmitting(false);
        }

    }, [navigation]);

    return (
        <>
            <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />

            <KeyboardAwareScrollView
                style={styles.screen}
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled"
                enableOnAndroid
                extraScrollHeight={20}
            >

                <View style={styles.hero}>
                    <Text style={styles.heroTitle}>Create Account</Text>
                    <Text style={styles.heroSubtitle}>
                        Fill in the details to get started
                    </Text>
                </View>

                <View style={styles.card}>
                    <Formik
                        initialValues={{
                            name: "",
                            email: "",
                            phone: "",
                            password: "",
                            confirmPassword: "",
                        }}
                        validationSchema={validationSchema}
                        onSubmit={handleRegister}
                    >

                        {({
                            handleChange,
                            handleBlur,
                            handleSubmit,
                            values,
                            errors,
                            touched,
                            isSubmitting,
                        }) => (

                            <>
                                {/* Name */}
                                <Text style={styles.label}>Full Name</Text>

                                <TextInput
                                    style={[
                                        styles.input,
                                        touched.name && errors.name && styles.inputError
                                    ]}
                                    placeholder="Enter your full name"
                                    value={values.name}
                                    onChangeText={handleChange("name")}
                                    onBlur={handleBlur("name")}
                                    returnKeyType="next"
                                    autoCapitalize="words"
                                    onSubmitEditing={() => emailRef.current?.focus()}
                                />

                                {touched.name && errors.name && (
                                    <Text style={styles.error}>⚠ {errors.name}</Text>
                                )}

                                {/* Email */}
                                <Text style={styles.label}>Email Address</Text>

                                <TextInput
                                    ref={emailRef}
                                    style={[
                                        styles.input,
                                        touched.email && errors.email && styles.inputError
                                    ]}
                                    placeholder="Enter your email"
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    value={values.email}
                                    onChangeText={handleChange("email")}
                                    onBlur={handleBlur("email")}
                                    returnKeyType="next"
                                    onSubmitEditing={() => phoneRef.current?.focus()}
                                />

                                {touched.email && errors.email && (
                                    <Text style={styles.error}>⚠ {errors.email}</Text>
                                )}

                                {/* Phone */}
                                <Text style={styles.label}>Phone Number</Text>

                                <TextInput
                                    ref={phoneRef}
                                    style={[
                                        styles.input,
                                        touched.phone && errors.phone && styles.inputError
                                    ]}
                                    placeholder="Enter 10-digit number"
                                    keyboardType="phone-pad"
                                    maxLength={10}
                                    value={values.phone}
                                    onChangeText={handleChange("phone")}
                                    onBlur={handleBlur("phone")}
                                    returnKeyType="next"
                                    onSubmitEditing={() => passwordRef.current?.focus()}
                                />

                                {touched.phone && errors.phone && (
                                    <Text style={styles.error}>⚠ {errors.phone}</Text>
                                )}

                                {/* Password */}
                                <Text style={styles.label}>Password</Text>

                                <View style={[
                                    styles.passwordBox,
                                    touched.password && errors.password && styles.inputError
                                ]}>

                                    <TextInput
                                        ref={passwordRef}
                                        style={styles.passwordInput}
                                        placeholder="Create a strong password"
                                        secureTextEntry={!showPassword}
                                        value={values.password}
                                        onChangeText={handleChange("password")}
                                        onBlur={handleBlur("password")}
                                        returnKeyType="next"
                                        autoCapitalize="none"
                                        onSubmitEditing={() => confirmRef.current?.focus()}
                                    />

                                    <TouchableOpacity
                                        onPress={() => setShowPassword(p => !p)}
                                    >
                                        <Text style={styles.showText}>
                                            {showPassword ? "Hide" : "Show"}
                                        </Text>
                                    </TouchableOpacity>

                                </View>

                                {touched.password && errors.password && (
                                    <Text style={styles.error}>⚠ {errors.password}</Text>
                                )}

                                {/* Confirm Password */}
                                <Text style={styles.label}>Confirm Password</Text>

                                <View style={[
                                    styles.passwordBox,
                                    touched.confirmPassword &&
                                    errors.confirmPassword &&
                                    styles.inputError
                                ]}>

                                    <TextInput
                                        ref={confirmRef}
                                        style={styles.passwordInput}
                                        placeholder="Re-enter password"
                                        secureTextEntry={!showConfirm}
                                        value={values.confirmPassword}
                                        onChangeText={handleChange("confirmPassword")}
                                        onBlur={handleBlur("confirmPassword")}
                                        returnKeyType="done"
                                        onSubmitEditing={handleSubmit}
                                    />

                                    <TouchableOpacity
                                        onPress={() => setShowConfirm(p => !p)}
                                    >
                                        <Text style={styles.showText}>
                                            {showConfirm ? "Hide" : "Show"}
                                        </Text>
                                    </TouchableOpacity>

                                </View>

                                {touched.confirmPassword && errors.confirmPassword && (
                                    <Text style={styles.error}>⚠ {errors.confirmPassword}</Text>
                                )}

                                {/* Button */}
                                <TouchableOpacity
                                    style={[
                                        styles.button,
                                        isSubmitting && styles.buttonDisabled
                                    ]}
                                    onPress={handleSubmit}
                                    disabled={isSubmitting}
                                >
                                    <Text style={styles.buttonText}>
                                        {isSubmitting ? "Registering..." : "Create Account"}
                                    </Text>
                                </TouchableOpacity>

                            </>
                        )}

                    </Formik>
                </View>

            </KeyboardAwareScrollView>
        </>
    );
}

const styles = StyleSheet.create({

    screen: {
        flex: 1,
        backgroundColor: "#FFFFFF",
        width: "100%",
    },

    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingTop: Platform.OS === "ios" ? 48 : 24,
        paddingBottom: 40,
    },

    hero: {
        alignItems: "center",
        marginBottom: 22,
    },

    heroTitle: {
        fontSize: 34,
        fontWeight: "800",
        color: "#111827",
        letterSpacing: -0.8,
        marginBottom: 6,
    },

    heroSubtitle: {
        fontSize: 15,
        color: "#6B7280",
        textAlign: "center",
        lineHeight: 20,
    },

    card: {
        width: "100%",
    },

    label: {
        fontSize: 14,
        fontWeight: "600",
        color: "#374151",
        marginBottom: 8,
        letterSpacing: 0.2,
    },

    input: {
        backgroundColor: "#FAFAFB",
        borderWidth: 1,
        borderColor: "#F1F5F9",
        paddingVertical: 15,
        paddingHorizontal: 16,
        borderRadius: 14,
        fontSize: 15.5,
        color: "#111827",
        marginBottom: 6,
    },

    inputError: {
        borderColor: "#FECACA",
        backgroundColor: "#FEF2F2",
    },

    passwordBox: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FAFAFB",
        borderWidth: 1,
        borderColor: "#F1F5F9",
        borderRadius: 14,
        paddingHorizontal: 16,
        marginBottom: 6,
    },

    passwordInput: {
        flex: 1,
        paddingVertical: 15,
        fontSize: 15.5,
        color: "#111827",
    },

    showText: {
        color: "#4F46E5",
        fontWeight: "700",
        fontSize: 14,
    },

    error: {
        color: "#EF4444",
        fontSize: 13,
        marginTop: 4,
        marginBottom: 14,
        fontWeight: "500",
    },

    button: {
        backgroundColor: "#111827",
        paddingVertical: 18,
        borderRadius: 14,
        alignItems: "center",
        marginTop: 14,
        width: "100%",
    },

    buttonDisabled: {
        backgroundColor: "#9CA3AF",
    },

    buttonText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "700",
        letterSpacing: 0.3,
    },

    loginRow: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 26,
        alignItems: "center",
    },

    loginHint: {
        fontSize: 15,
        color: "#6B7280",
    },

    loginLink: {
        fontSize: 15,
        color: "#4F46E5",
        fontWeight: "700",
        marginLeft: 4,
    },

    terms: {
        textAlign: "center",
        fontSize: 13,
        color: "#4F46E5",
        marginTop: 32,
        lineHeight: 20,
    },

    termsLink: {
        textDecorationLine: "underline",
    },

});