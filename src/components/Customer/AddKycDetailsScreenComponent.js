import React from "react";
import {
  StyleSheet,
  SafeAreaView,
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  FlatList,
} from "react-native";
import { commonStyles } from "../../config/styles";
import StatusBar from "../sub_components/Statusbar";
import Button from "../sub_components/Button";
import Header from "../../containers/Header";
import { Colors, FontFamily } from "../../config/constants";
import AddKycBussinessComponent from "./AddKycBussinessComponent";
import AddKycPersonalComponent from "./AddKycPersonalComponent";
import LoadingIndicator from "../sub_components/LoadingIndicator";

const AddKycDetailsScreenComponent = (props) => {
  const {
    OnSave,
    onSkip,
    documentType,
    setIdentityProof,
    setAddressProof,
    setBussinessProof,
    setDocumentType,
    documentUIConfiguration,
    setDocumentFormControls,
    documentFormControls,
    addressDocumentUIConfiguration,
    setAddressDocumentFormControls,
    addressDocumentFormControls,
    businessDocumentUIConfiguration,
    setBusinessDocumentFormControls,
    businessDocumentFormControls,
    docError,
    addDocError,
    businessDocError,
    buttonLoading,
    loading,
    isAddCustomer
  } = props;

  const getTabView = () => {
    if (documentType === "Personal") {
      return (
        <AddKycPersonalComponent
          setIdentityProof={setIdentityProof}
          setAddressProof={setAddressProof}
          documentUIConfiguration={documentUIConfiguration}
          setDocumentFormControls={setDocumentFormControls}
          documentFormControls={documentFormControls}
          addressDocumentUIConfiguration={addressDocumentUIConfiguration}
          setAddressDocumentFormControls={setAddressDocumentFormControls}
          addressDocumentFormControls={addressDocumentFormControls}
          docError={docError}
          addDocError={addDocError}
        />
      );
    } else {
      return (
        <AddKycBussinessComponent
          setBussinessProof={setBussinessProof}
          documentUIConfiguration={businessDocumentUIConfiguration}
          setDocumentFormControls={setBusinessDocumentFormControls}
          documentFormControls={businessDocumentFormControls}
          businessDocError={businessDocError}
          docError={docError}
          addDocError={addDocError}
        />
      );
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar />
      <Header isNotDefault disableBackButton={isAddCustomer ? true : false} />
      <ScrollView style={[styles.contentContainer, { borderRadius: 24 }]}>
        {loading ? (
          <LoadingIndicator />
        ) : (
          <>
            <Text style={[commonStyles.Heading, { paddingBottom: 20 }]}>
              Add KYC Details
            </Text>
            <View style={{ flexDirection: "row", borderWidth: 1 }}>
              <Button
                buttonText="Personal"
                onPress={() => setDocumentType("Personal")}
                buttonStyle={
                  documentType === "Personal"
                    ? styles.activeButtonStyle
                    : styles.inactiveButtonStyle
                }
                textStyle={
                  documentType === "Personal"
                    ? styles.activeButtonTextStyle
                    : styles.inactiveButtonTextStyle
                }
                disabled={documentType === "Business" ? true : false}
              />
              <Button
                buttonText="Business"
                onPress={() => setDocumentType("Business")}
                buttonStyle={
                  documentType === "Business"
                    ? styles.activeButtonStyle
                    : styles.inactiveButtonStyle
                }
                textStyle={
                  documentType === "Business"
                    ? styles.activeButtonTextStyle
                    : styles.inactiveButtonTextStyle
                }
                disabled={documentType === "Personal" ? true : false}
              />
            </View>
            {getTabView()}
            <View style={styles.rowFlexStyle}>
              <Button
                buttonText="Skip"
                buttonStyle={[
                  commonStyles.inActiveButtonLayout,
                  { flex: 0.48, borderWidth: 0.5 },
                ]}
                textStyle={commonStyles.buttonInactiveText}
                onPress={onSkip}
              />
              <Button
                buttonText="Save"
                buttonStyle={[commonStyles.activeButtonLayout, { flex: 0.48 }]}
                textStyle={commonStyles.buttonActiveText}
                onPress={OnSave}
                loading={buttonLoading}
              />
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primaryText,
  },
  contentContainer: {
    flex: 1,
    flexGrow: 1,
    backgroundColor: Colors.white100,
    borderTopRightRadius: 24,
    borderTopLeftRadius: 24,
    paddingTop: 32,
    paddingBottom: 80,
    paddingLeft: 16,
    paddingRight: 16,
    borderRadius: 24,
  },
  rowFlexStyle: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 20,
    paddingBottom: 50,
  },
  buttonLayoutStyle: {
    height: 48,
    width: 200,
    alignItems: "center",
    marginBottom: 20,
  },
  activeButtonStyle: {
    flex: 0.5,
    borderRadius: 0,
  },
  inactiveButtonStyle: {
    flex: 0.5,
    borderRadius: 0,
    backgroundColor: Colors.white2,
  },
  activeButtonTextStyle: {
    fontSize: 12,
    color: Colors.white2,
    fontFamily: FontFamily.ManropeBold,
  },
  inactiveButtonTextStyle: {
    fontSize: 12,
    color: Colors.primaryFarmlinkGreen,
    fontFamily: FontFamily.ManropeBold,
  },
});

export default AddKycDetailsScreenComponent;
