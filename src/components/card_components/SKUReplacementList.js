
import React from "react"
import { View, Text, StyleSheet, FlatList, Image } from "react-native"
import { Colors, FontFamily, FontSize } from '../../config/constants'

import SvgImageViewer from "../sub_components/SvgImageViewer"
import Button from "../sub_components/Button"
import DeleteIcon from '../../assets/svg/delete.svg'
import DummyImage from '../../assets/images/ic_collection_img_3x_f.png'
const SKUReplacementList = (props) => {
    const {
        requestList,
        allowDeletion,
        pictureLayout,
        onSubmit,
        orderID
    } = props

    const Slide = ({ item, index }) => {
        return (
            <View style={styles.rowLayout} key={index}>
                <View style={{flex: allowDeletion ? 0.7 : 0.85}}>
                    <View style={{flexDirection:'column'}}>
                        <Text style={styles.listHeader}>{item.SKU_Name}</Text>
                        <Text style={styles.listDesc}>{item.SKU_Desc}</Text>
                    </View>
                </View>
                <View style={{flex: 0.15}}>
                    <Text style={[styles.listHeader, {alignSelf: allowDeletion ? 'flex-start' : 'flex-end'}]}>{item.quantity}</Text>
                </View>
                {
                    allowDeletion &&
                    <View style={{flex: 0.15}}>
                        <SvgImageViewer LocalIcon={DeleteIcon} height={15} width={15} />
                    </View>
                }
            </View>
        )
    }

    const Picture = ({item, index}) => {
        return (
            <View style={styles.pictureStyle} key={index}>
                <Image source={DummyImage} style={styles.image}/>
            </View>
        )
    }

    const getFooterComponent = () => {
        if (onSubmit) {
            return (
                <Button
                    onPress={onSubmit}
                    buttonText={'Submit Replacement Request'}
                    buttonStyle={styles.submitButtonBoxStyle}
                    textStyle={{ color: Colors.white2, fontSize: 12}}
                />
            )
        } else if(pictureLayout) {
            return (
                <View>
                    <Text style={[styles.listHeader,{ marginTop: 20, marginBottom: 12}]}>Picture uploaded</Text>
                    <FlatList
                        data={requestList}
                        horizontal={true}
                        showsHorizontalScrollIndicator={false}
                        renderItem={({ item, index }) => <Picture item={item} index={index} />}
                        keyExtractor={(item, index) => index.toString()}
                    />
                </View>
            )
        }
    }

    const getHeaderComponent = () => {
        return (
            <View style={styles.rowHeaderLayout}>
                <Text style={[styles.listHeader, {flex: 0.7, alignSelf:'center'}]}>SKU Name</Text>
                <Text style={[styles.listHeader, {flex: 0.3}]}>Replacement Quantity (in Kg)</Text>
            </View>
        )
    }

    return (
        <>
            { requestList.length > 0 ?                     
                    <FlatList
                        data={requestList}
                        showsVerticalScrollIndicator={false}
                        renderItem={({ item, index }) => <Slide item={item} index={index} />}
                        keyExtractor={(item, index) => index.toString()}
                        ListFooterComponent= {getFooterComponent()}
                        ListHeaderComponent= {getHeaderComponent()}
                    />
                :
                <Text style={styles.requestList}>You haen’t added any replacement request against Order ID: {orderID}</Text>
            }                     
        </>
    )
}


const styles = StyleSheet.create({
    rowLayout: {
        flexDirection: 'row',
        paddingVertical: 8,
        paddingHorizontal: 10,
        borderColor: '596C78',
        borderBottomWidth: 0.5
    },
    listHeader: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.headline5_size,
        color: Colors.text2,
        lineHeight: 18,
    },
    listDesc: {
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.headline5_size,
        color: Colors.text2,
        lineHeight: 18,
    },
    rowHeaderLayout: {
        flexDirection: 'row', 
        paddingVertical: 6, 
        paddingHorizontal: 10, 
        marginTop: 12, 
        backgroundColor: Colors.primaryHappyBlue6
    },
    submitButtonBoxStyle: {
        marginHorizontal: 40, 
        height: 48, 
        marginVertical: 20
    },
    image: {
        height: 234,
        width: 145.33,
    },
    pictureStyle: {
        marginRight: 12, 
        borderRadius: 12
    }
})

export default SKUReplacementList











