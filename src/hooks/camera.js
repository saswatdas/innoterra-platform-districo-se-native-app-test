import React, { useState, useCallback, useEffect } from 'react'
import { View, Text, StyleSheet, FlatList, TouchableHighlight, PermissionsAndroid, Platform } from 'react-native'
import { useNavigation } from "@react-navigation/native"
import { launchCamera, launchImageLibrary } from 'react-native-image-picker'
import Permissions from 'react-native-permissions'
import ImageResizer from '@bam.tech/react-native-image-resizer'
import * as mime from 'react-native-mime-types'
import { delay } from '../utils/general'

import { FontFamily, FontSize, Colors } from '../config/constants'

import Button from './sub_components/Button'

import SvgImageViewer from './sub_components/SvgImageViewer'
import CameraIcon from '../assets/svg/camera.svg'
import ImageGallery from '../assets/svg/image_gallery.svg'
import deleteIcon from '../assets/svg/delete.svg'
import Camera from './sub_components/Camera'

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
        }
    } = props

    const navigation = useNavigation()

    const data = [
        {
            document_type: 'store fornt',
            document_name: 'asss.jpg'
        },
        {
            document_type: 'store back',
            document_name: 'asss.jpg'
        },
        {
            document_type: 'store fornt',
            document_name: 'asss.jpg'
        },
        {
            document_type: 'store back',
            document_name: 'asss.jpg'
        }
    ]

    const [isPermissionGranted, setIsPermissionGranted] = useState(null)
    const [documents, setDocuments] = useState([])
    const [showModal, setShowModal] = useState(false)
    const [selectedType, setSelectedtype] = useState(null)
    const [pictureData, setPictureData] = useState({})


    const handlePictureTaken = async (data) => {
        console.log('data', data)
        const fileMimeType = data.type || mime.lookup(data.uri)
        const fileExtension = mime.extension(fileMimeType)
        const isPic = (fileExtension === 'jpeg' || fileExtension === 'jpg' || fileExtension === 'png')
        if (resizeImage && isPic) {
            const result = await ImageResizer.createResizedImage(data.uri, resizeMaxWidth || 1000, resizeMaxHeight || 1000, fileExtension.toUpperCase(), resizeQuality || 90, 0)
            setPictureData({ ...result, fileMimeType, fileExtension })
            setDocuments([...documents, { ...result, fileMimeType, fileExtension }])
        } else {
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
        return name.split('_')[name.split('_').length -1]
    }




    const openCameraOrGallery = async () => {
        if (selectedType === 'capture') {
            await launchCamera(options, setPictureData)
        } else {
            await launchImageLibrary(options, setPictureData)
        }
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

    const Slide = ({ item, index }) => {
        return (
            <View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingBottom: 10 }}>
                    <View style={{ flexDirection: 'column', justifyContent: 'space-between' }}>
                        <Text>{ SplitName(item.fileName)}</Text>
                        {/* <Text>{item.document_name}</Text> */}
                    </View>
                    <View>
                        <TouchableHighlight onPress={() => removeImage(index)}>
                            <SvgImageViewer LocalIcon={deleteIcon} height={20} width={20} />
                        </TouchableHighlight>
                    </View>
                </View>
                <View style={{ borderTopWidth: 1, opacity: 0.4, color: Colors.formBorderColor, paddingBottom: 10 }} />
            </View>
        )

    }

    return (
        <View style={{ marginVertical: 30 }}>
            <Text style={styles.lableHeader}>Add Picture</Text>
            <Text style={{ fontFamily: FontFamily.Manrope, fontSize: FontSize.body6_size, color: Colors.text4, lineHeight: 16.5 }}>Upload product picture/video</Text>

            <View style={{ flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' }}>
                {
                    ['both', 'capture'].includes(cameraType) ? (
                        <Button
                            onPress={() => { setSelectedtype('capture') }}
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
                            onPress={() => { setSelectedtype('picker') }}
                        />
                    ) : null
                }

            </View>

            {
                documents.length ?
                    (
                        <View>
                            <Text>Uploaded Pictures</Text>
                            <View style={{ borderTopWidth: 1, opacity: 0.4, color: Colors.formBorderColor, paddingBottom: 6 }} />
                            {
                                documents.map((item, index) => {
                                    return (
                                        <Slide item={item} index={index.toString()} />
                                    )
                                })
                            }
                            {/* <FlatList
                                data={documents}
                                showsVerticalScrollIndicator={false}
                                renderItem={({ item, index }) => <Slide item={item} index={index} />}
                                keyExtractor={(item, index) => index.toString()}
                            /> */}
                        </View>

                    ) : null
            }
        </View>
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
    }
})

export default ListDocuments
