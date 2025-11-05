import React, { useState, useEffect } from 'react'
import { StyleSheet, View, Platform, PermissionsAndroid } from 'react-native'

import ImageResizer from '@bam.tech/react-native-image-resizer'
import * as mime from 'react-native-mime-types'
import { launchCamera, launchImageLibrary } from 'react-native-image-picker'
import Permissions from 'react-native-permissions'

import Camera from '../Camera'
import ImagePreview from '../ImagePreview'

/* toggle includeExtra */
const includeExtra = true
const CAMERA_PERMISSION = 'camera'

const DocumentHandler = (props) => {
  const {
    onCapture,
    resizeImage,
    resizeMaxWidth,
    resizeMaxHeight,
    resizeQuality,
    type = 'capture',
    permissionDialogTitle = 'Permission to use camera',
    permissionDialogMessage = 'We need your permission to use your camera phone',
    options= {
      selectionLimit: 0,
      mediaType: 'mixed',
      includeExtra
    }
  } = props

  console.log('props.navigation 2', props.route)

  const [isPictureCaptured, setIsPictureCaptured] = useState(false)
  const [pictureData, setPictureData] = useState({})
  const [isPermissionGranted, setIsPermissionGranted] = useState(null)


  const handlePictureTaken = async (data) => {
    console.log('data', data)
    const fileMimeType = data.type || mime.lookup(data.uri)
    const fileExtension = mime.extension(fileMimeType)
    const isPic = (fileExtension === 'jpeg' || fileExtension === 'jpg' || fileExtension === 'png')
    if (resizeImage && isPic) {
      const result = await ImageResizer.createResizedImage(data.uri, resizeMaxWidth || 1000, resizeMaxHeight || 1000, fileExtension.toUpperCase(), resizeQuality || 90, 0)
      setPictureData({ ...result, fileMimeType, fileExtension })
    } else {
      setPictureData({ ...data, fileMimeType, fileExtension })
    }
    setIsPictureCaptured(true)
  }


  const submitPicture = () => {
    setIsPictureCaptured(false)
    onCapture(pictureData)
  }

  const resetPicture = () => {
    setPictureData({})
    setIsPictureCaptured(false)
  }


  const openCameraOrGallery = async () => {
    if (type === 'capture') {
      await launchCamera(options, setPictureData)
    } else {
      await launchImageLibrary(options, setPictureData)
    }
  }

  useEffect(() => {
    // if (isPermissionGranted) {
    //   openCameraOrGallery()
    // } else {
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
    //}


  }, [])


  useEffect(() => {
    if (isPermissionGranted) {
      openCameraOrGallery()
    }
  }, [isPermissionGranted])

  useEffect(() => {
    if (pictureData && pictureData.assets && pictureData.assets.length) {
      handlePictureTaken(pictureData.assets[0])
    }
  }, [pictureData])


  return (
    <View style={styles.cameraContainer}>
      {/* {
        !isPictureCaptured
          ? (
            <View style={styles.cameraContainer}>
              <Camera
                handlePictureTaken={handlePictureTaken}
                type={type}
                pictureData={pictureData}
                setPictureData={setPictureData}
              />
            </View>
          )
          : (
            <ImagePreview
              submitPicture={submitPicture}
              pictureData={pictureData}
              resetPicture={resetPicture}
            />
          )
      } */}

      {
        isPictureCaptured ? (
          <ImagePreview
            submitPicture={submitPicture}
            pictureData={pictureData}
            resetPicture={resetPicture}
          />
        ) : (
          null
        )
      }
    </View>
  )

}


export default DocumentHandler

const styles = StyleSheet.create({
  cameraContainer: {
    flex: 1,
    position: 'relative'
  }
})
