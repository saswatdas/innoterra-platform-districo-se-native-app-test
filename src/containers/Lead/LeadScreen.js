import React, { useState, useCallback } from 'react'
import { useFocusEffect, useIsFocused } from '@react-navigation/native'
import LeadScreenComponent from '../../components/Lead/LeadScreenComponent'
import { handleFinalOnSubmit, ERROR_MESSAGES, COMMON_REGEXES, getUpdatedValuesOnly, validateFormControl2 } from '../../components/InnoterraFormComponents/InnoterraReactNativeFormHelper'
import { useNavigation } from "@react-navigation/native"
import { toastAndroid } from '../../utils/general'
import { useLazyGetLeadListQuery, useUpdateLeadStatusMutation } from '../../api/LeadServices'
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'
import { errorHandler } from '../../utils/errorHandling'
const LeadScreen = (props) => {

    const filters = [
        {
            label: 'Open',
            value: 'Open'
        },
        {
            label: 'Onboarded',
            value: 'Onboarded'
        },
        {
            label: 'Not Interested',
            value: 'Not Interested'
        },
        {
            label: 'Invalid',
            value: 'Invalid'
        }
    ]

    const isFocused = useIsFocused()
    const navigation = useNavigation()

    const [getLeadList] = useLazyGetLeadListQuery()
    const [changeStatus] = useUpdateLeadStatusMutation()

    const [tabValue, setTabValue] = useState(filters[0].value)
    const [leadList, setLeadList] = useState([])
    const [selectedLead, setSelectedLead] = useState(null)
    const [showModel, setShowModel] = useState(false)
    const [loading, setLoading] = useState(false)
    const [buttonLoading, setButtonLoading] = useState(false)
    const [currentPage, setCurrentPage] = useState(1)
    const [moreLoading, setMoreLoading] = useState(false)
    const [listEnd, setListEnd] = useState(false)
    const [searchData, setSearchData] = useState([])
    const [searchView, setSearchView] = useState(false)
    const [searchLoading, setSearchLoading] = useState(false)
    const [totalLeads, setTotalLeads] = useState(0)
    const [showHalfModal, setShowHalfModal] = useState(false)

    useFocusEffect(
        useCallback(() => {
            setTotalLeads(0)
            setTabValue(filters[0].value)
            setFormControls(rawformControl)
            setSelectedLead(null)
            setSearchView(false)
            setLeadList([])
            fetchMasterDataAndLeads()
        }, [isFocused])
    )

    const readOnly = false

    const sectionArrangement = [
        {
            uiArrangements: ['reason']
        }
    ]

    const uiConfiguration = { // onsubmit functions should come ver here to be handled withing config
        uiControls: {
            reason: {
                label: 'Reason',
                name: 'reason',
                type: 'single-select',
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.MANDATORY_REASON_FIELD,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_DROP_DOWN_FIELD_REGEX
                    ]
                }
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
        reason: {
            value: '',
            error: null,
            dbValue: '',
            options: [{ value: 'Invalid', label: 'Invalid' }, { value: 'Not Interested', label: 'Not Interested' }],
            isDisabled: false,
        }
    }

    const [formControls, setFormControls] = useState(rawformControl)

    const fetchMasterDataAndLeads = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            setLoading(true)
            const reqbody = {
                pageNo: 1,
                pageSize: 10,
                statusValue: tabValue,
                headerOptions: headerOptions
            }

            const leadListResponse = await getLeadList(reqbody).unwrap()
            //console.log("useLazyGetLeadListQuery response:-", leadListResponse)

            setLeadList(leadListResponse.leads)
            setTotalLeads(leadListResponse.totalLeads)
            setCurrentPage(1)
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log('error while fetching list data:-', error)
            errorHandler(error)
        }
    }

    const fetchMoreLeads = async () => {
        try {
            if (moreLoading) return
            if (!listEnd && leadList.length && !searchView) {
                const headerOptions = await mandatoryHeadersOption()

                const nextPage = currentPage + 1
                let payload = {
                    pageNo: nextPage,
                    pageSize: 10,
                    statusValue: tabValue,
                    headerOptions: headerOptions
                }

                console.log('route is reqbody', payload, listEnd)
                setMoreLoading(true)
                const response = await getLeadList(payload).unwrap()
                const newLeadList = leadList.concat(response.leads)
                setLeadList(newLeadList)
                if (response.leads && response.leads.length) {
                    setCurrentPage(nextPage)
                } else {
                    setListEnd(true)
                }
                setMoreLoading(false)
            }
        } catch (error) {
            console.log('fetchMoreCollections', error)
            errorHandler(error)
        }
    }

    const changeFilter = async (value) => {
        try {
            setLoading(true)
            const headerOptions = await mandatoryHeadersOption()

            let payload = {
                pageNo: 1,
                pageSize: 10,
                statusValue: value,
                headerOptions: headerOptions
            }

            const filterResponse = await getLeadList(payload).unwrap()
            console.log('filterResponse', filterResponse)
            if (filterResponse.status === 'Success') {
                setLeadList(filterResponse.leads)
                setTotalLeads(filterResponse.totalLeads)
                setTabValue(value)
                setSelectedLead(null)
                setCurrentPage(1)
                setListEnd(false)
            } else {
                errorHandler(filterResponse)
            }
            if (searchView) {
                setSearchView(false)
            }
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log("changeFilter", error)
            errorHandler(error)
        }
    }

    const searchLead = async (value) => {
        try {
            setSearchLoading(true)
            const headerOptions = await mandatoryHeadersOption()

            let payload = {
                pageNo: 1,
                pageSize: 10,
                searchLead: value,
                statusValue: tabValue,
                headerOptions: headerOptions
            }

            const searchResponse = await getLeadList(payload).unwrap()
            console.log('searchLead response', searchResponse)
            if (searchResponse.status === 'Success') {
                setSearchData(searchResponse.leads)
                setSelectedLead(null)
            } else {
                errorHandler(searchResponse)
            }
            setSearchLoading(false)
        } catch (error) {
            setSearchLoading(false)
            console.log("searchLead", error)
            errorHandler(error)
        }
    }

    const showSearchResult = (result) => {
        setSearchView(true)
        setLeadList([result])
        setSearchData([])
    }

    const dropLeadOption = () => {
        setFormControls(rawformControl)
        setShowModel(true)
    }

    const cancelAction = () => {
        setFormControls(rawformControl)
        setSelectedLead(null)
        setShowModel(false)
    }

    const confirmAction = async () => {
        try {
            const tempFormControls = { ...formControls }
            const headerOptions = await mandatoryHeadersOption()
            const isValid = validateFormControl2(uiConfiguration, formControls, setFormControls)
            console.log('isValid', isValid)
            if (isValid === false) {
                return
            }

            const formData = getUpdatedValuesOnly(formControls, uiConfiguration)
            console.log('getUpdatedValuesOnly', formData)

            setButtonLoading(true)
            const leadPayload = {
                leadId: selectedLead.leadId,
                body: {
                    status: formData.reason
                },
                headerOptions: headerOptions
            }

            console.log("changeStatus :-", leadPayload)
            const response = await changeStatus(leadPayload).unwrap()
            //console.log("changeStatus response:-", response)
            setButtonLoading(false)
            setSelectedLead(null)
            setShowModel(false)
            changeFilter(tabValue)

            if (response.status === 'Success') {
                toastAndroid(response.message)
            } else {
                errorHandler(response)
            }

        } catch (error) {
            setButtonLoading(false)
            console.log('error while upadting data:-', error)
            errorHandler(error)
        }
    }

    const reOpenAction = async () => {
        try {
            setLoading(true)
            const headerOptions = await mandatoryHeadersOption()
            const leadPayload = {
                leadId: selectedLead.leadId,
                body: {
                    status: 'Open'
                },
                headerOptions: headerOptions
            }

            console.log("changeStatus :-", leadPayload)
            const response = await changeStatus(leadPayload).unwrap()
            //console.log("changeStatus response:-", response)
            setLoading(false)
            setSelectedLead(null)
            if (response.status === 'Success') {
                toastAndroid(response.message)
                changeFilter(tabValue)
            } else {
                errorHandler(response)
            }

        } catch (error) {
            setButtonLoading(false)
            console.log('error while upadting data:-', error)
            errorHandler(error)
        }
    }

    const addProspect = () => {
        navigation.navigate('SalesVisitNewLead')
    }

    const onPressCard = (selectItem) => {
        setShowHalfModal(true)
        setSelectedLead(selectItem)
    }

    return (
        <>
            <LeadScreenComponent
                filters={filters}
                tabValue={tabValue}
                leadList={leadList}
                onPressCard={onPressCard}
                selectedLead={selectedLead}
                showModel={showModel}
                dropLeadOption={dropLeadOption}
                cancelAction={cancelAction}
                confirmAction={confirmAction}
                navigation={navigation}
                addProspect={addProspect}
                loading={loading}
                buttonLoading={buttonLoading}
                moreLoading={moreLoading}
                searchLead={searchLead}
                searchData={searchData}
                setSearchData={setSearchData}
                searchLoading={searchLoading}
                showSearchResult={showSearchResult}
                searchView={searchView}
                changeFilter={changeFilter}
                fetchMoreLeads={fetchMoreLeads}
                uiConfiguration={uiConfiguration}
                setFormControls={setFormControls}
                formControls={formControls}
                readOnly={readOnly}
                reOpenAction={reOpenAction}
                totalLeads={totalLeads}
                showHalfModal={showHalfModal}
                setShowHalfModal={setShowHalfModal}
            />
        </>
    )

}

export default LeadScreen