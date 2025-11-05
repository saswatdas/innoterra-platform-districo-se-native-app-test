import React, { useEffect, useState } from "react"
import { StyleSheet, Text, View, Platform, Dimensions } from "react-native"

import { Colors, FontFamily, FontSize } from "../../config/constants"
import SvgImageViewer from "./SvgImageViewer";
import NoInternetIcon from '../../assets/svg/noInternetIcon.svg'
const { width } = Dimensions.get('window')

const OnlineAlert = (props) => {

    const [dispaly, setDispaly] = useState(true)

    useEffect(()=> {
        const timer = setTimeout(() => setDispaly(false), 3000);
        return ()=> clearTimeout(timer)
    },[])

    return (
        dispaly ?
            <View style={{flexDirection:'row', justifyContent:'center'}}>
                <View style={[styles.buttonLayout,{backgroundColor: '#EBAB21'}]}> 
                    <SvgImageViewer LocalIcon={NoInternetIcon} height={30} width={30} />
                    <Text style={styles.buttonText}>You're back online!</Text>
                </View> 
            </View>: null
    )
}

export default OnlineAlert

const styles = StyleSheet.create({
    buttonLayout: {
        flex: 1, justifyContent: 'center', paddingLeft: 16, paddingRight: 16,
        flexDirection:'row', 
        alignItems:'center', 
        height: 64, 
        width: '80%',
        borderRadius: 16,
        position: 'absolute',
        bottom: Platform.OS==='android'?48:78,
    },
    buttonText: {
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body3_size,
        lineHeight: 16.8,
        color: Colors.white2,
        marginLeft: 13
    }
});
