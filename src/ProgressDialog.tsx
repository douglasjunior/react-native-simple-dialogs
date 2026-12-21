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

import React from 'react';
import {
  View,
  ActivityIndicator,
  Text,
  StyleProp,
  TextStyle,
  ActivityIndicatorProps,
} from 'react-native';

import Dialog, {DialogPropsType, dialogDefaultProps} from './Dialog';

export type ProgressDialogPropsType = DialogPropsType & {
  /** Message shown in the progress dialog */
  message?: React.ReactNode;
  /** Custom text style for message */
  messageStyle?: StyleProp<TextStyle>;
  /** The foreground color of the spinner */
  activityIndicatorColor?: ActivityIndicatorProps['color'];
  /** Size of the indicator. Number only supported on Android */
  activityIndicatorSize?: ActivityIndicatorProps['size'];
  /** Custom style for the activity indicator */
  activityIndicatorStyle?: ActivityIndicatorProps['style'];
};

const ProgressDialog = (props: ProgressDialogPropsType): React.JSX.Element => {
  const {
    message,
    messageStyle,
    activityIndicatorColor,
    activityIndicatorSize,
    activityIndicatorStyle,
    ...others
  } = {
    ...dialogDefaultProps,
    ...props,
  };

  return (
    <Dialog {...others}>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <ActivityIndicator
          animating={true}
          color={activityIndicatorColor}
          size={activityIndicatorSize}
          style={activityIndicatorStyle}
        />
        <Text
          style={[
            {marginLeft: 20, fontSize: 18, color: '#00000089'},
            messageStyle,
          ]}>
          {message}
        </Text>
      </View>
    </Dialog>
  );
};

export default ProgressDialog;
