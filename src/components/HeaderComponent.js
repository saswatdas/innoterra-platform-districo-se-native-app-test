import React from "react"
import { StyleSheet, Text, View, TouchableOpacity } from "react-native"

import { routeToNameMapping } from '../utils/general'


import { Colors, FontFamily, Margin, FontSize, Padding } from "../config/constants"
import SvgImageViewer from './sub_components/SvgImageViewer';
import Burger from '../assets/svg/burger.svg'
import Back from '../assets/svg/backwhite.svg'
import NotificationNone from '../assets/svg/notif_rec.svg'
import NotificationAlert from '../assets/svg/notif.svg'
import { commonStyles } from "../config/styles"
import Button from "./sub_components/Button"
import NoInternetIcon from '../assets/svg/noInternetIcon.svg'

const HeaderComponent = (props) => {

    const { isNotDefault, openMenu, notificationCount = 10, headerTitle, userProfile, goBack, subHeader, navigateToNotification, visitFlow, navigateToRecordVisit, disableBackButton, isConnected, handleExport, exportToExcel, showUserDetails } = props

    return (
        isNotDefault ? (
            <View style={styles.borderColumn} >
                {
                    !isConnected ? (<View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 15 }}>
                        <View style={[styles.buttonLayout]}>
                            <SvgImageViewer LocalIcon={NoInternetIcon} height={20} width={20} />
                            <Text style={styles.buttonText}>No internet connection</Text>
                        </View>
                    </View>
                    ) : null
                }

                <View style={styles.borderRow}>
                    <TouchableOpacity onPress={goBack} disabled={disableBackButton}>
                        <SvgImageViewer
                            LocalIcon={Back}
                            height={30}
                            width={30}
                        />
                    </TouchableOpacity>
                    {
                        showUserDetails ? (
                            <View style={styles.profileBox} >
                                <Text style={styles.profileHeader}>{userProfile?.name || ''}</Text>
                                <Text style={styles.profileSubHeader}>{userProfile?.designation + " - " + userProfile?.centerName || ''}</Text>
                            </View>
                        ) : (
                            <View style={styles.profileBox} >                                
                                <Text style={styles.headerTitle}>{headerTitle()}</Text>
                                {
                                    subHeader &&
                                    <Text style={styles.subHeaderTitle}>{subHeader}</Text>
                                }
                            </View>
                        )
                    }
                    {
                        exportToExcel ? (
                            <View style={styles.profileBox} >
                                <Button
                                    onPress={handleExport}
                                    buttonText={'Export'}
                                    buttonStyle={styles.buttonLayoutStyle}
                                    textStyle={styles.buttonTextStyle}
                                />
                            </View>
                        ) : null
                    }

                </View>


            </View>
        ) : (
            <View style={styles.borderColumn} >
                {
                    !isConnected ? (<View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 15 }}>
                        <View style={[styles.buttonLayout]}>
                            <SvgImageViewer LocalIcon={NoInternetIcon} height={20} width={20} />
                            <Text style={styles.buttonText}>No internet connection</Text>
                        </View>
                    </View>
                    ) : null
                }
                <View style={styles.borderRow} >


                    <TouchableOpacity onPress={openMenu}>
                        <SvgImageViewer
                            LocalIcon={Burger}
                            height={25}
                            width={25}
                        />
                    </TouchableOpacity>
                    {
                        visitFlow ?
                            <>
                                <View style={styles.visitLayoutBox} >
                                    <Text style={commonStyles.subHeadingBold}>Visit Management</Text>
                                    <Button
                                        onPress={navigateToRecordVisit}
                                        buttonText={'Record Visit'}
                                        buttonStyle={styles.buttonLayoutStyle}
                                        textStyle={styles.buttonTextStyle}
                                    />
                                </View>
                            </> :
                            <>
                                <View style={styles.profileBox} >
                                    <Text style={styles.profileHeader}>{userProfile?.name || ''}</Text>
                                    <Text style={styles.profileSubHeader}>{userProfile?.designation + " - " + userProfile?.centerName || ''}</Text>
                                </View>
                                <TouchableOpacity onPress={navigateToNotification}>
                                    <SvgImageViewer
                                        LocalIcon={notificationCount ? NotificationNone : NotificationAlert}
                                        height={25}
                                        width={25}
                                    />
                                </TouchableOpacity>
                            </>
                    }

                </View>
            </View>

        )
    )
}

export default HeaderComponent

const styles = StyleSheet.create({
    borderColumn: {
        flexDirection: "column",
        alignItems: "center",
        margin: Margin.m_2xl,
        marginTop: Margin.m_15xl,
        padding: Padding.p_4xs,
    },
    borderRow: {
        flexDirection: "row",
        alignItems: "center"
    },
    profileBox: {
        flex: 1,
        flexDirection: "column",
        alignItems: "flex-start",
        marginLeft: Margin.m_6xl,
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
    profileHeader: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: FontSize.Headline4_size,
        lineHeight: 19.6,
        color: Colors.white100,
        fontStyle: "normal",
    },
    profileSubHeader: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.body5_size,
        lineHeight: 16.8,
        color: Colors.white100,
        fontStyle: "normal",
    },
    buttonLayoutStyle: {
        width: 120,
        height: 35,
        backgroundColor: Colors.primaryFarmlinkGreen,
        marginLeft: Margin.m_6xl
    },
    buttonTextStyle: {
        color: Colors.white100,
        lineHeight: 15,
        fontSize: 10
    },
    visitLayoutBox: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: Margin.m_6xl
    },
    buttonLayout: {
        flex: 1, justifyContent: 'center', paddingLeft: 16, paddingRight: 16,
        flexDirection: 'row',
        alignItems: 'center',
        height: 30,
        borderRadius: 16,
        position: 'absolute',
    },
    buttonText: {
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body3_size,
        lineHeight: 16.8,
        color: Colors.white2,
        marginLeft: 13
    }
});
