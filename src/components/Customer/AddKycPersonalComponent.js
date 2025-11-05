import React from "react";
import { View, Text } from "react-native";
import { commonStyles } from "../../config/styles";
import ListDocuments from "../Document";

const AddKycPersonalComponent = (props) => {
  const {
    setIdentityProof,
    setAddressProof,
    documentUIConfiguration,
    setDocumentFormControls,
    documentFormControls,
    addressDocumentUIConfiguration,
    setAddressDocumentFormControls,
    addressDocumentFormControls,
    docError,
    addDocError,
  } = props;

  return (
    <>
      <Text style={[commonStyles.subHeading]}>Identity Proof</Text>
      <ListDocuments
        showDropDown={true}
        documentUIConfiguration={documentUIConfiguration}
        setDocumentFormControls={setDocumentFormControls}
        documentFormControls={documentFormControls}
        shareDocumentDetails={setIdentityProof}
        docError={docError}
        resizeImage
        targetSizeMB={6}
        // resizeImage={true}
        // resizeMaxWidth={200}
      />
      <Text style={[commonStyles.subHeading]}>Address Proof</Text>
      <ListDocuments
        showDropDown={true}
        documentUIConfiguration={addressDocumentUIConfiguration}
        setDocumentFormControls={setAddressDocumentFormControls}
        documentFormControls={addressDocumentFormControls}
        shareDocumentDetails={setAddressProof}
        docError={addDocError}
        resizeImage
        targetSizeMB={6}
        // resizeImage={true}
        // resizeMaxWidth={200}
      />
    </>
  );
};

export default AddKycPersonalComponent;
