import React, { useEffect, useState } from "react"
import { StyleSheet, Text, View, Platform, Dimensions } from "react-native"

import { Colors, FontFamily, FontSize } from "../../config/constants"
import SvgImageViewer from "./SvgImageViewer";
import NoInternetIcon from '../../assets/svg/noInternetIcon.svg'
const { width, height } = Dimensions.get('window')

const AlertHeight = height - (height*0.12) 

const OfflineAlert = (props) => {

    // const [dispaly, setDispaly] = useState(true)

    // useEffect(()=> {
    //     const timer = setTimeout(() => setDispaly(false), 3000);
    //     return ()=> clearTimeout(timer)
    // },[])

    return (
        // dispaly ?
            <View style={{flexDirection:'row', justifyContent:'center'}}>
                <View style={[styles.buttonLayout,{backgroundColor: '#073435'}]}> 
                    <SvgImageViewer LocalIcon={NoInternetIcon} height={30} width={30} />
                    <Text style={styles.buttonText}>No internet connection</Text>
                </View> 
            </View>
    )
}

export default OfflineAlert

const styles = StyleSheet.create({
    buttonLayout: {
        flex: 1, justifyContent: 'center', paddingLeft: 16, paddingRight: 16,
        flexDirection:'row', 
        alignItems:'center', 
        height: 30, 
        width,
        borderRadius: 16,
        position: 'absolute',
        bottom: AlertHeight
    },
    buttonText: {
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body3_size,
        lineHeight: 16.8,
        color: Colors.white2,
        marginLeft: 13
    }
});
