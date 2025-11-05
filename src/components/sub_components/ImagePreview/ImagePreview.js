import React from 'react'

import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  Text
} from 'react-native'


import Icon from '../Icon'
import { Colors } from '../../../config/constants'

class ImagePreview extends React.PureComponent {
  render () {


    return (
      <View style={styles.container}>
        {
          (this.props.pictureData.fileExtension === 'jpeg' || this.props.pictureData.fileExtension === 'jpg' || this.props.pictureData.fileExtension === 'png')
            ? (
              <Image
                source={{ uri: this.props.pictureData.uri }}
                style={styles.imagePreview}
                resizeMode='contain'
              />
            )
            : <Text style={styles.previewText}>pdf or doc cannot be previewed</Text>
        }
        <View style={styles.correctIncorrectContainer}>
          <View style={styles.iconsContainer} elevation={1}>
            <TouchableOpacity
              onPress={() => this.props.resetPicture()}
              style={styles.oneIconContainer}
            >
              <Icon
                color='#FF0000'
                name='md-close'
                type='ionicons'
                size={24}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => this.props.submitPicture()}
              style={[styles.oneIconContainer, { borderRightWidth: 0 }]}
            >
              <Icon
                color={Colors.primaryFarmlinkGreen}
                name='md-checkmark'
                type='ionicons'
                size={24}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    )
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative'
  },
  imagePreview: {
    flex: 1,
    width: null,
    height: null
  },
  correctIncorrectContainer: {
    position: 'absolute',
    bottom: 10,
    left: 0,
    right: 0,
    alignItems: 'center'
  },
  iconsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 200,
    backgroundColor: '#FFFFFF',
    borderRadius: 40
  },
  oneIconContainer: {
    padding: 20,
    paddingTop: 10,
    paddingBottom: 10,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRightWidth: 1,
    borderColor: '#F5F5F5'
  },
  previewText: {
    position: 'absolute',
    bottom: 350,
    left: 0,
    right: 0,
    alignItems: 'center',
    height: 100,
    paddingTop: 30,
    color: 'black',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 18,
    borderRadius: 40,
    borderColor: 'red',
    borderWidth: 2
  }
})

export default ImagePreview // withTheme(ImagePreview)
