import React, {
    useState,
    useCallback,
    useEffect,
    useContext
} from 'react';
import { GiftedChat } from 'react-native-gifted-chat';
import {
    collection,
    addDoc,
    orderBy,
    query,
    onSnapshot,
    getDoc
} from 'firebase/firestore';
import { db } from '../../firebase';
import { StateContext } from '../../StateContext';


export default function ChatScreen({ navigation, route }) {
    const { location } = route.params
    const state = useContext(StateContext)

    const [messages, setMessages] = useState([]);
    var [currentUser, setCurrentUser] = useState(null);

    useEffect(() => {
        const collectionRef = collection(db, location || 'chats');
        const q = query(collectionRef, orderBy('createdAt', 'desc'));

        const unsubscribe = onSnapshot(q, querySnapshot => {
            console.log('querySnapshot unsusbscribe');
            setMessages(
                querySnapshot.docs.map(doc => ({
                    _id: doc.data()._id,
                    createdAt: doc.data().createdAt.toDate(),
                    text: doc.data().text,
                    user: doc.data().user
                }))
            );
        });
        return unsubscribe;
    }, []);
    useEffect(() => {
        tmp = async () => {
            // HACK: Needs full testing
            const doc = await getDoc(state.ref)
            setCurrentUser(doc)
        }
        tmp()
    })

    const onSend = useCallback((messages = []) => {
        setMessages(previousMessages =>
            GiftedChat.append(previousMessages, messages)
        );
        // setMessages([...messages, ...messages]);
        const { _id, createdAt, text, user } = messages[0];
        addDoc(collection(db, location || 'chats'), {
            _id,
            createdAt,
            text,
            user
        });
    }, []);

    return (
        // <>
        //   {messages.map(message => (
        //     <Text key={message._id}>{message.text}</Text>
        //   ))}
        // </>
        <GiftedChat
            messages={messages}
            showAvatarForEveryMessage={false}
            showUserAvatar={false}
            onSend={onSend}
            messagesContainerStyle={{
                backgroundColor: '#fff'
            }}
            textInputStyle={{
                backgroundColor: '#fff',
                borderRadius: 20,
            }}
            user={{
                // This will likely make the code refresh once more
                _id: currentUser ? currentUser.id : null,
                avatar: 'https://i.pravatar.cc/300'
            }}
        />
    );
}
