
import { Dimensions, StyleSheet } from 'react-native'
import { Colors, FontFamily, FontSize } from './constants'

export const genericStyles = StyleSheet.create({
    absoluteFill: {
        ...StyleSheet.absoluteFill
    },
    contentContainer: {
        padding: 16
    },
    alignItemsFlexStart: {
        alignItems: 'flex-start'
    },
    alignItemsCenter: {
        alignItems: 'center'
    },
    alignItemsFlexEnd: {
        alignItems: 'flex-end'
    },
    backgroundColorTransparent: {
        backgroundColor: 'transparent'
    },
    centeredContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    flexOne: {
        flex: 1
    },
    flexTwo: {
        flex: 2
    },
    flexThree: {
        flex: 3
    },
    flexDirectionRow: {
        flexDirection: 'row'
    },
    flexWrap: {
        flexWrap: 'wrap'
    },
    image: {
        flex: 1,
        width: null,
        height: null
    },
    justifyContentCenter: {
        justifyContent: 'center'
    },
    justifyContentFlexEnd: {
        justifyContent: 'flex-end'
    },
    justifyContentSpaceAround: {
        justifyContent: 'space-around'
    },
    justifyContentSpaceBetween: {
        justifyContent: 'space-between'
    },
    marginLeftAuto: {
        marginLeft: 'auto'
    },
    marginRightAuto: {
        marginRight: 'auto'
    },
    overflowHidden: {
        overflow: 'hidden'
    },
    positionAbsolute: {
        position: 'absolute'
    },
    positionRelative: {
        position: 'relative'
    },
    textAlignCenter: {
        textAlign: 'center'
    },
    textAlignJustify: {
        textAlign: 'justify'
    },
    textAlignLeft: {
        textAlign: 'left'
    },
    textAlignRight: {
        textAlign: 'right'
    },
    zIndexOne: {
        zIndex: 1
    },
    zIndexTwo: {
        zIndex: 2
    },
    elevationOne: {
        elevation: 1
    },
    elevationTwo: {
        elevation: 2
    },
    elevationThree: {
        elevation: 3
    },
    flexDirectionRowReverse: {
        flexDirection: 'row-reverse'
    },
    borderWidthOne: {
        borderWidth: 1
    },
    widthFull: {
        width: '100%'
    },
    marginZero: {
        margin: 0
    },
    marginTopZero: {
        marginTop: 0
    },
    marginBottomZero: {
        marginBottom: 0
    },
    marginRightZero: {
        marginRight: 0
    },
    marginLeftZero: {
        marginLeft: 0
    },
    paddingTopZero: {
        paddingTop: 0
    },
    paddingBottomZero: {
        paddingBottom: 0
    },
    paddingRightZero: {
        paddingRight: 0
    },
    paddingLeftZero: {
        paddingLeft: 0
    },
    marginRowSibling: {
        marginHorizontal: 8
    },
    marginColumnSibling: {
        marginVertical: 8
    },
    marginRowDividerContent: {
        marginHorizontal: 16
    },
    marginColumnDividerContent: {
        marginVertical: 16
    },
    width70Percent: {
        width: '70%'
    },
    marginBottomColumnSibling: {
        marginBottom: 16
    },
    copyModeBtn: {
        top: 15,
        right: 15,
        position: 'absolute'
    },
    rowStyleEnd: {
        flexDirection: 'row',
        justifyContent: 'flex-end'

    },
    Padding_b_10: {
        paddingBottom: 10
    },
    Padding_b_12: {
        paddingBottom: 12
    },
    Padding_b_20: {
        paddingBottom: 20
    },
    padding_b_32: {
        paddingBottom: 32
    },
    padding_b_40: {
        paddingBottom: 40
    },
    Padding_t_10: {
        paddingTop: 10
    },
    Padding_t_12: {
        paddingTop: 12
    },
    Padding_t_20: {
        paddingTop: 20
    },
    padding_t_32: {
        paddingTop: 32
    },
    padding_t_40: {
        paddingTop: 40
    },
    Padding_bt_12: {
        paddingBottom: 12,
        paddingTop: 12
    },
    Padding_bt_20: {
        paddingBottom: 20,
        paddingTop: 20
    },
    Padding_bt_32: {
        paddingBottom: 32,
        paddingTop: 32
    },
    Padding_bt_40: {
        paddingBottom: 40,
        paddingTop: 40
    },
    rowStart: {
        flexDirection: 'row',
        justifyContent: 'flex-start'
    },
    rowCenter: {
        flexDirection: 'row',
        justifyContent: 'center'
    },
    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    columnStart: {
        flexDirection: 'column',
        justifyContent: 'flex-start'
    },
    columnStartCenter: {
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'center'
    },
    columnStart: {
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'flex-start'
    },
    columnCenter: {
        flexDirection: 'column',
        justifyContent: 'center'
    },
    columnBetween: {
        flexDirection: 'column',
        justifyContent: 'space-between'
    },
    columnEnd: {
        flexDirection: 'column',
        justifyContent: 'flex-end'
    },
    rowCenterBetween: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    }
})

export const commonStyles = StyleSheet.create({
    contentContainer: {
        flex: 1,
        backgroundColor: Colors.white100,
        borderTopRightRadius: 24,
        borderTopLeftRadius: 24,
        paddingTop: 24,
        paddingLeft: 16,
        paddingRight: 16
    },
    Heading: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 23,
        lineHeight: 26,
        color: Colors.textPrimary,
        fontStyle: 'normal'
    },
    subHeading: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 14,
        lineHeight: 18,
        color: Colors.textPrimary,
        fontStyle: 'normal',
        paddingBottom: 4,
        paddingTop: 20
    },
    subHeadingBold: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 16,
        lineHeight: 26,
        color: Colors.white100
    },
    subHeadingBoldBlack: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 16,
        lineHeight: 26,
        color: '#000'
    },
    searchButton: { backgroundColor: Colors.primaryHappyBlue6, borderRadius: 10 },
    searchButtonText: { color: Colors.text4, fontFamily: FontFamily.ManropeSemiBold, fontSize: 14 },
    createOrderButton: { height: 25, backgroundColor: 'none' },
    createOrderText: { color: Colors.primaryText, fontSize: 11, fontFamily: FontFamily.Manrope },
    headerSizeSmall: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.headline5_size,
        color: Colors.primaryText,
        lineHeight: 18,
        fontStyle: 'normal'
    },
    listTotalAmountTextStyle: {
        fontSize: FontSize.headline3_2_size,
        color: Colors.primaryText,
        lineHeight: 22.4,
        fontFamily: FontFamily.ManropeSemiBold
    },
    listTotalLengthTextStyle: {
        fontSize: FontSize.body5_size,
        lineHeight: 16.8,
        color: Colors.text3,
        fontFamily: FontFamily.Manrope
    },
    rowFlexSpaceStyle: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 40
    },
    marginTwentyVerticalStyle: {
        marginVertical: 20
    },
    formSubHeader: { fontFamily: FontFamily.ManropeSemiBold, fontSize: 16, color: Colors.primaryText },
    activeButtonLayout: {
        borderRadius: 8,
        padding: 12,
        backgroundColor: Colors.primaryFarmlinkGreen
    },
    inActiveButtonLayout: {
        borderRadius: 8,
        padding: 12,
        backgroundColor: Colors.white2
    },
    buttonActiveText: {
        color: Colors.white2
    },
    buttonInactiveText: {
        color: Colors.primaryFarmlinkGreen
    },
    modalStyleLayout: { backgroundColor: Colors.white100, borderColor: Colors.formBorderColor, borderWidth: 1, borderRadius: 13 }
})