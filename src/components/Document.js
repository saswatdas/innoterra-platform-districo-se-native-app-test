import React, { useState, useCallback, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  PermissionsAndroid,
  Platform,
  Image,
} from "react-native";
import {
  useNavigation,
  useFocusEffect,
  useIsFocused,
} from "@react-navigation/native";
import { launchCamera, launchImageLibrary } from "react-native-image-picker";
import Permissions from "react-native-permissions";
import ImageResizer from "@bam.tech/react-native-image-resizer";
import * as mime from "react-native-mime-types";
import { delay } from "../utils/general";

import { FontFamily, FontSize, Colors } from "../config/constants";

import Button from "./sub_components/Button";
import SamaaruReactNativeForm from "./InnoterraFormComponents/InnoterraReactNativeForm";

import SvgImageViewer from "./sub_components/SvgImageViewer";
import CameraIcon from "../assets/svg/camera.svg";
import ImageGallery from "../assets/svg/image_gallery.svg";
import deleteIcon from "../assets/svg/delete.svg";
import Camera from "./sub_components/Camera";
import BackCross from "../assets/svg/back_cross.svg";

/* toggle includeExtra */
const includeExtra = true;

const PERMISSION_AUTHORIZED = "authorized";
const CAMERA_PERMISSION = "camera";

const ListDocuments = (props) => {
  const {
    resizeImage,
    targetSizeMB,
    resizeMaxWidth,
    resizeMaxHeight,
    resizeQuality,
    cameraType = "both", // type are capture, picker, both
    permissionDialogTitle = "Permission to use camera",
    permissionDialogMessage = "We need your permission to use your camera phone",
    options = {
      selectionLimit: 0,
      mediaType: "mixed",
      includeExtra,
    },
    showDropDown = false,
    allowMultiple = true,
    previewImage = false,
    shareDocumentDetails,
    documentUIConfiguration,
    setDocumentFormControls,
    documentFormControls,
    docError = false,
    docErrorMsg
  } = props;

  const [isPermissionGranted, setIsPermissionGranted] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedType, setSelectedtype] = useState(null);
  const [pictureData, setPictureData] = useState({});

  //console.log('documentFormControls.type_of_document', documentFormControls.type_of_document)

  // const uiConfiguration = { // onsubmit functions should come ver here to be handled withing config
  //     uiControls: {
  //         type_of_document: {
  //             label: 'Select Picture Title',
  //             name: 'type_of_document',
  //             type: 'single-select',
  //             isRequired: true
  //         }
  //     },
  //     uiArrangements: [
  //         'type_of_document'
  //     ],
  //     onSubmit: async (fieldLabel, value) => {
  //     }
  // }
  // const [formControls, setFormControls] = useState({
  //     type_of_document: {
  //         value: null,
  //         options: [{ label: 'Store Front Image', value: 'Store Front Image' }, { label: 'Store Close Image', value: 'Store Close Image' }, { label: 'Operator Image', value: 'Operator Image' }, { label: 'Aadhaar Front Image', value: 'Aadhaar Front Image' }, { label: 'Aadhaar Back Image', value: 'Aadhaar Back Image' }],
  //         error: null,
  //         dbValue: ''
  //     }
  // })

  const calculateQuality = (currentSizeBytes, targetSizeMB) => {
    const targetSizeBytes = targetSizeMB * 1024 * 1024;
    return Math.min(1, Math.sqrt(targetSizeBytes / currentSizeBytes));
  }

  const handlePictureTaken = async (data) => {
    const fileMimeType = data.type || mime.lookup(data.uri);
    const fileExtension = mime.extension(fileMimeType);
    const isPic =
      fileExtension === "jpeg" ||
      fileExtension === "jpg" ||
      fileExtension === "png";
    if (resizeImage && isPic) {
      let result = await ImageResizer.createResizedImage(
        data.uri,
        resizeMaxWidth || 1000,
        resizeMaxHeight || 1000,
        fileExtension.toUpperCase(),
        resizeQuality || 90,
        0
      );
      if (targetSizeMB) {
        const currentSizeBytes = result.size;
        const currentSizeMB = currentSizeBytes / (1024 * 1024)
        console.log(`current image size: ${currentSizeMB.toFixed(2)} MB`)
        if (currentSizeMB > targetSizeMB) {
          const newQuality = calculateQuality(currentSizeBytes, targetSizeMB);
          result = await ImageResizer.createResizedImage(
            data.uri,
            resizeMaxWidth || 1000,
            resizeMaxHeight || 1000,
            fileExtension.toUpperCase(),
            newQuality,
            0
          )
          const newSizeBytes = result.size
          const newSizeMB = newSizeBytes / (1024 * 1024)
          console.log(`Resized image size: ${newSizeMB.toFixed(2)} MB`)
        }
      }
      setPictureData({ ...result, fileMimeType, fileExtension });
      if (showDropDown) {
        result.type_of_document = documentFormControls.type_of_document.value;
      }
      setDocuments([...documents, { ...result, fileMimeType, fileExtension }]);
      if (shareDocumentDetails) {
        shareDocumentDetails([
          ...documents,
          { ...result, fileMimeType, fileExtension },
        ]);
      }
    } else {
      if (showDropDown) {
        data.type_of_document = documentFormControls.type_of_document.value;
      }
      setDocuments([
        ...documents,
        { ...data, fileMimeType, fileExtension, name: data.fileName },
      ]);
      setPictureData({
        ...data,
        fileMimeType,
        fileExtension,
        name: data.fileName,
      });
      if (shareDocumentDetails) {
        shareDocumentDetails([
          ...documents,
          { ...data, fileMimeType, fileExtension, name: data.fileName },
        ]);
      }
    }
  };

  useEffect(() => {
    if (pictureData && pictureData.assets && pictureData.assets.length) {
      handlePictureTaken(pictureData.assets[0]);
    }
  }, [pictureData]);

  const removeImage = (index) => {
    const newArr = [
      ...documents.slice(0, index),
      ...documents.slice(index + 1),
    ];
    setDocuments(newArr);
    if (shareDocumentDetails) {
      shareDocumentDetails(newArr);
    }
  };

  const SplitName = (name) => {
    return name.split("_")[name.split("_").length - 1];
  };

  const openCameraOrGallery = async () => {
    if (selectedType === "capture") {
      await launchCamera(options, setPictureData);
    } else {
      await launchImageLibrary(options, setPictureData);
    }
    setSelectedtype(null);
  };

  const onCamera = async (type) => {
    if (isPermissionGranted) {
      openCameraOrGallery();
    } else {
      if (Platform.OS === "ios") {
        Permissions.request(CAMERA_PERMISSION).then((response) => {
          setIsPermissionGranted(true);
        });
      } else if (Platform.OS === "android" && !isPermissionGranted) {
        PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA, {
          title: permissionDialogTitle,
          message: permissionDialogMessage,
        }).then((granted) => {
          const isAuthorized =
            Platform.Version >= 23
              ? granted === PermissionsAndroid.RESULTS.GRANTED
              : granted === true;

          setIsPermissionGranted(true);
        });
      } else {
        setIsPermissionGranted(true);
      }
    }
  };

  useEffect(() => {
    if (isPermissionGranted) {
      openCameraOrGallery();
    }
  }, [isPermissionGranted]);

  useEffect(() => {
    if (selectedType) {
      onCamera();
    }
  }, [selectedType]);

  const onPressCameraButton = (type) => {
    console.log("type", type, showDropDown);
    if (showDropDown) {
      if (
        documentUIConfiguration.uiControls.type_of_document.isRequired &&
        !documentFormControls.type_of_document.value
      ) {
        console.log("type", type, showDropDown);
        const tempFormControls = { ...documentFormControls };
        tempFormControls.type_of_document.error = "This Field is Mandatory";
        setDocumentFormControls({ ...tempFormControls });
      } else {
        setSelectedtype(type);
      }
    } else {
      setSelectedtype(type);
    }
  };

  const Slide = ({ item, index }) => {
    return (
      <View>
        <View style={styles.rowFlexStyle}>
          <View>
            <View style={styles.colFlexStyle}>
              {showDropDown ? (
                <Text style={styles.documentText}>{item.type_of_document}</Text>
              ) : null}
              <Text style={styles.PictureLabelText}>
                {item.fileName ? SplitName(item.fileName) : item.name}
              </Text>
            </View>
          </View>
          <View>
            <TouchableOpacity onPress={() => removeImage(index)}>
              <SvgImageViewer LocalIcon={deleteIcon} height={20} width={20} />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.viewBorderStyle} />
      </View>
    );
  };

  const ImagePreview = ({ item, index }) => {
    console.log("item", item);
    return (
      <View style={styles.imagePreviewStyle}>
        <View
          style={[styles.previewMultipleImageIcon, { position: "relative" }]}
        >
          <Image style={styles.imageStyle} source={{ uri: item.uri }} />
        </View>
        <View style={styles.fixedPosition}>
          <TouchableOpacity onPress={() => removeImage(index)}>
            <SvgImageViewer LocalIcon={BackCross} height={20} width={20} />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderCamera = () => (
    <View style={styles.cameraLayout}>
      {["both", "capture"].includes(cameraType) ? (
        <Button
          onPress={() => {
            onPressCameraButton("capture");
          }}
          buttonText="Take a Picture"
          buttonStyle={styles.buttonStyle}
          LocalIcon={CameraIcon}
          textStyle={styles.lableHeader}
        />
      ) : null}
      {cameraType === "both" ? (
        <View style={styles.uploadFileLayout}></View>
      ) : null}
      {["both", "picker"].includes(cameraType) ? (
        <Button
          buttonText="Upload from phone"
          buttonStyle={styles.buttonStyle}
          textStyle={styles.lableHeader}
          LocalIcon={ImageGallery}
          onPress={() => {
            onPressCameraButton("picker");
          }}
        />
      ) : null}
    </View>
  );

  return (
    <View>
      {showDropDown && documentUIConfiguration ? (
        <SamaaruReactNativeForm
          uiConfiguration={documentUIConfiguration}
          setFormControls={setDocumentFormControls}
          formControls={documentFormControls}
        />
      ) : null}
      {allowMultiple
        ? renderCamera()
        : documents.length === 0 && renderCamera()}

      {!!docError && (
        <Text style={{ color: "#e83f3f" }}>
          {docErrorMsg ? docErrorMsg : `Please the select the image/file`}
        </Text>
      )}

      {documents.length ? (
        previewImage ? (
          <View style={{ paddingTop: 10 }}>
            <FlatList
              data={documents}
              renderItem={({ item, index }) => (
                <ImagePreview item={item} index={index} />
              )}
              keyExtractor={(item, index) =>
                item.fileName
                  ? item.fileName + index.toString()
                  : item.name + index.toString()
              }
              horizontal
              showsHorizontalScrollIndicator={false}
            />
          </View>
        ) : (
          <View>
            <Text style={styles.DoumentHeading}>Uploaded Pictures</Text>
            <View style={styles.DocumentViewLayout} />
            <FlatList
              data={documents}
              renderItem={({ item, index }) => (
                <Slide item={item} index={index} />
              )}
              keyExtractor={(item, index) => index}
            />
          </View>
        )
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  lableHeader: {
    fontFamily: FontFamily.ManropeSemiBold,
    fontSize: FontSize.headline5_size,
    color: Colors.primaryFarmlinkGreen,
    lineHeight: 18,
  },
  buttonStyle: {
    backgroundColor: Colors.white100,
  },
  documentText: {
    fontFamily: FontFamily.ManropeSemiBold,
    fontSize: FontSize.headline5_size,
    color: Colors.text2,
    lineHeight: 18,
  },
  PictureLabelText: {
    fontFamily: FontFamily.Manrope,
    fontSize: FontSize.headline5_size,
    color: Colors.text3,
    lineHeight: 18,
  },
  DoumentHeading: {
    fontFamily: FontFamily.ManropeBold,
    fontSize: FontSize.headline5_size,
    color: Colors.primaryText,
    lineHeight: 18,
    paddingBottom: 12,
  },
  previewMultipleImageIcon: {
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 40,
    marginHorizontal: 20,
  },
  DocumentViewLayout: {
    borderTopWidth: 1,
    opacity: 0.4,
    color: Colors.formBorderColor,
    paddingBottom: 6,
  },
  uploadFileLayout: {
    width: 24,
    height: 0,
    opacity: 0.2,
    borderWidth: 0.4,
    transform: [{ rotate: "90deg" }],
    backgroundColor: Colors.gray_1400,
  },
  cameraLayout: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
  },
  fixedPosition: {
    position: "absolute",
    top: -5,
    zIndex: 999,
    right: 0,
  },
  imageStyle: {
    width: 146,
    height: 200,
  },
  imagePreviewStyle: {
    marginVertical: 20,
    minHeight: 200,
    backgroundColor: Colors.white100,
    minHeight: 200,
  },
  viewBorderStyle: {
    borderTopWidth: 1,
    opacity: 0.4,
    color: Colors.formBorderColor,
    paddingBottom: 10,
  },
  rowFlexStyle: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingBottom: 10,
  },
  colFlexStyle: {
    flexDirection: "column",
    justifyContent: "space-between",
  },
});

export default ListDocuments;
