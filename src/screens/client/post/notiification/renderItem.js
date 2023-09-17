import React from 'react'
import { Image, View, Text, TouchableOpacity } from 'react-native'

import { fontSize, moderateScale, verticalScale } from '../../../../constants/responsive'
import moment from 'moment'
import styles from './styles'

const RenderItem = (props) => {
    const { item, index } = props

    return (
        <TouchableOpacity style={styles.cellContainer}>
            <Image resizeMode='cover' style={styles.userImageStyle} source={{ uri: item.otherData.userData.profilePicture }} />
            <View style={styles.otherContainer}>

                <Text style={styles.messageTextStyle} numberOfLines={2}>{item.message}</Text>
                <Text style={styles.timeTextStyle} numberOfLines={2}>{moment(item.created).fromNow(true)}</Text>

            </View>
        </TouchableOpacity>
    )
}

export default RenderItem