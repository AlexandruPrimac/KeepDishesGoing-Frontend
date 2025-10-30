interface CheckoutButtonProps {
    disabled: boolean;
    isValidating: boolean;
    isProcessing: boolean;
    isValid: boolean;
}

/**
 * Checkout button with loading and validation states
 */
export default function CheckoutButton({
                                           disabled,
                                           isValidating,
                                           isProcessing,
                                           isValid,
                                       }: CheckoutButtonProps) {
    // Determine button text based on current state
    const getButtonText = () => {
        if (isValidating) return "Validating...";
        if (isProcessing) return "Processing...";
        return "Confirm and Place Order";
    };

    return (
        <button
            type="submit"
            disabled={disabled}
            className={`w-full py-3 rounded-lg font-semibold transition-all shadow-sm ${
                isValid
                    ? "bg-primary text-white hover:bg-primary/90"
                    : "bg-gray-300 text-gray-600 cursor-not-allowed"
            }`}
        >
            {getButtonText()}
        </button>
    );
}