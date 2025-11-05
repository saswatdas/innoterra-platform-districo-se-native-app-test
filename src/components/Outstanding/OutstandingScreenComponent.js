import React from 'react'
import { StyleSheet, View, SafeAreaView } from 'react-native'
import StatusBar from '../sub_components/Statusbar'
import { Colors } from "../../config/constants"
import Button from '../sub_components/Button'
import Header from '../../containers/Header'
import OutstandingListScreen from '../../containers/Outstanding/OutstandingListScreen'
import CollectionScreen from '../../containers/Collection/CollcetionScreen'

const OutstandingScreenComponent = (props) => {

    const { tabValue, setTabValue } = props

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            <Header isNotDefault header={tabValue} />
            <View style={[styles.contentContainer]}>
                <View style={{ flexDirection: 'row', marginBottom: 24 }}>
                    <Button
                        onPress={() => setTabValue('Outstanding')}
                        buttonText={'Outstanding'}
                        buttonStyle={tabValue === 'Outstanding' ? styles.activeButtonLayout : styles.inActiveButtonLayout}
                        textStyle={tabValue === 'Outstanding' ? styles.buttonActiveText : styles.buttonInactiveText}
                    />
                    <Button
                        onPress={() => setTabValue('Collection')}
                        buttonText={'Collection'}
                        buttonStyle={tabValue === 'Collection' ? styles.activeButtonLayout : styles.inActiveButtonLayout}
                        textStyle={tabValue === 'Collection' ? styles.buttonActiveText : styles.buttonInactiveText}
                    />
                </View>
                {
                    tabValue === 'Outstanding' ?
                        <OutstandingListScreen />
                        : <CollectionScreen />
                }
            </View>
        </SafeAreaView>
    )

}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.primaryText
    },
    contentContainer: {
        flex: 1,
        backgroundColor: Colors.white100,
        borderTopRightRadius: 24,
        borderTopLeftRadius: 24,
        paddingTop: 32,
        paddingBottom: 24,
        paddingLeft: 16,
        paddingRight: 16,

    },
    activeButtonLayout: {
        flex: 0.5,
        borderRadius: 8,
        padding: 12,
        backgroundColor: Colors.primaryFarmlinkGreen
    },
    inActiveButtonLayout: {
        flex: 0.5,
        borderRadius: 8,
        padding: 12,
        backgroundColor: Colors.white2
    },
    buttonActiveText: {
        color: Colors.white2
    },
    buttonInactiveText: {
        color: Colors.primaryFarmlinkGreen
    }
});


export default OutstandingScreenComponent