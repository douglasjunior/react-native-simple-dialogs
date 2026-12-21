#!/bin/bash

rm -rf ../node_modules/
rm -rf node_modules/
rm -rf ios/Pods/
yarn install
rm -rf node_modules/react-native-simple-dialogs/Sample/ 
rm -rf node_modules/react-native-simple-dialogs/.git/

npx -y pod-install
