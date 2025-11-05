import React, { useState, useCallback } from "react"
import { useIsFocused, useFocusEffect } from "@react-navigation/native"
import RequestReplacementScreenComponent from "../../components/Replacement/RequestReplacementScreenComponent"
import {
  handleFinalOnSubmit,
  ERROR_MESSAGES,
  COMMON_REGEXES,
  getUpdatedValuesOnly,
  validateFormControl2,
} from "../../components/InnoterraFormComponents/InnoterraReactNativeFormHelper"
import { useLazyGetReturnEligibleItemListQuery } from "../../api/OrderServices"
import { mandatoryHeadersOption } from "../../utils/mandatoryHeaders"

const RequestReplacementScreen = (props) => {
  const orderDetails = props.route.params.orderData;
  // const typeOfRequest = props.route.params.typeOfRequest

  const [getSKUList] = useLazyGetReturnEligibleItemListQuery();
  const [loading, setLoading] = useState(false);
  const isFocused = useIsFocused();

  useFocusEffect(
    useCallback(() => {
      fetchReturnProductList();
    }, [isFocused])
  );

  const sectionArrangement = [
    {
      uiArrangements: ["select_SKU"],
    },
  ];

  const uiConfiguration = {
    // onsubmit functions should come ver here to be handled withing config
    uiControls: {
      select_SKU: {
        label: "SKU",
        name: "select_SKU",
        type: "single-select",
        isRequired: true,
        isValidationRequired: true,
        errorMessage: ERROR_MESSAGES.MANDATORY_TEXT_FIELD,
        validationRules: {
          regex_test: [COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX],
        },
      },
    },
    sectionArrangements: sectionArrangement,
    onSubmit: async (fieldLabel, value, higherLevelFieldLabel = null) => {
      handleFinalOnSubmit(
        fieldLabel,
        value,
        formControls,
        uiConfiguration,
        setFormControls,
        submitFormData,
        higherLevelFieldLabel
      );
    },
  };

  const submitFormData = async (formData) => {
    return { return_code: 1 };
  };

  const rawFormData = {
    select_SKU: {
      value: "",
      error: null,
      dbValue: "",
      options: [],
      isDisabled: false,
    },
  };

  const [formControls, setFormControls] = useState(rawFormData);

  const fetchReturnProductList = async () => {
    try {
      const headerOptions = await mandatoryHeadersOption()
      setLoading(true)
      const tempFormControl = rawFormData
      const payload = {
        orderId: orderDetails.orderId,
        headerOptions: headerOptions
      }
      const responseTest = await getSKUList(payload).unwrap();
      console.log(
        "response useLazyGetReturnEligibleItemListQuery:-",
        responseTest
      );
      if (responseTest.status === "Success") {
        tempFormControl.select_SKU.options = responseTest.eligibleOrderProducts;
        setFormControls(tempFormControl);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log("error while fetching list data:-", error)
      errorHandler(error)
    }
  };

  const ProceedToReplacement = async () => {
    try {
      setLoading(true);
      const isValid = validateFormControl2(
        uiConfiguration,
        formControls,
        setFormControls
      );
      console.log("isValid", isValid);
      if (isValid === false) {
        return;
      }

      const formData = getUpdatedValuesOnly(formControls, uiConfiguration);
      console.log("getUpdatedValuesOnly", formData);

      const selectedObj = formControls.select_SKU.options.filter(elem => {
        return elem.value === formData.select_SKU
      })
      console.log("selectedObj:-", selectedObj)
      setLoading(false);
      props.navigation.navigate("CreateReplacementRequest", {
        orderDetails: orderDetails,
        selectedProduct: selectedObj[0],
        // typeOfRequest: typeOfRequest
      });
    } catch (error) {
      setLoading(false);
      console.log("error creating the Replacement", error)
      errorHandler(error)
    }
  };

  const readOnly = false;

  return (
    <>
      <RequestReplacementScreenComponent
        orderDetails={orderDetails}
        // typeOfRequest={typeOfRequest}
        uiConfiguration={uiConfiguration}
        setFormControls={setFormControls}
        formControls={formControls}
        readOnly={readOnly}
        ProceedToReplacement={ProceedToReplacement}
        loading={loading}
      />
    </>
  );
};

export default RequestReplacementScreen;
