/**
 * MIT License
 *
 * Copyright (c) 2017 Douglas Nassif Roma Junior
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

import {useState} from 'react';
import {
  Alert,
  Button,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  Dialog,
  ProgressDialog,
  ConfirmDialog,
} from 'react-native-simple-dialogs';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: '#F5FCFF',
    flex: 1,
    justifyContent: 'center',
  },
  welcomeText: {
    fontSize: 20,
    margin: 10,
    textAlign: 'center',
  },
  exampleText: {
    fontSize: 20,
    marginBottom: 25,
    textAlign: 'center',
  },
  instructionsText: {
    color: '#333333',
    fontSize: 16,
    marginBottom: 40,
    textAlign: 'center',
  },
});

function AppContent() {
  const insets = useSafeAreaInsets();

  const [showDialog, setShowDialog] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showProgress, setShowProgress] = useState(false);

  const openDialog = (show: boolean) => {
    setShowDialog(show);
  };

  const openConfirm = (show: boolean) => {
    setShowConfirm(show);
  };

  const openProgress = () => {
    setShowProgress(true);

    setTimeout(() => {
      setShowProgress(false);
    }, 4000);
  };

  const optionYes = () => {
    openConfirm(false);

    // Yes, this is a workaround :(
    // Why? See this https://github.com/facebook/react-native/issues/10471
    setTimeout(() => {
      Alert.alert('The YES Button touched!');
    }, 300);
  };

  const optionNo = () => {
    openConfirm(false);

    // Yes, this is a workaround :(
    // Why? See this https://github.com/facebook/react-native/issues/10471
    setTimeout(() => {
      Alert.alert('The NO Button touched!');
    }, 300);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.welcomeText}>
        Welcome to React Native Simple Dialogs!
      </Text>
      <Text style={styles.exampleText}>Examples</Text>
      <Text style={styles.instructionsText}>
        To get started, touch on the buttons
      </Text>

      <Button onPress={() => openDialog(true)} title="Custom Dialog" />

      <View style={{height: 40}} />

      <Button onPress={() => openConfirm(true)} title="Confirm Dialog" />

      <View style={{height: 40}} />

      <Button onPress={openProgress} title="Progress Dialog" />

      <Dialog
        supportedOrientations={['landscape', 'landscape']}
        safeAreaInsets={insets}
        title="Custom Dialog"
        animationType="fade"
        contentStyle={{
          alignItems: 'center',
          justifyContent: 'center',
        }}
        onTouchOutside={() => openDialog(false)}
        visible={showDialog}>
        <Image
          source={{
            uri: 'https://reactnative.dev/img/tiny_logo.png',
          }}
          style={{
            width: 99,
            height: 87,
            backgroundColor: 'black',
            marginTop: 10,
            resizeMode: 'contain',
          }}
        />
        <Text style={{marginVertical: 30, color: 'black'}}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </Text>
        <Button onPress={() => openDialog(false)} title="CLOSE" />
      </Dialog>

      <ConfirmDialog
        supportedOrientations={['landscape', 'landscape']}
        safeAreaInsets={insets}
        title="Confirm Dialog"
        message="Are you sure about that?"
        onTouchOutside={() => openConfirm(false)}
        visible={showConfirm}
        negativeButton={{
          title: 'NO',
          onPress: optionNo,
          disabled: false,
          titleStyle: {
            color: 'blue',
            colorDisabled: 'aqua',
          },
          style: {
            backgroundColor: 'transparent',
            backgroundColorDisabled: 'transparent',
          },
        }}
        positiveButton={{
          title: 'YES',
          onPress: optionYes,
        }}
      />

      <ProgressDialog
        supportedOrientations={['landscape', 'landscape']}
        safeAreaInsets={insets}
        title="Progress Dialog"
        activityIndicatorColor="blue"
        activityIndicatorSize="large"
        animationType="slide"
        message="Please, wait..."
        visible={showProgress}
      />
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <AppContent />
    </SafeAreaProvider>
  );
}
