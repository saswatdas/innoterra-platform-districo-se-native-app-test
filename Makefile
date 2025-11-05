.PHONY:
.DEFAULT_GOAL: guide

guide:
	@echo "please pass correct target name"

install:
	@npm install

installx:
	rm package-lock.json ; npm i --package-lock-only && npx npm-force-resolutions && npm install && npm dedup

installx2: installx
	@echo "{}" > ~/innoterra/repos/innoterra_native_app/node_modules/crypto/index.js
	@rm ~/innoterra/repos/innoterra_native_app/node_modules/react-native-firebaseui-auth/android/src/main/java/com/oijusti/firebaseuiauth/RNFirebaseuiAuthModule.java
	@cp ~/innoterra/repos/innoterra_native_app/src/fallback/RNFirebaseuiAuthModule.java ~/innoterra/repos/innoterra_native_app/node_modules/react-native-firebaseui-auth/android/src/main/java/com/oijusti/firebaseuiauth/

start:
	@npm start

start_wsl2:
	@react-native start --host 127.0.0.1

installapk:  
	adb -s emulator-5554 install android/app/build/outputs/apk/dev/debug/app-dev-debug.apk

run-android:
	@ENVFILE=.env.development && react-native run-android --variant=developmentDebug --appIdSuffix development

# run-android-staging:
# 	@ENVFILE=.env.staging && npx react-native run-android --variant=stagingDebug --appIdSuffix staging

# run-android-staging:
# 	@cd android && ENVFILE=.env.staging ./gradlew installStagingDebug

run-android-staging:
	@ENVFILE=.env.staging npx react-native run-android --mode=stagingDebug --appIdSuffix staging



run-android-qa:
	@ENVFILE=.env.qa && react-native run-android --variant=qaDebug --appIdSuffix qa

run-android-demo:
	@ENVFILE=.env.demo && react-native run-android --variant=demoDebug --appIdSuffix demo

assemble-dev:
	@cd android && ENVFILE=.env.development ./gradlew assembleDevelopmentRelease

assemble-qa:
	@cd android && ENVFILE=.env.qa ./gradlew assembleQaRelease

assemble-staging:
	@cd android && ENVFILE=.env.staging ./gradlew assembleStagingRelease

assemble-demo:
	@cd android && ENVFILE=.env.demo ./gradlew assembleDemoRelease

run-android-prod:
	@react-native run-android --variant=productionDebug --appIdSuffix production

assemble-prod:
	@cd android && ENVFILE=.env.production ./gradlew assembleProductionRelease


assemble-bundle-prod:
	@cd android && ENVFILE=.env.production ./gradlew bundleRelease



reset:
	@react-native start --reset-cache

reset_wsl2:
	@react-native start --host 127.0.0.1 --reset-cache

gradle-clean:
	@cd android && ./gradlew clean

#run-android-clean:
#	@cd android && ./gradlew clean && cd - && ${MAKE} run-android

run-android-clean: gradle-clean run-android

run-android-dev6-clean: gradle-clean run-android-dev6

run-android-dev4-clean: gradle-clean run-android-dev4

# run-android-qaserver-clean:
# 	@cd android && ./gradlew clean && cd - && ${MAKE} run-android-qaserver

run-android-qaserver-clean: gradle-clean run-android-qaserver

bundle:
	@react-native bundle --platform android --dev false --entry-file index.js --bundle-output android/app/src/main/assets/index.android.bundle --assets-dest android/app/src/main/res


remove-duplicate:
	@cd ~/innoterra/repos/innoterra_native_app_add/android/app/src/main/res && find . -name "node_modules_*.png" -type f -exec rm {} \;
	@cd ~/innoterra/repos/innoterra_native_app_add/android/app/src/main/res && find . -name "src_assets_images_*.png" -type f -exec rm {} \;
	@cd ~/innoterra/repos/innoterra_native_app_add/android/app/src/main/res && find . -name "app.json" -type f -exec rm {} \;
	@cd ~/innoterra/repos/innoterra_native_app_add/android/app/src/main/res && find . -name "node_modules_*.json" -type f -exec rm {} \;

archive:
	@zip -r innoterra.zip * -x '*node_modules/*' -x '*android/build/*' -x '*android/app/build/*' -x 'package-lock.json'

standard:
	@standard --fix

clear-watchman:
	@echo 256 | sudo tee -a /proc/sys/fs/inotify/max_user_instances
	@echo 32768 | sudo tee -a /proc/sys/fs/inotify/max_queued_events
	@echo 999999 | sudo tee -a /proc/sys/fs/inotify/max_user_watches
	@watchman watch-del-all
	@rm -rf $TMPDIR/react-native-packager-cache-* && rm -rf $TMPDIR/metro-bundler-cache-*
	@watchman shutdown-server

clear-npm-cache:
	@rm -rf $TMPDIR/react-native-packager-cache-*
	@rm -rf $TMPDIR/metro-bundler-cache-*
	@rm -rf node_modules/
	@npm cache clean --force

npm-clean: clear-watchman clear-npm-cache installx2

npm-clean-and-reset: clear-watchman clear-npm-cache installx2 reset

start-metro:
	@echo "🚇 Starting Metro..."
	@npx react-native start

clean-android:
	@echo "🧹 Cleaning Android..."
	@cd android && ./gradlew clean

full-reset:
	@echo "🧨 Full reset: node_modules, android/build, gradle"
	rm -rf node_modules android/.gradle android/build ios/build yarn.lock package-lock.json
	yarn install
	@cd android && ./gradlew clean


