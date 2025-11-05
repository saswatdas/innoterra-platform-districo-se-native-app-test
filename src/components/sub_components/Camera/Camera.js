import React, { useState, useCallback, useEffect } from 'react'
import { View, Text, StyleSheet, FlatList, TouchableOpacity, PermissionsAndroid, Platform, Image } from 'react-native'
import { useNavigation } from "@react-navigation/native"
import { launchCamera, launchImageLibrary } from 'react-native-image-picker'
import Permissions from 'react-native-permissions'
import ImageResizer from '@bam.tech/react-native-image-resizer'
import * as mime from 'react-native-mime-types'
import { delay } from '../../../utils/general'

import { FontFamily, FontSize, Colors } from '../../../config/constants'

import Button from '../Button'
import SamaaruReactNativeForm from '../../InnoterraFormComponents/InnoterraReactNativeForm'

import SvgImageViewer from '../SvgImageViewer'
import CameraIcon from '../../../assets/svg/camera.svg'
import ImageGallery from '../../../assets/svg/image_gallery.svg'
import deleteIcon from '../../../assets/svg/delete.svg'
import BackCross from '../../../assets/svg/back_cross.svg'

/* toggle includeExtra */
const includeExtra = true

const PERMISSION_AUTHORIZED = 'authorized'
const CAMERA_PERMISSION = 'camera'


const ListDocuments = (props) => {
  const {
    resizeImage,
    resizeMaxWidth,
    resizeMaxHeight,
    resizeQuality,
    cameraType = 'both', // type are capture, picker, both
    permissionDialogTitle = 'Permission to use camera',
    permissionDialogMessage = 'We need your permission to use your camera phone',
    options = {
      selectionLimit: 0,
      mediaType: 'mixed',
      includeExtra
    },
    showDropDown = true,
    allowMultiple = true,
    previewImage = false,
    allowDelete = true
  } = props

  const navigation = useNavigation()

  const [isPermissionGranted, setIsPermissionGranted] = useState(null)
  const [documents, setDocuments] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [selectedType, setSelectedtype] = useState(null)
  const [pictureData, setPictureData] = useState({})


  const uiConfiguration = { // onsubmit functions should come ver here to be handled withing config
    uiControls: {
      type_of_document: {
        label: 'Select Picture Title',
        name: 'type_of_document',
        type: 'single-select',
        isRequired: true
      }
    },
    uiArrangements: [
      'type_of_document'
    ],
    onSubmit: async (fieldLabel, value) => {
    }
  }
  const [formControls, setFormControls] = useState({
    type_of_document: {
      value: null,
      options: [{ label: 'Aadhaar Front Image', value: 'Aadhaar Front Image' }, { label: 'Aadhaar Back Image', value: 'Aadhaar Back Image' }],
      error: null,
      dbValue: ''
    }
  })


  const handlePictureTaken = async (data) => {
    const fileMimeType = data.type || mime.lookup(data.uri)
    const fileExtension = mime.extension(fileMimeType)
    const isPic = (fileExtension === 'jpeg' || fileExtension === 'jpg' || fileExtension === 'png')
    if (resizeImage && isPic) {
      const result = await ImageResizer.createResizedImage(data.uri, resizeMaxWidth || 1000, resizeMaxHeight || 1000, fileExtension.toUpperCase(), resizeQuality || 90, 0)
      setPictureData({ ...result, fileMimeType, fileExtension })
      if (showDropDown) {
        result.type_of_document = formControls.type_of_document
      }
      setDocuments([...documents, { ...result, fileMimeType, fileExtension }])
    } else {
      if (showDropDown) {
        data.type_of_document = formControls.type_of_document
      }
      setDocuments([...documents, { ...data, fileMimeType, fileExtension }])
      setPictureData({ ...data, fileMimeType, fileExtension })
    }
  }


  useEffect(() => {
    if (pictureData && pictureData.assets && pictureData.assets.length) {
      handlePictureTaken(pictureData.assets[0])
    }
  }, [pictureData])


  const removeImage = index => {
    const newArr = [...documents.slice(0, index), ...documents.slice(index + 1)]
    setDocuments(newArr)
  }

  const SplitName = (name) => {
    return name.split('_')[name.split('_').length - 1]
  }




  const openCameraOrGallery = async () => {
    if (selectedType === 'capture') {
      await launchCamera(options, setPictureData)
    } else {
      await launchImageLibrary(options, setPictureData)
    }
    setSelectedtype(null)
  }

  const onCamera = async (type) => {
    if (isPermissionGranted) {
      openCameraOrGallery()
    } else {
      if (Platform.OS === 'ios') {
        Permissions.request(CAMERA_PERMISSION).then(response => {
          setIsPermissionGranted(true)
        })
      } else if (
        Platform.OS === 'android' &&
        !isPermissionGranted
      ) {
        PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA, {
          title: permissionDialogTitle,
          message: permissionDialogMessage
        }).then(granted => {
          const isAuthorized =
            Platform.Version >= 23
              ? granted === PermissionsAndroid.RESULTS.GRANTED
              : granted === true

          setIsPermissionGranted(true)
        })
      } else {
        setIsPermissionGranted(true)
      }
    }

  }


  useEffect(() => {
    if (isPermissionGranted) {
      openCameraOrGallery()
    }
  }, [isPermissionGranted])


  useEffect(() => {
    if (selectedType) {
      onCamera()
    }
  }, [selectedType])


  const onPressCameraButton = (type) => {
    console.log('type', type)
    if (showDropDown) {
      if (uiConfiguration.uiControls.type_of_document.isRequired && !formControls.type_of_document.value) {
        formControls.type_of_document.error = 'This Field is Mandatory'
        setFormControls(formControls)
      } else {
        setSelectedtype(type)
      }
    } else {
      setSelectedtype(type)
    }
  }

  const Slide = ({ item, index }) => {
    return (
      <View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingBottom: 10 }}>
          <View>
            <View style={{ flexDirection: 'column', justifyContent: 'space-between' }}>
              {
                showDropDown ? <Text style={styles.documentText}>{item.type_of_document.value}</Text> : null
              }
              <Text style={styles.PictureLabelText}>{SplitName(item.fileName)}</Text>
            </View>
          </View>
          <View>
            <TouchableOpacity onPress={() => removeImage(index)}>
              <SvgImageViewer LocalIcon={deleteIcon} height={20} width={20} />
            </TouchableOpacity>
          </View>

        </View>
        <View style={{ borderTopWidth: 1, opacity: 0.4, color: Colors.formBorderColor, paddingBottom: 10 }} />
      </View>
    )

  }


  const ImagePreview = ({ item, index }) => {
    console.log('item', item)
    return (
      <View style={[{ marginVertical: 20, minHeight: 200, backgroundColor: Colors.white100, minHeight: 200 }]}>
        <View style={[styles.previewMultipleImageIcon, { position: 'relative' }]}>
          <Image
            style={{ width: 146, height: 200 }}
            source={{ uri: item.uri }}
          />

        </View>
        {
          allowDelete ? (
            <View style={{ position: 'absolute', top: -0, zIndex: 999, right: 0 }}>
              <TouchableOpacity onPress={() => removeImage(index)}>
                <SvgImageViewer LocalIcon={deleteIcon} height={20} width={20} />
              </TouchableOpacity>
            </View>
          ) : null
        }


      </View>
    )
  }


  const renderCamera = () => (

    <View style={{ flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' }}>
      {
        ['both', 'capture'].includes(cameraType) ? (
          <Button
            onPress={() => { onPressCameraButton('capture') }}
            buttonText='Take a Picture'
            buttonStyle={styles.buttonStyle}
            LocalIcon={CameraIcon}
            textStyle={styles.lableHeader}
          />
        ) : null
      }
      {
        cameraType === 'both' ? <View style={{ width: 24, height: 0, opacity: 0.2, borderWidth: 0.4, transform: [{ rotate: '90deg' }], backgroundColor: Colors.gray_1400 }}></View> : null
      }
      {
        ['both', 'picker'].includes(cameraType) ? (
          <Button
            buttonText='Upload from phone'
            buttonStyle={styles.buttonStyle}
            textStyle={styles.lableHeader}
            LocalIcon={ImageGallery}
            onPress={() => { onPressCameraButton('picker') }}
          />
        ) : null
      }

    </View>
  )

  return (
    <View>
      {
        showDropDown ? <SamaaruReactNativeForm
          uiConfiguration={uiConfiguration}
          setFormControls={setFormControls}
          formControls={formControls}
        /> : null
      }
      {
        allowMultiple ? renderCamera() : (documents.length === 0 && renderCamera())
      }
      {
        documents.length ? (
          previewImage ? (
            <View style={{ paddingTop: 10 }}>
              {
                allowMultiple ? (
                  <FlatList
                    data={documents}
                    renderItem={({ item, index }) => <ImagePreview item={item} index={index} />}
                    keyExtractor={(item, index) => item.fileName + index.toString()}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                  />
                ) : <ImagePreview item={documents[0]} index={0} />
              }

            </View>

          ) : (
            <View>
              <Text style={styles.DoumentHeading}>Uploaded Pictures</Text>
              <View style={{ borderTopWidth: 1, opacity: 0.4, color: Colors.formBorderColor, paddingBottom: 6 }} />
              <FlatList
                data={documents}
                renderItem={({ item, index }) => <Slide item={item} index={index} />}
                keyExtractor={(item, index) => index}
              />
            </View>

          )
        ) : null
      }
    </View >
  )
}


const styles = StyleSheet.create({
  lableHeader: {
    fontFamily: FontFamily.ManropeSemiBold,
    fontSize: FontSize.headline5_size,
    color: Colors.primaryFarmlinkGreen,
    lineHeight: 18
  },
  buttonStyle: {
    backgroundColor: Colors.white100
  },
  documentText: {
    fontFamily: FontFamily.ManropeSemiBold,
    fontSize: FontSize.headline5_size,
    color: Colors.text2,
    lineHeight: 18
  },
  PictureLabelText: {
    fontFamily: FontFamily.Manrope,
    fontSize: FontSize.headline5_size,
    color: Colors.text3,
    lineHeight: 18
  },
  DoumentHeading: {
    fontFamily: FontFamily.ManropeBold,
    fontSize: FontSize.headline5_size,
    color: Colors.primaryText,
    lineHeight: 18,
    paddingBottom: 12
  },
  previewMultipleImageIcon: {
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 40,
    marginHorizontal: 20
  },
})

export default ListDocuments
