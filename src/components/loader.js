//Overlay ActivityIndicator / Progress Bar / Loading Spinner in React Native
//https://aboutreact.com/overlay-activityindicator-progress-bar-loading-spinner-in-react-native/

//import React in our code
import React, { useState } from 'react';

//import all the components we are going to use
import { SafeAreaView, Text, View, StyleSheet, Button } from 'react-native';

import Spinner from 'react-native-loading-spinner-overlay';
import { fontSize } from '../constants/responsive';
import { useSelector } from 'react-redux';

const Loader = () => {
    const isLoading = useSelector(state => state.auth.isLoading)
    
  return (


        <Spinner
         
          visible={isLoading}
        
          textContent={'Loading...'}
         
          textStyle={styles.spinnerTextStyle}
        />
       
        

    
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    textAlign: 'center',
zIndex:400,
    backgroundColor: '#ecf0f1',

  },
  spinnerTextStyle: {
    color: '#FFF',
    fontSize:fontSize(15)
  },
});

export default Loader;
