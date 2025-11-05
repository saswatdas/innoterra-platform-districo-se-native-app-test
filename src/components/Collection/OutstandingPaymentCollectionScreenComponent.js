import React from "react";
import {
  StyleSheet,
  SafeAreaView,
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  FlatList,
  Image,
  RefreshControl
} from "react-native";
import { commonStyles, genericStyles } from "../../config/styles";
import StatusBar from "../sub_components/Statusbar";
import Button from "../sub_components/Button";
import Header from "../../containers/Header";
import { Colors, FontFamily } from "../../config/constants";
import LoadingIndicator from "../sub_components/LoadingIndicator";
import ListDocuments from '../Document'


const OutstandingPaymentCollectionScreenComponent = (props) => {
  const {
    docError,
    addDocError,
    loading,
    isAddCustomer,
    shareDocumentDetails,
    userInfo,
    onSave,
    documentList,
    outstandingBalanceData,
    onRefresh,
    refreshing
  } = props;

  console.log("onSave", onSave)



  return (
    <View style={styles.container}>
      <StatusBar />
      <Header isNotDefault disableBackButton={isAddCustomer ? true : false} />
      <ScrollView style={[styles.contentContainer, { borderRadius: 24 }]} refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }>
        <View>
          <Text style={[commonStyles.Heading]}>
            Collect Payment
          </Text>
          <View style={[styles.textBox, { paddingTop: 20 }]}>
            <Text style={[commonStyles.subHeading]}>
              Scan QR code & Pay
            </Text>
          </View>
          {
            userInfo && userInfo.upiQRCode ? (
              <Image
                source={{
                  uri: userInfo.upiQRCode
                }}
                style={styles.qrImage}
                resizeMode="contain"
              />
            ) : null
          }
          <View style={[styles.textBox, { paddingBottom: 20 }]}>
            {
              outstandingBalanceData && Object.keys(outstandingBalanceData).length ? (
                <>
                  <Text style={commonStyles.subHeading}>Outstanding Balance</Text>
                  <Text style={[commonStyles.listTotalAmountTextStyle]}>{"₹ " + (outstandingBalanceData && outstandingBalanceData.outstanding.toFixed(2) || 0)}</Text>
                </>
              ) : (
                <Text style={commonStyles.subHeading}>Unable to fetch the balance.</Text>
              )
            }

          </View>
          <View style={[styles.textBox, { paddingBottom: 20 }]}>
            <ListDocuments
              showDropDown={false}
              cameraType={"capture"}
              resizeImage
              targetSizeMB={6}
              shareDocumentDetails={shareDocumentDetails}
              docError={docError}
              docErrorMsg={"Please select only one image/file"}
              allowMultiple={false}
              textStyle={styles.lableHeader}
            />
          </View>

          {
            documentList && documentList.length > 0 ? (
              <>
                <Button
                  buttonText="Capture Payment Image"
                  buttonStyle={[commonStyles.activeButtonLayout, { flex: 0.48 }]}
                  textStyle={commonStyles.buttonActiveText}
                  loading={loading}
                  disabled={loading}
                  onPress={onSave}
                />
              </>
            ) : null
          }
        </View>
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
  qrImage: {
    width: 200,
    height: 200,
    alignSelf: "center",
    marginBottom: 20,
  },
  amount: {
    fontSize: 18,
    fontFamily: FontFamily.ManropeBold,
    marginVertical: 5,
    color: Colors.black100,
  },
  textBox: {
    flex: 1, justifyContent: "center", alignItems: "center", paddingBottom: 20
  }
});

export default OutstandingPaymentCollectionScreenComponent;
