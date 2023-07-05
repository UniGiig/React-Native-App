import { useContext, useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, Pressable, Alert } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { styled } from 'nativewind';
import { SetStateContext, StateContext } from '../../StateContext';
import { FieldPath, collection, doc, getDoc, getDocs, limit, orderBy, query, where } from 'firebase/firestore';
import { db } from '../../firebase';
const StyledView = styled(View);
const StyledImage = styled(Image);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable)

const data = [
    {
        title: "John P.",
        description: "Interior Painting - San Francisco",
        lastMessage: "Hi, I was hoping we could...",
        isNew: true,
        profilePictureURL: "https://tecdn.b-cdn.net/wp-content/uploads/2020/06/vertical.jpg"
    }
]

export default function InboxScreen({ navigation }) {
    const state = useContext(StateContext)
    const setState = useContext(SetStateContext)
    const [data, setData] = useState([])
    const [currentUser, setCurrentUser] = useState()

    useEffect(() => {
        tmp = async () => {
            const currentUser = await getDoc(state.ref)
            setCurrentUser(currentUser)
            const collectionRef = collection(db, 'jobs');
            const q = query(collectionRef, where('chats', 'array-contains', currentUser.id), orderBy('date', 'asc'));
            const d = await getDocs(q)

            const promises = d.docs.map(async (data) => {
                const chatURL = `/jobs/${data.id}/students/${currentUser.id}/chat`;
                const chatSnapshot = await getDocs(collection(db, chatURL), orderBy('createdAt'), limit(1));
                const lastMessage = chatSnapshot.docs[0].data().text;
          
                return {
                  ...data.data(),
                  id: data.id,
                  lastMessage
                };
              });

            const final = await Promise.all(promises)
            // console.log(final[0].date);
            setData(final)
        }
        tmp()
    }, []);

    return (
      <ScrollView>
      {data.map((item, index) => {
          return (
          <StyledPressable style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }} key={item.id} onPress={() => {
                setState({
                    ...state,
                    location: `/jobs/${item.id}/students/${currentUser.id}/chat`
                })
                navigation.navigate('Chat')
            }}>
            <StyledView
              className="w-full lg:max-w-full lg:flex"
              style={{ borderBottom: "0.5px solid gray" }}
            >
              <StyledView className={"flex flex-row items-center p-4 bg-white border-b-2 border-black " + (item.isNew ? 'border-t-2' : '')}>
                <StyledView
                  className="basis-1/7 m-4"
                >
                  <StyledImage
                    className="h-12 w-12 rounded-full object-cover"
                    source={{
                      uri: item.profilePictureURL,
                    }}
                    alt="Profile Picture"
                  />
                </StyledView>
                <StyledView className="basis-3/4">
                  <StyledText className="text-xl font-semibold text-gray-900">{item.title}&nbsp;
                    {item.isNew && (
                        <StyledText
                            className="bg-green-100 text-green-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-green-400 border border-green-400"
                            style={{ paddingTop: 5 }}
                            >
                            NEW
                        </StyledText>
                    )}
                  </StyledText>
                  <StyledText className="text-xs text-neutral-500 dark:text-neutral-300">
                    {item.description}
                  </StyledText>
                  <StyledText className="mb-4 text-sm text-neutral-600 dark:text-neutral-200">
                    {item.lastMessage}
                  </StyledText>
                </StyledView>
                <StyledPressable
                  className="basis-1/7 m-4"
                  onPress={() => {
                    setState({
                        ...state,
                        tmpData: item
                    })
                    navigation.navigate("Home Stack", {
                        screen: 'Review',
                        initial: false
                    })
                  }}
                >
                  <FontAwesome style={{marginLeft: -75}} name="check-circle" size={52} color="green" />
                </StyledPressable>
              </StyledView>
            </StyledView>
          </StyledPressable>)
        })}
      </ScrollView>
    );
}
