import React, { useState } from 'react'
import { useNavigation } from "@react-navigation/native"

import ProductCategoryListScreenComponent from '../../components/Product/ProductCategoryListScreenComponent'
import { Colors } from '../../config/constants'


const filters = [
    {
        label: 'Sun Melon',
        value: 'Sun Melon',
        bg: Colors.secondaryHappyBeige
    },
    {
        label: 'Saffron',
        value: 'Saffron',
        bg: Colors.secondaryHappyPeach
    },
    {
        label: 'Rice',
        value: 'Rice',
        bg: Colors.primaryText
    }
]


const ProductCategoryListScreen = (props) => {

    const category = props.route.params.category

    const navigation = useNavigation()
    const [option, setOption] = useState(null)

    return (
        <>
            <ProductCategoryListScreenComponent
                category={category}
                filters={filters}
            />
        </>
    )

}


export default ProductCategoryListScreen