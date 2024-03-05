import React from 'react'
import { Image, View, Text, TouchableOpacity } from 'react-native'
import moment from 'moment'
import styles from './styles'
import constants from '../../../../constants/constants'
import { readNotificationAPIRequest } from '../../../../redux/action/notificationAction'
import { useDispatch } from 'react-redux'

const RenderItem = props => {
    const { item, index } = props
    const dispatch = useDispatch();
    const handleReadNotification = () => {
        if (!item?.isRead) {
            dispatch(readNotificationAPIRequest(item?._id));
        }
    }

    return (
        <TouchableOpacity style={[styles.cellContainer, {backgroundColor: item?.isRead ? '#fff' : '#fce0d9'}]} onPress={handleReadNotification}>
            <Image resizeMode='cover' style={styles.userImageStyle} source={(item?.otherData?.userData ? { uri: item.otherData.userData.profilePicture } : constants.defaultProfilePic)} />
            <View style={styles.otherContainer}>

                <Text style={styles.messageTextStyle} numberOfLines={2}>{item.message}</Text>
                <Text style={styles.timeTextStyle} numberOfLines={2}>{moment(item.created).fromNow(true)}</Text>

            </View>
        </TouchableOpacity>
    )
}

export default RenderItem
