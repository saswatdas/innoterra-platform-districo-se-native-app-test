import React from 'react'
import { StyleSheet, Text, View, SafeAreaView } from 'react-native'
import StatusBar from '../sub_components/Statusbar';
import { genericStyles, commonStyles } from "../../config/styles"
import { Colors, FontFamily, FontSize } from "../../config/constants";
import SvgImageViewer from '../../components/sub_components/SvgImageViewer'
import Button from '../sub_components/Button';
import Successmark from '../../assets/svg/success_mark.svg'

const CreateLeadSuccessfulScreenComponent = (props) => {

    const { initiateNewReport, navigateToHome } = props

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            <View style={styles.contentContainer}>
                <SvgImageViewer LocalIcon={Successmark} height={80} width={80} />
                <Text style={[commonStyles.Heading, genericStyles.Padding_b_20]}>Lead Created</Text>
                <Text style={styles.textStyle2}>You have created the lead successfully!</Text>
                <Button
                    buttonText='Add New Prospect'
                    onPress={initiateNewReport} />

                <Button
                    buttonText='Take Me Home'
                    onPress={navigateToHome}
                    buttonStyle={styles.buttonLayoutStyle}
                    textStyle={styles.buttonTextStyle} />
            </View>
        </SafeAreaView>
    )

}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white100,
    },
    contentContainer: {
        flex: 1,
        justifyContent:'center',
        alignItems:'center',
        backgroundColor: Colors.white100,
        paddingTop: 24,
        paddingHorizontal: 16,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24
    },
    textStyle2: { 
        fontSize: FontSize.body3_size, 
        fontFamily: FontFamily.Manrope, 
        textAlign: 'center', 
        paddingBottom: 20 
    },
    buttonLayoutStyle: { 
        backgroundColor: Colors.white100, 
        marginVertical: 20 
    },
    buttonTextStyle: { 
        fontSize: 12, 
        color: Colors.primaryFarmlinkGreen, 
        fontFamily: FontFamily.ManropeBold, 
        textAlign: 'center' 
    }
});

export default CreateLeadSuccessfulScreenComponent
