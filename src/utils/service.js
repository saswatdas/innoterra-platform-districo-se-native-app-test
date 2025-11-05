
import { store } from '../store/configureStore'
import { navigationRef } from '../navigations/RootNavigation'


export const getNavigateScreen = async () => {
    const state = store.getState()
    const userDetails = state?.user?.userDetails
    const isOnboardingComplete = state?.user?.isOnboardingComplete
    let screenName = 'OnBoardSwiper'

    if (isOnboardingComplete && Object.keys(userDetails).length) {
        if (userDetails.role === 'Sales Manager' && !userDetails.selected_se) {
            screenName = 'SalesExecutiveASMScreen'
        } else {
            screenName = 'HomeTabs'
        }
    } else if (isOnboardingComplete && Object.keys(userDetails).length === 0) {
        screenName = 'MobileNumber'
    }
    return screenName
}

export const navigateToHome = () => {
    const navigation = navigationRef.current
    navigation.reset({
        index: 0,
        routes: [{ name: 'HomeTabs' }]

    })
}