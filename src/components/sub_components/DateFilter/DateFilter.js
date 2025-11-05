import React, { useState, useEffect, useCallback, memo } from 'react'
import { Button, SafeAreaView, StyleSheet, View, TouchableOpacity, Text } from 'react-native'
import { useFocusEffect, useIsFocused } from '@react-navigation/native'
import Modal, { SlideAnimation, ModalContent } from 'react-native-modals'
import WeekCalendar from './WeekCalendar'
import { Colors, FontFamily } from '../../../config/constants'
import SvgImageViewer from '../SvgImageViewer'
import DropDownIcon from '../../../assets/svg/dropdownGreen.svg'
import BackIcon from '../../../assets/svg/backGreen.svg'
import NextIcon from '../../../assets/svg/next.svg'
import NextInActiveIcon from '../../../assets/svg/next_inactive.svg'
import { getDayBasedOnDate, getTextBasedOnFilterType, callForNextPrevDateLoad, manageNextPrevArrowEnability, displayLabelForRangeSelection, getTomorrowDate, getDateFormatForDateRange } from './utils'
import { DatePickerModal } from 'react-native-paper-dates'
import { SafeAreaProvider } from "react-native-safe-area-context"
import { useDispatch, useSelector } from "react-redux"
import { setDateFilter } from '../../../store/slices/dateFilterSlice';


const ModalList = [
    {
        label: 'Today',
        value: 'today'
    },
    {
        label: 'This Week',
        value: 'this-week'
    },
    {
        label: 'This Month',
        value: 'this-month'
    },
    {
        label: 'This Quarter',
        value: 'this-quarter'
    },
    {
        label: 'This Year',
        value: 'this-year'
    },
    {
        label: 'Select Range',
        value: 'select-range'
    }
]

const DateFilter = (props) => {
    const dispatch = useDispatch()
    const isFocused = useIsFocused()
    const {
        showWeekCalendar = false,
        onFilterDateChange
    } = props
    const [date, setDate] = useState(new Date())
    const [filterType, setFilterType] = useState('today')
    const [showModal, setShowModal] = useState(false)
    const [display, setDisplay] = useState('Today')
    let [nextPrevDateLoad, setNextPrevDateLoad] = useState(0)
    const [isNextDisabled, setIsNextDisabled] = useState(true)
    const [visible, setVisible] = useState(false)
    const { fromDate, toDate } = useSelector(state => state.dateFilter)


    useFocusEffect(
        useCallback(() => {
            setFilterType('today')
            setDisplay('Today')
            dispatch(setDateFilter(getDateFormatForDateRange(date, date)))
        }, [isFocused])
    )



    const onChangeFilterType = (option) => {
        setShowModal(false)
        if (option.value === 'select-range') {
            setVisible(true)
        } else {
            setFilterType(option.value)
        }
    }

    useEffect(() => {
        if (filterType === 'select-range') {
            setDisplay(displayLabelForRangeSelection(fromDate, toDate))
        } else {
            const { startDate, endDate, displayDate } = getTextBasedOnFilterType(filterType, date)
            dispatch(setDateFilter({ fromDate: startDate, toDate: endDate }))
            onFilterDateChange && onFilterDateChange({ fromDate: startDate, toDate: endDate })
            setDisplay(displayDate)
            setIsNextDisabled(true)
            setNextPrevDateLoad(0)
        }
    }, [filterType])



    const onPrevDate = () => {
        nextPrevDateLoad--
        setNextPrevDateLoad(nextPrevDateLoad)
        const { startDate, endDate, displayDate, disabled } = callForNextPrevDateLoad(nextPrevDateLoad, filterType)
        dispatch(setDateFilter({ fromDate: startDate, toDate: endDate }))
        onFilterDateChange && onFilterDateChange({ fromDate: startDate, toDate: endDate })
        setDisplay(displayDate)
        setIsNextDisabled(disabled)
    }

    const onNextDate = () => {
        nextPrevDateLoad++
        setNextPrevDateLoad(nextPrevDateLoad)
        const { startDate, endDate, displayDate, disabled } = callForNextPrevDateLoad(nextPrevDateLoad, filterType)
        dispatch(setDateFilter({ fromDate: startDate, toDate: endDate }))
        onFilterDateChange && onFilterDateChange({ fromDate: startDate, toDate: endDate })
        setDisplay(displayDate)
        setIsNextDisabled(disabled)
    }

    onChangeDays = (newDate) => {
        console.log('newDate', newDate)
        if (filterType === 'today') {
            const newDisplay = getDayBasedOnDate(newDate)
            const { startDate, endDate } = getTextBasedOnFilterType(filterType, newDate)
            dispatch(setDateFilter({ fromDate: startDate, toDate: endDate }))
            setDisplay(newDisplay)
        }
        setDate(newDate)
    }


    const onDismiss = useCallback(() => {
        setVisible(false)
        setFilterType(prev => prev)
    }, [setVisible])

    const onChange = ({ startDate, endDate }) => {
        if (endDate) {
            setVisible(false)
            console.log('date', startDate.endDate)
            const dates = getDateFormatForDateRange(startDate, endDate)
            dispatch(setDateFilter({ ...dates }))
            onFilterDateChange && onFilterDateChange({ fromDate: startDate, toDate: endDate })
            setDisplay(displayLabelForRangeSelection(startDate, endDate))
            console.log({ startDate, endDate })
            setFilterType('select-range')
        }
    }


    return (
        <View>
            <View>
                <View style={styles.rowWrapper}>
                    <TouchableOpacity onPress={() => setShowModal(true)}>
                        <View style={styles.rowStyle}>
                            <Text style={styles.textStyle}>{display}</Text>
                            <View style={{ paddingHorizontal: 10 }}>
                                <SvgImageViewer LocalIcon={DropDownIcon} height={15} width={15} />
                            </View>
                        </View>
                    </TouchableOpacity>
                    {
                        !['select-range', 'today'].includes(filterType) ? (
                            <View style={styles.rowStyle}>
                                <TouchableOpacity style={{ paddingRight: 10 }} onPress={onPrevDate}>
                                    <SvgImageViewer LocalIcon={BackIcon} height={32} width={32} />
                                </TouchableOpacity>
                                <TouchableOpacity disabled={isNextDisabled} style={{ paddingRight: 10 }} onPress={onNextDate}>
                                    <SvgImageViewer LocalIcon={isNextDisabled ? NextInActiveIcon : NextIcon} height={32} width={32} />
                                </TouchableOpacity>
                            </View>
                        ) : null
                    }
                </View>
                {
                    showWeekCalendar && filterType === 'today' ? <WeekCalendar date={date} onChange={(newDate) => onChangeDays(newDate)} /> : null
                }
            </View>

            <Modal
                onTouchOutside={() => { setShowModal(false) }}
                visible={showModal}
                modalAnimation={new SlideAnimation({ slideFrom: 'bottom' })}
            >
                <View style={{ padding: 12, width: 236, borderColor: Colors.formBorderColor }}>
                    {
                        ModalList.map((elem, index) => {
                            return (
                                <View style={{ height: 40, justifyContent: 'space-between' }} key={elem.value}>
                                    <TouchableOpacity onPress={() => onChangeFilterType(elem)}>
                                        <Text style={styles.ModalText}>{elem.label}</Text>
                                    </TouchableOpacity>
                                </View>

                            )
                        })
                    }
                </View>
            </Modal>

            <DatePickerModal
                mode="range"
                visible={visible}
                onDismiss={onDismiss}
                startDate={filterType === 'select-range' ? new Date(fromDate) : new Date()}
                endDate={filterType === 'select-range' ? new Date(toDate) : new Date()}
                onConfirm={onChange}
                validRange={{ endDate: new Date(getTomorrowDate()) }}
                saveLabel="Save"
                label="Select period"
            />

        </View>

    )
}

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        paddingTop: 16
    },
    rowWrapper: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    rowStyle: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingBottom: 24
    },
    textStyle: {
        fontSize: 20,
        color: Colors.primaryFarmlinkGreen,
        fontFamily: FontFamily.ManropeBold,
        lineHeight: 28,
        paddingRight: 4
    },
    ModalText: {
        fontSize: 14,
        color: Colors.primaryText,
        fontFamily: FontFamily.ManropeSemiBold,
        lineHeight: 28
    }
})

export default memo(DateFilter)