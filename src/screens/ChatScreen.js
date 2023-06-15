import React, {useState} from "react";
import { Platform, KeyboardAvoidingView, SafeAreaView } from "react-native";
import { GiftedChat } from "react-native-gifted-chat";
import Fire from "../Fire";
import { collection, onSnapshot } from "firebase/firestore";


export default function ChatScreen({ navigation }) {
    const [messages, setMessages] = useState([])

    // get user() {
    //     return {
    //         _id: Fire.uid,
    //         name: navigation.state.params.name
    //     };
    // }

    function componentDidMount() {
        // Fire.get(message => {
        //     setMessages(GiftedChat.append(previous.messages, message))
        // });
        onSnapshot(collection(db, "chat"), snapshot => {
            tmp = []
            snapshot.forEach(doc => {
                data = doc.data()
                tmp.push({
                    id: doc.id,
                    createdAt: data.createdAt,
                    text: data.text,
                    user: data.user
                })
            })
        })
    }

    function sendMessage() {
        console.log("Can't implement, need params")
    }
    

    const chat = <GiftedChat messages={this.state.messages} onSend={sendMessage}/>;
    
    if (Platform.OS === "android") {
        return (
            <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding" keyboardVerticalOffset={30} enabled>
                {chat}
            </KeyboardAvoidingView>
        );
    }

    return (<SafeAreaView style={{ flex: 1 }}>{chat}</SafeAreaView>)

}
