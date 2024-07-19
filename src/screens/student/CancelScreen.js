import {
    View,
    Text,
    TextInput,
    Pressable,
    ScrollView,
    ActivityIndicator,
} from "react-native";
import { fontSize } from "../../constants/responsive";
import { useDispatch, useSelector } from "react-redux";
import apis from "../../api_services/apis";
import { endpoints } from "../../api_services/endpoints";
import { useState } from "react";
import Toast from "react-native-root-toast";
import {
    updateOtherGigsIfNecessary,
    updateScheduledGigs,
} from "../../redux/reducers/studentDataReducer";

export default function CancelScreen({
    route: {
        params: { _id: gigId },
    },
    navigation,
}) {
    const dispatch = useDispatch();
    const [description, setDescription] = useState("");
    const token = useSelector(state => state.auth.token);
    const [isLoading, setLoading] = useState(false);
    const submit = () => {
        if (!description) {
            Toast.show("Please enter reason for cancellation");
            return;
        }
        setLoading(true);
        apis.putApiCall(
            endpoints.student.cancel,
            { Id: gigId, reason: description },
            token,
            () => {
                setLoading(false);
                Toast.show("Gig successfully cancelled", {
                    duration: Toast.durations.LONG,
                });
                dispatch(updateOtherGigsIfNecessary);
                dispatch(updateScheduledGigs);
                navigation.goBack();
            },
            err => {
                setLoading(false);
                navigation.goBack();
            }
        );
    };

    return (
        <>
            <ScrollView>
                <View style={{ marginTop: "6%" }}>
                    <Text
                        style={{
                            fontSize: fontSize(17),
                            color: "#263238",
                            fontFamily: "Poppins",
                            lineHeight: 29,
                            letterSpacing: 0.17,
                            textAlign: "center",
                            width: "70%",
                            alignSelf: "center",
                        }}
                    >
                        Are you sure you want to cancel it?
                    </Text>
                    <View style={{ width: "80%", alignSelf: "center" }}>
                        <Text
                            style={{
                                fontSize: 15,
                                fontFamily: "Poppins",
                                lineHeight: 19.5,
                                marginTop: "4%",
                                marginLeft: "2%",
                            }}
                        >
                            Reason for cancellation
                        </Text>

                        <TextInput
                            style={{
                                alignSelf: "center",
                                height: 226,
                                width: "100%",
                                borderRadius: 8,
                                borderWidth: 1,
                                borderStyle: "solid",
                                borderColor: "rgba(0, 0, 0, 0.22)",
                                marginTop: 15,
                            }}
                            value={description}
                            onChangeText={setDescription}
                            placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                            multiline={true}
                        />
                    </View>
                    <Pressable
                        style={{
                            paddingVertical: 10,
                            width: "80%",
                            backgroundColor: "rgba(238, 75, 27, 1)",
                            alignSelf: "center",
                            alignItems: "center",
                            borderRadius: 11,
                            marginTop: "5%",
                        }}
                        onPress={submit}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <ActivityIndicator
                                style={{ height: 30, width: 30 }}
                            />
                        ) : (
                            <Text
                                style={{
                                    fontSize: fontSize(17),
                                    fontFamily: "PoppinsSemiBold",
                                    alignItems: "center",
                                    color: "#FFF",
                                }}
                            >
                                Yes, Cancel
                            </Text>
                        )}
                    </Pressable>

                    <Pressable
                        style={{
                            paddingVertical: 10,
                            width: "80%",
                            backgroundColor: "rgba(255, 255, 255, 1)",
                            borderColor: "rgba(0, 0, 0, 0.45)",
                            alignSelf: "center",
                            alignItems: "center",
                            borderRadius: 11,
                            marginTop: "5%",
                            borderWidth: 1,
                        }}
                        onPress={() => navigation.goBack()}
                    >
                        <Text
                            style={{
                                fontSize: fontSize(17),
                                fontFamily: "PoppinsSemiBold",
                                alignItems: "center",
                                color: "rgba(38, 50, 56, 0.58)",
                            }}
                        >
                            No, Don't cancel
                        </Text>
                    </Pressable>
                </View>
            </ScrollView>
        </>
    );
}
