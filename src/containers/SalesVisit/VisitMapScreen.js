import React from 'react'

import VisitMapScreenComponent from '../../components/SalesVisit/VisitMapScreenComponent'

const VisitMapScreen = (props) => {

    const VisitDetails = props.route.params.visitDetails
    
    return (

        <>
            <VisitMapScreenComponent
            VisitDetails={VisitDetails}
            />
        </>

    )

}

export default VisitMapScreen