import React from "react";
import { View, StyleSheet, Text, Pressable, Modal } from "react-native";
import { Image } from "expo-image";
import { colors } from "../constants/colors";
import { windowHeight, windowWidth } from "../constants/responsive";

const UpdateModal = ({ updateDetail, closeModal, downloadApp }) => {
    return (
        <>
            <Modal
                visible={updateDetail.isUpdate}
                onRequestClose={closeModal}
                modalBoxWrap={styles.modalBoxWrap}
                wrap={styles.wrap}
                onBackButtonPress={() => {
                    !updateDetail.isForceUpdate ? closeModal() : null;
                }}
                onSwipeComplete={() => {}}
                onBackdropPress={() => {}}
            >
                <View style={{ marginTop: 30 }}>
                    <Image
                        source={require("../../assets/update.png")}
                        style={{
                            width: "100%",
                            height: windowWidth - 20,
                            resizeMode: "contain",
                        }}
                    />
                </View>
                <View style={{ alignItems: "center", padding: 15 }}>
                    <Text
                        style={{
                            fontSize: 18,
                            fontFamily: "PoppinsBold",
                            color: colors.FONT_PRIMARY,
                        }}
                    >
                        We Have a New Update !
                    </Text>
                    <Text
                        style={{
                            fontSize: 12,
                            fontFamily: "Poppins",
                            color: colors.FONT_PRIMARY,
                        }}
                    >
                        version {updateDetail.version} is available
                    </Text>
                    <Text
                        style={{
                            color: colors.FONT_PRIMARY,
                            textAlign: "center",
                            padding: 10,
                            fontSize: 13,
                            fontFamily: "Poppins",
                        }}
                    >
                        We have added lots of new features and fixed some bugs
                        to make your experience as smooth as possible
                    </Text>
                    <Pressable
                        style={{
                            backgroundColor: colors.PRIMARY_COLOR,
                            borderRadius: 5,
                            marginTop: 30,
                        }}
                        onPress={downloadApp}
                    >
                        <Text
                            style={{
                                color: colors.FONT_WHITE,
                                textAlign: "center",
                                paddingHorizontal: 15,
                                paddingVertical: 12,
                                fontSize: 14,
                                fontFamily: "PoppinsBold",
                            }}
                        >
                            UPDATE NOW
                        </Text>
                    </Pressable>
                    {!updateDetail.isForceUpdate ? (
                        <Pressable
                            style={{ borderRadius: 5, marginVertical: 15 }}
                            onPress={closeModal}
                        >
                            <Text
                                style={{
                                    color: colors.FONT_SECONDORY,
                                    textAlign: "center",
                                    paddingHorizontal: 15,
                                    paddingVertical: 12,
                                    fontSize: 14,
                                    fontFamily: "PoppinsBold",
                                }}
                            >
                                NOT NOW
                            </Text>
                        </Pressable>
                    ) : null}
                </View>
            </Modal>
        </>
    );
};

const styles = StyleSheet.create({
    modalBoxWrap: {
        position: "absolute",
        backgroundColor: colors.BACKGROUND,
        zIndex: 900,
        marginLeft: 0,
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center",
        bottom: -20,
        height: windowHeight,
        width: windowWidth,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
    wrap: {
        flex: 1,
        zIndex: 999,
        position: "relative",
        backgroundColor: "rgba(255,255,255, 1)",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        height: "100%",
        width: "100%",
    },
});

export default UpdateModal;
