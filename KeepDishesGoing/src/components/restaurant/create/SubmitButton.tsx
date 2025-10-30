interface SubmitButtonProps {
    loading: boolean;
}

/**
 * Submit button for the restaurant creation form with loading state
 */
export default function SubmitButton({ loading }: SubmitButtonProps) {
    return (
        <div className="pt-4">
            <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-60"
            >
                {loading ? "Creating..." : "Create Restaurant"}
            </button>
        </div>
    );
}