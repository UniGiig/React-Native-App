import React from 'react'
import { Image, View, Text, TouchableOpacity } from 'react-native'

import { fontSize, moderateScale, verticalScale } from '../../../../constants/responsive'
import moment from 'moment'

const RenderItem = (props) => {
    const { item, index } = props

    return (
        <TouchableOpacity style={{
            backgroundColor: 'white',
            borderRadius: 8,
            flexDirection: "row",


            shadowColor: "#000",
            shadowOffset: {
                width: 0,
                height: 2,
            },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,

            elevation: 5,
            padding: verticalScale(10), marginHorizontal: moderateScale(20), marginTop: verticalScale(15), width: undefined, alignSelf: "stretch", backgroundColor: "white"
        }}>
            <Image resizeMode='cover' style={{ backgroundColor: 'gray', height: verticalScale(40), width: moderateScale(40), borderRadius: moderateScale(40) / 2 }} source={{ uri: item.otherData.userData.profilePicture }} />
            <View style={{ flex: 1 }}>

                <Text style={{ fontWeight: '400', lineHeight: fontSize(15), flexShrink: 1, paddingHorizontal: moderateScale(20), fontSize: fontSize(12) }} numberOfLines={2}>{item.message}</Text>
                <Text style={{ marginTop: verticalScale(6), fontWeight: '300', lineHeight: fontSize(12), flexShrink: 1, paddingHorizontal: moderateScale(20), fontSize: fontSize(10) }} numberOfLines={2}>{ moment(item.created).fromNow(true)}</Text>

            </View>
        </TouchableOpacity>
    )
}

export default RenderItem