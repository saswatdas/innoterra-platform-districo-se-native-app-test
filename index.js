/**
 * @format
 */
import * as React from 'react';
import { AppRegistry, View } from 'react-native';
import { ModalPortal } from 'react-native-modals';
import App from './App';
import { name as appName } from './app.json';
import { PersistGate } from 'redux-persist/integration/react';
import { Provider as PaperProvider, ActivityIndicator } from 'react-native-paper';
import { Provider } from 'react-redux';
import { store, persistor } from './src/store/configureStore';
import globalStyles from './src/config/globalStyles';
import colors from './src/config/colors';
import { injectStore } from './src/utils/injectStore';
import {
  en,
  registerTranslation,
} from 'react-native-paper-dates'
registerTranslation('en', en)

injectStore(store);


const Root = () => (
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <App />
      <ModalPortal />
    </PersistGate>
  </Provider>
)

AppRegistry.registerComponent(appName, () => Root);
