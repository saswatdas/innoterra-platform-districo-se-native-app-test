import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Drawer, Text } from 'react-native-paper';
import { DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer'
import { useDispatch, useSelector } from 'react-redux'
import { List } from 'react-native-paper';
import DeviceInfo from 'react-native-device-info';
import Config from "react-native-config"

import { Colors, FontFamily, FontSize } from "../../src/config/constants"

import SvgImageViewer from '../components/sub_components/SvgImageViewer'

import OrderIcon from "../assets/svg/ordersIcon.svg"

import RepReq from '../assets/svg/raise_rep_req.svg'

import profileIcon from '../assets/svg/profileIcon.svg'
import CollectionIcon from '../assets/svg/collection.svg'
import Logout from '../assets/svg/logout.svg'
import cash from '../assets/svg/cash.svg'
import threePeople from '../assets/svg/customerCount.svg'
import drop from '../assets/svg/report.svg'
import reportItemwise from '../assets/svg/report_itemwise.svg'
import homeInactiveMenu from '../assets/svg/home_inactive_menu.svg'

// import Language from '../assets/svg/cLang.svg'
//import Location from '../assets/svg/location.svg'
// import CreateOrder from '../assets/svg/greenCartIcon.svg'

import AppLogo from '../assets/svg/drawerIcon.svg'
import { clearUser } from '../store/slices/userDetailsSlice'


const DrawerContent = (props) => {

    const version = DeviceInfo.getVersion(); // e.g. '1.2.3'
    const buildNumber = DeviceInfo.getBuildNumber(); // e.g. '42'
    const bundleId = DeviceInfo.getBundleId(); // e.g. 'com.example.app'
    //console.log(`App version: ${version} (${buildNumber}) - ${bundleId}`);

    const { userDetails } = useSelector(state => state.user)
    //console.log("userDetails", userDetails)
    const dispatch = useDispatch()
    const [reportAccordionOpen, setReportAccordionOpen] = useState(false);


    const logout = () => {
        props.navigation.closeDrawer()
        dispatch(clearUser())
        props.navigation.navigate('MobileNumber')
    }


    const createTwoButtonAlert = () => {
        Alert.alert('', 'Are you sure you want logout', [
            {
                text: 'No',
                onPress: () => {
                    props.navigation.closeDrawer()
                },
                style: 'cancel',
            },
            { text: 'Yes', onPress: () => logout() }
        ])
    }




    return (
        <View style={{ flex: 1 }}>
            <DrawerContentScrollView {...props}>
                <View style={styles.drawerContent}>
                    <View style={styles.Logo}>
                        <View style={{ flexDirection: 'row' }}>
                            <SvgImageViewer
                                LocalIcon={AppLogo}
                                height={100}
                                width={230}
                            />
                        </View>
                    </View>

                    <Drawer.Section style={styles.drawerSection}>
                        <DrawerItem
                            icon={({ color, size }) => (
                                <SvgImageViewer
                                    LocalIcon={OrderIcon}
                                    color={color}
                                    height={25}
                                    width={25}
                                />
                            )}
                            label="All Orders"
                            labelStyle={styles.labelStyle}
                            onPress={() => { props.navigation.navigate('OrderStack', { screen: 'OrderList' }) }}
                        />
                        <List.Accordion
                            title="Reports"
                            titleStyle={styles.titleStyle}
                            left={props => (
                                <SvgImageViewer
                                    LocalIcon={drop}
                                    height={25}
                                    width={25}
                                />
                            )}
                            style={{ paddingLeft: 20, paddingRight: 20 }}
                            expanded={reportAccordionOpen}
                            onPress={() => setReportAccordionOpen(!reportAccordionOpen)}

                        >
                            <DrawerItem
                                style={{ paddingLeft: 20 }}
                                icon={({ color, size }) => (
                                    <SvgImageViewer
                                        LocalIcon={reportItemwise}
                                        height={25}
                                        width={25}
                                    />
                                )}
                                label="Item Wise Sales Reports"
                                labelStyle={{ ...styles.labelStyle, marginLeft: -20 }}
                                onPress={() => {
                                    props.navigation.navigate('SalesExecutiveItemWiseReportScreen', { isASM: false })
                                    props.navigation.closeDrawer()
                                    setReportAccordionOpen(false);
                                }}
                            />
                        </List.Accordion>

                        <DrawerItem
                            icon={({ color, size }) => (
                                <SvgImageViewer
                                    LocalIcon={cash}
                                    height={25}
                                    width={25}
                                />
                            )}
                            label="Outstanding & Collections"
                            //onPress={() => { props.navigation.navigate('OutstandingScreen') }}
                            onPress={() => { props.navigation.navigate('CollectionAndOutStandingStack', { screen: 'OutstandingScreen' }) }}
                        />
                        {
                            (userDetails && Object.keys(userDetails).length && userDetails.role === "Sales Manager") ? (
                                <>
                                    <DrawerItem
                                        icon={({ color, size }) => (
                                            <SvgImageViewer
                                                LocalIcon={threePeople}
                                                height={25}
                                                width={25}
                                            />
                                        )}
                                        label="Reporting SE"
                                        onPress={() => { props.navigation.navigate('SalesExecutiveList') }}
                                    />
                                    <DrawerItem
                                        icon={({ color, size }) => (
                                            <SvgImageViewer
                                                LocalIcon={homeInactiveMenu}
                                                height={25}
                                                width={25}
                                            />
                                        )}
                                        label="ASM Home"
                                        onPress={() => { props.navigation.navigate('SalesExecutiveASMScreen', { isMain: true }) }}
                                    />
                                </>
                            ) : null

                        }
                        <DrawerItem
                            icon={({ color, size }) => (
                                <SvgImageViewer
                                    LocalIcon={profileIcon}
                                    height={25}
                                    width={25}
                                />
                            )}
                            label="My Profile"
                            onPress={() => { props.navigation.navigate('Profile') }}
                        />
                        <DrawerItem
                            icon={({ color, size }) => (
                                <SvgImageViewer
                                    LocalIcon={Logout}
                                    height={25}
                                    width={25}
                                />
                            )}
                            label="Log Out"
                            onPress={createTwoButtonAlert}
                        />
                    </Drawer.Section>
                </View>
            </DrawerContentScrollView>
            <Text style={{ textAlign: 'center', marginBottom: 10 }}>{`App version: ${version} - ${Config.ENV}`}</Text>
        </View>
    );
}

export default DrawerContent

const styles = StyleSheet.create({
    drawerContent: {
        flex: 1,
    },
    Logo: {
        paddingLeft: 20,
    },
    drawerSection: {
        marginTop: 15,
    },
    titleStyle: {
        marginLeft: 15,
        color: Colors.text3,
        fontFamily: FontFamily.ManropeSemiBold
    },
    labelStyle: {
        color: Colors.text3,
        fontFamily: FontFamily.ManropeSemiBold
    }
});



{/* <DrawerItem
                            icon={({ color, size }) => (
                                <SvgImageViewer
                                    LocalIcon={CreateOrder}
                                    height={25}
                                    width={25}
                                />
                            )}
                            label="Create Order"
                            onPress={() => { props.navigation.navigate('CreateOrder') }}
                        /> */}
{/* <DrawerItem
                            icon={({ color, size }) => (
                                <SvgImageViewer
                                    LocalIcon={SalesVisit}
                                    height={25}
                                    width={25}
                                />
                            )}
                            label="Visit"
                            onPress={() => { props.navigation.navigate('VisitListScreen', {goBackFlow: true}) }}
                        /> */}
{/* <DrawerItem
                            icon={({ color, size }) => (
                                <SvgImageViewer
                                    LocalIcon={RepReq}
                                    height={25}
                                    width={25}
                                />
                            )}
                            label="Return"
                            onPress={() => { props.navigation.navigate('ReturnStack', { screen: 'Replacement' }) }}
                        /> */}