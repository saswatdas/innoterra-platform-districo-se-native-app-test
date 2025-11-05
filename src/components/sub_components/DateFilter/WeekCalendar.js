import React, { useState, useEffect } from "react"
import { View, StyleSheet, Text, TouchableOpacity } from "react-native"
import { Colors, FontFamily } from "../../../config/constants"
import { addDays, format, getDate, isSameDay, startOfWeek, isToday, subDays } from 'date-fns'



const WeekCalendar = (props) => {

    const {
        date,
        onChange
    } = props

    const [week, setWeek] = useState([])

    useEffect(() => {
        const weekDays = getWeekDays(date)
        setWeek(weekDays)
    }, [date])


    return (
        <View style={styles.container}>

            {week.map((weekDay) => {
                const textStyles = [styles.label]
                const weekDayItem = [styles.weekDayItem]
                const weekDayText = [styles.weekDayText]

                const sameDay = isSameDay(weekDay.date, date)
                const today = isToday(weekDay.date)
                if (sameDay) {
                    textStyles.push(styles.selectedLabel)
                    weekDayItem.push(styles.selectedTouchable)
                    weekDayText.push(styles.selectedLabel)
                }

                return (
                    <View style={{ alignItems: 'center' }} key={weekDay.day}>
                        <TouchableOpacity onPress={() => onChange(weekDay.date)}>
                            <View style={weekDayItem}>
                                <Text style={weekDayText}>{weekDay.formatted}</Text>

                                <Text style={textStyles}>{weekDay.day}</Text>

                            </View>
                        </TouchableOpacity>
                        {
                            today ? (
                                <View style={{ paddingTop: 4 }}>
                                    <View style={styles.circle} />
                                </View>
                            ) : null
                        }
                    </View>
                )
            })}
        </View>
    )
}


const styles = StyleSheet.create({
    container: {
        paddingBottom: 20,
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    weekDayText: {
        marginTop: 10,
        lineHeight: 16.8,
        fontFamily: FontFamily.ManropeSemiBold,
        color: Colors.text3,
        fontSize: 12
    },
    label: {
        fontSize: 14,
        color: Colors.primaryText,
        fontFamily: FontFamily.ManropeBold,
        textAlign: 'center',
        fontSize: 12,
        lineHeight: 18,
        marginBottom: 10,
    },
    selectedLabel: {
        color: 'white'
    },
    selectedTouchable: {
        backgroundColor: Colors.primaryFarmlinkGreen
    },
    weekDayItem: {
        width: 41.71,
        height: 55,
        backgroundColor: Colors.primaryHappyBlue6,
        borderRadius: 20,
        alignItems: 'center'
    },
    circle: {
        height: 6,
        width: 6,
        borderRadius: 6 / 2,
        backgroundColor: Colors.primaryFarmlinkGreen
    },
})


export const getWeekDays = (date) => {
    const start = startOfWeek(date, { weekStartsOn: 0 })
    const final = []
    for (let i = 0; i < 7; i++) {
        const date = addDays(start, i)
        final.push({
            formatted: format(date, 'EEE').charAt(0).toUpperCase(),
            date,
            day: getDate(date)
        })
    }
    return final
}

export default WeekCalendar