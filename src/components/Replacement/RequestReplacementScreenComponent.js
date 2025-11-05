import React, { useState, useRef } from "react";
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
} from "react-native";
import StatusBar from "../sub_components/Statusbar";
import Header from "../../containers/Header";
import { Colors, FontFamily, FontSize, Margin } from "../../config/constants";
import OrderStatusCard from "../card_components/OrderStatusCard";
import SKUReplacementList from "../card_components/SKUReplacementList";
import Button from "../sub_components/Button";
import SamaaruReactNativeForm from "../InnoterraFormComponents/InnoterraReactNativeForm";
import { commonStyles } from "../../config/styles";
import LoadingIndicator from "../sub_components/LoadingIndicator";

const RequestReplacementScreenComponent = (props) => {
  const {
    orderDetails,
    typeOfRequest = "Return",
    ProceedToReplacement,
    uiConfiguration,
    setFormControls,
    formControls,
    readOnly,
    loading,
  } = props;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar />
      <Header
        isNotDefault={true}
        header={typeOfRequest + " Request"}
        subHeader={orderDetails.storeName}
      />
      <View
        style={[
          styles.contentContainer,
          { flex: 1, borderRadius: 24, paddingBottom: 24 },
        ]}
      >
        {loading ? (
          <LoadingIndicator />
        ) : (
          <>
            <Text style={[commonStyles.Heading, { paddingBottom: 20 }]}>
              Order Details
            </Text>
            <OrderStatusCard orderDetails={orderDetails} />
            <Text style={[commonStyles.formSubHeader, { marginBottom: 8 }]}>
              Choose SKU from the list to initiate {typeOfRequest.toLowerCase()}
            </Text>
            <SamaaruReactNativeForm
              uiConfiguration={uiConfiguration}
              setFormControls={setFormControls}
              formControls={formControls}
              readOnly={readOnly}
            />
            {formControls.select_SKU.value != "" && (
              <Button
                onPress={ProceedToReplacement}
                buttonText={"Proceed to " + typeOfRequest}
                buttonStyle={styles.buttonBoxStyle}
                textStyle={{ color: Colors.primaryFarmlinkGreen, fontSize: 12 }}
              />
            )}
          </>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primaryText,
  },
  contentContainer: {
    backgroundColor: Colors.white100,
    paddingTop: 24,
    paddingHorizontal: 16,
  },
  requestList: {
    paddingVertical: 32,
    paddingHorizontal: 37,
    fontFamily: FontFamily.Manrope,
    fontSize: FontSize.body2_size,
    color: Colors.text3,
    lineHeight: 24,
    textAlign: "center",
  },
  dropDown: {
    height: 48,
    borderWidth: 0.3,
    borderRadius: 8,
    marginTop: 15,
    borderColor: Colors.gray_1400,
    backgroundColor: Colors.white2,
  },
  buttonBoxStyle: {
    marginHorizontal: 40,
    height: 48,
    marginTop: 20,
    backgroundColor: Colors.primaryHappyBlue6,
  },
});

export default RequestReplacementScreenComponent;
