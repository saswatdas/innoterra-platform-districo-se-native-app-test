import React from 'react'

import { View, Text } from 'react-native'

import { Colors } from '../../config/constants';
import SvgImageViewer from './SvgImageViewer'

import ProfileRedDot from '../../assets/svg/profile_red_dot.svg'
import ProfileOrangeDot from '../../assets/svg/profile_orange_dot.svg'
import ProfilePurpleDot from '../../assets/svg/profile_purple_dot'
import Tags from '../../assets/svg/tags.svg'


const InitialIcon = ({ initials, status, bgColor }) => {
    return (

        <View style={{ width: 50, height: 50 }}>

            <View
                style={{
                    backgroundColor: bgColor ? bgColor : Colors.white100,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 50 / 2,
                    width: 50,
                    height: 50,
                }}>

                <Text style={{ color: Colors.primaryText, fontSize: 20 }}>{initials}</Text>
            </View>
            {
                status ? (
                    <View
                        style={{
                            justifyContent: 'flex-end',
                            alignItems: 'flex-end',
                            position: "absolute", //Here is the trick
                            bottom: 0,
                            alignSelf: "flex-end",
                            //zIndex: 1,
                        }}>
                        <SvgImageViewer
                            LocalIcon={ status === 'Deactivated' ? ProfileRedDot : ( status === 'Inactive' ? ProfileOrangeDot : status === 'New' ? ProfilePurpleDot : Tags )}
                            height={15}
                            width={15} />
                    </View>
                ) : null
            }


        </View>




    )
}

export default InitialIcon