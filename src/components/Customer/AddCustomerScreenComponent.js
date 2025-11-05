import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  FlatList,
} from "react-native";
import StatusBar from "../sub_components/Statusbar";
import { commonStyles } from "../../config/styles";
import Modal from "react-native-modals";

import Button from "../sub_components/Button";
import Header from "../../containers/Header";
import { Colors, FontFamily } from "../../config/constants";
import SamaaruReactNativeForm from "../InnoterraFormComponents/InnoterraReactNativeForm";
import LocationIcon from "../../assets/svg/location_blue.svg";
import Location from "../sub_components/Location";
import GeoTagInfoCard from "../card_components/GeoTagInfoCard";
import ListDocuments from "../Document";
import LoadingIndicator from "../sub_components/LoadingIndicator";

const AddCustomerScreenComponent = (props) => {
  const {
    uiConfiguration,
    setFormControls,
    formControls,
    documentUIConfiguration,
    setDocumentFormControls,
    documentFormControls,
    onSave,
    readOnly,
    geoLocation,
    saveLocation,
    loading,
    shareDocumentDetails,
    docError,
    updateFlag,
    buttonLoading,
    onUpdate,
    locationError,
    docErrorMgs,
    alertMsg,
    customerId,
    AlertAction,
    retryDocumentUpload,
    retryCount,
    retryButtonLoading,
    fieldForceApp
  } = props;



  const renderUploadSection = () => (
    <>
      <Text style={commonStyles.subHeadingBoldBlack}>Upload Pictures</Text>
      <ListDocuments
        cameraType={updateFlag ? "capture" : "both"}
        shareDocumentDetails={shareDocumentDetails}
        showDropDown={true}
        resizeImage
        targetSizeMB={6}
        documentUIConfiguration={documentUIConfiguration}
        setDocumentFormControls={setDocumentFormControls}
        documentFormControls={documentFormControls}
        docError={docError}
        docErrorMsg={docErrorMgs || "Please select at least one image/file for each Picture Title"}
      />
      <View style={styles.rowFlexStyle}>
        <Button
          buttonText={updateFlag ? "Update" : "Save"}
          buttonStyle={styles.buttonLayoutStyle}
          onPress={updateFlag ? onUpdate : onSave}
          loading={buttonLoading}
          disabled={buttonLoading}
        />
      </View>
    </>
  );
  

  const getMainView = () => {
    return (
      <>
        {loading ? (
          <LoadingIndicator />
        ) : (
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={{ marginBottom: updateFlag ? 80 : 10 }}
          >
            <SamaaruReactNativeForm
              uiConfiguration={uiConfiguration}
              setFormControls={setFormControls}
              formControls={formControls}
              readOnly={readOnly}
            />

            <Text style={commonStyles.subHeadingBoldBlack}>Business Location</Text>
            <GeoTagInfoCard
              geoLocationDetails={geoLocation}
              header="Note: Fetch your current location"
              headerTextStyle={styles.note}
              saveLocation={saveLocation}
              locationError={locationError}
              updateFlag={updateFlag}
              fieldForceApp={fieldForceApp}
            />

            {
              updateFlag && fieldForceApp ? renderUploadSection() : !updateFlag ? renderUploadSection() : null
            }

            <Modal
                    visible={alertMsg}
                    rounded={true}
                    modalStyle={{ width: 300, backgroundColor: Colors.white100, borderColor: Colors.formBorderColor, borderWidth: 1, borderRadius: 13, padding: 10 }}
                    containerStyle={{}}
                    hasOverlay={true}
                    modalTitle={<Text style={[styles.ModalText, { textAlign: 'center', paddingTop: 8 }]}>Alert</Text>}>
                    <View style={{ borderColor: Colors.formBorderColor }}>
                        <View style={{ padding: 16 }}>
                            <Text style={[styles.ModalText, { textAlign: 'center' }]}>{ retryCount < 4 ? `Store Image upload failed, Please Retry.` : `Customer got created successfully ${customerId}. Please check with Admin user.`}</Text>
                            <Button
                                onPress={() => retryCount < 4 ? retryDocumentUpload() :  AlertAction()}
                                buttonText={ retryCount < 4 ? 'Retry' : 'Confirm' }
                                buttonStyle={{marginTop: 20 }}
                                loading={retryButtonLoading}
                            />
                        </View>
                    </View>
                </Modal>
          </ScrollView>
        )}
      </>
    );
  };

  return (
    <>
      {updateFlag ? (
        getMainView()
      ) : (
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <StatusBar />
          <Header isNotDefault={true} />
          <View style={[styles.contentContainer]}>{getMainView()}</View>
        </KeyboardAvoidingView>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primaryText,
  },
  contentContainer: {
    flex: 1,
    backgroundColor: Colors.white100,
    borderTopRightRadius: 24,
    borderTopLeftRadius: 24,
    //paddingTop: 24,
    paddingLeft: 16,
    paddingRight: 16,
    // paddingBottom: 24
  },
  note: {
    fontSize: 11,
    fontFamily: FontFamily.Manrope,
    lineHeight: 16,
    color: Colors.text4,
  },
  rowFlexStyle: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 20,
  },
  buttonLayoutStyle: {
    height: 48,
    width: 200,
    alignItems: "center",
  },
  rowFlexSpaceStyle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    //marginBottom: 20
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
  }
});

export default AddCustomerScreenComponent;
