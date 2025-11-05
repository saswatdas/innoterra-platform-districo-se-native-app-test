import React from 'react'

import ZocialIcon from 'react-native-vector-icons/Zocial'
import EvilIcons from 'react-native-vector-icons/EvilIcons'
import MaterialIcon from 'react-native-vector-icons/MaterialIcons'
import MaterialCommunityIcon from 'react-native-vector-icons/MaterialCommunityIcons'
import EntypoIcon from 'react-native-vector-icons/Entypo'
import FAIcon from 'react-native-vector-icons/FontAwesome'
import Ionicons from 'react-native-vector-icons/Ionicons'
import Feather from 'react-native-vector-icons/Feather'
import AntDesign from 'react-native-vector-icons/AntDesign'

const AllIcons = {
  'evil-icons': EvilIcons,
  'font-awesome': FAIcon,
  'material-community': MaterialCommunityIcon,
  'material-icons': MaterialIcon,
  'ant-design':AntDesign,
  zocial: ZocialIcon,
  ionicons: Ionicons,
  feather: Feather,
  entypo: EntypoIcon,
}

const Icon = (props) => {
  const IconComponent = AllIcons[props.type]
  return (
    <IconComponent {...props} />
  )
}

export default Icon
