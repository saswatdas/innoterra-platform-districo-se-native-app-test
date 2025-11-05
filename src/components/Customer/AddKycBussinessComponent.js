import React from 'react'
import { View, Text } from 'react-native'
import { commonStyles } from '../../config/styles'
import ListDocuments from '../Document'


const AddKycBussinessComponent = (props) => {

    const {
        setBussinessProof,
        documentUIConfiguration,
        setDocumentFormControls,
        documentFormControls,
        businessDocError
    } = props

    return (
        <View>
            <Text style={[commonStyles.subHeading]}>Upload Document</Text>
            <ListDocuments
                showDropDown={true}
                resizeImage
                targetSizeMB={6}
                documentUIConfiguration={documentUIConfiguration}
                setDocumentFormControls={setDocumentFormControls}
                documentFormControls={documentFormControls}
                shareDocumentDetails={setBussinessProof}
                docError={businessDocError}
            />
        </View>
    )
}


export default AddKycBussinessComponent