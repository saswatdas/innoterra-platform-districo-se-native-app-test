import React, { useState, useCallback, useEffect } from "react"
import {
    useFocusEffect,
    useNavigation,
    useIsFocused
} from "@react-navigation/native"

import OutstandingPaymentCollectionScreenComponent from "../../components/Collection/OutstandingPaymentCollectionScreenComponent"

import { useCreatePaymentCaptureMutation } from "../../api/CommonServices"

import { useLazyGetMasterDataQuery } from "../../api/MasterServices"
import { mandatoryHeadersOption, mandatoryHeadersOptionBasedOnRole } from "../../utils/mandatoryHeaders"

import { erpToken, toastAndroid } from '../../utils/general'
import { errorHandler } from "../../utils/errorHandling"

import { fetchOustandingBalance } from '../../store/Apis/erp'


const OutstandingPaymentCollectionScreen = (props) => {
    console.log("props", JSON.stringify(props.route.params))

    const customerDetails = props?.route?.params?.customer || null
    const isFocused = useIsFocused()
    const navigation = useNavigation()

    const [createPaymentCapture] = useCreatePaymentCaptureMutation()
    const [loading, setLoading] = useState(false);
    const [docError, setDocError] = useState(false)
    const [documentList, setDocumentList] = useState([])
    const [userInfo, setUserInfo] = useState(null)
    const [outstandingBalanceData, setOutstandingBalanceData] = useState(null)
    const [refreshing, setRefreshing] = useState(false);

    useFocusEffect(
        useCallback(() => {
            setDocumentList([])
            setUserInfo(customerDetails)
            setDocError(false)
            outstandingBalance()
        }, [isFocused])
    )




    const shareDocumentDetails = (documentArray) => {
        console.log("Document Array:-", documentArray)
        setDocError(false)
        setDocumentList(documentArray)
    }

    const outstandingBalance = async () => {
        try {
            setLoading(true)
            let headerOptions = await mandatoryHeadersOption()
            const axiosHeaders = { headers: headerOptions }
            const response = await fetchOustandingBalance(customerDetails.customerId || userInfo.customerId, axiosHeaders)

            console.log("outstandingBalance response:-", response.message)
            setOutstandingBalanceData(response.message)
            setLoading(false);
        } catch (error) {
            setOutstandingBalanceData(null)
            setLoading(false)
            console.log('error for outstandingBalance the request', error)
            errorHandler(error)
        }
    }


    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        try {
            await outstandingBalance()
        } catch (err) {
            console.warn('refresh failed', err);
        } finally {
            setRefreshing(false);
        }
    }, []);



    const onSave = async () => {
        try {

            const headerOptions = await mandatoryHeadersOptionBasedOnRole()
            if (!userInfo) {
                setIsCustomerSelected(true)
                toastAndroid('Please select the Customer')
                return
            }
            if (documentList.length === 0) {
                setDocError(true)
                return
            }
            setLoading(true)
            const customerFormData = new FormData();
            const newdocumentList = documentList.map((fileItem) => {
                const documentName = fileItem.name;
                return {
                    uri: fileItem.uri,
                    type: fileItem.fileMimeType,
                    name: documentName,
                };
            });
            customerFormData.append("customerId", userInfo.customerId)

            for (var i = 0; i < newdocumentList.length; i++) {
                customerFormData.append("files", newdocumentList[i])
            }

            const payload = {
                body: customerFormData,
                headerOptions: {
                    ...headerOptions,
                    "Content-Type": `multipart/form-data`
                }
            };

            const response = await createPaymentCapture(payload).unwrap()
            console.log("useCreateVisitMutation response:-", response)
            setLoading(false);
            if (response.message === 'Payment Capture Created Successfully') {
                toastAndroid(response.message)
                navigation.navigate('HomeContainer', { screen: 'Customer' })
            } else {
                errorHandler(response)
            }
        } catch (error) {
            setLoading(false)
            console.log('error creating the request', error)
            errorHandler(error)
        }
    }

    return (
        <>
            <OutstandingPaymentCollectionScreenComponent
                loading={loading}
                onSave={onSave}
                userInfo={userInfo}
                shareDocumentDetails={shareDocumentDetails}
                documentList={documentList}
                outstandingBalanceData={outstandingBalanceData}
                onRefresh={onRefresh}
                refreshing={refreshing}
            />
        </>
    );
};

export default OutstandingPaymentCollectionScreen;
