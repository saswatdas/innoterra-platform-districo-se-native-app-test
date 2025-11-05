import React from 'react'
import { StyleSheet, Text, View, KeyboardAvoidingView, FlatList, TouchableOpacity } from 'react-native'

import StatusBar from '../sub_components/Statusbar'
import { commonStyles, genericStyles } from "../../config/styles"
import { Colors, FontFamily, FontSize, Margin, Padding } from "../../config/constants"
import Modal from 'react-native-modals'
import Button from '../sub_components/Button'
import LoadingIndicator from '../sub_components/LoadingIndicator'
import SvgImageViewer from '../sub_components/SvgImageViewer'
import NoOrderIcon from '../../assets/svg/no_order.svg'
import { getInitialLetterOfName } from '../../utils/general'
import InitialIcon from '../sub_components/InitialIcon'
import Header from '../../containers/Header'
import Back from '../../assets/svg/backwhite.svg'

const SalesExecutiveListScreenComponent = (props) => {

    const {
        managerList,
        count,
        onPressCard,
        selectedManager,
        showModel,
        cancelAction,
        confirmAction,
        loading,
        buttonLoading,
        userDetails,
        goBack,
        disableBackButton = false
    } = props

    const Slide = ({ item, index }) => {
        return (
            <View style={styles.columnLayoutStyle}>
                <TouchableOpacity onPress={() => onPressCard(item)}>
                    <View style={[styles.rowLayout]}>
                        <InitialIcon initials={getInitialLetterOfName(item.name ? item.name : '')} />

                        <View style={styles.rowFlexStartStyle}>
                            <Text style={styles.text1}>{item.name}</Text>
                        </View>
                        {
                            item.seId &&
                            <View style={styles.rowFlexEnd}>
                                <Text style={[styles.orderDateText]}>
                                    {item.seId}
                                </Text>
                            </View>
                        }
                    </View>
                </TouchableOpacity>
            </View>
        )
    }

    return (
        <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <StatusBar />
            <Header isNotDefault />

            {/* <View style={styles.header} /> */}
   
            <View style={[styles.contentContainer]}>
                <View style={[genericStyles.rowCenterBetween, genericStyles.Padding_b_20]}>
                    <Text style={commonStyles.Heading}>Sales Executive</Text>
                </View>
                {
                    managerList && managerList.length !== 0 &&
                    <Text style={[commonStyles.subHeading, { paddingBottom: 12 }]}>{`No. of Sales Executive: ${count}`}</Text>
                }
                {
                    loading ?
                        <LoadingIndicator /> :
                        <FlatList
                            data={managerList}
                            showsVerticalScrollIndicator={false}
                            renderItem={({ item, index }) => <Slide item={item} index={index} />}
                            keyExtractor={(item, index) => index.toString()}
                            ListFooterComponent={<View />}
                            style={{ height: '100%' }}
                            ListEmptyComponent={() => {
                                return (
                                    <View style={styles.noOrderBox}>
                                        <SvgImageViewer LocalIcon={NoOrderIcon} height={192} width={192} />
                                        <Text style={styles.noOrderText1}>No record found</Text>
                                        <Text style={styles.noOrderText2}>There are no Sales Executive records found. </Text>
                                    </View>
                                )
                            }}
                        />
                }

                <Modal
                    visible={showModel}
                    rounded={true}
                    modalStyle={{ width: 300, backgroundColor: Colors.white100, borderColor: Colors.formBorderColor, borderWidth: 1, borderRadius: 13, padding: 10 }}
                    containerStyle={{}}
                    hasOverlay={true}
                    modalTitle={<Text style={[styles.ModalText, { textAlign: 'center', paddingTop: 8 }]}>Alert</Text>}>
                    <View style={{ borderColor: Colors.formBorderColor }}>
                        <View style={{ padding: 16 }}>
                            <Text style={[styles.ModalText, { textAlign: 'center' }]}>Are you sure you want to continue as {selectedManager?.name}?</Text>
                            {/* <Text style={[styles.ModalText, { textAlign: 'center' }]}>This action cannot be recovered.</Text> */}
                        </View>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>

                            <Button
                                onPress={() => cancelAction()}
                                buttonText={'Cancel'}
                                buttonStyle={[styles.inActiveButtonLayout, { flex: 0.47 }]}
                                textStyle={[styles.buttonInactiveText, styles.modalbuttonTextStyle]}
                            />
                            <Button
                                onPress={() => confirmAction()}
                                buttonText={'Confirm'}
                                buttonStyle={[styles.activeButtonLayout, { flex: 0.47 }]}
                                textStyle={[styles.buttonActiveText, styles.modalbuttonTextStyle]}
                                loading={buttonLoading}
                            />
                        </View>
                    </View>
                </Modal>
            </View>
        </KeyboardAvoidingView>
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
        paddingTop: 24,
        paddingLeft: 16,
        paddingRight: 16,
        paddingBottom: 10
    },
    buttonTextStyle: {
        color: Colors.primaryFarmlinkGreen,
        lineHeight: 15,
        fontSize: 10
    },
    ModalText: {
        fontSize: 14,
        color: Colors.primaryText,
        fontFamily: FontFamily.ManropeSemiBold,
        lineHeight: 20
    },
    modalbuttonTextStyle: {
        fontSize: 14,
        fontFamily: FontFamily.ManropeBold,
    },
    buttonTextStyle: {
        color: Colors.primaryFarmlinkGreen,
        lineHeight: 15,
        fontSize: 10,
    },
    noOrderBox: {
        marginTop: 28,
        marginBottom: 32
    },
    noOrderText1: {
        marginTop: 46.84,
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.Headline4_size,
        color: Colors.primaryText,
        lineHeight: 19.6,
        textAlign: 'center'
    },
    noOrderText2: {
        marginVertical: 12,
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body3_size,
        color: Colors.text3,
        lineHeight: 19.6,
        paddingHorizontal: 50,
        textAlign: 'center'
    },
    header: {
        // flexDirection: "row",
        // alignItems: "left",
        margin: Margin.m_2xl,
        marginTop: Margin.m_17xl,
        padding: Padding.p_4xs
    },
    text1: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 15,
        lineHeight: 20,
        color: Colors.textPrimary,
        fontStyle: 'normal',
        paddingBottom: 4,
        paddingLeft: 15,
    },
    rowLayout: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignContent: 'center'
    },
    columnLayoutStyle: {
        flex: 1,
        flexDirection: 'column',
        backgroundColor: Colors.cardBase,
        marginTop: 2,
        borderRadius: 20,
        padding: 20,
        paddingBottom: 15
    },
    rowFlexStartStyle: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center'
    },
    orderDateText: {
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body6_size,
        lineHeight: 16.5,
        color: Colors.primaryText
    },
    rowFlexEnd: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'flex-end',
    },
    headerTitle: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: FontSize.size_5xl,
        lineHeight: 19.6,
        color: Colors.white100,
        fontStyle: "normal",
    },
    subHeaderTitle: {
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body5_size,
        lineHeight: 16.8,
        color: Colors.white100,
        fontStyle: "normal"
    },
})

export default SalesExecutiveListScreenComponent