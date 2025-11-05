import React, { useState } from 'react'
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, FlatList, ScrollView } from 'react-native'
import Modal, { BottomModal, ModalContent, ModalTitle } from 'react-native-modals'
import StatusBar from '../sub_components/Statusbar'
import Header from '../../containers/Header'
import SearchBar from '../sub_components/SearchBar'
import LoadingIndicator from '../sub_components/LoadingIndicator'
import FrequentlyBroughtItemsCard from '../card_components/FrequentlyBroughtItemsCard'
import CategoryFilter from '../sub_components/CategoryFilter'
import AddToCartCard from '../card_components/AddToCartCard'
import SimpleStepper from '../card_components/SimpleStepper'

import { Colors, FontFamily } from "../../config/constants"
import { genericStyles, commonStyles } from "../../config/styles"


import SvgImageViewer from '../sub_components/SvgImageViewer'
import Location from '../../assets/svg/location.svg'
import DropDownIcon from '../../assets/svg/dropdownGreen.svg'
import backButton from '../../assets/svg/back_cross.svg'




const ButtonText2 = 'Search Product'

const NewCreateOrderScreenComponent = (props) => {

    const {
        selectedCustomer,
        loading,

        filters,
        category,
        subCategory,

        filterType,
        onChangeFilterType,

        onSelectCategory,
        onSelectSubCategory,

        setShowModal,
        showModal,


        productData,

        showHalfModal,
        setShowHalfModal,

        selectedProduct,

        selectedCategory,
        selectedSubCategory,

        fetchMoreProducts,
        moreLoading,
        listEnd,
        cart,
        searchProduct,
        searchData,
        setSearchData,
        showSearchResult,
        isOrderEdit,
        searchLoading,
        lastMinuteItem
    } = props




    const renderFooter = () => (
        <View style={styles.footerText}>
            {moreLoading && <LoadingIndicator />}
        </View>
    )

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            <Header isNotDefault subHeader={selectedCustomer.orderId ? selectedCustomer.storeName + ': ' + selectedCustomer.orderId : selectedCustomer.storeName} isOrderEdit={isOrderEdit} />

            <View style={[styles.contentContainer]}>
                <View style={[genericStyles.rowStart, genericStyles.alignItemsFlexStart, genericStyles.Padding_t_10]}>
                    <SvgImageViewer LocalIcon={Location} height={25} width={25} />
                    <Text style={styles.addressText}> {selectedCustomer.address || selectedCustomer.businessAddress}</Text>
                </View>
                <View style={styles.rowWrapper}>
                    <TouchableOpacity onPress={() => setShowModal(true)}>
                        <View style={styles.rowStyle}>
                            <Text style={styles.textStyle}>{filterType.label}</Text>
                            <View style={{ paddingHorizontal: 10 }}>
                                <SvgImageViewer LocalIcon={DropDownIcon} height={15} width={15} />
                            </View>
                        </View>
                    </TouchableOpacity>
                    <SearchBar
                        searchInputStyle={styles.seachButton}
                        searchTextStyle={styles.searchButtonText}
                        searchPlaceholderText={ButtonText2}
                        apiFunction={searchProduct}
                        searchData={searchData}
                        setSearchData={setSearchData}
                        onClickAction={showSearchResult}
                        searchLoading={searchLoading}
                        isproductListing={true}
                    />
                </View>

                {
                    category && category.length ? (
                        <CategoryFilter
                            data={category}
                            onSelect={(value) => onSelectCategory(value)}
                            defaultValue={false}
                            selectedOption={selectedCategory}
                        />
                    ) : null
                }
                {
                    subCategory && subCategory.length ? (
                        <CategoryFilter
                            data={subCategory}
                            onSelect={(value) => onSelectSubCategory(value)}
                            defaultValue={false}
                            selectedOption={selectedSubCategory}
                        />
                    ) : null
                }
                {
                    loading ? (
                        <LoadingIndicator />
                    ) : (
                        <View style={{ flex: 1 }}>
                            {
                                productData.length ? (
                                    <FlatList
                                        data={productData}
                                        showsVerticalScrollIndicator={false}
                                        renderItem={({ item }) => <AddToCartCard item={item} productData={productData} setShowHalfModal={setShowHalfModal} />}
                                        onEndReached={fetchMoreProducts}
                                        onEndReachedThreshold={0.5}
                                        ListFooterComponent={renderFooter}
                                    />
                                ) : (
                                    <View style={{ paddingTop: 25 }}>
                                        {
                                            lastMinuteItem.length ? <Text style={styles.addOnTitle}>Frequently Brought Items</Text> : null
                                        }
                                        <View styles={{ padding: 10 }}>
                                            <FlatList
                                                data={lastMinuteItem}
                                                horizontal
                                                showsHorizontalScrollIndicator={false}
                                                renderItem={({ item, index }) => <FrequentlyBroughtItemsCard item={item} index={index} />}
                                                keyExtractor={(item, index) => item.variantId ? item.productId + item.sellerName + item.variantId : item.productId + item.sellerName}
                                            />
                                        </View>
                                    </View>
                                )
                            }
                            {
                                cart && cart.cartItems.length > 0 ? (
                                    <View style={[genericStyles.rowCenter, { padding: 15 }]}>
                                        <TouchableOpacity style={styles.submitButton} onPress={() => props.navigation.navigate('MyCart', { customer: selectedCustomer, isOrderEdit: isOrderEdit })}>
                                            <View style={[{ flexDirection: 'row', justifyContent: 'space-evenly' }]}>
                                                {
                                                    cart && cart.cartTotalQuantity ? <Text style={styles.submitButtonText}>{cart.cartTotalQuantity} Items</Text> : <Text style={styles.submitButtonText}>0 Items</Text>
                                                }
                                                {
                                                    cart && cart.cartTotalAmount ? <Text style={styles.submitButtonText}>{"\u20B9" + " " + cart.cartTotalAmount}</Text> : <Text style={styles.submitButtonText}>{"\u20B9" + " " + '0.00'}</Text>
                                                }
                                            </View>
                                        </TouchableOpacity>
                                    </View>
                                ) : null
                            }
                        </View>
                    )
                }
            </View>
            <Modal
                visible={showModal}
                rounded={true}
                modalStyle={{ backgroundColor: Colors.white100, borderColor: Colors.formBorderColor, position: 'relative', top: -10, left: -50, borderWidth: 1, borderRadius: 8 }}
                onTouchOutside={() => { setShowModal(false) }}
            >

                <View style={{ padding: 12, width: 236, borderColor: Colors.formBorderColor }}>
                    {
                        filters.map((elem, index) => {
                            return (
                                <View style={{ height: 40, justifyContent: 'space-between' }} key={elem.label}>
                                    <TouchableOpacity onPress={() => onChangeFilterType(elem)}>
                                        <Text style={styles.ModalText}>{elem.label}</Text>
                                    </TouchableOpacity>
                                </View>

                            )
                        })
                    }
                </View>
            </Modal>
            <BottomModal
                visible={showHalfModal}
                onTouchOutside={() => setShowHalfModal(false)}
                height={0.6}
                width={1}
                onSwipeOut={() => setShowHalfModal(false)}
            >
                <ModalContent style={{ flex: 1, backgroundColor: 'fff' }}>
                    <ScrollView>
                        <View style={[genericStyles.flexOne, genericStyles.rowBetween]}>
                            {
                                selectedProduct && Object.keys(selectedProduct).length > 0 ? (
                                    <View style={genericStyles.columnStart}>
                                        <Text style={[styles.productTitle]}>{selectedProduct.brandName}</Text>
                                        <Text style={[styles.quantityTitle]}>{selectedProduct.productName}</Text>
                                        <Text style={[styles.discreption]}>Sold by: {selectedProduct.sellerName}</Text>
                                    </View>
                                ) : null
                            }
                            <TouchableOpacity onPress={() => setShowHalfModal(false)}>
                                <SvgImageViewer LocalIcon={backButton} height={25} width={25} />
                            </TouchableOpacity>
                        </View>
                        {
                            selectedProduct && selectedProduct.variants && selectedProduct.variants.length ? (
                                selectedProduct.variants.map((elem, index) => {
                                    const selectedItem = {
                                        brandName: selectedProduct.brandName,
                                        productName: selectedProduct.productName,
                                        productId: selectedProduct.productId,
                                        sellerName: selectedProduct.sellerName,
                                        business: selectedProduct.business,
                                        variants: selectedProduct.variants,
                                        defaultVariant: selectedProduct.defaultVariant,
                                        productPrice: elem.productPrice,
                                        productOldPrice: elem.productOldPrice,
                                        productDiscount: elem.productDiscount,
                                        stocksAvailable: elem.stocksAvailable,
                                        variantId: elem.variantId,
                                        variantName: elem.variantName
                                    }
                                    //console.log("-------------selectedItem---2",selectedItem)
                                    if (selectedProduct.quantity) {
                                        selectedItem.quantity = selectedProduct.quantity
                                    }
                                    return (
                                        <View key={elem.variantId} style={[genericStyles.flexOne, genericStyles.columnBetween, { backgroundColor:Colors.cardBase, padding:10, marginTop:15, borderRadius:10 }]}>
                                            <View style={[genericStyles.rowBetween]}>
                                                <Text style={[styles.productTitle, { fontFamily: FontFamily.Manrope }]}>{elem.variantName}</Text>
                                                
                                                <Text style={[styles.priceText]}>{"\u20B9" + " " + elem.productPrice}</Text>
                                            </View>

                                            <View style={[genericStyles.rowBetween, { alignItems: 'flex-end' }]}>
                                            <Text style={[styles.stockText]}>{elem.stocksAvailable} available in stock</Text>
                                                {
                                                    elem.productDiscount > 0 && elem.productOldPrice > 0 ? (
                                                        <View style={genericStyles.rowBetween}>
                                                            <Text style={[styles.discount, { color: 'red' }]}>-{elem.productDiscount}%</Text>
                                                            <Text style={[styles.discount, { textDecorationLine: 'line-through' }]}>{"\u20B9" + " " + elem.productOldPrice}</Text>
                                                        </View>
                                                    ) : null
                                                }
                                                <SimpleStepper
                                                    quantity={elem.quantity}
                                                    item={selectedItem}
                                                />
                                            </View>

                                        </View>
                                    )
                                })
                            ) : null
                        }
                    </ScrollView>
                </ModalContent>
            </BottomModal>
        </SafeAreaView>
    )

}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.primaryText
    },
    contentContainer: {
        flex: 1,
        backgroundColor: Colors.white100,
        borderTopRightRadius: 24,
        borderTopLeftRadius: 24,
        paddingTop: 24,
        paddingLeft: 16,
        paddingRight: 16
    },
    addressText: {
        fontFamily: FontFamily.Manrope,
        fontSize: 14,
        lineHeight: 22,
        color: Colors.textPrimary,
        paddingBottom: 10,
        paddingRight: 20,
        paddingLeft: 10
    },
    rowWrapper: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    rowStyle: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        //paddingBottom: 24
    },
    textStyle: {
        fontSize: 20,
        color: Colors.primaryText,
        fontFamily: FontFamily.ManropeBold,
        lineHeight: 28,
        paddingRight: 4
    },
    ModalText: {
        fontSize: 14,
        color: Colors.primaryText,
        fontFamily: FontFamily.ManropeSemiBold,
        lineHeight: 28
    },
    seachButton: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        height: 35,
        backgroundColor: Colors.primaryHappyBlue6,
        borderRadius: 20,
        paddingTop: 7,
        paddingBottom: 7,
        paddingLeft: 12,
        paddingRight: 12
    },
    searchButtonText: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: 12,
        lineHeight: 14,
        color: Colors.primaryFarmlinkGreen
    },
    productTitle: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 12,
        lineHeight: 14,
        color: Colors.primaryText,
        width:"60%"
    },
    quantityTitle: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: 14,
        lineHeight: 16,
        color: Colors.primaryText,
        fontStyle: 'normal',
        paddingTop: 5
    },
    discreption: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 12,
        color: Colors.text3,
        fontStyle: 'normal',
        paddingTop: 5,
        paddingBottom: 5
    },

    discount: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 15,
        color: Colors.primaryText,
        paddingBottom: 5,
        paddingLeft: 10
    },
    priceText: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 14,
        lineHeight: 16,
        color: Colors.primaryText,
        paddingBottom: 5
    },

    submitButton: {
        display: 'flex',
        width: 250,
        height: 48,
        borderRadius: 20,
        justifyContent: 'center',
        backgroundColor: Colors.primaryFarmlinkGreen
    },

    submitButtonText: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 14,
        color: Colors.white100
    },
    footerText: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 10
    },
    stockText: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 16,
        color: Colors.alartColor,
        borderRadius: 5,
        paddingBottom: 5,
        paddingTop:5
    },
})


export default NewCreateOrderScreenComponent