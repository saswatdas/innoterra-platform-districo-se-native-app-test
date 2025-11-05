import React, { useState, useCallback, useEffect } from 'react'
import { useFocusEffect, useIsFocused } from '@react-navigation/native'
import SalesExecutiveItemWiseReportScreenComponent from '../../components/SalesExecutive/SalesExecutiveItemWiseReportScreenComponent'
import { useNavigation } from "@react-navigation/native"
import { useSelector } from 'react-redux'
import { useLazyGetSalesExecutiveRoutesQuery, useLazyGetSalesExecutiveItemWiseReportQuery } from '../../api/CommonServices'
import { mandatoryHeadersOptionBasedOnRole, mandatoryHeadersOption } from '../../utils/mandatoryHeaders'
import { navigateToHome } from '../../utils/service'
import { errorHandler } from '../../utils/errorHandling'
import { exportItemWiseReportToExcel } from '../../utils/xlxs_export'
import { handleFinalOnSubmit, ERROR_MESSAGES, COMMON_REGEXES, getUpdatedValuesOnly, validateFormControl2 } from '../../components/InnoterraFormComponents/InnoterraReactNativeFormHelper'

const SalesExecutiveItemWiseReportScreen = (props) => {

    const isFocused = useIsFocused()
    const navigation = useNavigation()
    //console.log("props.route.params.isASM", props.route.params.isASM)

    const [getSalesExecutiveRoutes] = useLazyGetSalesExecutiveRoutesQuery()
    const [getSalesExecutiveItemWiseReport] = useLazyGetSalesExecutiveItemWiseReportQuery()

    const { fromDate, toDate } = useSelector(state => state.dateFilter)

    const [isASM, setIsASM] = useState(props.route.params.isASM)
    const [itemWiseReportData, setItemWiseReportData] = useState({})
    const [loading, setLoading] = useState(false)


    const readOnly = false

    const sectionArrangement = [
        {
            uiArrangements: ['route']
        }
    ]

    const uiConfiguration = { // onsubmit functions should come ver here to be handled withing config
        uiControls: {
            route: {
                label: 'Route',
                name: 'route',
                type: 'multi-select',
                isRequired: true
            }
        },
        sectionArrangements: sectionArrangement,
        onSubmit: async (fieldLabel, value, higherLevelFieldLabel = null) => {
            handleFinalOnSubmit(fieldLabel, value, formControls, uiConfiguration, setFormControls, submitFormData, higherLevelFieldLabel)
        }
    }

    const submitFormData = async (formData) => {
        return { return_code: 1 }
    }

    const rawformControl = {
        route: {
            value: [],
            error: null,
            dbValue: '',
            options: [],
            isDisabled: false,
        }
    }

    const [formControls, setFormControls] = useState(rawformControl)

    useFocusEffect(
        useCallback(() => {
            setFormControls({ ...rawformControl })
            fetchSalesExecutiveRoutes()
            //fetchSalesExecutiveItemWiseReport()
        }, [isFocused])
    )


    useEffect(() => {
        if (formControls.route.value.length > 0) {
            fetchSalesExecutiveItemWiseReport()
        } else {
            setItemWiseReportData({})
        }
    }, [formControls, fromDate, toDate])




    const fetchSalesExecutiveItemWiseReport = async () => {
        try {
            const headerOptions = props.route.params.isASM ? await mandatoryHeadersOptionBasedOnRole() : await mandatoryHeadersOption()
            setLoading(true)
            const reqbody = {
                isASM: isASM,
                fromDate,
                toDate,
                route: formControls.route.value.length > 0 ? JSON.stringify(formControls.route.value) : null,
                headerOptions: headerOptions
            }
            const response = await getSalesExecutiveItemWiseReport(reqbody).unwrap()
            //console.log("getSalesExecutiveItemWiseReport response:-", response)
            if (response.status === 'Success') {
                setItemWiseReportData(response.reportData)
            } else {
                setItemWiseReportData({})
            }
            setLoading(false)
        } catch (error) {
            setItemWiseReportData({})
            setLoading(false)
            console.log('error while fetching list data:-', error)
            errorHandler(error)
        }
    }

    const fetchSalesExecutiveRoutes = async () => {
        try {
            const tempFormControls = rawformControl
            const headerOptions = props.route.params.isASM ? await mandatoryHeadersOptionBasedOnRole() : await mandatoryHeadersOption()
            setLoading(true)
            const reqbody = {
                isASM: isASM,
                headerOptions: headerOptions
            }
            const response = await getSalesExecutiveRoutes(reqbody).unwrap()
            //console.log("getSalesExecutiveRoutes response:-", response)
            if (response.status === 'Success') {
                tempFormControls.route.options = response?.masters || []

                if (tempFormControls.route.options.length === 1) {
                    tempFormControls.route.value.push(tempFormControls.route.options[0].label)
                    tempFormControls.route.isDisabled = true
                } else if(tempFormControls.route.options.length > 0) {
                    tempFormControls.route.options.map(item => tempFormControls.route.value.push(item.value))
                    tempFormControls.route.isDisabled = false
                } else {
                    tempFormControls.route.isDisabled = false
                }

                setFormControls(tempFormControls)
            }
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log('error while fetching list data:-', error)
            errorHandler(error)
        }
    }


    const handleExport = async () => {
        exportItemWiseReportToExcel({
            columns: itemWiseReportData.columns,
            rows: itemWiseReportData.rows,
            totalOrderQty: itemWiseReportData.totalOrderQty,
            totalOrderCount: itemWiseReportData.totalOrderCount,
            dateRange: itemWiseReportData.dateRange
        })
    };

    return (
        <>
            <SalesExecutiveItemWiseReportScreenComponent
                loading={loading}
                uiConfiguration={uiConfiguration}
                setFormControls={setFormControls}
                formControls={formControls}
                itemWiseReportData={itemWiseReportData}
                handleExport={handleExport}
            />
        </>
    )

}

export default SalesExecutiveItemWiseReportScreen