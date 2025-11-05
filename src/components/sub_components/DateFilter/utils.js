import {
    isToday,
    isTomorrow,
    isYesterday,
    getMonth,
    getDate,
    addDays,
    addMonths,
    addQuarters,
    addYears,
    subDays,
    getQuarter,
    getYear,
    format,
    lastDayOfWeek,
    lastDayOfMonth,
    lastDayOfQuarter,
    lastDayOfYear,
    isAfter,
    isSameDay,
    startOfWeek,
    startOfMonth,
    startOfQuarter,
    startOfYear
} from 'date-fns'


const DATE_FORMAT = {
    DATE_FORMAT_1: "MMM dd, yyyy hh:mm:ss aaa",
    DATE_FORMAT_2: "dd MMM yyyy",
    DATE_FORMAT_3: "MMM dd, hh aaa",
    DATE_FORMAT_4: "dd MMM yy",
    DATE_FORMAT_5: "yyyy-MM-dd'T'HH:mm:ss",
    DATE_FORMAT_6: "yyyy-MM-dd",
    DATE_FORMAT_7: "yyyy-MM-dd",
    DATE_FORMAT_8: "dd MMM",
    DATE_FORMAT_9: "MMM",
    DATE_FORMAT_10: "MMM yyyy",
    DATE_FORMAT_11: "yyyy"
}

export const manageNextPrevArrowEnability = (newStartDate, currentStartDate) => {
    return isAfter(newStartDate, currentStartDate) || isSameDay(newStartDate, currentStartDate) ? true : false
}


export const getDayBasedOnDate = (date) => {
    let text = 'Today'
    if (isToday(date)) {
        text = 'Today'
    } else if (isTomorrow(date)) {
        text = 'Tomorrow'
    } else if (isYesterday(date)) {
        text = 'Yesterday'
    } else {
        text = (getDate(date).length === 1) ? '0' + getDate(date) + ' ' + format(date, DATE_FORMAT.DATE_FORMAT_9) : getDate(date) + ' ' + format(date, DATE_FORMAT.DATE_FORMAT_9)
    }
    return text
}



export const getTextBasedOnFilterType = (type, date) => {
    const result = {}
    switch (type) {
        case 'today':
            result.displayDate = getDayBasedOnDate(date)
            result.startDate = format(date, DATE_FORMAT.DATE_FORMAT_6)
            result.endDate = format(date, DATE_FORMAT.DATE_FORMAT_6)
            break
        case 'this-week':
            const start = startOfWeek(date, { weekStartsOn: 0 })
            let startDate = addDays(start, 0)
            const endDate = addDays(start, 6)
            result.displayDate = format(startDate, DATE_FORMAT.DATE_FORMAT_8) + ' - ' + format(endDate, DATE_FORMAT.DATE_FORMAT_8)
            result.startDate = format(startDate, DATE_FORMAT.DATE_FORMAT_6)
            result.endDate = format(endDate, DATE_FORMAT.DATE_FORMAT_6)
            break
        case 'this-month':
            result.startDate = format(startOfMonth(date), DATE_FORMAT.DATE_FORMAT_6)
            result.endDate = format(lastDayOfMonth(date), DATE_FORMAT.DATE_FORMAT_6)
            result.displayDate = format(date, DATE_FORMAT.DATE_FORMAT_9)
            break
        case 'this-quarter':       
            result.startDate = format(startOfQuarter(date), DATE_FORMAT.DATE_FORMAT_6)
            result.endDate = format(lastDayOfQuarter(date), DATE_FORMAT.DATE_FORMAT_6)
            result.displayDate = format(startOfQuarter(date), DATE_FORMAT.DATE_FORMAT_9) + ' - ' + format(lastDayOfQuarter(date), DATE_FORMAT.DATE_FORMAT_9)
            break
        case 'this-year':
            result.startDate = format(startOfYear(date), DATE_FORMAT.DATE_FORMAT_6)
            result.endDate = format(lastDayOfYear(date), DATE_FORMAT.DATE_FORMAT_6)
            result.displayDate = getYear(date)
            break
        default:

    }
    return result

}



export const callForNextPrevDateLoad = (nextPrevDateLoad, filterType) => {

    const date = new Date()
    const result = {}

    switch (filterType) {
        case 'this-week':
            const currentWeekStartDate = startOfWeek(date, { weekStartsOn: 0 })

            // nextPrevDateLoad will -1 for previous week, 0 for current week, +1 for next week
            let startDate = addDays(currentWeekStartDate, (nextPrevDateLoad * 7))
            const endDate = addDays(startDate, 6)

            result.disabled = manageNextPrevArrowEnability(startDate, currentWeekStartDate)
            result.displayDate = format(startDate, DATE_FORMAT.DATE_FORMAT_8) + ' - ' + format(endDate, DATE_FORMAT.DATE_FORMAT_8)
            result.startDate = format(startDate, DATE_FORMAT.DATE_FORMAT_6)
            result.endDate = format(endDate, DATE_FORMAT.DATE_FORMAT_6)
            break
        case 'this-month':
            const currentMonthStartDate = startOfMonth(date)

            // nextPrevDateLoad will -1 for previous month, 0 for current month, +1 for next month
            startDate = startOfMonth(addMonths(date, nextPrevDateLoad))

            result.disabled = manageNextPrevArrowEnability(startDate, currentMonthStartDate)
            result.displayDate = format(startDate, DATE_FORMAT.DATE_FORMAT_9)
            result.startDate = format(startDate, DATE_FORMAT.DATE_FORMAT_6)
            result.endDate = format(lastDayOfMonth(startDate), DATE_FORMAT.DATE_FORMAT_6)
            break
        case 'this-quarter':
            const currentQuarterStartDate = startOfQuarter(date)

            // nextPrevDateLoad will -1 for previous quarter, 0 for current quarter, +1 for next quarter
            startDate = startOfQuarter(addQuarters(date, nextPrevDateLoad))

            result.disabled = manageNextPrevArrowEnability(startDate, currentQuarterStartDate)
            result.displayDate = format(startDate, DATE_FORMAT.DATE_FORMAT_9) + ' - ' + format(lastDayOfQuarter(startDate), DATE_FORMAT.DATE_FORMAT_9)
            result.startDate = format(startDate, DATE_FORMAT.DATE_FORMAT_6)
            result.endDate = format(lastDayOfQuarter(startDate), DATE_FORMAT.DATE_FORMAT_6)

            break
        case 'this-year':
            const currentYearStartDate = startOfYear(date)

            // nextPrevDateLoad will -1 for previous year, 0 for current year, +1 for next year
            startDate = startOfYear(addYears(date, nextPrevDateLoad))

            result.disabled = manageNextPrevArrowEnability(startDate, currentYearStartDate)
            result.displayDate = getYear(startDate)
            result.startDate = format(startDate, DATE_FORMAT.DATE_FORMAT_6)
            result.endDate = format(lastDayOfYear(startDate), DATE_FORMAT.DATE_FORMAT_6)
            break
        default:

    }
    console.log('result', result)
    return result
}


export const displayLabelForRangeSelection = (startDate, endDate) => {
     return format(new Date(startDate), DATE_FORMAT.DATE_FORMAT_4) + ' - ' + format(new Date(endDate), DATE_FORMAT.DATE_FORMAT_4)
}

export const getTomorrowDate = () => addDays(new Date(), 1)

export const getTodayDate = () => {return format(new Date(), DATE_FORMAT.DATE_FORMAT_7)}

export const dayBeforeDate = (value) => {return format(subDays(new Date(value), 1), DATE_FORMAT.DATE_FORMAT_7)} 

export const weekBeforeDate = (value) => {return format(subDays(new Date(value), 7), DATE_FORMAT.DATE_FORMAT_7)} 


export const getDateFormatForDateRange = (startDate, endDate) => {
    const result = {}
    result.fromDate = format(new Date(startDate), DATE_FORMAT.DATE_FORMAT_6)
    result.toDate = format(new Date(endDate), DATE_FORMAT.DATE_FORMAT_6)
    return result

}












